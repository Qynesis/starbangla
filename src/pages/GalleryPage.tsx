import { Link, useParams } from 'react-router'
import { PhotoWall } from '../components/gallery/PhotoWall'
import { PageHead } from '../components/PageHead'
import { Picture } from '../components/Picture'
import { StatusPage } from '../components/StatusPage'
import { albums, findAlbum } from '../data/gallery'
import { displayName, team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import { photoImage } from '../lib/assets'
import { paths } from '../lib/paths'
import type { Album } from '../types'

const introFor = (album: Album | undefined): string => {
  if (!album) return 'Our team, events and office, in nine albums.'
  if (album.id === 'team')
    return 'Twelve people, from the managing director’s office to the factory.'
  if (album.photos.length > 0) return `${album.photos.length} photos. Choose one to enlarge it.`
  return 'This album is ready for photos.'
}

export function GalleryPage() {
  const { album: albumId } = useParams()
  const album = findAlbum(albumId)

  if (albumId !== undefined && !album) {
    return (
      <StatusPage title="Album not found" text="We don’t have a photo album at this address.">
        <Link className="btn orange" to={paths.gallery}>
          See all albums
        </Link>
      </StatusPage>
    )
  }
  return <GalleryView album={album} />
}

function GalleryView({ album }: { album: Album | undefined }) {
  const title = album?.name ?? 'Gallery'
  usePageTitle(title)

  return (
    <>
      <PageHead title={title} background="var(--green)" ink="#04170f" strong>
        {introFor(album)}
      </PageHead>
      <section className="section">
        <div className="wrap">
          <div className="finder">
            <div className="bar">
              <i />
              <i />
              <span>{title}</span>
            </div>
            {!album ? (
              <Folders />
            ) : album.id === 'team' ? (
              <TeamWall />
            ) : album.photos.length > 0 ? (
              <PhotoWall key={album.id} photos={album.photos} animated={false} />
            ) : (
              <div className="album-empty">
                <h2>Photos coming soon</h2>
                <p className="lead mute">This album has no photos yet.</p>
              </div>
            )}
            {album && (
              <p style={{ padding: '0 26px 22px' }}>
                <Link className="text-link" to={paths.gallery}>
                  Back to all albums
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function Folders() {
  return (
    <div className="folders">
      {albums.map(({ id, name }, index) => (
        <Link key={id} to={paths.album(id)}>
          <FolderIcon green={index % 2 === 0} />
          {name}
        </Link>
      ))}
    </div>
  )
}

function FolderIcon({ green }: { green: boolean }) {
  return (
    <svg viewBox="0 0 112 88" aria-hidden="true">
      <path
        d="M4 14q0-8 8-8h28l10 10h50q8 0 8 8v52q0 8-8 8H12q-8 0-8-8z"
        fill={green ? '#07874a' : '#d98308'}
      />
      <path
        d="M4 32q0-6 7-6h90q7 0 7 6v44q0 8-8 8H12q-8 0-8-8z"
        fill={green ? '#0fb35a' : '#f69e18'}
      />
      <g transform="translate(37 40) scale(.045)" fill="#fff" opacity=".9">
        <use href="#star" />
      </g>
    </svg>
  )
}

function TeamWall() {
  return (
    <div className="team-wall">
      {team.map((person) => (
        <article className="person" key={person.photo}>
          <span>
            <Picture
              src={photoImage(person.photo)}
              alt={displayName(person)}
              loading="lazy"
              style={person.photo === 'md' ? { objectPosition: '52% 0' } : undefined}
            />
          </span>
          <h3>{displayName(person)}</h3>
          {person.name && <p className="mute">{person.role}</p>}
          <q>{person.quote}</q>
        </article>
      ))}
    </div>
  )
}
