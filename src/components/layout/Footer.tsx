import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { navItems } from '../../data/navigation'
import { site } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { emailLink, phoneLink } from '../../lib/contact'
import { paths } from '../../lib/paths'
import type { PageId } from '../../types'

interface FooterLink {
  name: string
  path: string
}

const productLinks: readonly FooterLink[] = [
  { name: 'Our Brand Products', path: paths.productGroup('our-brand-products') },
  { name: 'Another Brand Products', path: paths.productGroup('another-brand-products') },
  { name: 'Chemical', path: paths.productGroup('chemical') },
  { name: 'Consumer', path: paths.productGroup('consumer') },
  { name: 'Cosmetics', path: paths.productGroup('cosmetics') },
  { name: 'Electronics', path: paths.productGroup('electronics') },
  { name: 'Food', path: paths.productGroup('food') },
  { name: 'Engine oil', path: paths.productGroup('engine-oil') },
]

const pagesById = (...ids: PageId[]): FooterLink[] =>
  ids.flatMap((id) => navItems.find((item) => item.id === id) ?? [])

const columns: readonly { title: string; links: readonly FooterLink[] }[] = [
  { title: 'Products', links: productLinks },
  { title: 'Company', links: pagesById('career', 'our-company', 'about-us', 'contact-us') },
  { title: 'More', links: pagesById('searching-return', 'gallery', 'investor') },
]

/** The Bangla closing line, drawn as raised 3D letters that lean towards the pointer. */
function ClosingLine() {
  const line = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    const element = line.current
    if (!element || reduced || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    element.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`)
    element.style.setProperty('--rx', `${(14 - y * 10).toFixed(2)}deg`)
  }

  const reset = () => {
    line.current?.style.removeProperty('--ry')
    line.current?.style.removeProperty('--rx')
  }

  return (
    <div className="closing-stage" onPointerMove={lean} onPointerLeave={reset}>
      <p ref={line} className="closing-line" lang="bn" aria-label="From Bangladesh to the world">
        বাংলাদেশ থেকে বিশ্বে
      </p>
    </div>
  )
}

const ClosingLine3D = lazy(() => import('./ClosingLine3D'))

const canUseWebGL = (() => {
  try {
    return document.createElement('canvas').getContext('webgl2') !== null
  } catch {
    return false
  }
})()

/** The 3D line when the browser can draw it, and the flat CSS line while it loads or if it can't. */
function ClosingSign() {
  const [failed, setFailed] = useState(!canUseWebGL)
  const fail = useCallback(() => setFailed(true), [])
  if (failed) return <ClosingLine />
  return (
    <>
      <p className="closing-label" lang="bn">
        বাংলাদেশ থেকে বিশ্বে
      </p>
      <Suspense fallback={<div className="closing-3d" aria-hidden="true" />}>
        <ClosingLine3D onFail={fail} />
      </Suspense>
    </>
  )
}

export function Footer({ onHome }: { onHome: boolean }) {
  return (
    <footer style={{ '--sea-bg': onHome ? 'var(--orange)' : 'var(--bg)' }}>
      <svg className="sea" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <g className="wave-line" fill="#053b28">
          <use href="#wave" y="-714" />
        </g>
        <g className="wave-line reverse" fill="#042a1d">
          <use href="#wave" y="-686" />
        </g>
      </svg>
      <div className="wrap footer-grid">
        <div>
          <svg className="footer-logo" role="img" aria-label={site.name}>
            <use href="#logo" />
          </svg>
          <p style={{ marginTop: 20, maxWidth: '34ch', color: '#c5dccd' }}>
            Online wholesale from {site.address}.<br />
            <a href={phoneLink}>{site.phone.display}</a>
            <br />
            <a href={emailLink}>{site.email}</a>
          </p>
        </div>
        {columns.map(({ title, links }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {links.map(({ name, path }) => (
                <li key={path}>
                  <Link to={path}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ClosingSign />
      <div className="footer-bar">
        <div className="wrap">
          <span>
            © {site.copyrightYear} {site.name}
          </span>
          <Link to={paths.home}>Back to home</Link>
        </div>
      </div>
    </footer>
  )
}
