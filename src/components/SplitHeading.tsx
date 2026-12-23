import { Fragment } from 'react'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { useReducedMotion } from '../hooks/useReducedMotion'

/** A section heading whose words rise in one after another when it scrolls into view. */
export function SplitHeading({ children }: { children: string }) {
  const reduced = useReducedMotion()
  const [ref, seen] = useInViewOnce<HTMLHeadingElement>()

  if (reduced) return <h2>{children}</h2>

  return (
    <h2 ref={ref} className={seen ? 'split shown' : 'split'}>
      {children.split(' ').map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span className="word">
            <span style={{ '--delay': `${index * 0.07}s` }}>{word}</span>
          </span>
        </Fragment>
      ))}
    </h2>
  )
}
