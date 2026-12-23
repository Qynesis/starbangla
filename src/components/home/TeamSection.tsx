import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { Link } from 'react-router'
import { deckTeam, displayName } from '../../data/team'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { photoImage } from '../../lib/assets'
import { wrapIndex } from '../../lib/math'
import { paths } from '../../lib/paths'
import type { Person } from '../../types'
import { Icon } from '../Icon'
import { Picture } from '../Picture'
import { SplitHeading } from '../SplitHeading'

const slideTime = 4200
const swipeDistance = 40
/** Beyond this many places from the middle, a card is hidden. */
const visibleCards = 3

/** Places from the middle card, going round the shorter way. Negative is to the left. */
const offsetFrom = (index: number, active: number, count: number): number => {
  const half = Math.floor(count / 2)
  return ((index - active + count + half) % count) - half
}

interface Tilt {
  x: number
  y: number
}

const cardStyle = (offset: number, spread: boolean, tilt: Tilt | undefined): CSSProperties => {
  const distance = Math.abs(offset)
  let transform = spread
    ? `translateX(${offset * 66}%) translateY(${distance * 10}px) translateZ(${-distance * 150}px) rotateY(${-offset * 20}deg) rotate(${offset * 2.5}deg)`
    : `translateY(${distance * 5}px) rotate(${offset * 3}deg) scale(.86)`
  if (offset === 0 && tilt) {
    transform = `translateZ(40px) rotateY(${tilt.x * 30}deg) rotateX(${-tilt.y * 14}deg)`
  }
  return {
    transform,
    opacity: distance > visibleCards ? 0 : 1,
    visibility: distance > visibleCards + 1 ? 'hidden' : undefined,
    zIndex: 10 - distance,
  }
}

/** First name for the large lettering behind the cards, without the "MD." prefix. */
const shortName = (person: Person): string =>
  (person.name ?? 'Client Relations').replace(/^md\. /i, '').split(' ')[0]

