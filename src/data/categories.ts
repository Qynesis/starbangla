import type {
  BrandGroupId,
  Category,
  CategoryId,
  ExtraCategoryId,
  OtherCategoryId,
  OwnCategoryId,
  Product,
  ProductGroupId,
} from '../types'

export const ownCategories: readonly Category<OwnCategoryId>[] = [
  { id: 'beverage', name: 'Beverage' },
  { id: 'chemical', name: 'Chemical' },
  { id: 'consumer', name: 'Consumer' },
]

export const otherCategories: readonly Category<OtherCategoryId>[] = [
  { id: 'garments', name: 'Garments' },
  { id: 'surgical', name: 'Surgical' },
  { id: 'food', name: 'Food' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'cosmetics', name: 'Cosmetics' },
  { id: 'plastic', name: 'Plastic' },
  { id: 'crockeries', name: 'Crockeries' },
  { id: 'stationery', name: 'Stationery' },
]

/** Shown as filters on the Products page, but not in the navbar. */
export const extraCategories: readonly Category<ExtraCategoryId>[] = [
  { id: 'candy', name: 'Candy and chocolate' },
  { id: 'engine-oil', name: 'Engine oil' },
]

export const brandGroups: readonly Category<BrandGroupId>[] = [
  { id: 'our-brand-products', name: 'Our Brand Products' },
  { id: 'another-brand-products', name: 'Another Brand Products' },
]

const categories: readonly Category[] = [...ownCategories, ...otherCategories, ...extraCategories]
const groups: readonly Category<ProductGroupId>[] = [...brandGroups, ...categories]

export const findGroup = (id: string | undefined): Category<ProductGroupId> | undefined =>
  groups.find((group) => group.id === id)

export const categoryName = (id: CategoryId): string =>
  categories.find((category) => category.id === id)?.name ?? id

/** True for "Our Brand Products" and the three categories under it. */
export const isOwnGroup = (id: ProductGroupId): boolean =>
  id === 'our-brand-products' || ownCategories.some((category) => category.id === id)

export const isInGroup = (product: Product, group: ProductGroupId): boolean => {
  if (group === 'our-brand-products') return product.ownBrand === true
  if (group === 'another-brand-products') return product.ownBrand !== true
  return product.category === group
}
