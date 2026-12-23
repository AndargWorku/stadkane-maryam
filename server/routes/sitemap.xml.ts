import teachings from '../../content/en/teachings.json'
import events from '../../content/en/events.json'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const base = String(config.public.siteUrl || '').replace(/\/$/, '')

  const today = new Date().toISOString().slice(0, 10)

  const staticPages: { path: string; changefreq: string; priority: string }[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/about', changefreq: 'monthly', priority: '0.8' },
    { path: '/services', changefreq: 'monthly', priority: '0.8' },
    { path: '/teachings', changefreq: 'weekly', priority: '0.8' },
    { path: '/events', changefreq: 'weekly', priority: '0.9' },
    { path: '/gallery', changefreq: 'monthly', priority: '0.7' },
    { path: '/sermons', changefreq: 'weekly', priority: '0.7' },
    { path: '/visit', changefreq: 'monthly', priority: '0.8' },
    { path: '/contact', changefreq: 'monthly', priority: '0.6' },
  ]

  const entries: string[] = []

  function entry(loc: string, lastmod: string, changefreq: string, priority: string) {
    entries.push(
      `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
    )
  }

  for (const page of staticPages) {
    entry(`${base}${page.path === '/' ? '/' : page.path}`, today, page.changefreq, page.priority)
  }

  for (const article of teachings.articles) {
    entry(`${base}/teachings/${article.slug}`, article.date || today, 'monthly', '0.7')
  }

  for (const item of events.events) {
    entry(`${base}/events/${item.slug}`, today, 'monthly', '0.6')
  }

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
})
