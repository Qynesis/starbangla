import { Link } from 'react-router'
import { navItems } from '../../data/navigation'
import { site } from '../../data/site'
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
      <p className="closing-line" lang="bn" aria-label="From Bangladesh to the world">
        বাংলাদেশ থেকে বিশ্বে
      </p>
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
