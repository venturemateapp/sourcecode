package appbuilder

import (
	"context"
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"path"
	"sort"
	"strings"

	"github.com/venturemate/vmbackend/internal/ai"
	"github.com/venturemate/vmbackend/internal/aistudio"
	"github.com/venturemate/vmbackend/internal/businesses"
)

//go:embed templates/react-app-v1
var starterFS embed.FS

var ApprovedDependencies = map[string]bool{
	"@emotion/react": true, "@emotion/styled": true, "@mui/icons-material": true, "@mui/material": true,
	"@mui/x-date-pickers": true, "@tailwindcss/vite": true, "@types/aos": true, "@vitejs/plugin-react": true,
	"aos": true, "date-fns": true, "html2canvas": true, "jspdf": true, "lucide-react": true,
	"pptxgenjs": true, "react": true, "react-dom": true, "react-router-dom": true, "vite": true,
	"@eslint/js": true, "@types/node": true, "@types/react": true, "@types/react-dom": true,
	"autoprefixer": true, "eslint": true, "eslint-plugin-react-hooks": true, "eslint-plugin-react-refresh": true,
	"globals": true, "postcss": true, "tailwindcss": true, "typescript": true, "typescript-eslint": true,
}

type Replacement struct {
	Search     string `json:"search"`
	Replace    string `json:"replace"`
	Occurrence int    `json:"occurrence,omitempty"`
}

type FileOperation struct {
	Type         string        `json:"type"`
	Path         string        `json:"path"`
	PreviousPath string        `json:"previousPath,omitempty"`
	BaseHash     string        `json:"baseHash,omitempty"`
	Content      string        `json:"content,omitempty"`
	Replacements []Replacement `json:"replacements,omitempty"`
}

type AssetRequest struct {
	Kind    string `json:"kind"`
	Subject string `json:"subject"`
	Purpose string `json:"purpose"`
	Style   string `json:"style"`
	Size    string `json:"size"`
}

type GenerationResult struct {
	Summary        string           `json:"summary"`
	Brand          map[string]any   `json:"brand,omitempty"`
	Colors         map[string]any   `json:"colors,omitempty"`
	Public         *bool            `json:"public,omitempty"`
	AppSpec        AppSpec          `json:"appSpec"`
	Operations     []FileOperation  `json:"operations"`
	AssetRequests  []AssetRequest   `json:"assetRequests"`
	SchemaChanges  []map[string]any `json:"schemaChanges"`
	ExpectedRoutes []string         `json:"expectedRoutes"`
}

func StarterFiles() ([]aistudio.ProjectFile, error) {
	var files []aistudio.ProjectFile
	err := fs.WalkDir(starterFS, "templates/react-app-v1", func(filePath string, entry fs.DirEntry, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if entry.IsDir() {
			return nil
		}
		content, err := starterFS.ReadFile(filePath)
		if err != nil {
			return err
		}
		relative := strings.TrimPrefix(filePath, "templates/react-app-v1/")
		clean, err := aistudio.ValidateProjectPath(relative)
		if err != nil {
			return err
		}
		files = append(files, aistudio.ProjectFile{Path: clean, Language: aistudio.LanguageForPath(clean), CurrentContent: string(content), ContentHash: aistudio.HashContent(string(content)), SizeBytes: int64(len(content))})
		return nil
	})
	sort.Slice(files, func(i, j int) bool { return files[i].Path < files[j].Path })
	return files, err
}

func StarterChanges() ([]aistudio.FileChange, error) {
	files, err := StarterFiles()
	if err != nil {
		return nil, err
	}
	changes := make([]aistudio.FileChange, 0, len(files))
	for _, file := range files {
		changes = append(changes, aistudio.FileChange{Path: file.Path, Operation: "create", Content: file.CurrentContent, Language: file.Language})
	}
	return changes, nil
}

