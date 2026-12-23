import { useEffect } from 'react'
import { site } from '../data/site'

/** Sets the browser tab title. Without a page name it shows the company name alone. */
export const usePageTitle = (pageName?: string): void => {
  useEffect(() => {
    document.title = pageName ? `${pageName} | ${site.name}` : site.name
  }, [pageName])
}
