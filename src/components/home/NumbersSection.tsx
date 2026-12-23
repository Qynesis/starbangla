import { useEffect, useState } from 'react'
import { companyNumbers } from '../../data/site'
import { useInViewOnce } from '../../hooks/useInViewOnce'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { clamp } from '../../lib/math'
import { Reveal } from '../Reveal'
import { SplitHeading } from '../SplitHeading'

const countTime = 1500

export function NumbersSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <SplitHeading>The company in numbers</SplitHeading>
          <Reveal as="p" className="lead mute" order={1}>
            A young company, with people on the ground from Brahmanbaria to Hatiya.
          </Reveal>
        </div>
        <dl id="numbers">
          {companyNumbers.map(({ value, label }, index) => (
            <Reveal key={label} order={index}>
              <dt>{label}</dt>
              <CountUp value={value} />
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Counts from zero to the number when it scrolls into view. */
function CountUp({ value }: { value: number }) {
  const reduced = useReducedMotion()
  const [ref, seen] = useInViewOnce<HTMLElement>()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!seen || reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const next = clamp((now - start) / countTime)
      setProgress(next)
      if (next < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, reduced])

  // Until it starts, the real number is in the page for search engines and screen readers.
  const shown = !seen || reduced ? value : Math.round(value * (1 - (1 - progress) ** 4))
  return <dd ref={ref}>{shown}</dd>
}
