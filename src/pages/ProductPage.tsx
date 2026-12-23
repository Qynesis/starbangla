import { useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Link, useParams } from 'react-router'
import { StarMark } from '../components/Icon'
import { Picture } from '../components/Picture'
import { ProductCard } from '../components/products/ProductCard'
import {
  CampaignSection,
  CartonSection,
  FeaturesSection,
  GoodToKnowSection,
} from '../components/products/ProductDetails'
import { SplitHeading } from '../components/SplitHeading'
import { StatusPage } from '../components/StatusPage'
import { categoryName } from '../data/categories'
import { findProduct, products } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { productImage } from '../lib/assets'
import { paths } from '../lib/paths'
import type { Product } from '../types'

export function ProductPage() {
  const { id } = useParams()
  const product = findProduct(id)

  if (!product) {
    return (
      <StatusPage
        title="Product not found"
        text="This product may have been renamed or taken off the site."
      >
        <Link className="btn orange" to={paths.products}>
          See all products
        </Link>
        <Link className="btn" to={paths.searchingReturn}>
          Ask us to find it
        </Link>
      </StatusPage>
    )
  }
  // The key starts each product fresh, with the first photo and no zoom.
  return <ProductView key={product.id} product={product} />
}

/** Four others, from the same category first. */
const relatedTo = (product: Product): Product[] => {
  const others = products.filter((other) => other !== product)
  return [
    ...others.filter((other) => other.category === product.category),
    ...others.filter((other) => other.category !== product.category),
  ].slice(0, 4)
}

function ProductView({ product }: { product: Product }) {
  usePageTitle(product.name)

  return (
    <div id="product">
      <section
        className="product-hero"
        style={{ '--page-bg': product.colour, '--page-ink': product.ink }}
      >
        <StarMark />
        <div className="wrap product-layout">
          <ProductPhotos product={product} />
          <div>
            <h1>{product.name}</h1>
            {product.banglaName && (
              <p className="bangla-name" lang="bn">
                {product.banglaName}
              </p>
            )}
            <p className="lead" style={{ marginTop: 16 }}>
              {product.summary}
            </p>
            <dl
              className="specs"
              style={{ marginTop: 28, '--line': 'currentColor', '--mute': 'currentColor' }}
            >
              {product.facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p style={{ marginTop: 22 }}>
              <Link className="btn outline" to={paths.productGroup(product.category)}>
                More {categoryName(product.category).toLowerCase()} products
              </Link>
            </p>
          </div>
        </div>
      </section>
      <CartonSection product={product} />
      <FeaturesSection product={product} />
      <CampaignSection product={product} />
      <GoodToKnowSection product={product} />
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <SplitHeading>More products</SplitHeading>
            <Link className="text-link" to={paths.products}>
              See all products
            </Link>
          </div>
          <div className="card-grid">
            {relatedTo(product).map((related, index) => (
              <ProductCard key={related.id} product={related} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ProductPhotos({ product }: { product: Product }) {
  const reduced = useReducedMotion()
  const [current, setCurrent] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const photo = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    if (reduced) return
    const animation = photo.current?.animate(
      [{ transform: 'translateY(40%) scale(.7) rotate(-10deg)' }, { transform: 'none' }],
      { duration: 800, delay: 260, fill: 'backwards', easing: 'cubic-bezier(.2,1.2,.4,1)' },
    )
    return () => animation?.cancel()
  }, [reduced])

  /** While zoomed in, the pointer chooses which part of the photo is in view. */
  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!zoomed || !photo.current) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 100
    const y = ((event.clientY - box.top) / box.height) * 100
    photo.current.style.transformOrigin = `${x}% ${y}%`
  }

  return (
    <div>
      <button
        type="button"
        id="zoom"
        className={zoomed ? 'zoomed' : undefined}
        aria-label={`Zoom ${zoomed ? 'out from' : 'in on'} ${product.name}`}
        onClick={() => setZoomed(!zoomed)}
        onPointerMove={onPointerMove}
      >
        <Picture
          ref={photo}
          src={productImage(product.photos[current])}
          alt={product.name}
          style={zoomed ? { transform: 'scale(2.2)' } : undefined}
        />
      </button>
      {product.photos.length > 1 && (
        <div className="thumbs">
          {product.photos.map((file, index) => (
            <button
              type="button"
              key={file}
              aria-pressed={index === current}
              aria-label={`Photo ${index + 1}`}
              onClick={() => setCurrent(index)}
            >
              <Picture src={productImage(file)} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
