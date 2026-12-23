import { Link } from 'react-router'
import type { ReactNode } from 'react'
import { categoryName } from '../../data/categories'
import { guides } from '../../data/guides'
import { productImage } from '../../lib/assets'
import { paths } from '../../lib/paths'
import type { Product } from '../../types'
import { PhotoWall } from '../gallery/PhotoWall'
import { Icon } from '../Icon'
import { Picture } from '../Picture'
import { Reveal } from '../Reveal'
import { SplitHeading } from '../SplitHeading'

/** Fewer packs get fewer, larger columns in the carton. */
const cartonColumns = (count: number): number => (count > 20 ? 8 : count > 6 ? 6 : count)

/** The carton that fills up with packs. */
export function CartonSection({ product }: { product: Product }) {
  if (!product.perCarton) return null
  const { count, unit } = product.perCarton

  return (
    <section className="carton" style={{ background: 'var(--deep)', color: '#fff' }}>
      <div className="wrap">
        <div>
          <SplitHeading>{`${count} in every carton`}</SplitHeading>
          <Reveal as="p" className="lead" order={1}>
            One carton of {product.name} holds {count} {unit}.
          </Reveal>
        </div>
        <div className="carton-box" style={{ '--carton-columns': cartonColumns(count) }}>
          {Array.from({ length: count }, (_, index) => (
            <Reveal
              as={Picture}
              key={index}
              src={productImage(product.photos[0])}
              alt=""
              delay={index * 0.035}
              from={{ y: '-90px', rotate: index % 2 ? '16deg' : '-16deg' }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturesSection({ product }: { product: Product }) {
  if (!product.features) return null

  return (
    <section className="section">
      <div className="wrap columns">
        <SplitHeading>Key features</SplitHeading>
        <ul className="features">
          {product.features.map((feature, index) => (
            <Reveal as="li" key={feature} order={index}>
              <Icon name="check" />
              {feature}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CampaignSection({ product }: { product: Product }) {
  if (!product.campaignPhotos) return null

  return (
    <section className="section" style={product.features ? { paddingTop: 0 } : undefined}>
      <div className="wrap">
        <div className="section-head">
          <SplitHeading>From our campaigns</SplitHeading>
        </div>
        <PhotoWall photos={product.campaignPhotos} flush />
      </div>
    </section>
  )
}

export function GoodToKnowSection({ product }: { product: Product }) {
  const guide = guides[product.guide]

  return (
    <section className="section" style={{ background: 'var(--panel)' }}>
      <div className="wrap">
        <div className="section-head">
          <SplitHeading>Good to know</SplitHeading>
          <p className="lead mute">General guidance. Always follow the label on the pack.</p>
        </div>
        <div className="card-grid">
          <GuideList title="How to use it" items={guide.use} />
          <GuideList title="Storage and care" items={guide.care} />
          <GuideList
            title="Supply"
            items={[
              product.ownBrand ? 'Our own brand' : 'A brand we supply to shops',
              `${categoryName(product.category)} range, ${product.size}`,
              <Link key="ask" className="text-link" to={paths.searchingReturn}>
                Need another size? Ask us
              </Link>,
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function GuideList({ title, items }: { title: string; items: readonly ReactNode[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="guide-list">
        {items.map((item, index) => (
          <Reveal as="li" key={index} order={index}>
            {item}
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
