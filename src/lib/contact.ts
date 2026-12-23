import { site } from '../data/site'

export const whatsAppLink = (message: string): string =>
  `https://wa.me/${site.phone.international}?text=${encodeURIComponent(message)}`

export const phoneLink = `tel:+${site.phone.international}`
export const emailLink = `mailto:${site.email}`

/** Copies text. Returns false when the browser blocks it, for example on a page without https. */
export const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.warn('Copying was blocked by the browser.', error)
    return false
  }
}
