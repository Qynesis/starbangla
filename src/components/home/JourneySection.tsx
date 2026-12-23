import { useRef, useState } from 'react'
import { deliverySteps } from '../../data/site'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import { clamp } from '../../lib/math'
import { SplitHeading } from '../SplitHeading'
import { ContainerBox } from './ContainerBox'

/** Where the orange container is at each point of the scroll: progress from 0 to 1, x and y. */
const route = [
  { at: 0, x: 420, y: 446 },
  { at: 0.2, x: 1366, y: 446 },
  { at: 0.26, x: 1366, y: 250 },
  { at: 0.33, x: 1760, y: 250 },
  { at: 0.4, x: 1760, y: 462 },
  { at: 0.66, x: 3300, y: 462 },
  { at: 0.72, x: 3300, y: 250 },
  { at: 0.79, x: 3912, y: 250 },
  { at: 0.85, x: 3912, y: 446 },
  { at: 1, x: 4700, y: 446 },
] as const

/** Where each of the four steps starts, plus the end. */
const stepStarts = [0, 0.2, 0.4, 0.66, 1] as const

const positionAt = (progress: number): { x: number; y: number } => {
  const next = Math.max(
    1,
    route.findIndex((stop) => progress <= stop.at),
  )
  const from = route[next - 1]
  const to = route[next]
  const linear = (progress - from.at) / (to.at - from.at)
  const eased = linear * linear * (3 - 2 * linear)
  return { x: from.x + (to.x - from.x) * eased, y: from.y + (to.y - from.y) * eased }
}

const move = (element: SVGGraphicsElement | null, x: number, y: number) =>
  element?.setAttribute('transform', `translate(${x} ${y})`)

