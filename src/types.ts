import 'react'

// Lets components pass CSS variables, such as --delay, through the style prop.
declare module 'react' {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined
  }
}

export type OwnCategoryId = 'beverage' | 'chemical' | 'consumer'
export type OtherCategoryId =
  | 'garments'
  | 'surgical'
  | 'food'
  | 'electronics'
  | 'cosmetics'
  | 'plastic'
  | 'crockeries'
  | 'stationery'
export type ExtraCategoryId = 'candy' | 'engine-oil'
export type CategoryId = OwnCategoryId | OtherCategoryId | ExtraCategoryId
export type BrandGroupId = 'our-brand-products' | 'another-brand-products'
/** Anything the Products page can be filtered by. */
export type ProductGroupId = CategoryId | BrandGroupId

export interface Category<Id extends string = CategoryId> {
  id: Id
  name: string
}

export type GuideId =
  | 'coil'
  | 'wash'
  | 'fan'
  | 'oil'
  | 'hair'
  | 'cond'
  | 'hoil'
  | 'body'
  | 'mouth'
  | 'paste'
  | 'spray'
  | 'face'
  | 'candy'
  | 'oats'
  | 'honey'

export interface Guide {
  use: readonly string[]
  care: readonly string[]
}

export interface Fact {
  label: string
  value: string
}

export interface GalleryPhoto {
  /** File name in src/assets/photos, without the .webp ending. */
  file: string
  alt: string
}

export interface Product {
  id: string
  name: string
  banglaName?: string
  size: string
  category: CategoryId
  /** True for brands made for Star Bangla Trading. */
  ownBrand?: boolean
  guide: GuideId
  /** Background colour of the product page and card. */
  colour: string
  /** Text colour that reads well on that background. */
  ink: string
  /** File names in src/assets/products, without the .webp ending. The first is the main photo. */
  photos: readonly [string, ...string[]]
  summary: string
  facts: readonly Fact[]
  perCarton?: { count: number; unit: string }
  features?: readonly string[]
  campaignPhotos?: readonly GalleryPhoto[]
}

export interface Person {
  photo: string
  name?: string
  role: string
  quote: string
}

export type AlbumId =
  | 'team'
  | 'foundation-activity'
  | 'ministerial-engagements'
  | 'company-activities'
  | 'meeting'
  | 'launching-event'
  | 'office-moment'
  | 'media-press'
  | 'award'

export interface Album {
  id: AlbumId
  name: string
  photos: readonly GalleryPhoto[]
}

export type PageId =
  | 'home'
  | 'products'
  | 'searching-return'
  | 'gallery'
  | 'investor'
  | 'career'
  | 'our-company'
  | 'about-us'
  | 'contact-us'
