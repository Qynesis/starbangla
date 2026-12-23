import { useState } from 'react'
import type { ComponentPropsWithoutRef, Ref } from 'react'

const placeholder = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="14" fill="#8aa394" fill-opacity=".25"/><path d="M34 80l18-22 13 14 9-10 14 18zM78 46a7 7 0 1 0 .1 0z" fill="#8aa394"/></svg>',
)}`

type PictureProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'> & {
  src: string | undefined
  /** Describe the picture, or pass an empty string when it is only decoration. */
  alt: string
  ref?: Ref<HTMLImageElement>
}

/** An image that shows a quiet placeholder when the file is missing or fails to load. */
export function Picture({ src, alt, ...rest }: PictureProps) {
  const [failedSrc, setFailedSrc] = useState<string>()
  const usable = src !== undefined && src !== failedSrc

  return (
    <img
      {...rest}
      src={usable ? src : placeholder}
      alt={alt}
      onError={() => {
        if (usable) setFailedSrc(src)
      }}
    />
  )
}