func ValidateManifest(content string) error {
	var manifest struct {
		Dependencies    map[string]string `json:"dependencies"`
		DevDependencies map[string]string `json:"devDependencies"`
		Scripts         map[string]string `json:"scripts"`
	}
	if err := json.Unmarshal([]byte(content), &manifest); err != nil {
		return fmt.Errorf("package.json is invalid: %w", err)
	}
	for name := range manifest.Dependencies {
		if !ApprovedDependencies[name] {
			return fmt.Errorf("dependency %s is not approved", name)
		}
	}
	for name := range manifest.DevDependencies {
		if !ApprovedDependencies[name] {
			return fmt.Errorf("development dependency %s is not approved", name)
		}
	}
	approvedScripts := map[string]map[string]bool{
		"dev":     {"vite": true, "vite --host": true},
		"build":   {"tsc -b && vite build": true, "tsc --noEmit && vite build": true, "tsc --noEmit -p tsconfig.app.json && vite build": true, "vite build": true},
		"lint":    {"tsc --noEmit": true, "tsc --noEmit -p tsconfig.app.json": true, "eslint .": true, "eslint src --max-warnings=0": true},
		"preview": {"vite preview": true, "vite preview --host": true},
		"start":   {"vite preview --host": true},
	}
	for name, command := range manifest.Scripts {
		allowedCommands, ok := approvedScripts[name]
		if !ok {
			return fmt.Errorf("script %s is not approved", name)
		}
		normalized := strings.Join(strings.Fields(command), " ")
		if !allowedCommands[normalized] {
			return fmt.Errorf("script %s must use an approved command", name)
		}
	}
	if strings.TrimSpace(manifest.Scripts["build"]) == "" {
		return errors.New("package.json must define a build script")
	}
	return nil
}