export function TeamSection() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [tilt, setTilt] = useState<Tilt>()
  const deck = useRef<HTMLDivElement>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const swipeStart = useRef<number>(undefined)
  const swiped = useRef(false)
  const spread = seen || reduced
  const playing = !stopped && !reduced

  // The deck fans out the first time it is on screen.
  useEffect(() => {
    if (!deck.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setSeen(true)
      },
      { threshold: 0.35 },
    )
    observer.observe(deck.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !visible || hovered) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => wrapIndex(index + 1, deckTeam.length))
    }, slideTime)
    return () => window.clearInterval(timer)
  }, [playing, visible, hovered])

  // Keep the chosen portrait in the middle of the row, without scrolling the page.
  useEffect(() => {
    const row = thumbs.current
    const thumb = row?.children[active]
    if (!row || !(thumb instanceof HTMLElement)) return
    row.scrollTo({
      left: thumb.offsetLeft - row.offsetLeft - row.clientWidth / 2 + thumb.offsetWidth / 2,
      behavior: reduced ? 'instant' : 'smooth',
    })
  }, [active, reduced])

  /** Any choice by the visitor stops the slideshow. */
  const show = (index: number) => {
    setStopped(true)
    setTilt(undefined)
    setActive(wrapIndex(index, deckTeam.length))
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
    if (step === 0) return
    event.preventDefault()
    const next = wrapIndex(active + step, deckTeam.length)
    show(next)
    const card = deck.current?.children[next]
    if (card instanceof HTMLElement) card.focus({ preventScroll: true })
  }

  // Follow the finger on the window, because a swipe often ends outside the deck.
  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.clientX
    swiped.current = false
  }
  useEffect(() => {
    const onPointerUp = (event: globalThis.PointerEvent) => {
      if (swipeStart.current === undefined) return
      const distance = event.clientX - swipeStart.current
      swipeStart.current = undefined
      if (Math.abs(distance) <= swipeDistance) return
      swiped.current = true
      setStopped(true)
      setActive((index) => wrapIndex(index + (distance < 0 ? 1 : -1), deckTeam.length))
    }
    const onPointerCancel = () => {
      swipeStart.current = undefined
    }
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerCancel)
    return () => {
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerCancel)
    }
  }, [])

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    setHovered(true)
    if (reduced || !deck.current) return
    const box = deck.current.getBoundingClientRect()
    setTilt({
      x: event.clientX / window.innerWidth - 0.5,
      y: (event.clientY - box.top) / box.height - 0.5,
    })
  }

  const person = deckTeam[active]

  return (
    <section className="section" id="people">
      <PassingName key={active} name={shortName(person)} moving={spread && !reduced} />
      <div className="wrap section-head">
        <SplitHeading>The people behind it</SplitHeading>
        <div className="arrow-buttons">
          {!reduced && (
            <button
              type="button"
              aria-label={playing ? 'Pause the team slideshow' : 'Play the team slideshow'}
              onClick={() => setStopped(playing)}
            >
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
          )}
          <button type="button" aria-label="Previous people" onClick={() => show(active - 1)}>
            <Icon name="previous" />
          </button>
          <button type="button" aria-label="Next people" onClick={() => show(active + 1)}>
            <Icon name="next" />
          </button>
        </div>
      </div>
      <div
        id="team-deck"
        role="group"
        aria-label="Team members"
        ref={deck}
        style={tilt && { perspectiveOrigin: `${50 + tilt.x * 40}% ${50 + tilt.y * 40}%` }}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          setHovered(false)
          setTilt(undefined)
        }}
      >
        {deckTeam.map((member, index) => {
          const offset = offsetFrom(index, active, deckTeam.length)
          return (
            <button
              type="button"
              key={member.photo}
              className={offset === 0 ? 'on' : undefined}
              aria-label={displayName(member)}
              tabIndex={offset === 0 ? 0 : -1}
              style={cardStyle(offset, spread, tilt)}
              onClick={() => {
                if (!swiped.current) show(index)
              }}
            >
              <Picture src={photoImage(member.photo)} alt="" draggable={false} />
            </button>
          )
        })}
      </div>
      <div className="wrap" id="team-caption" aria-live={playing ? 'off' : 'polite'}>
        <h3>
          <FlyingWords key={active} text={displayName(person)} />
        </h3>
        {person.name && (
          <p className="mute">
            <FlyingWords key={active} text={person.role} delay={0.12} />
          </p>
        )}
        <q>
          <FlyingWords key={active} text={person.quote} delay={0.24} />
        </q>
      </div>
      <div className="wrap" id="team-thumbs" ref={thumbs}>
        {deckTeam.map((member, index) => (
          <button
            type="button"
            key={member.photo}
            aria-label={`Show ${displayName(member)}`}
            aria-pressed={index === active}
            onClick={() => show(index)}
          >
            <Picture src={photoImage(member.photo)} alt="" />
          </button>
        ))}
      </div>
      <div className="wrap" style={{ marginTop: 22, textAlign: 'center' }}>
        <Link className="text-link" to={paths.album('team')}>
          Meet the whole team
        </Link>
      </div>
    </section>
  )
}

function FlyingWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="caption-word" style={{ '--delay': `${delay + index * 0.045}s` }}>
        {word}
      </span>
    </Fragment>
  ))
}

/** The large first name that drifts past behind the cards. */
function PassingName({ name, moving }: { name: string; moving: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!moving || !ref.current) return
    const animation = ref.current.animate(
      [
        { transform: 'translateX(18vw)', opacity: 0 },
        { transform: 'translateX(3vw)', opacity: 1, offset: 0.25 },
        { transform: 'translateX(-9vw)', opacity: 1 },
      ],
      { duration: 4600, easing: 'cubic-bezier(.1,.6,.4,1)', fill: 'forwards' },
    )
    return () => animation.cancel()
  }, [moving])

  return (
    <div className="people-name" aria-hidden="true" ref={ref}>
      {name}
    </div>
  )
}
