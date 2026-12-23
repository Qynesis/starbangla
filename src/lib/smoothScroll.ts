import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis: Lenis | undefined

/**
 * Turns on eased, momentum scrolling for the mouse wheel and trackpad.
 * The page still scrolls natively underneath, so scroll events and sticky sections keep working.
 */
export function startSmoothScroll(): () => void {
  lenis?.destroy()
  const instance = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    // Phones already scroll smoothly by themselves.
    syncTouch: false,
    allowNestedScroll: true,
    // Menus and dialogs scroll on their own.
    prevent: (node) => node.closest('dialog') !== null,
  })
  lenis = instance
  return () => {
    instance.destroy()
    if (lenis === instance) lenis = undefined
  }
}

/** Scrolls the page to a position, through the smooth scroller when it is on. */
export function scrollPageTo(top: number, behavior: ScrollBehavior): void {
  if (lenis) {
    lenis.scrollTo(top, { immediate: behavior !== 'smooth', force: true })
  } else {
    window.scrollTo({ top, behavior })
  }
}