func Generate(ctx context.Context, provider ai.Provider, project *aistudio.Project, business *businesses.Business, prompt, currentDocument string, currentFiles []aistudio.ProjectFile) (*GenerationResult, []aistudio.FileChange, *ai.ProviderResponse, error) {
	if provider == nil {
		return nil, nil, nil, errors.New("AI provider is unavailable")
	}
	if project == nil {
		return nil, nil, nil, errors.New("project is required")
	}
	prompt = strings.TrimSpace(prompt)
	if prompt == "" {
		return nil, nil, nil, errors.New("generation prompt is required")
	}
	fileIndex := make(map[string]aistudio.ProjectFile, len(currentFiles))
	var contextBuilder strings.Builder
	contextBuilder.WriteString("CURRENT PROJECT FILES. Preserve files not explicitly changed.\n")
	for _, file := range currentFiles {
		fileIndex[file.Path] = file
		if file.Path == "package-lock.json" {
			contextBuilder.WriteString(fmt.Sprintf("- %s [%s] (lockfile omitted)\n", file.Path, file.ContentHash))
			continue
		}
		if len(file.CurrentContent) > 24000 {
			contextBuilder.WriteString(fmt.Sprintf("- %s [%s] (large file omitted)\n", file.Path, file.ContentHash))
			continue
		}
		contextBuilder.WriteString(fmt.Sprintf("\n--- %s [%s] ---\n%s\n", file.Path, file.ContentHash, file.CurrentContent))
	}
	businessContext := "No linked business context."
	if business != nil {
		businessContext = fmt.Sprintf("Business name: %s\nIndustry: %s\nStage: %s\nLocation: %s\nTagline: %s\nDescription: %s\nExisting website: %s\nBrand kit JSON: %s\nVerified metrics JSON: %s",
			business.Name, business.Industry, business.Stage, business.Location, business.Tagline, business.Description, business.Website, business.BrandKit, business.Metrics)
	}
	system := `You are VentureMate's production AI web-app engineer. Return exactly one JSON object and no markdown.
Create a polished, business-specific, production-style React + TypeScript + Vite website or app using only dependencies already present in package.json.
Treat the linked business profile as the source of truth and the user's request as the goal, not a limit on completeness. Even a one-line or vague request must produce a complete, professional result focused on this business: what it offers, who it serves, and the actions visitors should take. Use its actual name, industry, tagline, description, location, existing website, and brand kit wherever available. Keep every headline, section, CTA, label, example, and page relevant to this business and the user's request.
For a marketing website, build a distinctive homepage with a clear value proposition and business-specific copy, relevant services or products, audience/use cases, a credible how-it-works or process section, a strong contact/lead CTA, and useful footer/navigation. Add about, service, or contact routes when they improve the experience. For a functional app, build the requested workflows with a deliberate dashboard and useful empty/loading/error states. Add relevant sections and working interactions rather than a static text mockup.
Meet a modern professional design bar: establish a visual concept that fits the industry and brand kit; use a considered palette, strong readable type scale, generous spacing, responsive layouts, clear hierarchy, polished navigation, purposeful imagery or CSS visuals, and refined hover/focus states. Avoid a generic template look, a page made only of repetitive cards, weak contrast, or default browser styling. Implement complete mobile, tablet, and desktop layouts.
Treat mobile as a first-class layout: support 320px-wide phones without horizontal scrolling, clipped text, overlapping controls, or tiny tap targets; stack or reflow navigation, hero actions, grids, forms, tables, and dashboards appropriately; use an accessible working menu when navigation collapses; keep buttons and fields touch-friendly; and use readable type, spacing, and safe-area padding on small screens. Include real responsive breakpoint rules in src/styles.css and preserve the viewport meta tag in index.html. Check every page and interaction against narrow and wide layouts before returning the result.
Treat each chat request as an iteration on the current revision, including a revision awaiting approval. Read the current AppSpec and files, preserve the existing business identity, completed content, visual style, and working integrations, and add or change only what the latest request asks for. Do not restart from the starter or discard earlier user-requested changes. Keep all prior sections and functionality unless the user explicitly asks to replace or remove them.
Never show starter copy, TODOs, lorem ipsum, placeholder contact details, fake links, or VentureMate branding in the generated business website. Do not use phrases like "Make this experience specific to your business" or "Launch a polished business experience". Make calls to action and navigation work; implement form validation and clear success/error feedback for forms.
If profile details are sparse, still create a high-quality site using the verified business name and known industry. Do not make up specific products, service guarantees, customer stories, testimonials, staff, awards, addresses, contact details, market statistics, revenue, traction, or historical financial results. Use clearly labeled editable copy or neutral descriptions where facts are missing. Use verified metrics only when they are supplied and relevant. Label future assumptions as projections.
Never include API keys or secrets. For VentureMate-managed data and integration flows, use the supplied vmRuntime client in src/runtime/client.ts and matching AppSpec entities; implement real list/create/update/delete behavior with loading, empty, validation, and error states instead of fake success. Preserve and extend existing runtime integrations on follow-up requests. Do not invent third-party API calls or credentials; when an external connection is not configured, build a clear connection-required state and explain the needed setup. Do not add arbitrary packages.
Preserve every manual edit and every unrelated file. Use exact, reviewable file operations.
For update_file and delete_file, baseHash must equal the supplied file hash. Prefer exact replacements for small edits; each search must match exactly once.
Allowed operations: create_file, update_file, delete_file, move_file.
Every visible section/component must include a stable data-vm-node-id attribute.
Entity permissions default to public read only. For a deliberately public form or CRUD experience, explicitly set entity.permissions publicCreate/publicUpdate/publicDelete to true only as required.
Required JSON shape: {"summary":"...","appSpec":{"schemaVersion":"1.0","name":"...","mode":"marketing_website|functional_web_app|website_plus_app","brand":{},"colors":{},"theme":{"colors":{}},"routes":[],"navigation":{},"entities":[],"workflows":[],"assets":[],"seo":{},"permissions":{}},"operations":[{"type":"update_file","path":"src/App.tsx","baseHash":"sha256:...","replacements":[{"search":"exact","replace":"new"}]}],"assetRequests":[],"schemaChanges":[],"expectedRoutes":[]}.
On the first generation from the VentureMate starter project, replace src/App.tsx with complete business-specific page content and update the styling so the result does not resemble the untouched starter. Use full file content for a substantial first build or redesign; use precise patches for small later edits.
On the first generation, also update index.html with the business name and a specific page description; remove all VentureMate product branding from customer-facing content.
Use create_file content for new files. A full content field may be used for an update when it produces a complete, coherent page or component.`
	appSpecContext := "No prior application specification is available."
	if strings.TrimSpace(currentDocument) != "" {
		appSpecContext = currentDocument
	}
	userMessage := fmt.Sprintf("PROJECT: %s (%s)\nBUSINESS CONTEXT:\n%s\n\nCURRENT APPLICATION SPECIFICATION (continue this version):\n%s\n\nLATEST USER REQUEST:\n%s\n\n%s", project.Name, project.ProjectType, businessContext, appSpecContext, prompt, contextBuilder.String())
	ctx = ai.WithResponseTokenLimit(ctx, ai.AppResponseTokens)
	response, err := provider.Chat(ctx, system, []ai.Message{{Role: "user", Content: userMessage}}, nil)
	if err != nil {
		return nil, nil, nil, err
	}
	raw := extractJSONObject(response.Content)
	var result GenerationResult
	decoder := json.NewDecoder(strings.NewReader(raw))
	if err := decoder.Decode(&result); err != nil {
		if strings.Contains(err.Error(), "unexpected EOF") {
			return nil, nil, response, errors.New("AI response ended before the app changes were complete; retry with a smaller change request")
		}
		return nil, nil, response, fmt.Errorf("AI returned invalid structured app changes: %w", err)
	}
	normalizeGenerationResult(&result, project.Name)
	if strings.TrimSpace(result.Summary) == "" {
		result.Summary = "Updated " + result.AppSpec.Name
	}
	if err := result.AppSpec.Validate(); err != nil {
		return nil, nil, response, fmt.Errorf("invalid AppSpec: %w", err)
	}
	changes, err := ApplyOperations(fileIndex, result.Operations)
	if err != nil {
		return nil, nil, response, err
	}
	if business != nil {
		if err := requireStarterCustomization(currentFiles, changes, business.Name); err != nil {
			return nil, nil, response, err
		}
	}
	return &result, changes, response, nil
}

