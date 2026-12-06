import { PLANS } from '@/data/pricing'
import { CONTACTS, ROUTES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site'

// Built from the same data the pages render, so it cannot drift from the site.
// Reads no request or runtime data, so it is prerendered at build time.

const url = (path) => new URL(path, SITE_URL).toString()

function build() {
  const groups = [...new Set(ROUTES.map((r) => r.group))]

  const sections = groups.map((group) => {
    const links = ROUTES.filter((r) => r.group === group).map(
      (r) => `- [${r.label}](${url(r.path)}): ${r.summary}`
    )
    return `## ${group}\n\n${links.join('\n')}`
  })

  const plans = PLANS.map((plan) => {
    const price = plan.unit ? `${plan.price}${plan.unit}` : plan.price
    return `- ${plan.name} (${price}): ${plan.note}. ${plan.items.join('; ')}.`
  })

  return [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    [
      'Agentshift is infrastructure for building, evaluating and operating AI agents.',
      'It runs as multi-tenant cloud, inside a customer VPC (AWS, GCP, Azure), or on-prem and air-gapped.',
      'It is model agnostic: Anthropic, OpenAI, Google or self-hosted open models.',
      'Prices are in USD, billed monthly.',
    ].join(' '),
    ...sections,
    `## Plans\n\n${plans.join('\n')}`,
    [
      '## Contact',
      '',
      `- Sign up (free tier, no card): ${url('/#start')}`,
      `- Sales, procurement, security review: ${CONTACTS.sales}`,
      `- Product support: ${CONTACTS.support}`,
      `- Vulnerability reports: ${CONTACTS.security} (see ${url('/.well-known/security.txt')})`,
      `- General: ${CONTACTS.general}`,
    ].join('\n'),
    `## Optional\n\n- [Sitemap](${url('/sitemap.xml')}): every public URL.`,
  ].join('\n\n')
}

export function GET() {
  return new Response(`${build()}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
