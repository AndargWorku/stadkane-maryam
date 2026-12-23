import teachings from '../../content/en/teachings.json'
import events from '../../content/en/events.json'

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

  for (const page of staticPages) {
    entries.push(
      `  <url>\n    <loc>${base}${page.path === '/' ? '/' : page.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`,
    )
  }

  for (const article of teachings.articles) {
    entries.push(
      `  <url>\n    <loc>${base}/teachings/${article.slug}</loc>\n    <lastmod>${article.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
    )
  }

  for (const item of events.events) {
    entries.push(
      `  <url>\n    <loc>${base}/events/${item.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
    )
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
