/** Canonical origin, used by metadata, sitemap.xml, robots.txt and llms.txt. */
export const SITE_URL = 'https://agentshift.ai'

export const SITE_NAME = 'Agentshift'

export const SITE_TITLE = 'Agentshift — Reliable, private, self-learning AI agents'

export const SITE_DESCRIPTION =
  'The enterprise platform for building AI agents that survive production. Evaluation, private deployment and a correction loop that makes agents better every run.'

export const CONTACTS = {
  general: 'hello@agentshift.ai',
  sales: 'sales@agentshift.ai',
  support: 'support@agentshift.ai',
  security: 'security@agentshift.ai',
  careers: 'careers@agentshift.ai',
  startups: 'startups@agentshift.ai',
}

export const SOCIAL = [
  'https://www.linkedin.com/company/agentshift',
  'https://x.com/agentshift',
]

/**
 * Every public route. `label` and `summary` feed llms.txt; `group` decides
 * which section of that file the route is listed under.
 */
export const ROUTES = [
  {
    path: '/',
    priority: 1.0,
    changeFrequency: 'weekly',
    group: 'Product',
    label: 'Overview',
    summary: 'What Agentshift is, an SDK example, deployment tiers and the signup form.',
  },
  {
    path: '/platform',
    priority: 0.9,
    changeFrequency: 'monthly',
    group: 'Product',
    label: 'Platform',
    summary:
      'How agents are built, evaluated and operated: guardrails, eval gates, replayable traces, private deployment and the correction loop.',
  },
  {
    path: '/pricing',
    priority: 0.9,
    changeFrequency: 'monthly',
    group: 'Product',
    label: 'Pricing',
    summary: 'Developer, Team and Enterprise plans with limits, plus billing FAQ.',
  },
  {
    path: '/startups',
    priority: 0.6,
    changeFrequency: 'monthly',
    group: 'Product',
    label: 'Startup Program',
    summary: 'Credits, onboarding and direct support for early-stage teams, and how to apply.',
  },
  {
    path: '/support',
    priority: 0.6,
    changeFrequency: 'monthly',
    group: 'Support and security',
    label: 'Support',
    summary:
      'Support channels, first-response targets by severity, security and compliance posture, vulnerability reporting.',
  },
  {
    path: '/manifesto',
    priority: 0.7,
    changeFrequency: 'yearly',
    group: 'Company',
    label: 'Manifesto',
    summary: 'Why the company exists and the principles behind the product.',
  },
  {
    path: '/blog',
    priority: 0.7,
    changeFrequency: 'weekly',
    group: 'Company',
    label: 'Blog',
    summary: 'Engineering write-ups. No posts published yet; lists planned topics.',
  },
  {
    path: '/careers',
    priority: 0.6,
    changeFrequency: 'weekly',
    group: 'Company',
    label: 'Careers',
    summary: 'Open roles and how the team works.',
  },
  {
    path: '/terms',
    priority: 0.3,
    changeFrequency: 'yearly',
    group: 'Legal',
    label: 'Terms & Conditions',
    summary: 'Terms governing use of the website and platform.',
  },
  {
    path: '/privacy',
    priority: 0.3,
    changeFrequency: 'yearly',
    group: 'Legal',
    label: 'Privacy Policy',
    summary: 'How personal data is collected, used, stored and protected.',
  },
]
