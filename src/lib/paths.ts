import type { AlbumId, PageId, ProductGroupId } from '../types'

/** Every address on the site. Build links from here so a renamed page can't leave a dead link. */
export const paths = {
  home: '/',
  products: '/products',
  productGroup: (group: ProductGroupId) => `/products/${group}`,
  product: (id: string) => `/product/${id}`,
  searchingReturn: '/searching-return',
  gallery: '/gallery',
  album: (album: AlbumId) => `/gallery/${album}`,
  investor: '/investor',
  career: '/career',
  ourCompany: '/our-company',
  about: '/about-us',
  aboutSection: (section: string) => `/about-us#${section}`,
  contact: '/contact-us',
} as const

const pageByFirstSegment: Record<string, PageId> = {
  '': 'home',
  products: 'products',
  product: 'products',
  'searching-return': 'searching-return',
  gallery: 'gallery',
  investor: 'investor',
  career: 'career',
  'our-company': 'our-company',
  'about-us': 'about-us',
  'contact-us': 'contact-us',
}

const firstSegment = (pathname: string): string => pathname.split('/')[1] ?? ''

/** The navbar option an address belongs to, or undefined for an unknown address. */
export const pageOf = (pathname: string): PageId | undefined => {
  const segment = firstSegment(pathname)
  return Object.hasOwn(pageByFirstSegment, segment) ? pageByFirstSegment[segment] : undefined
}

/** Filtering products or jumping between About sections stays on the page, without the wipe. */
export const isSameView = (from: string, to: string): boolean => {
  const segment = firstSegment(from)
  return segment === firstSegment(to) && segment !== 'product' && segment !== 'gallery'
}
