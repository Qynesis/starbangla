import type { Album, AlbumId, GalleryPhoto } from '../types'

/** The nine albums, in the same order as the navbar. An album without photos says so on its page. */
export const albums: readonly Album[] = [
  {
    id: 'team',
    name: 'Team',
    photos: [],
  },
  {
    id: 'foundation-activity',
    name: 'Foundation Activity',
    photos: [
      {
        file: 'f1',
        alt: 'Seven people in formal dress at a meeting table',
      },
      {
        file: 'f2',
        alt: 'Six delegates standing in a garden courtyard',
      },
    ],
  },
  {
    id: 'ministerial-engagements',
    name: 'Ministerial Engagements',
    photos: [],
  },
  {
    id: 'company-activities',
    name: 'Company Activities',
    photos: [
      {
        file: 'a1',
        alt: 'Mosha Finish cartons stacked for loading',
      },
      {
        file: 'a4',
        alt: 'Dealer receiving a gift card and Mosha Finish Gold',
      },
      {
        file: 'a2',
        alt: 'Cartons loaded inside a delivery container',
      },
      {
        file: 'a3',
        alt: 'Dealer greeting poster with Mosha Finish Gold',
      },
      {
        file: 'a5',
        alt: 'Shop owner receiving a greeting card',
      },
    ],
  },
  {
    id: 'meeting',
    name: 'Meeting',
    photos: [
      {
        file: 'm1',
        alt: 'Meeting with a dealer over Mosha Finish Gold',
      },
      {
        file: 'm4',
        alt: 'Gift ceremony with a dealer',
      },
      {
        file: 'm3',
        alt: 'Showing the Mosha Finish catalogue to shop owners',
      },
      {
        file: 'm2',
        alt: 'Visiting shop owners with Mosha Finish Gold',
      },
    ],
  },
  {
    id: 'launching-event',
    name: 'Launching event',
    photos: [
      {
        file: 'l3',
        alt: 'New Hero detergent powder, 1 kg',
      },
      {
        file: 'l4',
        alt: 'Hero detergent powder, 2 kg',
      },
      {
        file: 'l1',
        alt: 'Hero detergent powder, 200 g',
      },
      {
        file: 'l2',
        alt: 'Hero detergent powder, 500 g',
      },
    ],
  },
  {
    id: 'office-moment',
    name: 'Office Moment',
    photos: [
      {
        file: 'o2',
        alt: 'Team meeting in the office',
      },
      {
        file: 'o3',
        alt: 'Team reviewing the website together',
      },
      {
        file: 'o1',
        alt: 'Handing out materials at the office',
      },
    ],
  },
  {
    id: 'media-press',
    name: 'Media & Press',
    photos: [
      {
        file: 'p1',
        alt: 'Press interview at a free market by Muktir Bondhon Foundation',
      },
      {
        file: 'p2',
        alt: 'Guests at Shaheda Memorial Library, Netrakona',
      },
    ],
  },
  {
    id: 'award',
    name: 'Award',
    photos: [],
  },
]

export const findAlbum = (id: string | undefined): Album | undefined =>
  albums.find((album) => album.id === id)

const pick = (id: AlbumId, index: number): GalleryPhoto[] => {
  const photo = findAlbum(id)?.photos[index]
  return photo ? [photo] : []
}

/** The six photos on the home page. */
export const homePhotos: readonly GalleryPhoto[] = [
  ...pick('office-moment', 0),
  ...pick('meeting', 0),
  ...pick('company-activities', 2),
  ...pick('media-press', 0),
  ...pick('foundation-activity', 1),
  ...pick('company-activities', 0),
]
