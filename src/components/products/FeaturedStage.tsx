import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { categoryName } from '../../data/categories'
import { featuredProducts } from '../../data/products'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { whenFinished } from '../../lib/animate'
import { productImage } from '../../lib/assets'
import { paths } from '../../lib/paths'
import { Icon, StarMark } from '../Icon'
import { Picture } from '../Picture'

const slideTime = 6500
const tick = 130

/** The large product showcase. A new colour spreads from the chosen thumbnail as the packs swap. */
export function FeaturedStage() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  /** The product that is on its way out, while the change is animating. */
  const [leaving, setLeaving] = useState<number>()
  const [stopped, setStopped] = useState(false)
  const [held, setHeld] = useState(false)
  const stage = useRef<HTMLElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLImageElement>(null)
  const leavingPhoto = useRef<HTMLImageElement>(null)
  const picker = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLElement | null)[]>([])
  const elapsed = useRef(0)
  const playing = !stopped && !reduced

  const show = (next: number) => {
    if (next === index) return
    elapsed.current = 0
    setLeaving(reduced ? undefined : index)
    setIndex(next)
  }

  useLayoutEffect(() => {
    const button = picker.current?.children[index]
    if (leaving === undefined || !stage.current || !button) return
    const area = stage.current.getBoundingClientRect()
    const from = button.getBoundingClientRect()
    const centre = `${from.left - area.left + from.width / 2}px ${from.top - area.top + from.height / 2}px`

    const spread = backdrop.current?.animate(
      [{ clipPath: `circle(0 at ${centre})` }, { clipPath: `circle(150vmax at ${centre})` }],
      { duration: 900, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' },
    )
    const exit = leavingPhoto.current?.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: 'translateX(-46%) rotateY(50deg) rotate(-14deg) scale(.6)', opacity: 0 },
      ],
      { duration: 460, easing: 'ease-in', fill: 'forwards' },
    )
    // Not cancelled below: the new pack may still be landing when the old one has gone.
    photo.current?.animate(
      [
        { transform: 'translateY(-130%) rotate(16deg) scale(.8)' },
        { transform: 'translateY(3%) rotate(-3deg)', offset: 0.68 },
        { transform: 'none' },
      ],
      { duration: 920, delay: 170, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.3,1)' },
    )
    if (spread) {
      void whenFinished(spread).then((finished) => {
        if (finished) setLeaving(undefined)
      })
    }
    return () => {
      spread?.cancel()
      exit?.cancel()
    }
  }, [index, leaving])

  // Keep the chosen thumbnail in the middle of the row on phones.
  useEffect(() => {
    const row = picker.current
    const button = row?.children[index]
    if (!row || !(button instanceof HTMLElement)) return
    row.scrollTo({ left: button.offsetLeft - row.clientWidth / 2 + 30 })
  }, [index])

  const advance = useEffectEvent(() => {
    if (held || document.hidden || window.scrollY > window.innerHeight * 0.6) return
    elapsed.current += tick
    const bar = bars.current[index]
    if (bar) bar.style.transform = `scaleX(${Math.min(1, elapsed.current / slideTime)})`
    if (elapsed.current >= slideTime) show((index + 1) % featuredProducts.length)
  })
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => advance(), tick)
    return () => window.clearInterval(timer)
  }, [playing])

  // Empty the bars of the products that aren't showing.
  useEffect(() => {
    bars.current.forEach((bar, position) => {
      if (bar && position !== index) bar.style.transform = 'scaleX(0)'
    })
  }, [index])

  const onPointerMove = (event: PointerEvent) => {
    if (reduced || event.pointerType !== 'mouse' || !photo.current) return
    const x = event.clientX / window.innerWidth - 0.5
    const y = event.clientY / window.innerHeight - 0.5
    photo.current.style.transition = 'transform .4s ease-out'
    photo.current.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 14}deg)`
    setHeld(
      event.target instanceof Element &&
        event.target.closest('#stage-info, #stage-picker') !== null,
    )
  }

  const product = featuredProducts[index]
  if (!product) return null
  const previous = leaving === undefined ? undefined : featuredProducts[leaving]

  return (
    <section
      id="stage"
      aria-label="Featured products"
      ref={stage}
      style={{
        '--stage-bg': product.colour,
        '--stage-ink': product.ink,
        background: (previous ?? product).colour,
      }}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        setHeld(false)
        if (photo.current) photo.current.style.transform = ''
      }}
    >
      {previous && (
        <div className="backdrop" ref={backdrop} style={{ background: product.colour }} />
      )}
      <StarMark
        className="stage-star"
        style={{ transform: `rotate(${((index % 3) - 1) * 5}deg)` }}
      />
      <div className="wrap">
        <div className="stage-text">
          <h1>Our products</h1>
          <div id="stage-info">
            <h2>
              {product.name}
              {product.banglaName && (
                <>
                  {' '}
                  <span lang="bn" style={{ fontWeight: 500 }}>
                    {product.banglaName}
                  </span>
                </>
              )}
            </h2>
            <p>{product.summary}</p>
            <div className="row">
              <Link className="btn solid" to={paths.product(product.id)}>
                View product
              </Link>
              <Link className="btn outline" to={paths.productGroup(product.category)}>
                More {categoryName(product.category).toLowerCase()} products
              </Link>
            </div>
          </div>
        </div>
        <div id="stage-photo">
          {previous && (
            <Picture
              key={previous.id}
              ref={leavingPhoto}
              src={productImage(previous.photos[0])}
              alt=""
            />
          )}
          <Picture
            key={product.id}
            ref={photo}
            src={productImage(product.photos[0])}
            alt={product.name}
          />
        </div>
      </div>
      <div id="stage-picker" role="group" aria-label="Choose a featured product" ref={picker}>
        {featuredProducts.map((option, position) => (
          <button
            type="button"
            key={option.id}
            aria-label={option.name}
            aria-pressed={position === index}
            onClick={() => {
              setStopped(true)
              show(position)
            }}
          >
            <Picture src={productImage(option.photos[0])} alt="" />
            <i
              ref={(bar) => {
                bars.current[position] = bar
              }}
            />
          </button>
        ))}
        {!reduced && (
          <button
            type="button"
            id="stage-play"
            aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'}
            onClick={() => setStopped(playing)}
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
        )}
      </div>
    </section>
  )
}
