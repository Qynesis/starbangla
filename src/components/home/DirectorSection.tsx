import { Fragment, useRef } from 'react'
import { director, displayName } from '../../data/team'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import { photoImage } from '../../lib/assets'
import { clamp } from '../../lib/math'
import { Picture } from '../Picture'
import { Reveal } from '../Reveal'

/** The managing director's words light up one by one as the visitor scrolls. */
export function DirectorSection() {
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const quote = useRef<HTMLQuoteElement>(null)
  const photo = useRef<HTMLImageElement>(null)
  const words = `“${director.quote}”`.split(' ')

  useScrollFrame(() => {
    if (!section.current || !quote.current || !photo.current) return
    const viewHeight = window.innerHeight
    const spans = [...quote.current.children].filter((child) => child instanceof HTMLElement)
    const progress =
      (viewHeight * 0.92 - quote.current.getBoundingClientRect().top) / (viewHeight * 0.5)
    spans.forEach((span, index) => {
      span.style.opacity = String(clamp(progress * (spans.length + 1) - index, 0.2, 1))
    })

    const box = section.current.getBoundingClientRect()
    if (box.top < viewHeight && box.bottom > 0) {
      const passed = (viewHeight - box.top) / (viewHeight + box.height)
      photo.current.style.objectPosition = `50% ${Math.round(60 - passed * 60)}%`
    }
  }, !reduced)

  return (
    <section id="director" ref={section}>
      <Picture
        ref={photo}
        src={photoImage(director.photo)}
        alt={`${displayName(director)}, ${director.role}`}
      />
      <div>
        <blockquote ref={quote}>
          {words.map((word, index) => (
            <Fragment key={index}>
              {index > 0 && ' '}
              <span>{word}</span>
            </Fragment>
          ))}
        </blockquote>
        <Reveal as="b" order={1}>
          {displayName(director)}
        </Reveal>
        <Reveal as="span" order={2}>
          {director.role}
        </Reveal>
      </div>
    </section>
  )
}
