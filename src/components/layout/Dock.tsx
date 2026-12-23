import { Link } from 'react-router'
import { dockItems } from '../../data/navigation'
import type { PageId } from '../../types'

/** Quick links at the bottom of the screen on phones. */
export function Dock({ activePage }: { activePage: PageId | undefined }) {
  return (
    <nav id="dock" aria-label="Quick links">
      {dockItems.map(({ id, name, path, icon }) => (
        <Link
          key={id}
          to={path}
          className={id === activePage ? 'on' : undefined}
          aria-current={id === activePage ? 'page' : undefined}
        >
          <svg className="icon" aria-hidden="true">
            <use href={`#i-${icon}`} />
          </svg>
          {name}
        </Link>
      ))}
    </nav>
  )
}
