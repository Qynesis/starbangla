import { PageHead } from '../components/PageHead'
import { Reveal } from '../components/Reveal'
import { SplitHeading } from '../components/SplitHeading'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import { whatsAppLink } from '../lib/contact'

const facts = [
  { label: 'Started', value: site.started },
  { label: 'Own brands', value: 'Mosha Finish mosquito coils and Hero detergent' },
  { label: 'Other brands', value: 'Cosmetics, electronics, food and engine oil' },
  { label: 'Model', value: 'Website-based wholesale' },
  { label: 'Terms', value: 'Shared on request' },
]

export function InvestorPage() {
  usePageTitle('Investor')

  return (
    <>
      <PageHead title="Join us as an investor" background="var(--lime)" ink="#08261a">
        We are building an online wholesale network in Bangladesh, with the aim of trading across
        South Asia.
      </PageHead>
      <section className="section">
        <div className="wrap columns">
          <div>
            <SplitHeading>What the business does</SplitHeading>
            <p className="lead mute" style={{ margin: '18px 0 26px' }}>
              We buy directly from manufacturers and trusted suppliers, and shops order online from
              one place. Small, medium and large businesses all buy from us.
            </p>
            <a
              className="btn orange"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsAppLink(
                'Hello, I would like to know more about investing in Star Bangla Trading.',
              )}
            >
              Ask about investing on WhatsApp
            </a>
          </div>
          <dl className="specs">
            {facts.map(({ label, value }, index) => (
              <Reveal key={label} order={index}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
