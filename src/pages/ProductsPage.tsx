import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { PageHead } from '../components/PageHead'
import { FeaturedStage } from '../components/products/FeaturedStage'
import { ProductCard } from '../components/products/ProductCard'
import { StatusPage } from '../components/StatusPage'
import {
  brandGroups,
  categoryName,
  extraCategories,
  findGroup,
  isInGroup,
  isOwnGroup,
  otherCategories,
  ownCategories,
} from '../data/categories'
import { products } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import { paths } from '../lib/paths'
import type { Category, Product, ProductGroupId } from '../types'

export function ProductsPage() {
  const { group: groupId } = useParams()
  const group = findGroup(groupId)

  if (groupId !== undefined && !group) {
    return (
      <StatusPage
        title="Category not found"
        text="We don’t have a product category at this address."
      >
        <Link className="btn orange" to={paths.products}>
          See all products
        </Link>
      </StatusPage>
    )
  }
  return <ProductList group={group} />
}

function ProductList({ group }: { group: Category<ProductGroupId> | undefined }) {
  usePageTitle(group?.name ?? 'Products')

  return (
    <>
      {group ? (
        <PageHead title={group.name} background="var(--orange)" ink="#08261a">
          {isOwnGroup(group.id)
            ? 'Brands made for and sold by Star Bangla Trading.'
            : 'Brands we supply to shops.'}
        </PageHead>
      ) : (
        <FeaturedStage />
      )}
      <section className="section" style={{ paddingTop: 44 }}>
        <div className="wrap">
          <GroupChips current={group?.id} />
          {/* The key clears the search box when the visitor picks another category. */}
          <ProductSearch key={group?.id ?? 'all'} group={group} />
        </div>
      </section>
    </>
  )
}

function GroupChips({ current }: { current: ProductGroupId | undefined }) {
  const chip = (path: string, name: string, active: boolean) => (
    <Link key={path} to={path} aria-current={active ? 'page' : undefined}>
      {name}
    </Link>
  )
  const subcategories: readonly Category[] = !current
    ? []
    : isOwnGroup(current)
      ? ownCategories
      : [...otherCategories, ...extraCategories]

  return (
    <div>
      <div className="chips">
        {chip(paths.products, 'All products', !current)}
        {brandGroups.map(({ id, name }) => chip(paths.productGroup(id), name, id === current))}
      </div>
      {subcategories.length > 0 && (
        <div className="chips">
          {subcategories.map(({ id, name }) => chip(paths.productGroup(id), name, id === current))}
        </div>
      )}
    </div>
  )
}

/** Everything about a product that the search box looks through. */
const searchText = (product: Product): string =>
  [
    product.name,
    product.banglaName,
    product.summary,
    categoryName(product.category),
    product.size,
    ...product.facts.flatMap(({ label, value }) => [label, value]),
  ]
    .join(' ')
    .toLowerCase()

function ProductSearch({ group }: { group: Category<ProductGroupId> | undefined }) {
  const [query, setQuery] = useState('')
  const [byName, setByName] = useState(false)
  const wanted = query.trim().toLowerCase()

  const found = products.filter(
    (product) => (!group || isInGroup(product, group.id)) && searchText(product).includes(wanted),
  )
  if (byName) found.sort((a, b) => a.name.localeCompare(b.name))

  return (
    <>
      <div className="tools">
        <input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          aria-label="Sort"
          value={byName ? 'name' : 'featured'}
          onChange={(event) => setByName(event.target.value === 'name')}
        >
          <option value="featured">Featured first</option>
          <option value="name">Name</option>
        </select>
      </div>
      <p className="mute" style={{ margin: '-12px 0 22px' }} aria-live="polite">
        {found.length} {found.length === 1 ? 'product' : 'products'}
      </p>
      {found.length > 0 ? (
        <div className="card-grid">
          {found.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>
            {wanted
              ? 'No product matches that search'
              : `No ${group?.name.toLowerCase() ?? ''} products listed yet`}
          </h2>
          <p className="lead">Tell us what you need and our sales team will look for it.</p>
          <Link className="btn orange" to={paths.searchingReturn}>
            Request a product search
          </Link>
        </div>
      )}
    </>
  )
}
