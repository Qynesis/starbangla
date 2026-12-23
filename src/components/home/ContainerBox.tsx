import type { CSSProperties } from 'react'

interface ContainerBoxProps {
  x: number
  y: number
  width: number
  height: number
  colour: string
  className?: string
  style?: CSSProperties
}

/** A ribbed shipping container, used on the hero ship and in the delivery scene. */
export function ContainerBox({ x, y, width, height, colour, className, style }: ContainerBoxProps) {
  const ribs = Array.from({ length: Math.floor(width / 11) - 1 }, (_, rib) => x + 11 + rib * 11)

  return (
    <g className={className} style={style}>
      <rect x={x} y={y} width={width} height={height} fill={colour} />
      {ribs.map((ribX) => (
        <path
          key={ribX}
          d={`M${ribX} ${y + 6}v${height - 12}`}
          stroke="#04301f"
          strokeOpacity=".2"
          strokeWidth="3"
        />
      ))}
      <rect x={x} y={y + height - 4} width={width} height="4" fill="#04301f" opacity=".22" />
    </g>
  )
}
