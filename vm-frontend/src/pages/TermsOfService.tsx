import { Box, Container, Link, Typography } from '@mui/material';
import { ArrowUpRight, Scale } from 'lucide-react';

const sections = [
  { id: 'agreement', title: 'Agreement and eligibility', text: 'These Terms govern your access to and use of VentureMate websites, apps, software, APIs, AI features, marketplaces, integrations, and related services. By using the Services, you agree to these Terms and applicable policies. You must be at least 18 or the age of legal majority in your jurisdiction, whichever is higher, and have authority to accept these Terms. If you use the Services for an organisation, you represent that you can bind it.' },
  { id: 'services', title: 'The Services', text: 'VentureMate provides an AI-powered Founder Operating System with business planning, branding, content, financial planning, collaboration, investor discovery, marketplace, integration, analytics, and developer tools. Features and availability may vary by plan, role, location, law, and technical requirements. Features may change or be discontinued; where practicable, we will give notice of material changes.' },
  { id: 'accounts', title: 'Accounts and verification', text: 'Provide accurate, current information and keep it updated. Some services may require identity or business verification, such as government identification, registration records, proof of address, or authorised representative confirmation. Verification is not an endorsement or guarantee. You are responsible for protecting credentials, using strong passwords, enabling multi-factor authentication where available, and promptly reporting suspected unauthorised access.' },
  { id: 'organisations', title: 'Teams and administrators', text: 'Organisations are responsible for authorised use of their accounts. Administrators manage access, roles, permissions, and organisational settings, and should promptly remove access when it is no longer needed. Access is based on assigned roles and the principle of least privilege. We may suspend access when reasonably necessary to investigate misuse, protect users or the Services, or meet legal obligations.' },
  { id: 'acceptable-use', title: 'Acceptable use', text: 'Use the Services lawfully, truthfully, responsibly, and in good faith. Do not commit fraud; impersonate others; harass or threaten; infringe intellectual property; distribute malware; gain unauthorised access; bypass security; disrupt the platform; manipulate marketplace activity; misuse AI; or upload unlawful, deceptive, harmful, or malicious content. We may investigate suspected violations and take proportionate action, including removing content, restricting features, suspending accounts, or reporting unlawful activity.' },
  { id: 'ai', title: 'Artificial intelligence', text: 'AI features may generate content, recommendations, analyses, predictions, summaries, automation, and other outputs. Outputs may be incomplete, inaccurate, or outdated. Review them before relying on them. They are informational and assistive and are not a substitute for legal, financial, accounting, tax, investment, regulatory, medical, or other professional advice. You remain responsible for prompts and use of outputs. Model improvement is subject to the Privacy Policy, applicable law, and any available user controls.' },
  { id: 'marketplace', title: 'Marketplace and third-party services', text: 'The platform may help users find or transact with mentors, consultants, investors, financial institutions, and other providers. Unless expressly stated otherwise, VentureMate provides the technology for these connections and is not a party to agreements between users and providers. Do your own due diligence. Third-party services have their own terms and privacy practices; VentureMate does not control their availability, security, or performance.' },
  { id: 'subscriptions', title: 'Subscriptions, billing, and payments', text: 'Paid features may require subscription fees, usage-based charges, transaction fees, or other agreed charges. Plans, features, limits, renewals, payment methods, taxes, refunds, and price changes are described on the pricing pages or in applicable order forms and service-specific terms. Keep billing details accurate and use only payment methods you are authorised to use. Payment failures may affect access. Enterprise agreements may supplement these Terms.' },
  { id: 'user-content', title: 'Your content and intellectual property', text: 'You retain ownership of content you submit, upload, or create, including business information and User Content. You grant VentureMate the limited rights needed to host, process, display, back up, and provide the Services you request, including authorised collaboration and AI features. VentureMate does not claim ownership of your pre-existing intellectual property and will not sell User Content or confidential business information to third parties. AI-output ownership is subject to applicable law and third-party rights.' },
  { id: 'privacy', title: 'Privacy, data, and security', text: 'Personal information is handled under the VentureMate Privacy Policy and applicable data protection laws. Information may be processed to provide and secure the Services, operate AI features, maintain platform operations, improve quality where permitted, comply with law, and investigate fraud or security incidents. Sharing, international transfers, retention, and incident response are described in the Privacy Policy and related governance documents. We use reasonable safeguards, but no system can be guaranteed completely secure.' },
  { id: 'availability', title: 'Availability and warranties', text: 'We aim to provide reliable and secure Services, but interruptions may occur due to maintenance, technical issues, third-party dependencies, or events beyond our reasonable control. Unless expressly stated in writing, the Services do not provide professional advice. To the maximum extent permitted by applicable law, Services are provided without warranties beyond those that cannot legally be excluded. Nothing in these Terms limits non-waivable consumer rights.' },
  { id: 'suspension', title: 'Suspension and termination', text: 'You may request account closure, subject to outstanding payments, contractual commitments, legal retention requirements, and ongoing investigations. We may suspend or terminate access for material breaches, unlawful activity, security risks, non-payment, or where required by law. On termination, access to affected Services ceases; outstanding payment obligations remain; retained information is handled under the Privacy Policy and retention requirements. Where feasible and lawful, we may provide an opportunity to retrieve eligible User Content.' },
  { id: 'liability', title: 'Liability and indemnity', text: 'To the extent permitted by applicable law, neither party is liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or specified losses such as profits, revenue, goodwill, or business opportunities. Any cap or exclusion is subject to mandatory legal limits and does not remove rights that cannot lawfully be excluded. The Terms include user responsibility and indemnity provisions for claims arising from breach, unlawful use, infringement, or misuse, subject to applicable law.' },
  { id: 'law-disputes', title: 'Governing law and disputes', text: 'The governing law and dispute process depend on the applicable jurisdiction, order form, or enterprise agreement. The supplied Terms require the jurisdiction to be identified before publication. The parties should seek to resolve disputes promptly and in good faith; mediation or another agreed alternative dispute process may be used before court proceedings unless urgent relief is needed. Mandatory consumer rights remain unaffected.' },
  { id: 'changes-contact', title: 'Changes and contact', text: 'We may update these Terms to reflect legal, service, technology, security, or business changes. Where changes are material, we will provide reasonable notice through appropriate channels. Continued use after an effective date constitutes acceptance where permitted by law. Email: info@venturemate.net · General Support: support@venturemate.net · Website: https://www.venturemate.net. The supplied Terms leave the legal entity name, registered address, governing jurisdiction, effective date, and next review date to be assigned before publication.' },
];

