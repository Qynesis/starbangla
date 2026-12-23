import type { ReactNode } from 'react'
import { usePageTitle } from '../hooks/usePageTitle'
import { PageHead } from './PageHead'

interface StatusPageProps {
  title: string
  text: string
  /** Buttons that lead the visitor somewhere useful. */
  children: ReactNode
}

/** Shown when an address doesn't exist or a page couldn't be displayed. */
export function StatusPage({ title, text, children }: StatusPageProps) {
  usePageTitle(title)

  return (
    <>
      <PageHead title={title}>{text}</PageHead>
      <section className="section">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {children}
        </div>
      </section>
    </>
  )
}
