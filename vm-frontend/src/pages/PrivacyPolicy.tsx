import { Box, Container, Link, Typography } from '@mui/material';
import { ArrowUpRight, LockKeyhole } from 'lucide-react';

const sections = [
  {
    id: 'overview',
    number: '01',
    title: 'Overview',
    paragraphs: [
      'This policy explains how VentureMate collects, uses, stores, protects, shares, and transfers personal and business information across its websites, apps, APIs, AI features, marketplaces, integrations, and related services.',
      'We follow privacy by design, data minimisation, purpose limitation, transparency, user control, security by design, and responsible AI principles. This policy should be read with applicable service notices, the Terms of Service, and related governance policies.',
    ],
  },
  {
    id: 'information',
    number: '02',
    title: 'Information handled',
    paragraphs: [
      'Depending on how you use the platform, information may include identity and contact details; account and authentication data; founder profiles and preferences; business plans, branding, customer and operational data; financial, billing and transaction records; AI prompts, uploaded files and outputs; marketplace and investor materials; communications; and technical, device, usage, security and log data.',
      'We may receive information from you, generate it through platform use, collect it automatically, or obtain it from trusted third parties where authorised. Some services may require identity, business or regulatory verification.',
    ],
  },
  {
    id: 'use',
    number: '03',
    title: 'How information is used',
    paragraphs: [
      'VentureMate processes information as needed to provide requested services, authenticate users, secure accounts, operate the platform, deliver AI-assisted features, facilitate authorised collaboration, perform backups and disaster recovery, and improve service quality where permitted by law.',
      'Information may also be used to meet legal and regulatory obligations and to investigate fraud, abuse, or security incidents.',
      'Depending on the activity and applicable law, our legal basis may be contract performance, legal obligation, vital interests, public interest, legitimate interests that do not override your rights, or consent. You may withdraw consent where it is the basis for processing; this does not affect earlier lawful processing.',
    ],
  },
  {
    id: 'ai',
    number: '04',
    title: 'AI features',
    paragraphs: [
      'When you use AI features, VentureMate may process your prompts, instructions, uploaded materials, and the resulting outputs to provide that functionality. This processing follows the Terms, the Privacy Policy, the Data Governance Policy, the AI Governance Policy, and applicable law.',
      'Where controls or opt-out mechanisms are provided for AI model improvement, VentureMate will honour those selections in accordance with applicable legal requirements. Appropriate technical and organisational measures are used to protect confidential and personal information involved in AI development and improvement.',
      'We do not intentionally use identifiable confidential business information to train publicly available AI models without an appropriate legal basis, contractual authority, or your consent. AI outputs can be inaccurate and should be reviewed; they are not professional advice. Significant decisions remain subject to human review where required by law.',
    ],
  },
  {
    id: 'sharing',
    number: '05',
    title: 'When information is shared',
    paragraphs: [
      'Information may be shared when needed to provide requested services, enable authorised integrations, process payments, support marketplace transactions, meet legal obligations, protect users or the public, investigate fraud or security incidents, or respond to lawful requests from competent authorities.',
      'When information is shared with service providers, processors, or partners, VentureMate will seek to put appropriate contractual, technical, and organisational safeguards in place. VentureMate does not sell User Content or confidential business information to third parties.',
      'Recipients may include hosting, AI, payment, identity verification, communications, analytics, monitoring and support providers; financial institutions; marketplace participants; investors or funding partners when you direct or authorise sharing; professional advisers; VentureMate group entities; and public authorities where legally permitted or required. We seek to share only what is needed for the relevant purpose.',
    ],
  },
  {
    id: 'rights',
    number: '06',
    title: 'Your privacy rights and choices',
    paragraphs: [
      'Subject to your location and applicable law, you may have the right to be informed, access and correct information, request deletion or restriction, object to certain processing, request data portability, withdraw consent, and exercise rights related to automated decisions and AI-assisted services.',
      'You can manage eligible business information, team access, sharing choices, communication preferences, and cookie settings through available account controls. To make a request, contact privacy@venturemate.net or support@venturemate.net. We may verify your identity and may retain information where law, security, disputes, audits, or legal claims require it. We aim to respond within applicable legal timeframes.',
    ],
  },
  {
    id: 'cookies',
    number: '07',
    title: 'Cookies and similar technologies',
    paragraphs: [
      'We may use strictly necessary cookies for authentication, sessions, fraud prevention, security, and load balancing; functional cookies for preferences; analytics cookies to understand feature usage and improve navigation; performance cookies for diagnostics; and marketing cookies to measure campaigns and referrals.',
      'Where required by law, optional analytics cookies are used only with consent. Manage choices in VentureMate cookie settings where available, or through your browser, device, or operating system controls. Disabling cookies may affect some features. We do not permit marketing cookies to disclose identifiable personal information to unrelated third parties without an appropriate legal basis.',
    ],
  },
  {
    id: 'transfers',
    number: '08',
    title: 'International transfers',
    paragraphs: [
      'VentureMate may use globally distributed cloud infrastructure, which can involve processing information in other countries. Where information crosses national borders, VentureMate will implement safeguards consistent with applicable data protection laws. These may include contractual protections, recognised transfer mechanisms, adequacy decisions, technical safeguards, and organisational controls.',
    ],
  },
  {
    id: 'retention',
    number: '09',
    title: 'How long information is kept',
    paragraphs: [
      'Information is retained only for as long as reasonably necessary to provide the services, comply with legal obligations, resolve disputes, enforce contractual rights, maintain business continuity, and protect the platform’s security and integrity.',
      'Retention periods are governed by VentureMate’s Data Governance Policy, applicable legal requirements, and legitimate business needs. When a retention period ends, information will be securely deleted, anonymised, or otherwise disposed of in accordance with applicable law.',
    ],
  },
  {
    id: 'security',
    number: '10',
    title: 'Security and incidents',
    paragraphs: [
      'VentureMate uses reasonable technical, organisational, and administrative safeguards. Depending on the service, these may include encryption in transit and at rest where appropriate, access controls, multi-factor authentication, network security, vulnerability management, logging and monitoring, incident response, backups, secure development, and security assessments.',
      'No information system can be guaranteed completely secure. If VentureMate becomes aware of an incident affecting information processed through its services, it will respond under its incident response procedures and applicable legal obligations. Where required by law, affected users and competent authorities will be notified within applicable timeframes.',
    ],
  },
  {
    id: 'your-part',
    number: '11',
    title: 'Your part',
    paragraphs: [
      'You are responsible for ensuring that personal information you submit through the services is collected and provided lawfully. You are also responsible for choosing what confidential information to upload and managing access for people authorised within your organisation.',
      'Take reasonable steps to protect your accounts, devices, and information: use strong credentials, enable multi-factor authentication where available, keep devices and software updated, protect confidential information, avoid sharing credentials with unauthorised people, and promptly report suspected security incidents.',
    ],
  },
  {
    id: 'children',
    number: '12',
    title: 'Children and third-party services',
    paragraphs: [
      'VentureMate is intended for entrepreneurs, professionals, organisations, and people legally able to enter binding agreements. It is not directed to children below the age at which they may independently consent under applicable law. If we learn that information was collected from a child without a required legal basis or consent, we will take reasonable steps to review it, restrict processing, and delete it where appropriate.',
      'Third-party integrations and linked services operate under their own privacy practices. Review their notices before sharing information with them.',
    ],
  },
  {
    id: 'changes-contact',
    number: '13',
    title: 'Changes and contact',
    paragraphs: [
      'We may update this policy as laws, services, and processing change. For material changes, we will provide appropriate notice through the platform, email, website, or another reasonable channel. The effective date will be stated in the updated version.',
      'Privacy Office, VentureMate · privacy@venturemate.net · General support: support@venturemate.net · venturemate.net. Postal address: to be inserted when VentureMate’s registered office is established. The supplied policy lists Version 1.0 and leaves the effective date and last-reviewed date to be assigned upon formal adoption.',
    ],
  },
];

