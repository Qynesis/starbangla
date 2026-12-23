import { PageHead } from '../components/PageHead'
import { Reveal } from '../components/Reveal'
import { SisterCompanies } from '../components/SisterCompanies'
import { SplitHeading } from '../components/SplitHeading'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

const details = [
  { label: 'Company', value: site.name },
  { label: 'Started', value: site.started },
  { label: 'Office', value: site.address },
  { label: 'Trade licence', value: site.tradeLicence },
  { label: 'BIN and TIN', value: site.binAndTin },
]
const incomplete = details.some(({ value }) => value === '')

export function OurCompanyPage() {
  usePageTitle('Our Company')

  return (
    <>
      <PageHead title="Our Company" background="var(--orange)" ink="#08261a">
        Star Bangla Trading works alongside three sister organisations.
      </PageHead>
      <SisterCompanies label="Sister organisations" />
      <section className="section">
        <div className="wrap columns">
          <div>
            <SplitHeading>Company details</SplitHeading>
            {/* A note to the owner. It goes away once the numbers are filled in in data/site.ts. */}
            {incomplete && (
              <p className="lead mute" style={{ marginTop: 18 }}>
                Buyers check these first. Add the missing numbers before the site goes live.
              </p>
            )}
          </div>
          <dl className="specs">
            {details.map(({ label, value }, index) => (
              <Reveal key={label} order={index}>
                <dt>{label}</dt>
                <dd className={value ? undefined : 'mute'}>{value || 'To be added'}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
