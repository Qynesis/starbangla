import { Link } from 'react-router'
import { paths } from '../../lib/paths'
import { StarMark } from '../Icon'
import { Reveal } from '../Reveal'
import { SplitHeading } from '../SplitHeading'

export function ContactBanner() {
  return (
    <section className="cta">
      <StarMark />
      <div className="wrap">
        <SplitHeading>Talk to Star Bangla Trading</SplitHeading>
        <Reveal as="p" className="lead" order={1} style={{ fontWeight: 500 }}>
          For partnership, supply or general questions.
        </Reveal>
        <Reveal as={Link} className="btn" order={2} to={paths.contact}>
          Contact us
        </Reveal>
      </div>
    </section>
  )
}
