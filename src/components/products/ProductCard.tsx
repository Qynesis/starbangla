import { Link } from 'react-router'
import { categoryName } from '../../data/categories'
import { productImage } from '../../lib/assets'
import { paths } from '../../lib/paths'
import type { Product } from '../../types'
import { Picture } from '../Picture'
import { Reveal } from '../Reveal'

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <Reveal as="article" className="product-card" order={index % 4}>
      <div className="tile" style={{ background: product.colour }}>
        <Picture src={productImage(product.photos[0])} alt="" loading="lazy" />
      </div>
      <h3>
        <Link to={paths.product(product.id)}>{product.name}</Link>
      </h3>
      <p className="mute">
        {categoryName(product.category)}, {product.size}
      </p>
    </Reveal>
  )
}
