<script setup lang="ts">
const { t, ui, locale } = useLocale()
const site = useSite()

const year = new Date().getFullYear()
const brandName = computed(() => (locale.value === 'am' ? ui.value.siteNameAm : ui.value.siteName))

const exploreLinks = [
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/teachings', key: 'teachings' },
  { to: '/events', key: 'events' },
  { to: '/gallery', key: 'gallery' },
  { to: '/sermons', key: 'sermons' },
]

const visitLinks = [
  { to: '/visit', key: 'visit' },
  { to: '/contact', key: 'contact' },
  { to: '/events', key: 'events' },
  { to: '/services', key: 'services' },
]
</script>

<template>
  <footer class="burgundy-surface relative mt-auto overflow-hidden text-cream-100/70">
    <div class="tibeb opacity-70" aria-hidden="true" />
    <div
      class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.04]"
      aria-hidden="true"
    />

    <div class="container-page relative py-14 lg:py-16">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_0.9fr_1.25fr]">
        <div>
          <div class="flex items-center gap-3">
            <MonasteryEmblem :size="50" />
            <div>
              <p class="font-display text-2xl font-semibold text-cream-50">{{ brandName }}</p>
              <p class="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                {{ ui.denomination }}
              </p>
            </div>
          </div>
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-cream-100/70">
            {{ ui.footer.blurb }}
          </p>
          <div class="mt-6 flex items-center gap-2.5">
            <a
              v-for="social in site.socials"
              :key="social.id"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.name"
              :title="social.name"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 text-cream-100/80 transition hover:border-gold-300 hover:bg-cream-100/5 hover:text-gold-200"
            >
              <SocialIcon :network="social.id" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2
            id="footer-explore"
            class="font-body text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-300"
          >
            {{ ui.footer.exploreTitle }}
          </h2>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="link in exploreLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="link-underline text-cream-100/75 transition-colors hover:text-cream-50"
              >
                {{ t(`nav.${link.key}`) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-visit">
          <h2
            id="footer-visit"
            class="font-body text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-300"
          >
            {{ ui.footer.visitTitle }}
          </h2>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="link in visitLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="link-underline text-cream-100/75 transition-colors hover:text-cream-50"
              >
                {{ t(`nav.${link.key}`) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div>
          <h2 class="font-body text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-300">
            {{ ui.footer.contactTitle }}
          </h2>
          <ul class="mt-4 space-y-3.5 text-sm">
            <li class="flex items-start gap-3">
              <Icon name="phone" :size="16" class="mt-0.5 shrink-0 text-gold-300" />
              <a
                :href="`tel:${site.phoneHref}`"
                class="text-cream-100/80 transition-colors hover:text-cream-50"
              >
                {{ site.phone }}
              </a>
            </li>
            <li class="flex items-start gap-3">
              <Icon name="mail" :size="16" class="mt-0.5 shrink-0 text-gold-300" />
              <a
                :href="`mailto:${site.email}`"
                class="break-all text-cream-100/80 transition-colors hover:text-cream-50"
              >
                {{ site.email }}
              </a>
            </li>
            <li class="flex items-start gap-3">
              <Icon name="message-circle" :size="16" class="mt-0.5 shrink-0 text-gold-300" />
              <a
                :href="`https://wa.me/${site.whatsapp}`"
                target="_blank"
                rel="noopener noreferrer"
                class="text-cream-100/80 transition-colors hover:text-cream-50"
              >
                WhatsApp
              </a>
            </li>
            <li class="flex items-start gap-3">
              <Icon name="map-pin" :size="16" class="mt-0.5 shrink-0 text-gold-300" />
              <span class="text-cream-100/80">{{ locale === 'am' ? 'ኢትዮጵያ' : 'Ethiopia' }}</span>
            </li>
          </ul>
          <p class="mt-5 text-xs leading-relaxed text-cream-100/45">
            {{ ui.footer.note }}
          </p>
        </div>
      </div>

      <div class="mt-12 border-t border-cream-100/10 pt-8">
        <p class="max-w-3xl font-display text-lg italic leading-relaxed text-cream-50/90">
          {{ ui.footer.verse }}
          <span class="ml-2 font-body text-[0.68rem] font-bold uppercase tracking-[0.16em] not-italic text-gold-300">
            {{ ui.footer.verseRef }}
          </span>
        </p>
      </div>

      <div
        class="mt-7 flex flex-col gap-2.5 text-xs text-cream-100/45 md:flex-row md:items-center md:justify-between"
      >
        <p>© {{ year }} {{ brandName }}. {{ ui.footer.rights }}</p>
        <p>{{ ui.footer.credit }}</p>
      </div>
    </div>
  </footer>
</template>
