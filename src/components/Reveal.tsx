import { useState } from 'react'
import type { AnimationEvent, ComponentPropsWithoutRef, CSSProperties, ElementType } from 'react'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface RevealFrom {
  y?: string
  rotate?: string
  scale?: number
}

type RevealProps<T extends ElementType> = {
  /** The element or component to render. Defaults to a div. */
  as?: T
  /** Position among its neighbours. Later ones start a little later. */
  order?: number
  /** Seconds to wait. Overrides `order`. */
  delay?: number
  from?: RevealFrom
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'order' | 'from'>

/** Springs its content into place the first time it scrolls into view. */
export function Reveal<T extends ElementType = 'div'>({
  as,
  order = 0,
  delay = Math.min(order, 5) * 0.09,
  from,
  className,
  style,
  ...rest
}: RevealProps<T>) {
  const Tag: ElementType = as ?? 'div'
  const reduced = useReducedMotion()
  const [ref, seen] = useInViewOnce<Element>()
  const [done, setDone] = useState(false)
  const active = !reduced && !done

  const classes = [className, active && 'reveal', active && seen && 'shown']
  const motion: CSSProperties = active
    ? {
        '--delay': `${delay}s`,
        '--from-y': from?.y,
        '--from-rotate': from?.rotate,
        '--from-scale': from?.scale,
      }
    : {}

  return (
    <Tag
      {...rest}
      ref={ref}
      className={classes.filter(Boolean).join(' ') || undefined}
      style={{ ...(style as CSSProperties | undefined), ...motion }}
      onAnimationEnd={(event: AnimationEvent) => {
        if (event.target === event.currentTarget) setDone(true)
      }}
    />
  )
}
