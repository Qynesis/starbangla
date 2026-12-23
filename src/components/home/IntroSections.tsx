import { Link } from 'react-router'
import { site } from '../../data/site'
import { photoImage } from '../../lib/assets'
import { paths } from '../../lib/paths'
import { Picture } from '../Picture'
import { Reveal } from '../Reveal'
import { SplitHeading } from '../SplitHeading'

const introFacts = [
  { label: 'Established', value: site.started },
  { label: 'Office', value: site.address },
  { label: 'We serve', value: 'Small, medium and large businesses' },
]

export function IntroSection() {
  return (
    <section id="intro" className="section">
      <div className="wrap columns">
        <div>
          <SplitHeading>Wholesale trading, made simple online</SplitHeading>
          <Reveal as="p" className="lead mute" order={1} style={{ margin: '22px 0 28px' }}>
            We are a website-based wholesale company in Bangladesh. We work directly with
            manufacturers and trusted suppliers, which cuts out the middlemen and keeps costs down
            for businesses of every size.
          </Reveal>
          <dl className="specs">
            {introFacts.map(({ label, value }, index) => (
              <Reveal key={label} order={index}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal as="figure" order={1} from={{ rotate: '5deg', y: '110px' }}>
          <Picture
            src={photoImage('o2')}
            alt="Star Bangla Trading staff in a meeting around an office table"
          />
          <Picture src={photoImage('a1')} alt="Mosha Finish cartons stacked for loading" />
        </Reveal>
      </div>
    </section>
  )
}

const values = [
  {
    title: 'Trust',
    text: 'A transparent supply chain and relationships built to last.',
    background: 'var(--deep)',
    color: '#fff',
  },
  {
    title: 'Quality',
    text: 'High-quality products at fair, competitive wholesale prices.',
    background: 'var(--orange)',
    color: '#08261a',
  },
  {
    title: 'Technology',
    text: 'One digital platform that saves businesses time and cost.',
    background: 'var(--lime)',
    color: '#08261a',
  },
]

export function ValuesSection() {
  return (
    <section className="values" aria-label="Our values">
      {values.map(({ title, text, background, color }) => (
        <div key={title} style={{ background, color }}>
          <SplitHeading>{title}</SplitHeading>
          <Reveal as="p" className="lead" order={1}>
            {text}
          </Reveal>
        </div>
      ))}
    </section>
  )
}

const statements = [
  {
    title: 'Our mission',
    text: 'Build a strong, lasting wholesale network, in Bangladesh and abroad.',
    link: 'Read our mission',
    path: paths.aboutSection('our-mission'),
  },
  {
    title: 'Our vision',
    text: 'Lead online wholesale in Bangladesh, then become a trusted name across South Asia.',
    link: 'Read our vision',
    path: paths.aboutSection('our-vision'),
  },
]

export function MissionSection() {
  return (
    <section className="section">
      <div className="wrap columns">
        {statements.map(({ title, text, link, path }) => (
          <div key={title}>
            <SplitHeading>{title}</SplitHeading>
            <Reveal as="p" className="statement" order={1} style={{ margin: '18px 0 12px' }}>
              {text}
            </Reveal>
            <Link className="text-link" to={path}>
              {link}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
