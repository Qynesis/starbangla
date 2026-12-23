import { paths } from '../lib/paths'
import type { PageId } from '../types'

export interface NavItem {
  id: PageId
  name: string
  path: string
  hasMenu?: boolean
}

/** The navbar options, in order. The phone menu is built from the same list. */
export const navItems: readonly NavItem[] = [
  { id: 'home', name: 'Home', path: paths.home },
  { id: 'products', name: 'Products', path: paths.products, hasMenu: true },
  { id: 'searching-return', name: 'Searching & Return', path: paths.searchingReturn },
  { id: 'gallery', name: 'Gallery', path: paths.gallery, hasMenu: true },
  { id: 'investor', name: 'Investor', path: paths.investor },
  { id: 'career', name: 'Career', path: paths.career },
  { id: 'our-company', name: 'Our Company', path: paths.ourCompany },
  { id: 'about-us', name: 'About us', path: paths.about, hasMenu: true },
  { id: 'contact-us', name: 'Contact us', path: paths.contact },
]

export const aboutSections = [
  { id: 'introduction', name: 'Introduction' },
  { id: 'our-mission', name: 'Our Mission' },
  { id: 'our-vision', name: 'Our Vision' },
  { id: 'key-milestones', name: 'Key Milestones' },
] as const

/** The bar at the bottom of the screen on phones. */
export const dockItems: readonly { id: PageId; name: string; path: string; icon: string }[] = [
  { id: 'home', name: 'Home', path: paths.home, icon: 'home' },
  { id: 'products', name: 'Products', path: paths.products, icon: 'products' },
  { id: 'gallery', name: 'Gallery', path: paths.gallery, icon: 'services' },
  { id: 'about-us', name: 'About', path: paths.about, icon: 'about' },
  { id: 'contact-us', name: 'Contact', path: paths.contact, icon: 'contact' },
]