func requireStarterCustomization(currentFiles []aistudio.ProjectFile, changes []aistudio.FileChange, businessName string) error {
	var currentApp string
	for _, file := range currentFiles {
		if file.Path == "src/App.tsx" {
			currentApp = file.CurrentContent
			break
		}
	}
	if currentApp == "" {
		return nil
	}
	starterFiles, err := StarterFiles()
	if err != nil {
		return err
	}
	var starterApp string
	for _, file := range starterFiles {
		if file.Path == "src/App.tsx" {
			starterApp = file.CurrentContent
			break
		}
	}
	if currentApp != starterApp {
		return nil
	}
	changedFiles := make(map[string]string, len(changes))
	for _, change := range changes {
		if change.Operation == "create" || change.Operation == "update" {
			changedFiles[change.Path] = change.Content
		}
	}
	for _, requiredPath := range []string{"src/App.tsx", "src/styles.css", "index.html"} {
		if _, ok := changedFiles[requiredPath]; !ok {
			return fmt.Errorf("AI generation did not customize %s; retry to produce the complete business website", requiredPath)
		}
	}
	for _, placeholder := range []string{
		"Launch a polished business experience",
		"Make this experience specific to your business",
		"Ask VentureMate AI to add pages, workflows, forms, entities, dashboards, and brand visuals.",
		"Created with VentureMate AI Studio",
		"<title>VentureMate App</title>",
	} {
		for _, content := range changedFiles {
			if strings.Contains(content, placeholder) {
				return errors.New("AI generation left generic starter or VentureMate branding in place; retry so the website is fully customized for the business")
			}
		}
	}
	if !strings.Contains(strings.ToLower(changedFiles["src/styles.css"]), "@media") && !strings.Contains(strings.ToLower(changedFiles["src/styles.css"]), "@container") {
		return errors.New("AI generation did not include mobile-responsive layout rules; retry to generate phone and tablet layouts")
	}
	if !strings.Contains(strings.ToLower(changedFiles["index.html"]), `<meta name="viewport"`) {
		return errors.New("AI generation removed the mobile viewport setting; retry to preserve responsive browser sizing")
	}
	if businessName = strings.TrimSpace(businessName); businessName != "" {
		var generatedContent strings.Builder
		for _, content := range changedFiles {
			generatedContent.WriteString(content)
			generatedContent.WriteByte('\n')
		}
		if !strings.Contains(strings.ToLower(generatedContent.String()), strings.ToLower(businessName)) {
			return errors.New("AI generation did not include the linked business name; retry to generate a business-specific website")
		}
	}
	return nil
}

