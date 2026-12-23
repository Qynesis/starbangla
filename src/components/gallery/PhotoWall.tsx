import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { photoImage } from '../../lib/assets'
import { wrapIndex } from '../../lib/math'
import type { GalleryPhoto } from '../../types'
import { Icon } from '../Icon'
import { CloseButton, Modal } from '../Modal'
import { Picture } from '../Picture'
import { Reveal } from '../Reveal'

interface PhotoWallProps {
  photos: readonly GalleryPhoto[]
  /** `mosaic` is the home page grid. `columns` keeps every photo's own shape. */
  layout?: 'mosaic' | 'columns'
  /** Turn off the entrance motion, or the padding around the columns. */
  animated?: boolean
  flush?: boolean
}

/** A set of photos that open large when chosen. */
export function PhotoWall({
  photos,
  layout = 'columns',
  animated = true,
  flush = false,
}: PhotoWallProps) {
  const [open, setOpen] = useState<number>()
  const mosaic = layout === 'mosaic'

  return (
    <>
      <div
        id={mosaic ? 'mosaic' : undefined}
        className={mosaic ? undefined : 'photo-wall'}
        style={flush ? { padding: 0 } : undefined}
      >
        {photos.map((photo, index) => {
          const picture = <Picture src={photoImage(photo.file)} alt={photo.alt} loading="lazy" />
          return animated ? (
            <Reveal
              as="button"
              type="button"
              key={photo.file}
              order={index}
              from={mosaic ? { rotate: index % 2 ? '5deg' : '-5deg', scale: 0.8 } : undefined}
              onClick={() => setOpen(index)}
            >
              {picture}
            </Reveal>
          ) : (
            <button type="button" key={photo.file} onClick={() => setOpen(index)}>
              {picture}
            </button>
          )
        })}
      </div>
      {open !== undefined && (
        <Lightbox
          photos={photos}
          index={open}
          onChange={setOpen}
          onClose={() => setOpen(undefined)}
        />
      )}
    </>
  )
}

interface LightboxProps {
  photos: readonly GalleryPhoto[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

function Lightbox({ photos, index, onChange, onClose }: LightboxProps) {
  const photo = photos[index]
  const move = (step: number) => onChange(wrapIndex(index + step, photos.length))

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return (
    <Modal id="lightbox" label="Photo" open onClose={onClose} onKeyDown={onKeyDown}>
      <CloseButton onClick={onClose} />
      <Picture src={photoImage(photo.file)} alt={photo.alt} />
      {photos.length > 1 && (
        <div className="lightbox-nav">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>
            <Icon name="previous" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => move(1)}>
            <Icon name="next" />
          </button>
        </div>
      )}
    </Modal>
  )
}
