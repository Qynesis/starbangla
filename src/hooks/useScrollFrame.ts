import { useEffect, useEffectEvent } from 'react'

/** Runs a callback once on mount, then at most once per frame while the page scrolls or resizes. */
export const useScrollFrame = (callback: () => void, enabled = true): void => {
  const onFrame = useEffectEvent(callback)

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    const request = () => {
      if (frame !== 0) return
      frame = requestAnimationFrame(() => {
        frame = 0
        onFrame()
      })
    }
    onFrame()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [enabled])
}
