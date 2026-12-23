<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const { t } = useLocale()
const c = useContent('contact')
const site = useSite()

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.contact') }],
  webPageType: 'ContactPage',
  faq: () => (c.value.faq?.items ?? []) as { q: string; a: string }[],
})

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

async function copyAccount() {
  try {
    await navigator.clipboard.writeText(String(c.value.support.accountNumber))
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})

const channels = computed<AnyContent[]>(() => [
  {
    ...c.value.channels.phone,
    value: site.phone,
    href: `tel:${site.phoneHref}`,
    external: false,
    actionIcon: 'phone',
  },
  {
    ...c.value.channels.email,
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
    actionIcon: 'mail',
  },
  {
    ...c.value.channels.whatsapp,
    value: '',
    href: `https://wa.me/${site.whatsapp}`,
    external: true,
    actionIcon: 'message-circle',
  },
])
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.contact') }]"
    />

    <section class="section">
      <div class="container-page">
        <p
          v-if="c.note"
          class="flex items-start gap-3 rounded-2xl border border-gold-500/40 bg-accent-soft/60 p-4 text-sm leading-relaxed text-fg/85 sm:p-5"
        >
          <Icon name="triangle-alert" :size="18" class="mt-0.5 shrink-0 text-accent" />
          <span>{{ c.note }}</span>
        </p>

        <div class="mt-12">
          <SectionHeading :eyebrow="c.channels.eyebrow" :title="c.channels.title" align="center" />
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(channel, i) in channels"
            :key="channel.title"
            v-reveal="i * 70"
            class="card flex flex-col p-6"
          >
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent"
            >
              <Icon :name="channel.icon" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-2xl font-semibold leading-snug text-fg">
              {{ channel.title }}
            </h3>
            <p v-if="channel.value" class="mt-1 break-words text-sm font-semibold text-accent">
              {{ channel.value }}
            </p>
            <p class="mt-2.5 text-sm leading-relaxed text-muted">{{ channel.text }}</p>
            <a
              v-if="channel.external"
              :href="channel.href"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline mt-auto w-full"
            >
              <Icon :name="channel.actionIcon" :size="16" />
              {{ channel.action }}
            </a>
            <a v-else :href="channel.href" class="btn btn-outline mt-auto w-full">
              <Icon :name="channel.actionIcon" :size="16" />
              {{ channel.action }}
            </a>
          </article>

          <article v-reveal="210" class="card flex flex-col p-6">
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent"
            >
              <Icon :name="c.channels.location.icon" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-2xl font-semibold leading-snug text-fg">
              {{ c.channels.location.title }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-muted">
              {{ c.channels.location.text }}
            </p>
            <NuxtLink to="/visit" class="btn btn-outline mt-auto w-full">
              <Icon name="map-pin" :size="16" />
              {{ c.channels.location.action }}
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="container-page">
        <div class="burgundy-surface relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
          <MonasteryEmblem class="pointer-events-none absolute -right-10 -top-10 w-56 opacity-10" />
          <div class="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
            <div>
              <p class="eyebrow text-gold-300">{{ c.support.eyebrow }}</p>
              <h2 class="mt-3 font-display text-3xl font-semibold text-cream-50 sm:text-4xl">
                {{ c.support.title }}
              </h2>
              <p class="mt-4 text-sm leading-relaxed text-cream-100/80 sm:text-base">
                {{ c.support.text }}
              </p>
              <p class="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-cream-100/65">
                <Icon name="info" :size="16" class="mt-0.5 shrink-0 text-gold-300" />
                <span>{{ c.support.note }}</span>
              </p>
            </div>
            <div class="rounded-3xl border border-gold-400/30 bg-burgundy-950/45 p-6 sm:p-7">
              <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold-300">
                {{ c.support.bankLabel }}
              </p>
              <p class="mt-1.5 font-display text-2xl font-semibold leading-snug text-cream-50">
                {{ c.support.bankName }}
              </p>
              <p class="mt-6 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold-300">
                {{ c.support.accountLabel }}
              </p>
              <div class="mt-2 flex flex-wrap items-center justify-between gap-4">
                <p class="font-mono text-2xl font-bold tracking-[0.06em] text-cream-50 sm:text-[1.7rem]">
                  {{ c.support.accountNumber }}
                </p>
                <button type="button" class="btn btn-gold px-5 py-2.5 text-sm" @click="copyAccount">
                  <Icon :name="copied ? 'check' : 'copy'" :size="16" />
                  {{ copied ? c.support.copied : c.support.copy }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="site.socials.length" class="section border-y border-line bg-surface-2">
      <div class="container-page grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
        <SectionHeading :eyebrow="c.social.eyebrow" :title="c.social.title" :text="c.social.text" />
        <div class="flex flex-wrap gap-3">
          <a
            v-for="social in site.socials"
            :key="social.id"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="card card-hover inline-flex items-center gap-3 px-5 py-3.5 text-sm font-semibold text-fg"
          >
            <SocialIcon :network="social.id" :size="20" class="text-accent" />
            {{ social.name }}
            <Icon name="arrow-up-right" :size="15" class="text-muted" />
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <SectionHeading :eyebrow="c.faq.eyebrow" :title="c.faq.title" align="center" />

        <div class="mx-auto mt-10 max-w-3xl space-y-3">
          <details
            v-for="(item, i) in c.faq.items"
            :key="i"
            class="card group overflow-hidden p-0"
            :open="i === 0"
          >
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-xl font-semibold text-fg transition-colors hover:text-accent sm:p-6 sm:text-2xl [&::-webkit-details-marker]:hidden"
            >
              <span>{{ item.q }}</span>
              <span
                class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-accent transition-transform duration-300 group-open:rotate-180"
              >
                <Icon name="chevron-down" :size="16" />
              </span>
            </summary>
            <div class="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-[0.95rem]">
              {{ item.a }}
            </div>
          </details>
        </div>

        <div
          class="mx-auto mt-10 flex max-w-3xl items-start gap-3 rounded-2xl border border-line bg-surface-2 p-5"
        >
          <Icon name="shield" :size="18" class="mt-0.5 shrink-0 text-accent" />
          <div>
            <p class="text-sm font-semibold text-fg">{{ c.privacy.title }}</p>
            <p class="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{{ c.privacy.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="t('nav.visit')"
      :title="c.hero.title"
      :text="c.hero.subtitle"
      :primary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
      :secondary="{ label: t('actions.viewEvents'), to: '/events', icon: 'calendar-heart' }"
    />
  </div>
</template>