func normalizeGenerationResult(result *GenerationResult, fallbackName string) {
	if result == nil {
		return
	}
	if result.AppSpec.Brand == nil {
		result.AppSpec.Brand = result.Brand
	}
	if result.AppSpec.Colors == nil {
		result.AppSpec.Colors = result.Colors
	}
	if result.AppSpec.Theme.Colors == nil {
		result.AppSpec.Theme.Colors = result.AppSpec.Colors
	}
	if result.AppSpec.Public == nil {
		result.AppSpec.Public = result.Public
	}
	if strings.TrimSpace(result.AppSpec.Name) == "" {
		result.AppSpec.Name = strings.TrimSpace(fallbackName)
		if result.AppSpec.Name == "" {
			result.AppSpec.Name = "Generated App"
		}
	}
	if result.AppSpec.Mode != "marketing_website" && result.AppSpec.Mode != "functional_web_app" && result.AppSpec.Mode != "website_plus_app" {
		result.AppSpec.Mode = "functional_web_app"
	}
	if strings.TrimSpace(result.Summary) == "" {
		result.Summary = "Updated " + result.AppSpec.Name
	}
	usedIDs := make(map[string]bool, len(result.AppSpec.Routes)+len(result.AppSpec.Entities))
	usedSlugs := make(map[string]bool, len(result.AppSpec.Entities))
	for index := range result.AppSpec.Routes {
		route := &result.AppSpec.Routes[index]
		pathSeed := route.Path
		if strings.TrimSpace(pathSeed) == "" {
			pathSeed = route.Name
			if strings.TrimSpace(pathSeed) == "" {
				pathSeed = route.ID
			}
			if strings.TrimSpace(pathSeed) == "" {
				pathSeed = fmt.Sprintf("page-%d", index+1)
			}
		}
		route.Path = normalizeRoutePath(route.Path, pathSeed)
		idSeed := route.ID
		if strings.TrimSpace(idSeed) == "" {
			idSeed = strings.Trim(route.Path, "/")
		}
		if strings.TrimSpace(idSeed) == "" {
			idSeed = route.Name
		}
		route.ID = uniqueStableID(idSeed, fmt.Sprintf("page-%d", index+1), usedIDs)
		if strings.TrimSpace(route.Name) == "" {
			name := strings.Trim(strings.TrimSpace(route.Path), "/")
			if name == "" {
				name = "Home"
			} else {
				name = strings.ReplaceAll(name[strings.LastIndex(name, "/")+1:], "-", " ")
				name = strings.ToUpper(name[:1]) + name[1:]
			}
			route.Name = name
		}
		if route.Public != nil {
			route.Protected = !*route.Public
		}
	}
	for index := range result.AppSpec.Entities {
		entity := &result.AppSpec.Entities[index]
		entity.ID = uniqueStableID(entity.ID, firstNonEmpty(entity.Slug, entity.Name, fmt.Sprintf("entity-%d", index+1)), usedIDs)
		entity.Slug = uniqueStableID(entity.Slug, firstNonEmpty(entity.Name, entity.ID), usedSlugs)
		if entity.Name == "" {
			entity.Name = strings.ReplaceAll(entity.Slug, "-", " ")
			entity.Name = strings.ToUpper(entity.Name[:1]) + entity.Name[1:]
		}
		for permission := range entity.Permissions {
			if permission != "publicRead" && permission != "publicCreate" && permission != "publicUpdate" && permission != "publicDelete" {
				delete(entity.Permissions, permission)
			}
		}
		if entity.Public != nil {
			if entity.Permissions == nil {
				entity.Permissions = make(map[string]bool)
			}
			entity.Permissions["publicRead"] = *entity.Public
		}
	}
}

func firstNonEmpty(values ...string) string {
	for _, value := range values {
		if strings.TrimSpace(value) != "" {
			return value
		}
	}
	return ""
}

