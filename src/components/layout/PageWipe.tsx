import { useImperativeHandle, useRef } from 'react'
import type { Ref } from 'react'
import { whenFinished } from '../../lib/animate'

export interface PageWipeHandle {
  /** Sweeps two circles across the screen and calls `onCovered` once the page is hidden behind them. */
  play: (onCovered: () => void) => void
}

const easing = 'cubic-bezier(.65,0,.2,1)'
const duration = 950
const sweep: Keyframe[] = [
  { transform: 'translate(150vmax,60vmax)' },
  { transform: 'translate(0,0)', offset: 0.45 },
  { transform: 'translate(0,0)', offset: 0.55 },
  { transform: 'translate(-150vmax,60vmax)' },
]
const logoFade: Keyframe[] = [
  { opacity: 0, scale: 0.8 },
  { opacity: 1, scale: 1, offset: 0.45 },
  { opacity: 1, offset: 0.56 },
  { opacity: 0, scale: 1.05, offset: 0.72 },
  { opacity: 0 },
]

export function PageWipe({ ref }: { ref: Ref<PageWipeHandle> }) {
  const root = useRef<HTMLDivElement>(null)
  const orange = useRef<HTMLElement>(null)
  const green = useRef<HTMLElement>(null)
  const logo = useRef<SVGSVGElement>(null)
  const run = useRef(0)
  const timer = useRef<number>(undefined)

  useImperativeHandle(ref, () => ({
    play: (onCovered) => {
      const wipe = root.current
      if (!wipe || !orange.current || !green.current || !logo.current) {
        onCovered()
        return
      }
      // A newer click replaces the wipe that is still running.
      const thisRun = ++run.current
      window.clearTimeout(timer.current)
      for (const animation of wipe.getAnimations({ subtree: true })) animation.cancel()

      wipe.style.visibility = 'visible'
      orange.current.animate(sweep, { duration, easing })
      const last = green.current.animate(sweep, { duration, delay: 60, easing })
      logo.current.animate(logoFade, { duration })
      timer.current = window.setTimeout(onCovered, 490)
      void whenFinished(last).then(() => {
        if (thisRun === run.current) wipe.style.visibility = 'hidden'
      })
    },
  }))

  return (
    <div id="wipe" aria-hidden="true" ref={root}>
      <i ref={orange} />
      <i ref={green} />
      <svg viewBox="0 135 1445 795" ref={logo}>
        <use href="#logo" />
      </svg>
    </div>
  )
}
