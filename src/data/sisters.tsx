import type { ReactNode } from 'react'

export interface SisterCompany {
  name: string
  text: string
  url: string
  background: string
  ink: string
  logo: ReactNode
}

export const sisterCompanies: readonly SisterCompany[] = [
  {
    name: 'Muktir Bondhon Foundation',
    text: 'A non-profit humanitarian organisation in Bangladesh working for poor and vulnerable people.',
    url: 'https://www.muktirbondhon.org/',
    background: 'var(--green)',
    ink: '#04170f',
    logo: (
      <>
        <circle cx="60" cy="60" r="60" fill="#fff" />
        <path d="M60 98C28 78 18 58 30 42q15-15 30 5 15-20 30-5c12 16 2 36-30 56z" fill="#f69e18" />
        <path
          d="M60 88V56M60 70q-14-2-17-15 15 0 17 15zM60 64q3-13 17-15-1 14-17 15z"
          stroke="#04170f"
          strokeWidth="4"
          fill="#01aa4d"
        />
      </>
    ),
  },
  {
    name: 'Cox’s Bazar Elite Club Limited',
    text: 'A social club for entrepreneurs, professionals and philanthropists.',
    url: 'https://coxsbazareliteclub.com/',
    background: '#ffd766',
    ink: '#08261a',
    logo: (
      <>
        <circle cx="60" cy="60" r="60" fill="#08261a" />
        <circle cx="60" cy="58" r="24" fill="#f69e18" />
        <path d="M8 82q13-9 26 0t26 0 26 0 26 0q-14 38-52 38T8 82z" fill="#25b765" />
        <path d="M86 82q5-24-1-44" stroke="#ffd766" strokeWidth="5" fill="none" />
        <path d="M85 38q-20-9-27 8 14-9 27-8 13-3 25 10-5-20-25-10z" fill="#ffd766" />
      </>
    ),
  },
  {
    name: 'Paitepari',
    text: 'A retail shopping brand.',
    url: 'https://paitepari.com/',
    background: '#1c3fa8',
    ink: '#fff',
    logo: (
      <>
        <circle cx="60" cy="60" r="60" fill="#fff" />
        <path d="M28 48h64l-6 48H34z" fill="#1c3fa8" />
        <path
          d="M44 58V42q0-16 16-16t16 16v16"
          fill="none"
          stroke="#f69e18"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </>
    ),
  },
]
