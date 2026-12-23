import { Link } from 'react-router'
import { navItems } from '../../data/navigation'
import { site } from '../../data/site'
import { emailLink, phoneLink } from '../../lib/contact'
import { WavingSun } from './WavingSun'

/** Every page in the navbar except Home, which the logo already links to. */
const pageLinks = navItems.filter((item) => item.id !== 'home')

/**
 * A rounded card in the site's deep green: contact details on the left, pages on the right,
 * and the Bangla line in huge quiet letters along the bottom with the flag's red sun waving behind it.
 */
export function Footer({ onHome }: { onHome: boolean }) {
  return (
    <footer style={{ '--footer-around': onHome ? 'var(--orange)' : 'var(--bg)' }}>
      <div className="footer-card">
        <i className="screw" aria-hidden="true" />
        <i className="screw" aria-hidden="true" />
        <i className="screw" aria-hidden="true" />
        <i className="screw" aria-hidden="true" />

        <div className="footer-top">
          <div className="footer-contact">
            <h2>Contact us</h2>
            <a className="footer-email" href={emailLink}>
              {site.email}
              <span aria-hidden="true">↗</span>
            </a>
            <p>
              <a href={phoneLink}>{site.phone.display}</a>
              <br />
              {site.address}
            </p>
          </div>
          <div className="footer-side">
            <p className="footer-copy">
              © {site.copyrightYear} {site.name}
            </p>
            <nav aria-label="Footer">
              <ul>
                {pageLinks.map((item) => (
                  <li key={item.id}>
                    <Link to={item.path}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="footer-sign">
          <WavingSun className="footer-sun" />
          <p lang="bn" aria-label="From Bangladesh to the world">
            বাংলাদেশ থেকে বিশ্বে
          </p>
        </div>
      </div>
    </footer>
  )
}
