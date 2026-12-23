import { pageContent, type PageKey } from './useContent'

export interface SearchItem {
  type: 'page' | 'teaching' | 'event' | 'sermon' | 'service'
  title: string
  excerpt: string
  to: string
  meta?: string
}

const pageKeys: PageKey[] = [
  'home',
  'about',
  'services',
  'teachings',
  'events',
  'gallery',
  'sermons',
  'visit',
  'contact',
]

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ')
}

export function useSearch() {
  const { locale, t } = useLocale()

  const index = computed<SearchItem[]>(() => {
    const loc = locale.value
    const items: SearchItem[] = []

    for (const key of pageKeys) {
      const page = pageContent(loc, key)
      items.push({
        type: 'page',
        title: t(`nav.${key}`),
        excerpt: page?.hero?.subtitle ?? '',
        to: key === 'home' ? '/' : `/${key}`,
      })
    }

    const teachings = pageContent(loc, 'teachings')
    for (const article of teachings.articles ?? []) {
      const category = (teachings.categories ?? []).find((c: any) => c.id === article.category)
      items.push({
        type: 'teaching',
        title: article.title,
        excerpt: article.excerpt,
        to: `/teachings/${article.slug}`,
        meta: category?.name,
      })
    }

    const events = pageContent(loc, 'events')
    for (const event of events.events ?? []) {
      items.push({
        type: 'event',
        title: event.title,
        excerpt: event.excerpt,
        to: `/events/${event.slug}`,
        meta: event.gregorianLabel,
      })
    }

    const sermons = pageContent(loc, 'sermons')
    for (const item of sermons.items ?? []) {
      items.push({
        type: 'sermon',
        title: item.title,
        excerpt: item.description,
        to: `/sermons#${item.slug}`,
        meta: item.dateLabel,
      })
    }

    const services = pageContent(loc, 'services')
    for (const service of services.services ?? []) {
      items.push({
        type: 'service',
        title: service.name,
        excerpt: service.summary,
        to: `/services#${service.id}`,
      })
    }

    return items
  })

  function search(query: string): SearchItem[] {
    const tokens = normalize(query).split(/\s+/).filter(Boolean)
    if (!tokens.length) return []
    return index.value
      .map((item) => {
        const haystack = normalize(`${item.title} ${item.excerpt} ${item.meta ?? ''}`)
        let score = 0
        for (const token of tokens) {
          if (!haystack.includes(token)) return null
          if (normalize(item.title).includes(token)) score += 3
          else if (haystack.includes(token)) score += 1
        }
        return { item, score }
      })
      .filter((entry): entry is { item: SearchItem; score: number } => entry !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20)
      .map((entry) => entry.item)
  }

  const suggestions = computed<SearchItem[]>(() => {
    const loc = locale.value
    const events = pageContent(loc, 'events').events ?? []
    const teachings = pageContent(loc, 'teachings').articles ?? []
    const sermons = pageContent(loc, 'sermons').items ?? []
    const picks: SearchItem[] = []
    if (events[0]) picks.push({ type: 'event', title: events[0].title, excerpt: '', to: `/events/${events[0].slug}` })
    if (teachings[0]) picks.push({ type: 'teaching', title: teachings[0].title, excerpt: '', to: `/teachings/${teachings[0].slug}` })
    if (sermons[0]) picks.push({ type: 'sermon', title: sermons[0].title, excerpt: '', to: `/sermons#${sermons[0].slug}` })
    return picks
  })

  return { index, search, suggestions }
}
