type UrlMap = Record<string, string | undefined>

const productFiles: UrlMap = import.meta.glob<string>('../assets/products/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const photoFiles: UrlMap = import.meta.glob<string>('../assets/photos/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const find = (files: UrlMap, folder: string, file: string): string | undefined => {
  const url = files[`../assets/${folder}/${file}.webp`]
  if (url === undefined) {
    console.error(`Missing image: src/assets/${folder}/${file}.webp`)
  }
  return url
}

/** The address of a picture in src/assets/products, or undefined if there is no such file. */
export const productImage = (file: string): string | undefined =>
  find(productFiles, 'products', file)

/** The address of a picture in src/assets/photos, or undefined if there is no such file. */
export const photoImage = (file: string): string | undefined => find(photoFiles, 'photos', file)
