/**
 * `price` is the display string. `amount` is the same figure in USD per month
 * for machine-readable output (JSON-LD); null means priced per contract.
 */
export const PLANS = [
  {
    id: 'developer',
    name: 'Developer',
    price: 'Free',
    amount: 0,
    note: 'For building and evaluating',
    cta: { href: '/#start', label: 'Start free' },
    fill: '',
    items: [
      '1 workspace, up to 3 seats',
      '10,000 agent steps per month',
      'Evaluation suites and run traces',
      'Community Slack support',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    price: '$900',
    amount: 900,
    unit: '/month',
    note: 'For agents in production',
    cta: { href: '/#start', label: 'Start a trial' },
    fill: 'card-accent accent-lime',
    featured: true,
    items: [
      'Unlimited seats and workspaces',
      '500,000 agent steps included',
      'Private VPC deployment',
      'Correction loop and auto-proposed versions',
      '99.9% uptime SLA, priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    amount: null,
    note: 'For regulated and air-gapped',
    cta: { href: 'mailto:sales@agentshift.ai', label: 'Talk to us' },
    fill: '',
    items: [
      'On-prem or air-gapped deployment',
      'HIPAA with signed BAA, MSA and DPA',
      'Zero-retention mode, custom data residency',
      'Dedicated Slack channel and named engineer',
      'Security review support and custom SLAs',
    ],
  },
]

export const FAQ = [
  {
    q: 'What counts as an agent step?',
    a: 'One model call or one tool call inside a run. Evaluation runs on the Developer tier do not count against your included steps.',
  },
  {
    q: 'What happens when I go over?',
    a: 'Additional steps are billed per thousand at the rate on your order form. Nothing stops working, and you can set a hard spend cap per workspace.',
  },
  {
    q: 'Is private deployment really on the Team plan?',
    a: 'Yes. VPC deployment is not an enterprise upsell here. Air-gapped and on-prem need Enterprise because they need us.',
  },
  {
    q: 'Do you train on our data?',
    a: 'No. Customer data is never used to train shared models, on any tier. Zero-retention mode is available on Enterprise.',
  },
]
