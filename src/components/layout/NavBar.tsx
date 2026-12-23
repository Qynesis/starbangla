import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FocusEvent, KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { navItems } from '../../data/navigation'
import type { NavItem } from '../../data/navigation'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import { paths } from '../../lib/paths'
import type { PageId } from '../../types'
import { Chevron, Icon } from '../Icon'
import { AboutDetails, GalleryDetails, ProductsDetails } from './SubMenus'

interface NavBarProps {
  activePage: PageId | undefined
  onOpenMenu: () => void
}

export function NavBar({ activePage, onOpenMenu }: NavBarProps) {
  const [small, setSmall] = useState(false)
  useScrollFrame(() => setSmall(window.scrollY > 120))

  return (
    <nav id="nav" className={small ? 'small' : undefined} aria-label="Main">
      <Link className="brand" to={paths.home} aria-label="Star Bangla Trading, home">
        <svg aria-hidden="true">
          <use href="#lock" />
        </svg>
      </Link>
      <NavLinks activePage={activePage} />
      <button
        type="button"
        className="icon-button"
        id="burger"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={onOpenMenu}
      >
        <Icon name="menu" />
      </button>
    </nav>
  )
}

function NavLinks({ activePage }: { activePage: PageId | undefined }) {
  const itemRefs = useRef(new Map<PageId, HTMLLIElement>())
  const [hovered, setHovered] = useState<PageId>()
  const [openMenu, setOpenMenu] = useState<PageId>()
  const [pill, setPill] = useState({ x: 0, width: 0 })
  const timer = useRef<number>(undefined)
  const pillPage = hovered ?? activePage

  useLayoutEffect(() => {
    const measure = () => {
      const item = pillPage && itemRefs.current.get(pillPage)
      setPill((pill) =>
        item ? { x: item.offsetLeft, width: item.offsetWidth } : { x: pill.x, width: 0 },
      )
    }
    measure()
    window.addEventListener('resize', measure)
    // The links get wider or narrower when the web font arrives.
    document.fonts.addEventListener('loadingdone', measure)
    return () => {
      window.removeEventListener('resize', measure)
      document.fonts.removeEventListener('loadingdone', measure)
    }
  }, [pillPage])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const changeMenu = (id: PageId, open: boolean, delay: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setOpenMenu((current) => (open ? id : current === id ? undefined : current))
    }, delay)
  }

  const closeNow = () => {
    window.clearTimeout(timer.current)
    setOpenMenu(undefined)
  }

  return (
    <ul id="nav-links" onPointerLeave={() => setHovered(undefined)}>
      <li
        id="nav-pill"
        aria-hidden="true"
        style={{ width: pill.width, transform: `translateX(${pill.x}px)` }}
      />
      {navItems.map((item) => (
        <NavEntry
          key={item.id}
          item={item}
          active={item.id === activePage}
          open={item.id === openMenu}
          onHover={() => setHovered(item.id)}
          onMenu={(open, delay) => changeMenu(item.id, open, delay)}
          onNavigate={closeNow}
          itemRef={(element) => {
            const refs = itemRefs.current
            refs.set(item.id, element)
            return () => refs.delete(item.id)
          }}
        />
      ))}
    </ul>
  )
}

interface NavEntryProps {
  item: NavItem
  active: boolean
  open: boolean
  onHover: () => void
  onMenu: (open: boolean, delay: number) => void
  onNavigate: () => void
  itemRef: (element: HTMLLIElement) => () => void
}

function NavEntry({ item, active, open, onHover, onMenu, onNavigate, itemRef }: NavEntryProps) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const hasMenu = item.hasMenu === true

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key === 'ArrowDown' && event.target === linkRef.current) {
      event.preventDefault()
      onMenu(true, 0)
      // The menu is hidden until the next paint, and hidden links can't take focus.
      window.setTimeout(() => menuRef.current?.querySelector('a')?.focus(), 60)
    }
    if (event.key === 'Escape' && open) {
      onMenu(false, 0)
      linkRef.current?.focus()
    }
  }

  const menuEvents = hasMenu && {
    onPointerEnter: () => onMenu(true, 40),
    onPointerLeave: () => onMenu(false, 170),
    onKeyDown,
    onBlur: (event: FocusEvent<HTMLLIElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) onMenu(false, 0)
    },
  }

  return (
    <li ref={itemRef} className={open ? 'open' : undefined} {...menuEvents}>
      <Link
        ref={linkRef}
        to={item.path}
        aria-current={active ? 'page' : undefined}
        aria-haspopup={hasMenu || undefined}
        aria-expanded={hasMenu ? open : undefined}
        onPointerEnter={onHover}
        onClick={onNavigate}
      >
        {item.name}
        {hasMenu && <Chevron />}
      </Link>
      {hasMenu && (
        <div
          ref={menuRef}
          className="dropdown"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a')) onNavigate()
          }}
        >
          {item.id === 'products' && <ProductsDetails />}
          {item.id === 'gallery' && <GalleryDetails />}
          {item.id === 'about-us' && <AboutDetails />}
        </div>
      )}
    </li>
  )
}
