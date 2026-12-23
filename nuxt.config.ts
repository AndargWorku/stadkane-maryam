import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://www.tsadkanemariam.org'
const siteName = 'St. Tsadkane Mariam Monastery'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: siteName,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#5a1414' },
        {
          name: 'description',
          content:
            'The official bilingual website of St. Tsadkane Mariam Monastery — history, Divine Liturgy, teachings, feasts, gallery, sermons and visitor information.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: siteName },
        { property: 'og:image', content: `${siteUrl}/images/og-cover.png` },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/images/og-cover.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Noto+Serif+Ethiopic:wght@400;500;600;700;800&display=swap',
        },
      ],
      script: [
        {
          key: 'theme-init',
          innerHTML:
            "(function(){try{var t=localStorage.getItem('tm-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();",
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  runtimeConfig: {
    public: {
      siteUrl,
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [
        '/',
        '/about',
        '/services',
        '/teachings',
        '/events',
        '/gallery',
        '/sermons',
        '/visit',
        '/contact',
        '/sitemap.xml',
        '/teachings/our-father-in-heaven',
        '/teachings/the-virgin-mary-in-orthodox-faith',
        '/teachings/st-george-the-martyr',
        '/teachings/understanding-the-divine-liturgy',
        '/teachings/the-meaning-of-fasting',
        '/teachings/psalms-for-daily-prayer',
        '/events/timkat-epiphany',
        '/events/abiy-tsom-great-lent',
        '/events/fasika-resurrection',
        '/events/filseta-assumption-of-st-mary',
        '/events/meskel-finding-of-the-true-cross',
        '/events/hidar-tsion-st-mary-of-zion',
        '/events/genna-nativity',
      ],
    },
  },

  typescript: {
    strict: true,
  },
})
