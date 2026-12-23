import type { ReactNode } from 'react'

interface PageHeadProps {
  title: string
  children?: ReactNode
  background?: string
  ink?: string
  /** Heavier intro text, for backgrounds where regular weight is hard to read. */
  strong?: boolean
}

/** The coloured band with the page title. Deep green with white text unless told otherwise. */
export function PageHead({ title, children, background, ink, strong = false }: PageHeadProps) {
  return (
    <section className="page-head" style={{ '--page-bg': background, '--page-ink': ink }}>
      <div className="wrap">
        <h1>{title}</h1>
        {children && (
          <p className="lead" style={strong ? { fontWeight: 500 } : undefined}>
            {children}
          </p>
        )}
      </div>
    </section>
  )
}