func uniqueStableID(value, fallback string, used map[string]bool) string {
	base := slugify(value)
	if base == "" {
		base = slugify(fallback)
	}
	if base == "" {
		base = "item"
	}
	id := base
	for suffix := 2; used[id]; suffix++ {
		id = fmt.Sprintf("%s-%d", base, suffix)
	}
	used[id] = true
	return id
}

func slugify(value string) string {
	var result strings.Builder
	separator := false
	for _, char := range strings.ToLower(strings.TrimSpace(value)) {
		if char >= 'a' && char <= 'z' || char >= '0' && char <= '9' {
			if separator && result.Len() > 0 {
				result.WriteByte('-')
			}
			result.WriteRune(char)
			separator = false
		} else {
			separator = true
		}
	}
	return strings.Trim(result.String(), "-")
}

func normalizeRoutePath(pathValue, fallback string) string {
	pathValue = strings.TrimSpace(pathValue)
	if pathValue == "" {
		pathValue = fallback
	}
	if pathValue == "/" || strings.EqualFold(pathValue, "home") || strings.EqualFold(pathValue, "index") {
		return "/"
	}
	segments := strings.Split(strings.Trim(pathValue, "/"), "/")
	clean := make([]string, 0, len(segments))
	for _, segment := range segments {
		if normalized := slugify(segment); normalized != "" {
			clean = append(clean, normalized)
		}
	}
	if len(clean) == 0 {
		return "/"
	}
	return "/" + strings.Join(clean, "/")
}

func ApplyOperations(current map[string]aistudio.ProjectFile, operations []FileOperation) ([]aistudio.FileChange, error) {
	if len(operations) == 0 {
		return nil, errors.New("AI returned no file operations")
	}
	if len(operations) > 100 {
		return nil, errors.New("AI returned too many file operations")
	}
	working := make(map[string]aistudio.ProjectFile, len(current))
	for k, v := range current {
		working[k] = v
	}
	changes := make([]aistudio.FileChange, 0, len(operations))
	for index := range operations {
		op := &operations[index]
		op.Type = strings.ToLower(strings.TrimSpace(op.Type))
		clean, err := aistudio.ValidateProjectPath(op.Path)
		if err != nil {
			return nil, fmt.Errorf("operation %d path: %w", index+1, err)
		}
		op.Path = clean
		switch op.Type {
		case "create_file":
			if _, exists := working[op.Path]; exists {
				return nil, fmt.Errorf("cannot create existing file %s", op.Path)
			}
			change := aistudio.FileChange{Path: op.Path, Operation: "create", Content: op.Content, Language: aistudio.LanguageForPath(op.Path)}
			if err := aistudio.ValidateFileChange(&change); err != nil {
				return nil, err
			}
			if op.Path == "package.json" {
				if err := ValidateManifest(change.Content); err != nil {
					return nil, err
				}
			}
			working[op.Path] = aistudio.ProjectFile{Path: op.Path, CurrentContent: change.Content, ContentHash: change.ContentHash}
			changes = append(changes, change)
		case "update_file":
			file, exists := working[op.Path]
			if !exists {
				return nil, fmt.Errorf("cannot update missing file %s", op.Path)
			}
			if op.BaseHash == "" || op.BaseHash != file.ContentHash {
				return nil, fmt.Errorf("base hash conflict for %s", op.Path)
			}
			content := op.Content
			if len(op.Replacements) > 0 {
				content = file.CurrentContent
				for _, replacement := range op.Replacements {
					var replaceErr error
					content, replaceErr = exactReplace(content, replacement)
					if replaceErr != nil {
						return nil, fmt.Errorf("%s: %w", op.Path, replaceErr)
					}
				}
			} else if content == "" {
				return nil, fmt.Errorf("update for %s has no content or replacements", op.Path)
			}
			change := aistudio.FileChange{Path: op.Path, Operation: "update", Content: content, BaseHash: file.ContentHash, Language: aistudio.LanguageForPath(op.Path)}
			if err := aistudio.ValidateFileChange(&change); err != nil {
				return nil, err
			}
			if op.Path == "package.json" {
				if err := ValidateManifest(change.Content); err != nil {
					return nil, err
				}
			}
			working[op.Path] = aistudio.ProjectFile{Path: op.Path, CurrentContent: change.Content, ContentHash: change.ContentHash}
			changes = append(changes, change)
		case "delete_file":
			file, exists := working[op.Path]
			if !exists {
				return nil, fmt.Errorf("cannot delete missing file %s", op.Path)
			}
			if op.BaseHash == "" || op.BaseHash != file.ContentHash {
				return nil, fmt.Errorf("base hash conflict for %s", op.Path)
			}
			delete(working, op.Path)
			changes = append(changes, aistudio.FileChange{Path: op.Path, Operation: "delete", BaseHash: file.ContentHash})
		case "move_file":
			previous, err := aistudio.ValidateProjectPath(op.PreviousPath)
			if err != nil {
				return nil, fmt.Errorf("move source: %w", err)
			}
			file, exists := working[previous]
			if !exists {
				return nil, fmt.Errorf("cannot move missing file %s", previous)
			}
			if _, exists := working[op.Path]; exists {
				return nil, fmt.Errorf("move destination %s exists", op.Path)
			}
			if op.BaseHash == "" || op.BaseHash != file.ContentHash {
				return nil, fmt.Errorf("base hash conflict for %s", previous)
			}
			delete(working, previous)
			file.Path = op.Path
			working[op.Path] = file
			changes = append(changes, aistudio.FileChange{Path: op.Path, PreviousPath: previous, Operation: "move", BaseHash: file.ContentHash})
		default:
			return nil, fmt.Errorf("unsupported file operation %q", op.Type)
		}
	}
	return changes, nil
}

