import { useRef } from 'react'
import { Link } from 'react-router'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import { photoImage } from '../../lib/assets'
import { clamp } from '../../lib/math'
import { paths } from '../../lib/paths'
import { Picture } from '../Picture'
import { Reveal } from '../Reveal'
import { SplitHeading } from '../SplitHeading'

interface Service {
  title: string
  text: string
  points: readonly string[]
  link?: { name: string; path: string }
  photo: string
  alt: string
  background: string
  color: string
}

const services: readonly Service[] = [
  {
    title: 'Buy at the source',
    text: 'We deal directly with manufacturers and trusted suppliers.',
    points: [
      'No middlemen adding cost',
      'Fair, competitive wholesale prices',
      'A supply chain you can see',
    ],
    photo: 'a1',
    alt: 'Mosha Finish cartons stacked for loading',
    background: 'light-dark(#053b28,#0f5139)',
    color: '#fff',
  },
  {
    title: 'Find what you need',
    text: 'Tell us the item, size and quantity. Our sales team checks price and supply.',
    points: ['Reply within 72 hours', 'Items we do not list are welcome'],
    link: { name: 'Request a product search', path: paths.searchingReturn },
    photo: 'm3',
    alt: 'Showing a catalogue to shop owners',
    background: 'var(--orange)',
    color: '#08261a',
  },
  {
    title: 'Visit in person',
    text: 'Our area managers meet shop owners and dealers where they work.',
    points: [
      'Regional, area and territory managers',
      'Regular contact with dealers',
      'Support for new and established shops',
    ],
    photo: 'm2',
    alt: 'Visiting shop owners with Mosha Finish Gold',
    background: 'var(--lime)',
    color: '#08261a',
  },
  {
    title: 'Put mistakes right',
    text: 'If something arrives damaged or wrong, send us the invoice number and photos.',
    points: ['Damaged or wrong items', 'Wrong size, colour or design'],
    link: { name: 'Start a return', path: paths.searchingReturn },
    photo: 'o3',
    alt: 'Team working together in the office',
    background: 'var(--green)',
    color: '#04170f',
  },
]

/** Cards that stack on top of each other. A card shrinks a little as the next one covers it. */
export function ServicesSection() {
  const reduced = useReducedMotion()
  const list = useRef<HTMLDivElement>(null)

  useScrollFrame(() => {
    const cards = [...(list.current?.querySelectorAll<HTMLElement>('article') ?? [])]
    // Read every size first, then write, so the browser lays the page out once per frame.
    const tops = cards.map((card) => card.getBoundingClientRect().top)
    const heights = cards.map((card) => card.offsetHeight)
    const viewHeight = window.innerHeight
    if (tops.length === 0 || tops[0] >= viewHeight) return

    cards.forEach((card, index) => {
      const nextTop = tops[index + 1]
      const covered =
        nextTop === undefined ? 0 : clamp(1 - (nextTop - tops[index]) / heights[index])
      card.style.transform = covered > 0 ? `scale(${1 - covered * 0.06})` : ''
      const photo = card.querySelector('img')
      if (photo) {
        const entered = clamp((viewHeight - tops[index]) / viewHeight)
        photo.style.transform = `scale(${1.18 - entered * 0.18})`
      }
    })
  }, !reduced)

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <SplitHeading>What we do for a business</SplitHeading>
          <Reveal as="p" className="lead mute" order={1}>
            From finding the goods to fixing a wrong delivery, one team handles it.
          </Reveal>
        </div>
        <div id="services" ref={list}>
          {services.map(({ title, text, points, link, photo, alt, background, color }, index) => (
            <article key={title} style={{ '--index': index, background, color }}>
              <div>
                <div>
                  <h3>{title}</h3>
                  <p className="lead">{text}</p>
                </div>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                  {link && (
                    <li>
                      <Link
                        to={link.path}
                        style={{ textDecoration: 'underline', textUnderlineOffset: 5 }}
                      >
                        {link.name}
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
              <figure>
                <Picture src={photoImage(photo)} alt={alt} />
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
