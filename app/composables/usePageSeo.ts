import type { MaybeRefOrGetter } from 'vue'

interface SeoInput {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
  type?: MaybeRefOrGetter<'website' | 'article'>
}

export function usePageSeo(input: SeoInput) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const { locale } = useLocale()
  const siteUrl = config.public.siteUrl as string

  const title = computed(() => toValue(input.title))
  const description = computed(() => toValue(input.description))
  const image = computed(() => toValue(input.image) || '/images/og-cover.png')
  const type = computed(() => toValue(input.type) || 'website')
  const url = computed(() => {
    const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '')
    return `${siteUrl}${path === '/' ? '/' : path}`
  })
  const absoluteImage = computed(() => `${siteUrl}${image.value}`)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: url,
    ogImage: absoluteImage,
    ogImageAlt: () => title.value,
    ogLocale: () => (locale.value === 'am' ? 'am_ET' : 'en_US'),
    ogSiteName: 'St. Tsadkane Mariam Monastery',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: absoluteImage,
  })

  useHead({
    link: [{ rel: 'canonical', href: url }],
  })

  return { title, description, url, absoluteImage }
}
