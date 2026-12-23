import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/** The red of the Bangladesh flag. */
const RED = '#f42a41'

/**
 * The red sun of the Bangladesh flag, waving like cloth in the wind.
 * Light and shadow bands roll across it and its edge ripples with them.
 */
export function WavingSun({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return

    let size = 0
    let frame = 0
    let visible = false
    let time = 1.2
    let last = 0

    const draw = () => {
      const scale = element.width / size || 1
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.clearRect(0, 0, size, size)
      const c = size / 2
      const r = size * 0.42
      const wave = (x: number) => Math.sin((x / r) * 2.2 - time * 1.6)

      // The outline: a circle whose points rise and fall with the wave, like a flag.
      context.beginPath()
      for (let i = 0; i <= 96; i++) {
        const angle = (i / 96) * Math.PI * 2
        const x = c + Math.cos(angle) * r
        const y = c + Math.sin(angle) * r + wave(x - c) * r * 0.03
        if (i === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
      context.closePath()

      context.fillStyle = RED
      context.fill()

      // Folds in the cloth: bright where it faces the light, darker where it turns away.
      const folds = context.createLinearGradient(c - r, 0, c + r, 0)
      for (let i = 0; i <= 24; i++) {
        const t = i / 24
        const s = Math.cos((t * 2 - 1) * 2.2 - time * 1.6)
        folds.addColorStop(
          t,
          s > 0
            ? `rgba(255,255,255,${(s * 0.14).toFixed(3)})`
            : `rgba(90,0,15,${(-s * 0.26).toFixed(3)})`,
        )
      }
      context.save()
      context.clip()
      context.fillStyle = folds
      context.fillRect(0, 0, size, size)
      context.restore()
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      time += Math.min((now - last) / 1000, 0.05)
      last = now
      draw()
    }
    const start = () => {
      if (frame || reduced || !visible) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const resize = () => {
      size = element.clientWidth
      const ratio = Math.min(window.devicePixelRatio, 2)
      element.width = Math.round(size * ratio)
      element.height = Math.round(size * ratio)
      draw()
    }
    const sizeObserver = new ResizeObserver(resize)
    sizeObserver.observe(element)
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting === true
      if (visible) start()
      else stop()
    })
    viewObserver.observe(element)

    return () => {
      stop()
      sizeObserver.disconnect()
      viewObserver.disconnect()
    }
  }, [reduced])

  return <canvas ref={canvas} className={className} aria-hidden="true" />
}
