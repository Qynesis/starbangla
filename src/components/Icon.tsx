import type { CSSProperties } from 'react'

const strokes = {
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M4 8h16M4 16h16',
  previous: 'm14 6-6 6 6 6',
  next: 'm10 6 6 6-6 6',
  check: 'm5 12.5 4.5 4.5L19 7',
  plus: 'M12 5v14M5 12h14',
} as const

const solids = {
  play: 'M8 5v14l11-7z',
  pause: 'M7 5h3v14H7zM14 5h3v14h-3z',
} as const

export type IconName = keyof typeof strokes | keyof typeof solids

const isSolid = (name: IconName): name is keyof typeof solids => name in solids

export function Icon({ name }: { name: IconName }) {
  return isSolid(name) ? (
    <svg className="icon" aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}>
      <path d={solids[name]} />
    </svg>
  ) : (
    <svg className="icon" aria-hidden="true">
      <path d={strokes[name]} />
    </svg>
  )
}

export function Chevron({ large = false }: { large?: boolean }) {
  return (
    <svg
      {...(large ? { width: 16, height: 11 } : { className: 'chevron' })}
      viewBox="0 0 9 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="m1 1 3.5 3.5L8 1" />
    </svg>
  )
}

/** The star and tail of the logo, as one shape in the current fill colour. */
export function StarMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 135 1445 795" aria-hidden="true">
      <use href="#star" />
      <use href="#tail" />
    </svg>
  )
}