/** Follows one container from warehouse to customer, by truck, crane and ship, as the page scrolls. */
export function JourneySection() {
  const section = useRef<HTMLElement>(null)
  const scene = useRef<SVGSVGElement>(null)
  const hills = useRef<SVGPathElement>(null)
  const sun = useRef<SVGGElement>(null)
  const cargo = useRef<SVGGElement>(null)
  const cables = useRef<SVGPathElement>(null)
  const ship = useRef<SVGGElement>(null)
  const firstTruck = useRef<SVGGElement>(null)
  const secondTruck = useRef<SVGGElement>(null)
  const steps = useRef<HTMLOListElement>(null)
  const drawn = useRef(false)
  const [activeStep, setActiveStep] = useState(0)

  const draw = (progress: number) => {
    const box = scene.current?.getBoundingClientRect()
    if (!box || box.height === 0) return
    const { x, y } = positionAt(progress)
    const width = Math.max(600, (640 * box.width) / box.height)
    const wide = width > 800
    const left = x - width * 0.46

    scene.current?.setAttribute('viewBox', `${left} -20 ${width} 640`)
    hills.current?.setAttribute('transform', `translate(${x * 0.45} 0)`)
    move(sun.current, left + width * (wide ? 0.56 : 0.12) - (x - 420) * 0.03, wide ? -90 : -60)
    move(cargo.current, x, y)
    move(firstTruck.current, Math.min(x, 1366), 446)
    move(secondTruck.current, progress < 0.85 ? 3912 : x, 446)

    const sailing = progress > 0.4 && progress < 0.66
    const shipX = progress < 0.4 ? 1760 : progress < 0.66 ? x : 3300
    move(ship.current, shipX, sailing ? Math.sin(x / 90) * 2 : 0)

    const lifted = (progress > 0.2 && progress < 0.4) || (progress > 0.66 && progress < 0.85)
    cables.current?.setAttribute(
      'd',
      lifted ? `M${x - 50} 150V${y - 50}M${x + 50} 150V${y - 50}M${x - 34} 154h68` : '',
    )

    steps.current?.querySelectorAll('b').forEach((bar, index) => {
      const start = stepStarts[index]
      const filled = clamp((progress - start) / (stepStarts[index + 1] - start))
      bar.style.transform = `scaleX(${filled})`
    })
    setActiveStep(stepStarts.slice(0, deliverySteps.length).findLastIndex((at) => progress >= at))
  }

  useScrollFrame(() => {
    if (!section.current) return
    const box = section.current.getBoundingClientRect()
    const onScreen = box.top < window.innerHeight && box.bottom > 0
    if (drawn.current && !onScreen) return
    drawn.current = true
    draw(clamp(-box.top / (box.height - window.innerHeight)))
  })

  return (
    <section id="journey" ref={section}>
      <div id="journey-sticky">
        <div className="wrap">
          <SplitHeading>Our delivery cycle</SplitHeading>
        </div>
        <svg id="journey-scene" ref={scene} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path
            fill="light-dark(#f3a62a,#14573f)"
            ref={hills}
            d="M-400 420q300-130 700-60t800-40 700 60 800-60 800 60 900-70 900 60 900-20v200H-400z"
          />
          <g ref={sun} fill="light-dark(#ffe3ab,#f69e18)" opacity=".85">
            <g transform="scale(.42)">
              <use href="#star" />
              <use href="#tail" />
            </g>
          </g>
          <rect x="-900" y="470" width="2380" height="400" fill="#0b4d35" />
          <rect x="3760" y="470" width="2400" height="400" fill="#0b4d35" />
          <path d="M-900 470h2380v10H-900zM3760 470h2400v10h-2400z" fill="#c9ecb5" />
          <g>
            <path d="M60 470V330l70-50v50l70-50v50l70-50v50l70-50v190z" fill="#fff" />
            <path d="M340 280v190h34V304z" fill="#c4dccb" />
            <path d="M84 360h40v32H84zM144 360h40v32h-40zM204 360h40v32h-40z" fill="#f69e18" />
            <path d="M264 390h60v80h-60z" fill="#053b28" />
            <path d="M96 300V200h22v84z" fill="#fff" />
          </g>
          <Tree x={-40} scale={1.2} />
          <Tree x={520} scale={1.1} />
          <Tree x={640} scale={0.8} />
          <Tree x={880} scale={1.3} />
          <Tree x={1010} scale={0.9} />
          <ContainerBox x={1100} y={424} width={110} height={46} colour="#fff" />
          <ContainerBox x={1080} y={378} width={110} height={46} colour="#01aa4d" />
          <g>
            <path d="M2560 500l14-190h32l14 190z" fill="#fff" />
            <path d="M2571 350h38l3 40h-44zM2565 430h50l3 40h-56z" fill="#e4572e" />
            <path d="M2568 286h44v26h-44z" fill="#ffd27a" />
            <path d="M2562 286h56l-28-26z" fill="#053b28" />
            <path d="M2500 520q90-50 180 0z" fill="#0c6b45" />
          </g>
          <g>
            <path d="M4560 470V300l220-70 220 70v170z" fill="#fff" />
            <path d="M4780 230l220 70v170h-90V320z" fill="#c4dccb" />
            <path
              d="M4620 350h90v120h-90zM4730 350h90v120h-90zM4840 350h90v120h-90z"
              fill="#053b28"
            />
            <g transform="translate(4742 252) scale(.052)">
              <use href="#star" fill="#f69e18" />
              <use href="#tail" fill="#01aa4d" />
            </g>
          </g>
          <Skyline />
          <Crane left={1270} right={1450} from={1180} to={1960} />
          <Crane left={3800} right={4010} from={3060} to={4110} />
          <g ref={ship}>
            <path d="M-240 462H440l-46 84h-600q-14 0-20-14z" fill="#053b28" />
            <path d="M-228 524h634l-12 22h-600q-14 0-20-14z" fill="#f69e18" />
            <path d="M-215 462V360h74v102zM-206 344h52v16h-52z" fill="#fff" />
            <path d="M-206 372h54v12h-54z" fill="#0a5a3c" />
            <ContainerBox x={-120} y={416} width={55} height={46} colour="#fff" />
            <ContainerBox x={66} y={416} width={110} height={46} colour="#01aa4d" />
            <ContainerBox x={180} y={416} width={110} height={46} colour="#fff" />
            <ContainerBox x={66} y={370} width={110} height={46} colour="#ffc766" />
            <ContainerBox x={294} y={416} width={80} height={46} colour="#e4572e" />
          </g>
          <g>
            <path fill="#0a8a50" d={`M1480 520q30-14 60 0${'t60 0'.repeat(37)}V900H1480z`} />
            <path fill="#077042" d={`M1480 560q40-14 80 0${'t80 0'.repeat(27)}l40 0V900H1480z`} />
          </g>
          <g ref={firstTruck}>
            <Truck />
          </g>
          <g ref={secondTruck}>
            <Truck />
          </g>
          <path ref={cables} stroke="#04301f" strokeWidth="3" />
          <g ref={cargo}>
            <ContainerBox x={-62} y={-50} width={126} height={50} colour="#f69e18" />
            <g transform="translate(-24 -44) scale(.036)" fill="#fff">
              <use href="#star" />
              <use href="#tail" />
            </g>
          </g>
        </svg>
        <div id="journey-steps">
          <div className="wrap">
            <ol ref={steps}>
              {deliverySteps.map(({ title, text }, index) => (
                <li key={title} className={index === activeStep ? 'on' : undefined}>
                  <i>
                    <b />
                  </i>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tree({ x, scale }: { x: number; scale: number }) {
  return (
    <g transform={`translate(${x} 470) scale(${scale})`}>
      <path d="M-4 0q6-50 0-96h9q5 50 1 96z" fill="#5a3a12" />
      <path
        d="M0-94q-44-22-62 14 34-16 62-8 30-8 62 10-16-38-62-16 8-24-20-36-2 26 20 36z"
        fill="#077a41"
      />
    </g>
  )
}

interface CraneProps {
  left: number
  right: number
  from: number
  to: number
}

function Crane({ left, right, from, to }: CraneProps) {
  const middle = (left + right) / 2
  const parts = [
    `M${left} 470V150h14v320z`,
    `M${right} 470V150h14v320z`,
    `M${left} 300h${right - left}v10H${left}z`,
    `M${from} 140h${to - from}v14H${from}z`,
    `M${middle} 142V60h12v82z`,
    `M${middle + 6} 62L${from + 20} 142h-12z`,
    `M${middle + 6} 62L${to - 20} 142h12z`,
  ]
  return <path fill="light-dark(#053b28,#7fb89a)" d={parts.join('')} />
}

function Truck() {
  return (
    <>
      <path d="M-86 0H100v10H-86z" fill="#04301f" />
      <path d="M70 0v-52h32q8 0 12 8l14 24V6H70z" fill="#fff" />
      <path d="M82-44h18q5 0 8 5l9 17H82z" fill="#0c6b45" />
      <path d="M70-6h58V6H70z" fill="#f69e18" />
      {[-66, -40, 88, 112].map((x) => (
        <g key={x}>
          <circle cx={x} cy="12" r="13" fill="#08261a" />
          <circle cx={x} cy="12" r="5" fill="#fff" />
        </g>
      ))}
    </>
  )
}

const buildings = [
  { x: 4180, height: 150 },
  { x: 4250, height: 230 },
  { x: 4330, height: 180 },
  { x: 4410, height: 270 },
  { x: 5080, height: 220 },
  { x: 5170, height: 160 },
]

const Skyline = () =>
  buildings.map(({ x, height }, index) => (
    <path
      key={x}
      d={`M${x} 470v-${height}h62v${height}z`}
      fill={index % 2 ? 'light-dark(#dc8208,#0f4a35)' : 'light-dark(#e8930f,#0c3f2c)'}
    />
  ))