func exactReplace(content string, replacement Replacement) (string, error) {
	if replacement.Search == "" {
		return "", errors.New("replacement search cannot be empty")
	}
	search := replacement.Search
	replace := replacement.Replace

	// 1) Exact match.
	if count := strings.Count(content, search); count > 0 || replacement.Occurrence > 0 {
		if count > 0 {
			return replaceAtOccurrence(content, search, replace, replacement.Occurrence, count)
		}
		// Occurrence requested but exact search missing; try normalized variants below.
	}

	// 2) Line-ending normalization (CRLF/LF mismatch is common when AI generates patches).
	for _, candidate := range lineEndingVariants(search, content) {
		if candidate == search {
			continue
		}
		if count := strings.Count(content, candidate); count > 0 {
			return replaceAtOccurrence(content, candidate, replace, replacement.Occurrence, count)
		}
	}

	// 3) Trimmed-outer-whitespace fallback (model adds/removes surrounding blank lines).
	trimmed := strings.Trim(search, "\n\r")
	if trimmed != "" && trimmed != search {
		if count := strings.Count(content, trimmed); count > 0 {
			return replaceAtOccurrence(content, trimmed, replace, replacement.Occurrence, count)
		}
		for _, candidate := range lineEndingVariants(trimmed, content) {
			if candidate == trimmed {
				continue
			}
			if count := strings.Count(content, candidate); count > 0 {
				return replaceAtOccurrence(content, candidate, replace, replacement.Occurrence, count)
			}
		}
	}

	// 4) Trailing-whitespace-insensitive line match (safe only when unique).
	if start, end, ok := uniqueTrimmedLineMatch(content, search); ok {
		return content[:start] + replace + content[end:], nil
	}
	if trimmed != "" && trimmed != search {
		if start, end, ok := uniqueTrimmedLineMatch(content, trimmed); ok {
			return content[:start] + replace + content[end:], nil
		}
	}

	if replacement.Occurrence > 0 {
		return "", fmt.Errorf("replacement occurrence %d not found (file may have changed during a long generation; re-read the file or send full file content for this update)", replacement.Occurrence)
	}
	return "", fmt.Errorf("replacement search matched 0 times; expected exactly once (file may have changed during a long generation; re-read the file or send full file content for this update)")
}

func replaceAtOccurrence(content, search, replace string, occurrence, count int) (string, error) {
	if occurrence > 0 {
		if occurrence > count {
			return "", fmt.Errorf("replacement occurrence %d not found", occurrence)
		}
		start := 0
		for i := 1; i <= occurrence; i++ {
			next := strings.Index(content[start:], search)
			if next < 0 {
				return "", errors.New("replacement not found")
			}
			start += next
			if i < occurrence {
				start += len(search)
			}
		}
		return content[:start] + replace + content[start+len(search):], nil
	}
	if count != 1 {
		return "", fmt.Errorf("replacement search matched %d times; expected exactly once", count)
	}
	return strings.Replace(content, search, replace, 1), nil
}

