import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import type { Location } from 'react-router'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { isSameView, pageOf, paths } from '../../lib/paths'
import { scrollPageTo, startSmoothScroll } from '../../lib/smoothScroll'
import { ErrorBoundary } from '../ErrorBoundary'
import { StatusPage } from '../StatusPage'
import { Dock } from './Dock'
import { Footer } from './Footer'
import { MobileMenu } from './MobileMenu'
import { NavBar } from './NavBar'
import { PageWipe } from './PageWipe'
import type { PageWipeHandle } from './PageWipe'

/** Scrolls to the section named in the address, or to the top of the page. */
const scrollToTarget = (hash: string, behavior: ScrollBehavior) => {
  const section = hash ? document.getElementById(hash.slice(1)) : null
  const top = section ? section.getBoundingClientRect().top + window.scrollY : 0
  scrollPageTo(top, behavior)
}

interface LayoutProps {
  /** Draws the page for a location. It can lag behind the address bar while the wipe plays. */
  children: (shown: Location) => ReactNode
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(location)
  const [menuOpen, setMenuOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const wipe = useRef<PageWipeHandle>(null)
  const landed = useRef<Location>(undefined)
  const activePage = pageOf(shown.pathname)

  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced])

  // 1. The address changed: swap the page now, or halfway through the wipe.
  const showLocation = useEffectEvent((next: Location) => {
    if (next.key === shown.key) return
    const samePage = next.pathname === shown.pathname
    if (reduced || samePage || isSameView(shown.pathname, next.pathname) || !wipe.current) {
      setShown(next)
    } else {
      wipe.current.play(() => setShown(next))
    }
  })
  useEffect(() => showLocation(location), [location])

  // 2. The page was swapped: move the scroll position and keyboard focus to it.
  useLayoutEffect(() => {
    const previous = landed.current
    if (previous === shown) return
    landed.current = shown

    if (!previous) {
      window.history.scrollRestoration = 'manual'
      if (shown.hash) scrollToTarget(shown.hash, 'instant')
      return
    }
    const sameAddress = previous.pathname === shown.pathname && previous.hash === shown.hash
    if (sameAddress) {
      scrollToTarget(shown.hash, reduced ? 'instant' : 'smooth')
      return
    }
    scrollToTarget(shown.hash, 'instant')
    const heading = main.current?.querySelector('h1') ?? main.current
    if (heading) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
  }, [shown, reduced])

  return (
    <>
      <a
        id="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <NavBar activePage={activePage} onOpenMenu={() => setMenuOpen(true)} />
      <Dock activePage={activePage} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <PageWipe ref={wipe} />
      <main id="main-content" tabIndex={-1} ref={main}>
        <ErrorBoundary
          resetKey={shown.key}
          fallback={(retry) => (
            <StatusPage
              title="This page couldn’t be shown"
              text="Something went wrong on our side. Try again, or go back to the home page."
            >
              <button type="button" className="btn orange" onClick={retry}>
                Try again
              </button>
              <Link className="btn" to={paths.home}>
                Go to home
              </Link>
            </StatusPage>
          )}
        >
          {children(shown)}
        </ErrorBoundary>
      </main>
      <Footer onHome={activePage === 'home'} />
    </>
  )
}
