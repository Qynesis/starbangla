import { Link } from 'react-router'
import { StatusPage } from '../components/StatusPage'
import { paths } from '../lib/paths'

export function NotFoundPage() {
  return (
    <StatusPage
      title="Page not found"
      text="The address may be mistyped, or the page may have moved."
    >
      <Link className="btn orange" to={paths.home}>
        Go to home
      </Link>
      <Link className="btn" to={paths.products}>
        See our products
      </Link>
      <Link className="btn" to={paths.contact}>
        Contact us
      </Link>
    </StatusPage>
  )
}
