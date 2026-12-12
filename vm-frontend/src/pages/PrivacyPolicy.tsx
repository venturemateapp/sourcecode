import { Box, Container, Link, Typography } from '@mui/material';
import { ArrowUpRight, LockKeyhole } from 'lucide-react';

const sections = [
  {
    id: 'overview',
    number: '01',
    title: 'Overview',
    paragraphs: [
      'VentureMate is committed to protecting the privacy, confidentiality, integrity, and security of information entrusted to its services. This page summarizes the privacy and data principles in Part VIII of the VentureMate Master Terms of Service.',
      'This summary should be read with VentureMate’s Data Governance Policy, Information Security Policy, AI Governance Policy, and other applicable policies. Applicable data protection laws and lawful user instructions also apply.',
    ],
  },
  {
    id: 'information',
    number: '02',
    title: 'Information handled',
    paragraphs: [
      'Depending on the services you use, VentureMate may process personal information, account and authentication information, business information, and User Content you submit. User Content can include information, documents, datasets, prompts, instructions, uploaded materials, and AI-generated outputs.',
      'The information processed depends on the features you use. The Master Terms describe these categories at a high level; applicable privacy and data governance documents provide further detail.',
    ],
  },
  {
    id: 'use',
    number: '03',
    title: 'How information is used',
    paragraphs: [
      'VentureMate processes information as needed to provide requested services, authenticate users, secure accounts, operate the platform, deliver AI-assisted features, facilitate authorised collaboration, perform backups and disaster recovery, and improve service quality where permitted by law.',
      'Information may also be used to meet legal and regulatory obligations and to investigate fraud, abuse, or security incidents.',
    ],
  },
  {
    id: 'ai',
    number: '04',
    title: 'AI features',
    paragraphs: [
      'When you use AI features, VentureMate may process your prompts, instructions, uploaded materials, and the resulting outputs to provide that functionality. This processing follows the Terms, the Privacy Policy, the Data Governance Policy, the AI Governance Policy, and applicable law.',
      'Where controls or opt-out mechanisms are provided for AI model improvement, VentureMate will honour those selections in accordance with applicable legal requirements. Appropriate technical and organisational measures are used to protect confidential and personal information involved in AI development and improvement.',
    ],
  },
  {
    id: 'sharing',
    number: '05',
    title: 'When information is shared',
    paragraphs: [
      'Information may be shared when needed to provide requested services, enable authorised integrations, process payments, support marketplace transactions, meet legal obligations, protect users or the public, investigate fraud or security incidents, or respond to lawful requests from competent authorities.',
      'When information is shared with service providers, processors, or partners, VentureMate will seek to put appropriate contractual, technical, and organisational safeguards in place. VentureMate does not sell User Content or confidential business information to third parties.',
    ],
  },
  {
    id: 'transfers',
    number: '06',
    title: 'International transfers',
    paragraphs: [
      'VentureMate may use globally distributed cloud infrastructure, which can involve processing information in other countries. Where information crosses national borders, VentureMate will implement safeguards consistent with applicable data protection laws. These may include contractual protections, recognised transfer mechanisms, adequacy decisions, technical safeguards, and organisational controls.',
    ],
  },
  {
    id: 'retention',
    number: '07',
    title: 'How long information is kept',
    paragraphs: [
      'Information is retained only for as long as reasonably necessary to provide the services, comply with legal obligations, resolve disputes, enforce contractual rights, maintain business continuity, and protect the platform’s security and integrity.',
      'Retention periods are governed by VentureMate’s Data Governance Policy, applicable legal requirements, and legitimate business needs. When a retention period ends, information will be securely deleted, anonymised, or otherwise disposed of in accordance with applicable law.',
    ],
  },
  {
    id: 'security',
    number: '08',
    title: 'Security and incidents',
    paragraphs: [
      'VentureMate uses reasonable technical, organisational, and administrative safeguards. Depending on the service, these may include encryption in transit and at rest where appropriate, access controls, multi-factor authentication, network security, vulnerability management, logging and monitoring, incident response, backups, secure development, and security assessments.',
      'No information system can be guaranteed completely secure. If VentureMate becomes aware of an incident affecting information processed through its services, it will respond under its incident response procedures and applicable legal obligations. Where required by law, affected users and competent authorities will be notified within applicable timeframes.',
    ],
  },
  {
    id: 'your-part',
    number: '09',
    title: 'Your part',
    paragraphs: [
      'You are responsible for ensuring that personal information you submit through the services is collected and provided lawfully. You are also responsible for choosing what confidential information to upload and managing access for people authorised within your organisation.',
      'Take reasonable steps to protect your accounts, devices, and information: use strong credentials, enable multi-factor authentication where available, keep devices and software updated, protect confidential information, avoid sharing credentials with unauthorised people, and promptly report suspected security incidents.',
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
              Privacy, made clear.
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
