import type { Person } from '../types'

export const team: readonly Person[] = [
  {
    photo: 'md',
    name: 'MD. Shahidul Islam',
    role: 'Managing Director',
    quote: 'Business isn’t given. It’s earned through action.',
  },
  {
    photo: 't2',
    role: 'Client Relationship Director',
    quote: 'I need vitamin cash, because growth is my favourite workout.',
  },
  {
    photo: 't3',
    name: 'Pijush Roy Shuvo',
    role: 'Business Development Manager',
    quote: 'Turning ideas into business, and business into growth.',
  },
  {
    photo: 't4',
    name: 'MD. Dinislam Robin',
    role: 'Head of Operation',
    quote: 'Dedication makes the difference.',
  },
  {
    photo: 't5',
    name: 'Anju Das',
    role: 'Client Relationship Executive',
    quote: 'United by passion, driven by excellence.',
  },
  {
    photo: 't6',
    name: 'Prodip Chandra Shil',
    role: 'Regional Sales Manager, Borguna and Pirojpur',
    quote: 'Striving for progress, not perfection.',
  },
  {
    photo: 't7',
    name: 'Sujon Kumar Shaha',
    role: 'Area Sales Manager, Brahmanbaria',
    quote: 'Seek, imagine, create, delight.',
  },
  {
    photo: 't8',
    name: 'MD. Abul Basar',
    role: 'Area Sales Manager, Hatiya',
    quote: 'Chasing targets, crushing goals.',
  },
  {
    photo: 't9',
    name: 'MD. Masud Alam',
    role: 'Territory Sales Manager, Chandpur and Lakshmipur',
    quote: 'Service with sincerity is my signature.',
  },
  {
    photo: 't10',
    name: 'Nuruchafa',
    role: 'Area Client Incharge',
    quote: 'Fuelled by passion, driven by performance.',
  },
  {
    photo: 't11',
    name: 'Md. Rezaul',
    role: 'Factory Incharge',
    quote: 'Fuelled by passion, driven by performance.',
  },
  {
    photo: 't12',
    name: 'MD. Jahidul Islam Jihad',
    role: 'Office Assistant',
    quote: 'Action cures fear. Consistency wins deals.',
  },
]

/** The director has a section of their own, so the home page deck starts after them. */
export const director = team[0]
export const deckTeam: readonly Person[] = team.slice(1)

/** Someone without a listed name is shown by role. */
export const displayName = (person: Person): string => person.name ?? person.role
