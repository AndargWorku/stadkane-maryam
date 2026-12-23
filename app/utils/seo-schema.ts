import type { SiteInfo } from '~/composables/useSite'
import type { Locale } from '~/composables/useLocale'

export type JsonLdNode = Record<string, unknown>

export const SITE_NAME = 'St. Tsadkane Mariam Monastery'
export const SITE_NAME_AM = 'ጻድቃነ ማርያም መካነ ቅዱሳን ገዳም'
export const SITE_ALTERNATE_NAMES = [
  'Debre Metmik Tsadkane Mariam Monastery',
  'Debre Mitmaq Tsadkane Mariam Monastery',
  SITE_NAME_AM,
  'ደብረ መጥምቅ ጻድቃነ ማርያም ገዳም',
]
export const OG_IMAGE_PATH = '/images/og-cover.png'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

const MONASTERY_MAP_URL = 'https://www.google.com/maps/search/?api=1&query=9.9484583,39.639555'

const SITE_DESCRIPTION =
  'The official bilingual website of St. Tsadkane Mariam Monastery in Sela Dingay, Amhara Region, Ethiopia — history, Divine Liturgy, teachings, feasts, gallery, sermons and visitor information.'

const MONASTERY_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'North Shewa Zone',
  addressLocality: 'Sela Dingay',
  addressRegion: 'Amhara',
  addressCountry: 'ET',
}

const MONASTERY_GEO = {
  '@type': 'GeoCoordinates',
  latitude: 9.9484583,
  longitude: 39.639555,
}

function schemaImage(path: string): string {
  if (/^\/images\/(teachings|events)\//.test(path) && path.endsWith('.svg')) {
    return path.replace(/\.svg$/, '.png')
  }
  return path
}

export function absoluteUrl(siteUrl: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  const base = siteUrl.replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

export function siteGraphNodes(siteUrl: string, site: SiteInfo): JsonLdNode[] {
  const base = siteUrl.replace(/\/$/, '')
  const socials = (site.socials || []).map((link) => link.url).filter(Boolean)
  const orgId = `${base}/#organization`
  const placeId = `${base}/#monastery`

  const organization: JsonLdNode = {
    '@type': 'Organization',
    '@id': orgId,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${base}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${base}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${base}${OG_IMAGE_PATH}`,
    description: SITE_DESCRIPTION,
    email: site.email,
    telephone: site.phoneHref,
    address: MONASTERY_ADDRESS,
    location: { '@id': placeId },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: site.phoneHref,
        email: site.email,
        contactType: 'general enquiries',
        availableLanguage: ['English', 'Amharic'],
        areaServed: 'ET',
      },
    ],
    knowsLanguage: ['en', 'am'],
  }
  if (socials.length) organization.sameAs = socials

  const monastery: JsonLdNode = {
    '@type': 'PlaceOfWorship',
    '@id': placeId,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${base}/`,
    image: `${base}${OG_IMAGE_PATH}`,
    description: SITE_DESCRIPTION,
    address: MONASTERY_ADDRESS,
    geo: MONASTERY_GEO,
    hasMap: site.mapsUrl,
  }

  const website: JsonLdNode = {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/`,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    description: SITE_DESCRIPTION,
    inLanguage: ['en', 'am'],
    publisher: { '@id': orgId },
    about: { '@id': placeId },
    copyrightHolder: { '@id': orgId },
  }

  return [organization, monastery, website]
}

export function webPageNode(input: {
  siteUrl: string
  url: string
  title: string
  description: string
  locale: Locale
  type?: string
  image?: string
  breadcrumbId?: string
  datePublished?: string
  dateModified?: string
}): JsonLdNode {
  const base = input.siteUrl.replace(/\/$/, '')
  const node: JsonLdNode = {
    '@type': input.type || 'WebPage',
    '@id': `${input.url}#webpage`,
    url: input.url,
    name: input.title,
    description: input.description,
    inLanguage: input.locale,
    isPartOf: { '@id': `${base}/#website` },
    about: { '@id': `${base}/#monastery` },
    publisher: { '@id': `${base}/#organization` },
  }
  if (input.image) {
    node.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: input.image,
    }
  }
  if (input.breadcrumbId) node.breadcrumb = { '@id': input.breadcrumbId }
  if (input.datePublished) node.datePublished = input.datePublished
  if (input.dateModified) node.dateModified = input.dateModified || input.datePublished
  return node
}

export function breadcrumbSchema(
  siteUrl: string,
  pageUrl: string,
  crumbs: { label: string; to?: string }[],
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: crumb.to ? absoluteUrl(siteUrl, crumb.to) : pageUrl,
    })),
  }
}

export function itemListSchema(
  siteUrl: string,
  pageUrl: string,
  name: string,
  items: { name: string; path: string }[],
): JsonLdNode {
  return {
    '@type': 'ItemList',
    '@id': `${pageUrl}#itemlist`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(siteUrl, item.path),
    })),
  }
}

export function articleSchema(input: {
  siteUrl: string
  url: string
  title: string
  description: string
  image: string
  datePublished: string
  dateModified?: string
  author: string
  section?: string
  locale: Locale
}): JsonLdNode {
  const base = input.siteUrl.replace(/\/$/, '')
  return {
    '@type': 'Article',
    '@id': `${input.url}#article`,
    headline: input.title,
    description: input.description,
    image: [absoluteUrl(input.siteUrl, schemaImage(input.image))],
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    inLanguage: input.locale,
    articleSection: input.section,
    author: {
      '@type': 'Organization',
      name: input.author || SITE_NAME,
      parentOrganization: { '@id': `${base}/#organization` },
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${base}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: { '@id': `${input.url}#webpage` },
    isPartOf: { '@id': `${base}/#website` },
  }
}

export function eventSchema(input: {
  siteUrl: string
  url: string
  title: string
  description: string
  image: string
  startDate: string
  endDate?: string
  location?: string
  locale: Locale
}): JsonLdNode {
  const base = input.siteUrl.replace(/\/$/, '')
  const node: JsonLdNode = {
    '@type': 'Event',
    '@id': `${input.url}#event`,
    name: input.title,
    description: input.description,
    image: [absoluteUrl(input.siteUrl, schemaImage(input.image))],
    url: input.url,
    startDate: input.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: input.locale,
    organizer: { '@id': `${base}/#organization` },
    location: {
      '@type': 'Place',
      name: input.location ? `${SITE_NAME} — ${input.location}` : SITE_NAME,
      address: MONASTERY_ADDRESS,
      geo: MONASTERY_GEO,
      hasMap: MONASTERY_MAP_URL,
    },
    mainEntityOfPage: { '@id': `${input.url}#webpage` },
  }
  if (input.endDate) node.endDate = input.endDate
  return node
}

export function faqSchema(
  url: string,
  items: { q: string; a: string }[],
): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export function imageGallerySchema(input: {
  siteUrl: string
  url: string
  title: string
  description: string
  locale: Locale
  images: { src: string; alt?: string; caption?: string; credit?: string }[]
}): JsonLdNode {
  return {
    '@type': 'ImageGallery',
    '@id': `${input.url}#gallery`,
    url: input.url,
    name: input.title,
    description: input.description,
    inLanguage: input.locale,
    image: input.images.map((img) => ({
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(input.siteUrl, img.src),
      url: absoluteUrl(input.siteUrl, img.src),
      name: img.alt || img.caption,
      description: img.caption || img.alt,
      caption: img.caption || img.alt,
      creditText: img.credit,
    })),
  }
}