func lineEndingVariants(search, content string) []string {
	variants := []string{}
	if strings.Contains(content, "\r\n") && !strings.Contains(search, "\r\n") {
		variants = append(variants, strings.ReplaceAll(search, "\n", "\r\n"))
	}
	if !strings.Contains(content, "\r\n") && strings.Contains(search, "\r\n") {
		variants = append(variants, strings.ReplaceAll(search, "\r\n", "\n"))
	}
	// Also try a plain LF form when content uses LF but search has mixed endings.
	if strings.Contains(search, "\r\n") {
		lf := strings.ReplaceAll(search, "\r\n", "\n")
		if lf != search {
			variants = append(variants, lf)
		}
	}
	return variants
}

func uniqueTrimmedLineMatch(content, search string) (start, end int, ok bool) {
	contentLines := strings.SplitAfter(content, "\n")
	searchLines := splitLinesKeep(search)
	if len(searchLines) == 0 {
		return 0, 0, false
	}
	// Normalize search lines for comparison (trim trailing spaces/tabs and trailing \r).
	normSearch := make([]string, len(searchLines))
	for i, line := range searchLines {
		normSearch[i] = strings.TrimRight(strings.TrimSuffix(line, "\n"), " \t\r")
	}
	// Don't attempt overly-broad single-line matches.
	if len(normSearch) == 1 && strings.TrimSpace(normSearch[0]) == "" {
		return 0, 0, false
	}

	type span struct{ start, end int }
	var matches []span
	// Build line start offsets.
	offsets := make([]int, len(contentLines)+1)
	for i, line := range contentLines {
		offsets[i+1] = offsets[i] + len(line)
	}
	// Compare windows.
	maxStart := len(contentLines) - len(normSearch)
	for i := 0; i <= maxStart; i++ {
		matched := true
		for j := 0; j < len(normSearch); j++ {
			cl := strings.TrimRight(strings.TrimSuffix(contentLines[i+j], "\n"), " \t\r")
			if cl != normSearch[j] {
				matched = false
				break
			}
		}
		if matched {
			matches = append(matches, span{start: offsets[i], end: offsets[i+len(normSearch)]})
			if len(matches) > 1 {
				return 0, 0, false
			}
		}
	}
	if len(matches) != 1 {
		return 0, 0, false
	}
	return matches[0].start, matches[0].end, true
}

func splitLinesKeep(s string) []string {
	if s == "" {
		return nil
	}
	lines := strings.SplitAfter(s, "\n")
	// If the original didn't end with \n, SplitAfter still gives the last segment without \n, which is fine.
	// If it did end with \n, SplitAfter may produce a trailing empty string.
	if len(lines) > 0 && lines[len(lines)-1] == "" {
		lines = lines[:len(lines)-1]
	}
	return lines
}

func extractJSONObject(content string) string {
	content = strings.TrimSpace(content)
	content = strings.TrimPrefix(content, "```json")
	content = strings.TrimPrefix(content, "```")
	content = strings.TrimSuffix(content, "```")
	content = strings.TrimSpace(content)
	start, end := strings.Index(content, "{"), strings.LastIndex(content, "}")
	if start >= 0 && end > start {
		return content[start : end+1]
	}
	return content
}

func ProjectManifest(spec AppSpec, expectedRoutes []string, assetRequests []AssetRequest) string {
	manifest := map[string]any{"appSpec": spec, "expectedRoutes": expectedRoutes, "assetRequests": assetRequests, "templateVersion": "react-app-v1"}
	data, _ := json.Marshal(manifest)
	return string(data)
}

func BuildFileSummary(files []aistudio.ProjectFile) map[string]string {
	result := make(map[string]string, len(files))
	for _, file := range files {
		result[path.Clean(file.Path)] = file.ContentHash
	}
	return result
}
