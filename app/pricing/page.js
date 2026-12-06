import { pageMeta } from '@/lib/metadata'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import PricingGrid from '@/components/PricingGrid'
import { Cta, PageHead, SectionHead } from '@/components/ui'
import { FAQ, PLANS } from '@/data/pricing'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site'

export const metadata = pageMeta('/pricing', {
  title: 'Pricing',
  description:
    'Free to build, usage-based in production, custom for regulated and air-gapped deployments.',
})

const PRICING_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cloud, AWS, GCP, Azure, on-premises',
      publisher: { '@id': `${SITE_URL}/#organization` },
      offers: PLANS.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        description: `${plan.note}. ${plan.items.join('; ')}.`,
        url: `${SITE_URL}/pricing#plan-${plan.id}`,
        category: plan.amount === 0 ? 'free' : 'subscription',
        // Enterprise is priced per contract, so it carries no price fields.
        ...(plan.amount === null
          ? {}
          : {
              price: plan.amount,
              priceCurrency: 'USD',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: plan.amount,
                priceCurrency: 'USD',
                unitCode: 'MON',
              },
            }),
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={PRICING_JSON_LD} />
      <PageHead
        eyebrow="Pricing"
        title="Three ways to run it"
        lead="Start free. Move to your own VPC when security asks. Nothing about the SDK changes."
      />

      <section className="section">
        <div className="wrap">
          <PricingGrid />
          <p className="small body center mt-24">
            All prices in USD, billed monthly. Annual contracts available on Team and
            Enterprise.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap wrap-narrow">
          <SectionHead title="Questions people actually ask" />
          <dl className="rows" style={{ margin: 0 }}>
            {FAQ.map((item) => (
              <div key={item.q} className="rowitem" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <dt className="h4">{item.q}</dt>
                <dd className="body small" style={{ margin: 0 }}>
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
          <p className="body small mt-24">
            Something not covered?{' '}
            <Link href="/support" style={{ textDecoration: 'underline' }}>
              Ask support
            </Link>{' '}
            or email{' '}
            <a href="mailto:sales@agentshift.ai" style={{ textDecoration: 'underline' }}>
              sales@agentshift.ai
            </a>
            .
          </p>
        </div>
      </section>

      <Cta
        title="Start on the free tier"
        text="Build and evaluate an agent without talking to anyone. Upgrade when it goes to production."
      />
    </>
  )
}