export function PrivacyPolicy() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 5, md: 9 },
        color: 'var(--vm-text-primary)',
        background: 'radial-gradient(ellipse at 12% 0%, rgba(16,185,129,.12), transparent 34%), var(--vm-bg-primary)',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 960, mx: 'auto' }}>
          <Box sx={{ mb: { xs: 4, md: 6 } }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'var(--vm-primary-300)', mb: 2 }}>
              <LockKeyhole size={16} aria-hidden="true" />
              <Typography component="span" sx={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>
                VentureMate · Privacy
              </Typography>
            </Box>
            <Typography component="h1" sx={{ fontSize: { xs: 36, md: 54 }, lineHeight: 1.08, fontWeight: 750, letterSpacing: '-.04em', mb: 2 }}>
              Privacy Policy
            </Typography>
            <Typography sx={{ maxWidth: 690, color: 'var(--vm-text-secondary)', fontSize: { xs: 15, md: 17 }, lineHeight: 1.8 }}>
              How VentureMate handles information across its services, AI features, integrations, and marketplace.
            </Typography>
            <Typography sx={{ mt: 2, fontSize: 13, color: 'var(--vm-text-muted)' }}>
              Read together with the VentureMate Master Terms of Service and the applicable governance policies.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '220px minmax(0, 1fr)' },
              gap: { xs: 3, md: 7 },
              alignItems: 'start',
            }}
          >
            <Box
              component="nav"
              aria-label="Privacy policy sections"
              sx={{
                position: { md: 'sticky' },
                top: 24,
                p: 2,
                border: '1px solid var(--vm-border-subtle)',
                borderRadius: 3,
                backgroundColor: 'rgba(10,31,22,.74)',
              }}
            >
              <Typography sx={{ px: 1, pb: 1.25, color: 'var(--vm-text-muted)', fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>
                In this policy
              </Typography>
              <Box sx={{ display: 'grid', gap: 0.25 }}>
                {sections.map((section) => (
                  <Link
                    key={section.id}
                    href={`#${section.id}`}
                    underline="none"
                    sx={{
                      display: 'flex',
                      gap: 1,
                      alignItems: 'flex-start',
                      minWidth: 0,
                      px: 1,
                      py: 0.8,
                      borderRadius: 1.5,
                      color: 'var(--vm-text-secondary)',
                      fontSize: 13,
                      lineHeight: 1.45,
                      overflowWrap: 'anywhere',
                      '&:hover': { color: 'var(--vm-primary-200)', backgroundColor: 'rgba(16,185,129,.08)' },
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        flex: '0 0 2ch',
                        whiteSpace: 'nowrap',
                        color: 'var(--vm-primary-400)',
                        fontSize: 10,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {section.number}
                    </Box>
                    <Box component="span" sx={{ minWidth: 0 }}>{section.title}</Box>
                  </Link>
                ))}
              </Box>
            </Box>

            <Box component="main" sx={{ minWidth: 0 }}>
              {sections.map((section) => (
                <Box
                  component="section"
                  id={section.id}
                  key={section.id}
                  sx={{
                    scrollMarginTop: 24,
                    py: { xs: 2.5, md: 3.25 },
                    borderTop: '1px solid var(--vm-border-subtle)',
                    '&:first-of-type': { borderTop: 0, pt: 0 },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 1.4 }}>
                    <Typography sx={{ color: 'var(--vm-primary-400)', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', fontVariantNumeric: 'tabular-nums' }}>
                      {section.number}
                    </Typography>
                    <Typography component="h2" sx={{ fontSize: { xs: 19, md: 21 }, lineHeight: 1.3, fontWeight: 700, letterSpacing: '-.015em' }}>
                      {section.title}
                    </Typography>
                  </Box>
                  <Box sx={{ pl: { xs: 0, sm: 4 }, display: 'grid', gap: 1.2 }}>
                    {section.paragraphs.map((paragraph) => (
                      <Typography key={paragraph} sx={{ color: 'var(--vm-text-secondary)', fontSize: 14, lineHeight: 1.85 }}>
                        {paragraph}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              ))}

              <Box sx={{ mt: 2, pt: 2.5, borderTop: '1px solid var(--vm-border-subtle)' }}>
                <Link href="/termsofservice" underline="none" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'var(--vm-primary-300)', fontSize: 13, fontWeight: 600, '&:hover': { color: 'var(--vm-primary-200)' } }}>
                  Read the Master Terms of Service <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
