import { Link } from 'react-router'
import { homePhotos } from '../../data/gallery'
import { paths } from '../../lib/paths'
import { PhotoWall } from '../gallery/PhotoWall'
import { SplitHeading } from '../SplitHeading'

export function GalleryPreview() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <SplitHeading>From our gallery</SplitHeading>
          <Link className="text-link" to={paths.gallery}>
            Open the gallery
          </Link>
        </div>
        <PhotoWall photos={homePhotos} layout="mosaic" />
      </div>
    </section>
  )
}
