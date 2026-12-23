import type { MaybeRefOrGetter } from 'vue'
import type { JsonLdNode } from '~/utils/seo-schema'
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  siteGraphNodes,
  webPageNode,
} from '~/utils/seo-schema'

export interface SeoBreadcrumb {
  label: string
  to?: string
}

interface SeoInput {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
  imageAlt?: MaybeRefOrGetter<string | undefined>
  type?: MaybeRefOrGetter<'website' | 'article' | 'profile'>
  webPageType?: MaybeRefOrGetter<string | undefined>
  breadcrumbs?: MaybeRefOrGetter<SeoBreadcrumb[] | undefined>
  jsonLd?: MaybeRefOrGetter<JsonLdNode[] | undefined>
  list?: MaybeRefOrGetter<{ name: string; path: string }[] | undefined>
  faq?: MaybeRefOrGetter<{ q: string; a: string }[] | undefined>
  mainEntityId?: MaybeRefOrGetter<string | undefined>
  publishedTime?: MaybeRefOrGetter<string | undefined>
  modifiedTime?: MaybeRefOrGetter<string | undefined>
  section?: MaybeRefOrGetter<string | undefined>
  noindex?: MaybeRefOrGetter<boolean | undefined>
}

export function usePageSeo(input: SeoInput) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const { locale, t } = useLocale()
  const site = useSite()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

  const title = computed(() => toValue(input.title))
  const description = computed(() => toValue(input.description))
  const imageAlt = computed(() => toValue(input.imageAlt) || title.value)
  const type = computed(() => toValue(input.type) || 'website')
  const publishedTime = computed(() => toValue(input.publishedTime))
  const modifiedTime = computed(() => toValue(input.modifiedTime))
  const section = computed(() => toValue(input.section))
  const noindex = computed(() => toValue(input.noindex) === true)

  const url = computed(() => {
    const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '')
    return `${siteUrl}${path === '/' ? '/' : path}`
  })

  const imagePath = computed(() => {
    const raw = toValue(input.image)
    return raw && /\.(png|jpe?g|webp|gif)$/i.test(raw) ? raw : OG_IMAGE_PATH
  })
  const absoluteImage = computed(() => absoluteUrl(siteUrl, imagePath.value))

  const breadcrumbs = computed<SeoBreadcrumb[]>(() => {
    const raw = toValue(input.breadcrumbs)
    if (!raw || !raw.length) return []
    return [{ label: t('nav.home') || 'Home', to: '/' }, ...raw]
  })

  const graph = computed<JsonLdNode[]>(() => {
    const listItems = toValue(input.list)
    const faqItems = toValue(input.faq)
    const pageNode = webPageNode({
      siteUrl,
      url: url.value,
      title: title.value,
      description: description.value,
      locale: locale.value,
      type: toValue(input.webPageType) || 'WebPage',
      image: absoluteImage.value,
      breadcrumbId: breadcrumbs.value.length ? `${url.value}#breadcrumb` : undefined,
      datePublished: publishedTime.value,
      dateModified: modifiedTime.value,
    })
    if (listItems && listItems.length) pageNode.mainEntity = { '@id': `${url.value}#itemlist` }
    if (faqItems && faqItems.length) pageNode.mainEntity = { '@id': `${url.value}#faq` }
    const mainEntityId = toValue(input.mainEntityId)
    if (mainEntityId) pageNode.mainEntity = { '@id': mainEntityId }

    const nodes: JsonLdNode[] = [...siteGraphNodes(siteUrl, site), pageNode]
    if (breadcrumbs.value.length) {
      nodes.push(breadcrumbSchema(siteUrl, url.value, breadcrumbs.value))
    }
    if (listItems && listItems.length) {
      nodes.push(itemListSchema(siteUrl, url.value, title.value, listItems))
    }
    if (faqItems && faqItems.length) {
      nodes.push(faqSchema(url.value, faqItems))
    }
    const extra = toValue(input.jsonLd)
    if (extra && extra.length) nodes.push(...extra)
    return nodes
  })

  const serializedGraph = computed(() => JSON.stringify(graph.value).replace(/</g, '\\u003c'))

  const robots = computed(() =>
    noindex.value
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  )

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: url,
    ogImage: absoluteImage,
    ogImageAlt: imageAlt,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogImageType: 'image/png',
    ogLocale: () => (locale.value === 'am' ? 'am_ET' : 'en_US'),
    ogLocaleAlternate: () => (locale.value === 'am' ? 'en_US' : 'am_ET'),
    ogSiteName: SITE_NAME,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: absoluteImage,
    twitterImageAlt: imageAlt,
    articlePublishedTime: publishedTime,
    articleModifiedTime: modifiedTime,
    articleSection: section,
  })

  useHead(() => ({
    link: [{ rel: 'canonical', href: url.value }],
    meta: [
      { name: 'robots', content: robots.value },
      { name: 'googlebot', content: robots.value },
    ],
    script: [
      {
        key: 'json-ld',
        type: 'application/ld+json',
        innerHTML: serializedGraph.value,
      },
    ],
  }))

  return { title, description, url, absoluteImage, graph }
}
