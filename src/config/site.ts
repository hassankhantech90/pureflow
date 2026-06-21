// ============================================================
// SITE CONFIGURATION — Edit this file to update the whole site
// ============================================================

export const siteConfig = {
  // ----- Business Info -----
  name: 'PureFlow Duct Care',
  tagline: 'Clean Air Starts with Clean Ducts',
  description:
    'Professional duct cleaning, dryer vent cleaning, and furnace services for homes and businesses across Canada and the United States.',

  // ----- Contact Details -----
  phone: {
    display: '1-800-555-5555',       // shown on website
    href: 'tel:+18005555555',        // used in <a href>
  },
  email: {
    main: 'hello@pureflowductcare.com',
    href: 'mailto:hello@pureflowductcare.com',
  },

  // ----- Address / Coverage -----
  coverage: 'Canada & United States',
  address: {
    city: '',        // optional: e.g. 'Toronto'
    province: '',    // optional: e.g. 'ON'
    country: 'CA',
  },

  // ----- URLs -----
  url: 'https://pureflowductcare.com',
  ogImage: '/images/og-image.png',

  // ----- Business Hours -----
  hours: 'Mon–Sat: 8am–6pm',

  // ----- Social Links -----
  social: {
    facebook:  '#',   // replace with real URLs
    instagram: '#',
    linkedin:  '#',
  },

  // ----- Navigation CTA -----
  ctaLabel: 'Get a Free Quote',
  ctaHref: '/free-quote',
}

export type SiteConfig = typeof siteConfig
