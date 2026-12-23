import { Reveal } from '../components/Reveal'
import { SplitHeading } from '../components/SplitHeading'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

const goals = [
  'Quality products at competitive wholesale prices',
  'A transparent supply chain through one digital platform',
  'Support for startups and established businesses alike',
  'Long relationships built on trust and efficiency',
]

const milestones = [
  { label: site.started, value: 'Star Bangla Trading is established' },
  { label: 'Certificates', value: site.certificates },
]

/** The section ids match the About us menu in data/navigation.ts. */
export function AboutPage() {
  usePageTitle('About us')

  return (
    <>
      <section id="about-hero">
        <div className="wrap">
          <h1>About us</h1>
          <p className="lead" style={{ marginTop: 20 }}>
            {site.tagline}
          </p>
        </div>
        <svg viewBox="0 135 1445 795" aria-hidden="true">
          <g className="star-rise">
            <use href="#star" />
          </g>
          <g className="tail-wipe">
            <use href="#tail" className="about-tail" />
          </g>
        </svg>
      </section>
      <section className="section" id="introduction">
        <div className="wrap about-grid">
          <SplitHeading>Introduction</SplitHeading>
          <Reveal as="p" className="statement" order={1}>
            We started in {site.started} to make wholesale buying simple. We source from
            manufacturers and trusted suppliers, and shops of every size order from us online.
          </Reveal>
        </div>
      </section>
      <section
        className="section"
        id="our-mission"
        style={{ background: 'var(--deep)', color: '#fff' }}
      >
        <div className="wrap about-grid">
          <SplitHeading>Our Mission</SplitHeading>
          <div>
            <Reveal as="p" className="statement">
              Build a lasting wholesale network, in Bangladesh and abroad.
            </Reveal>
            <ul>
              {goals.map((goal, index) => (
                <Reveal as="li" key={goal} order={index}>
                  {goal}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section
        className="section"
        id="our-vision"
        style={{ background: 'var(--lime)', color: '#08261a' }}
      >
        <div className="wrap about-grid">
          <SplitHeading>Our Vision</SplitHeading>
          <Reveal as="p" className="statement" order={1}>
            To lead online wholesale in Bangladesh, then become a trusted name in South Asian trade
            and open foreign markets to Bangladeshi products.
          </Reveal>
        </div>
      </section>
      <section className="section" id="key-milestones">
        <div className="wrap about-grid">
          <SplitHeading>Key Milestones</SplitHeading>
          <dl className="specs">
            {milestones.map(({ label, value }, index) => (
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
