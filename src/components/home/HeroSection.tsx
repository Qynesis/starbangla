import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { site } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import { paths } from '../../lib/paths'
import { ContainerBox } from './ContainerBox'

const cargoColours = ['#f69e18', '#fff', '#01aa4d', '#ffc766', '#0c6b45', '#e4572e']
/** How many containers are stacked in each column, from bow to stern. */
const stackHeights = [3, 4, 4, 3, 2]
/** Bottom row first, because that is the order they drop in. */
const cargo = [0, 1, 2, 3]
  .flatMap((row) =>
    stackHeights.flatMap((height, column) => (row < height ? [{ row, column }] : [])),
  )
  .map(({ row, column }, index) => ({
    x: 604 + column * 102,
    y: 652 - row * 40,
    colour: cargoColours[(row * 2 + column * 5 + (row === 2 ? 1 : 0)) % cargoColours.length],
    delay: 0.5 + index * 0.07,
  }))

const Cargo = () =>
  cargo.map(({ x, y, colour, delay }) => (
    <ContainerBox
      key={`${x}-${y}`}
      x={x}
      y={y}
      width={99}
      height={38}
      colour={colour}
      className="cargo-drop"
      style={{ animationDelay: `${delay}s` }}
    />
  ))

/** The harbour. Layers marked with data-depth shift with the mouse, and the scene moves on scroll. */
export function HeroSection() {
  const reduced = useReducedMotion()
  const scene = useRef<SVGSVGElement>(null)
  const text = useRef<HTMLDivElement>(null)

  useScrollFrame(() => {
    const y = window.scrollY
    const height = window.innerHeight
    if (!scene.current || !text.current || y > height * 1.1) return
    text.current.style.transform = `translateY(${y * 0.42}px)`
    text.current.style.opacity = String(Math.max(0, 1 - y / (height * 0.62)))
    scene.current.style.transform = `translateY(${y * 0.16}px) scale(${1 + (y / height) * 0.07})`
  }, !reduced)

  const onPointerMove = (event: PointerEvent) => {
    if (reduced || event.pointerType !== 'mouse') return
    const x = event.clientX / window.innerWidth - 0.5
    const y = event.clientY / window.innerHeight - 0.5
    for (const layer of scene.current?.querySelectorAll<SVGGElement>('[data-depth]') ?? []) {
      const depth = Number(layer.dataset.depth)
      layer.style.transition = 'transform .5s ease-out'
      layer.style.transform = `translate(${x * depth}px,${y * depth * 0.3}px)`
    }
  }

  return (
    <section id="hero" onPointerMove={onPointerMove}>
      <svg
        ref={scene}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <g data-depth="10">
          <g className="star-rise">
            <g transform="translate(800 28) scale(.74)">
              <use href="#star" fill="var(--sun)" />
            </g>
          </g>
          <g className="tail-wipe">
            <g transform="translate(800 28) scale(.74)">
              <use href="#tail" fill="light-dark(#fff3d6,#25b765)" />
            </g>
          </g>
        </g>
        <g data-depth="16" fill="var(--far)">
          <path d="M0 640c120-40 190-96 300-84s130 46 230 40 160-66 270-58 190 58 300 50 200-70 300-60 130 40 200 44v150H0z" />
        </g>
        <g data-depth="24" fill="var(--mid)">
          <path d="M0 690h90v-60h40v-38h26v38h64v-22h70v82h70v-46h96v46h90v-30h50v-64h20v64h60v30h330v-34h60v-50h18v50h66v34h90v-60h110v26h70v34h180v70H0z" />
        </g>
        <rect y="712" width="1600" height="200" fill="light-dark(#0a7a48,#04301f)" />
        <g className="wave-line" fill="light-dark(#0b8f53,#063d28)">
          <use href="#wave" />
        </g>
        <g transform="translate(286 137) scale(.82)">
          <g className="ship-bob">
            <g data-depth="-14">
              <Cargo />
              <path
                d="M432 690h744l-62 104q-6 10-18 10H520q-14 0-22-12z"
                fill="light-dark(#053b28,#0b4d35)"
              />
              <path d="M1114 690h62l-62 104q-6 10-18 10h-60z" fill="#04301f" opacity=".45" />
              <path d="M484 772h642l-12 22q-6 10-18 10H520q-14 0-22-12z" fill="#f69e18" />
              <path d="M432 690h744l-6 10H438z" fill="#fff" opacity=".85" />
              <path d="M470 690V528h34v-26h62v26h26v162z" fill="#fff" />
              <path d="M566 528h26v162h-26z" fill="#bcd8c4" />
              <path
                d="M478 540h80v14h-80zM478 572h12v12h-12zM500 572h12v12h-12zM522 572h12v12h-12zM544 572h12v12h-12zM478 602h12v12h-12zM500 602h12v12h-12zM522 602h12v12h-12zM544 602h12v12h-12zM478 632h12v12h-12zM500 632h12v12h-12zM522 632h12v12h-12zM544 632h12v12h-12z"
                fill="#0a5a3c"
              />
              <path d="M516 502v-58h6v58z" fill="#fff" />
              <path d="m522 446 42 10-42 14z" fill="#01aa4d" />
              <circle cx="537" cy="458" r="4.500" fill="#e5342b" />
              <g transform="translate(1012 706) scale(.075)" fill="#f69e18">
                <use href="#star" />
                <use href="#tail" fill="#fff" />
              </g>
            </g>
          </g>
        </g>
        <g className="wave-line reverse" fill="light-dark(#066b40,#042a1d)">
          <use href="#wave" y="48" />
        </g>
        <g data-depth="-30" fill="light-dark(#04301f,#021b12)">
          <path d="M1210 836h420v90h-420z" />
          <path d="M1236 836V420h18v416zM1420 836V420h18v416zM1236 560h200v14h-200zM1236 700h200v10h-200zM930 404h640v18H930zM1330 404V286h14v118zM1337 288l8 8-400 112-6-5zM1337 288l-6 8 214 112 8-6zM1246 574l180 128 6-8-180-128z" />
          <g className="crane-trolley">
            <path d="M1160 420h52v12h-52z" />
            <path className="crane-cable" d="M1166 432h2v90h-2zM1204 432h2v90h-2z" />
            <g className="crane-load">
              <path d="M1130 522h112v46h-112z" fill="#fff" />
              <path
                d="M1144 530v30M1158 530v30M1172 530v30M1186 530v30M1200 530v30M1214 530v30M1228 530v30"
                stroke="#bcd8c4"
                strokeWidth="4"
              />
            </g>
          </g>
        </g>
      </svg>
      <div className="wrap" ref={text}>
        <h1 aria-label={site.name}>
          {site.name.split(' ').map((word) => (
            <span key={word}>
              <b>{word}</b>
            </span>
          ))}
        </h1>
        <p className="lead">{site.tagline}</p>
        <div className="row">
          <Link className="btn" to={paths.about}>
            About us
          </Link>
          <Link className="btn glass" to={paths.ourCompany}>
            Our company
          </Link>
        </div>
      </div>
    </section>
  )
}