export function TermsOfService() {
  return (
    <Box sx={{ minHeight: '100vh', py: { xs: 5, md: 9 }, color: 'var(--vm-text-primary)', background: 'radial-gradient(ellipse at 12% 0%, rgba(16,185,129,.12), transparent 34%), var(--vm-bg-primary)' }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 960, mx: 'auto' }}>
          <Box sx={{ mb: { xs: 4, md: 6 } }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'var(--vm-primary-300)', mb: 2 }}>
              <Scale size={16} aria-hidden="true" />
              <Typography component="span" sx={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>VentureMate · Legal</Typography>
            </Box>
            <Typography component="h1" sx={{ fontSize: { xs: 36, md: 54 }, lineHeight: 1.08, fontWeight: 750, letterSpacing: '-.04em', mb: 2 }}>Terms of Service</Typography>
            <Typography sx={{ maxWidth: 690, color: 'var(--vm-text-secondary)', fontSize: { xs: 15, md: 17 }, lineHeight: 1.8 }}>The terms for using VentureMate’s platform, AI features, integrations, and marketplace.</Typography>
            <Typography sx={{ mt: 2, fontSize: 13, color: 'var(--vm-text-muted)' }}>Master Terms · Version 1.0 · Effective date to be assigned upon formal adoption</Typography>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '220px minmax(0, 1fr)' }, gap: { xs: 3, md: 7 }, alignItems: 'start' }}>
            <Box component="nav" aria-label="Terms sections" sx={{ position: { md: 'sticky' }, top: 24, p: 2, border: '1px solid var(--vm-border-subtle)', borderRadius: 3, backgroundColor: 'rgba(10,31,22,.74)' }}>
              <Typography sx={{ px: 1, pb: 1.25, color: 'var(--vm-text-muted)', fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>In these terms</Typography>
              <Box sx={{ display: 'grid', gap: 0.25 }}>
                {sections.map((section, index) => (
                  <Link key={section.id} href={`#${section.id}`} underline="none" sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', minWidth: 0, px: 1, py: 0.8, borderRadius: 1.5, color: 'var(--vm-text-secondary)', fontSize: 13, lineHeight: 1.45, overflowWrap: 'anywhere', '&:hover': { color: 'var(--vm-primary-200)', backgroundColor: 'rgba(16,185,129,.08)' } }}>
                    <Box component="span" sx={{ flex: '0 0 2ch', whiteSpace: 'nowrap', color: 'var(--vm-primary-400)', fontSize: 10, fontVariantNumeric: 'tabular-nums' }}>{String(index + 1).padStart(2, '0')}</Box>
                    <Box component="span" sx={{ minWidth: 0 }}>{section.title}</Box>
                  </Link>
                ))}
              </Box>
            </Box>

            <Box component="main" sx={{ minWidth: 0 }}>
              {sections.map((section, index) => (
                <Box component="section" id={section.id} key={section.id} sx={{ scrollMarginTop: 24, py: { xs: 2.5, md: 3.25 }, borderTop: '1px solid var(--vm-border-subtle)', '&:first-of-type': { borderTop: 0, pt: 0 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 1.4 }}>
                    <Typography sx={{ color: 'var(--vm-primary-400)', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', fontVariantNumeric: 'tabular-nums' }}>{String(index + 1).padStart(2, '0')}</Typography>
                    <Typography component="h2" sx={{ fontSize: { xs: 19, md: 21 }, lineHeight: 1.3, fontWeight: 700, letterSpacing: '-.015em' }}>{section.title}</Typography>
                  </Box>
                  <Typography sx={{ pl: { xs: 0, sm: 4 }, color: 'var(--vm-text-secondary)', fontSize: 14, lineHeight: 1.85 }}>{section.text}</Typography>
                </Box>
              ))}
              <Box sx={{ mt: 2, pt: 2.5, borderTop: '1px solid var(--vm-border-subtle)' }}>
                <Link href="/privacy-policy" underline="none" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'var(--vm-primary-300)', fontSize: 13, fontWeight: 600, '&:hover': { color: 'var(--vm-primary-200)' } }}>Read the Privacy Policy <ArrowUpRight size={15} aria-hidden="true" /></Link>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
