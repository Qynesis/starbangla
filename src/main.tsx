import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { site } from './data/site'
import { emailLink, phoneLink } from './lib/contact'
import './styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('index.html must contain an element with id="root".')

// Failures outside React, such as in timers, don't reach the error boundaries.
window.addEventListener('unhandledrejection', (event) => {
  console.error('A background task failed.', event.reason)
})

/** Last resort, when even the navbar can't be drawn. It avoids every other component on purpose. */
const siteFailed = () => (
  <div role="alert" style={{ padding: '18vh 24px', maxWidth: 620, margin: 'auto' }}>
    <h1 style={{ fontSize: 44 }}>{site.name}</h1>
    <p className="lead" style={{ margin: '20px 0 28px' }}>
      The website couldn’t load. Reload the page, or reach us on{' '}
      <a href={phoneLink}>{site.phone.display}</a> or <a href={emailLink}>{site.email}</a>.
    </p>
    <button type="button" className="btn" onClick={() => window.location.reload()}>
      Reload the page
    </button>
  </div>
)

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary fallback={siteFailed}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
