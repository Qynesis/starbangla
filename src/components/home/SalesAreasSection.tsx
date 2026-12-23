import { useRef } from 'react'
import { salesAreas } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollFrame } from '../../hooks/useScrollFrame'

/** Place names in large type that slide past as the page scrolls. */
export function SalesAreasSection() {
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)

  useScrollFrame(() => {
    if (!section.current || !list.current) return
    const box = section.current.getBoundingClientRect()
    if (box.top >= window.innerHeight || box.bottom <= 0) return
    const passed = 1 - box.bottom / (window.innerHeight + box.height)
    list.current.style.transform = `translateX(${-passed * list.current.scrollWidth * 0.45}px)`
  }, !reduced)

  return (
    <section id="sales-areas" aria-label="Our sales areas" ref={section}>
      {/* The key drops the scroll position when the visitor switches motion off. */}
      <ul ref={list} key={reduced ? 'still' : 'moving'}>
        {salesAreas.map((area) => (
          <Area key={area} name={area} />
        ))}
        {!reduced && salesAreas.map((area) => <Area key={area} name={area} repeated />)}
      </ul>
    </section>
  )
}

function Area({ name, repeated = false }: { name: string; repeated?: boolean }) {
  return (
    <li aria-hidden={repeated || undefined}>
      {name}
      <svg viewBox="0 135 810 795" aria-hidden="true">
        <use href="#star" />
      </svg>
    </li>
  )
}
