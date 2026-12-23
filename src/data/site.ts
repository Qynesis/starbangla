/** Company details used across the site. Change them here once. */
export const site = {
  name: 'Star Bangla Trading',
  tagline: 'A trusted name in quality products and reliable trading solutions.',
  started: 'June 2024',
  address: 'Niketan, Gulshan-1, Dhaka-1212',
  phone: { display: '+880 1901-921794', international: '8801901921794' },
  email: 'support@starbanglabd.com',
  jobForm: 'https://forms.gle/qcbSCgu78hU5irLB8',
  copyrightYear: 2026,
  /** Leave empty until you have the text. Empty values show as "To be added". */
  tradeLicence: '',
  binAndTin: '',
  certificates: '',
}

export const salesAreas = [
  'Borguna',
  'Pirojpur',
  'Brahmanbaria',
  'Hatiya',
  'Chandpur',
  'Lakshmipur',
] as const

export const companyNumbers = [
  { value: 12, label: 'people in the team' },
  { value: 6, label: 'places our sales managers cover' },
  { value: 3, label: 'sister organisations' },
  { value: 72, label: 'hours at most to answer a product search' },
] as const

export const deliverySteps = [
  { title: 'Order and payment', text: 'A business orders and pays online.' },
  { title: 'Out of the warehouse', text: 'The goods are packed and loaded.' },
  { title: 'On the way', text: 'The delivery travels to its destination.' },
  { title: 'Received', text: 'The goods arrive with the customer.' },
] as const

export const jobs = [
  {
    title: 'Regional Sales Manager',
    text: 'Lead sales across a region, build client relationships, meet sales targets and report to management.',
  },
  {
    title: 'Territory Sales Manager',
    text: 'Run one territory: grow its shops, keep clients supplied and meet the territory target.',
  },
  {
    title: 'Sales Representative',
    text: 'Visit shops, take orders and look after customers day to day.',
  },
] as const
