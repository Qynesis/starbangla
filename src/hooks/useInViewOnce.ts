import { useEffect, useState } from 'react'
import type { RefCallback } from 'react'

type SeenListener = () => void

const listeners = new WeakMap<Element, SeenListener>()
let sharedObserver: IntersectionObserver | undefined

const getObserver = () => {
  sharedObserver ??= new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        listeners.get(entry.target)?.()
      }
    },
    { rootMargin: '0px 0px -9% 0px' },
  )
  return sharedObserver
}

/** Attach the ref to an element. `seen` turns true the first time it scrolls into view. */
export const useInViewOnce = <T extends Element>(): [ref: RefCallback<T>, seen: boolean] => {
  const [element, setElement] = useState<T | null>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!element || seen) return
    const observer = getObserver()
    listeners.set(element, () => setSeen(true))
    observer.observe(element)
    return () => {
      observer.unobserve(element)
      listeners.delete(element)
    }
  }, [element, seen])

  return [setElement, seen]
}
