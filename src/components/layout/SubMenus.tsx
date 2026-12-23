import { Link } from 'react-router'
import { isInGroup, otherCategories, ownCategories } from '../../data/categories'
import { albums } from '../../data/gallery'
import { aboutSections } from '../../data/navigation'
import { products } from '../../data/products'
import { photoImage, productImage } from '../../lib/assets'
import { paths } from '../../lib/paths'
import type { Category, ProductGroupId } from '../../types'
import { Picture } from '../Picture'

export const GalleryLinks = () =>
  albums.map((album) => (
    <Link key={album.id} to={paths.album(album.id)}>
      {album.name}
    </Link>
  ))

export const AboutLinks = () =>
  aboutSections.map((section) => (
    <Link key={section.id} to={paths.aboutSection(section.id)}>
      {section.name}
    </Link>
  ))

interface CategoryLinksProps {
  categories: readonly Category<ProductGroupId>[]
  onPreview?: (group: ProductGroupId) => void
}

export const CategoryLinks = ({ categories, onPreview }: CategoryLinksProps) =>
  categories.map(({ id, name }) => (
    <Link
      key={id}
      to={paths.productGroup(id)}
      onPointerEnter={() => onPreview?.(id)}
      onFocus={() => onPreview?.(id)}
    >
      {name}
    </Link>
  ))

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

const productsIn = (group: ProductGroupId) =>
  products.filter((product) => isInGroup(product, group))

interface DetailTileProps {
  to: string
  title: string
  text: string
  image?: string | undefined
  icon?: string
  cover?: boolean
}

/** One tile in a navbar menu: a picture or icon, a name, and a short line under it. */
function DetailTile({ to, title, text, image, icon, cover }: DetailTileProps) {
  return (
    <Link className="detail-tile" to={to}>
      <span className="detail-art" aria-hidden="true">
        {image !== undefined ? (
          <Picture src={image} alt="" className={cover ? 'cover' : undefined} />
        ) : (
          <svg className="icon">
            <use href={`#i-${icon ?? 'list'}`} />
          </svg>
        )}
      </span>
      <span className="detail-text">
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
    </Link>
  )
}

const productGroups: readonly Category<ProductGroupId>[] = [
  { id: 'our-brand-products', name: 'Our Brand Products' },
  ...ownCategories,
  { id: 'another-brand-products', name: 'Another Brand Products' },
  ...otherCategories,
]

/** The Products menu: one tile per category, with a product photo and how many are listed. */
export const ProductsDetails = () =>
  productGroups.map(({ id, name }) => {
    const listed = productsIn(id)
    const photo = listed[0]?.photos[0]
    return (
      <DetailTile
        key={id}
        to={paths.productGroup(id)}
        title={name}
        text={listed.length ? count(listed.length, 'product', 'products') : 'Ask us to source it'}
        image={photo === undefined ? undefined : productImage(photo)}
        icon="products"
      />
    )
  })

export const GalleryDetails = () =>
  albums.map((album) => {
    const photo = album.photos[0]
    return (
      <DetailTile
        key={album.id}
        to={paths.album(album.id)}
        title={album.name}
        text={
          album.photos.length ? count(album.photos.length, 'photo', 'photos') : 'Photos coming soon'
        }
        image={photo === undefined ? undefined : photoImage(photo.file)}
        icon="services"
        cover
      />
    )
  })

const aboutDetails: Record<(typeof aboutSections)[number]['id'], { text: string; icon: string }> = {
  introduction: { text: 'Who we are and what we trade', icon: 'about' },
  'our-mission': { text: 'What we work towards every day', icon: 'search' },
  'our-vision': { text: 'Where we are heading next', icon: 'shipping' },
  'key-milestones': { text: 'The moments that shaped us', icon: 'list' },
}

export const AboutDetails = () =>
  aboutSections.map((section) => (
    <DetailTile
      key={section.id}
      to={paths.aboutSection(section.id)}
      title={section.name}
      {...aboutDetails[section.id]}
    />
  ))
