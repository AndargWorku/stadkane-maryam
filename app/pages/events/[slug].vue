<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'
import { eventSchema } from '~/utils/seo-schema'

const route = useRoute()
const { t, locale } = useLocale()
const c = useContent('events')
const config = useRuntimeConfig()
const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

const slug = computed(() => String(route.params.slug))
const seoUrl = computed(() => `${siteUrl}/events/${slug.value}`)

const event = computed<AnyContent>(() => {
  const found = (c.value.events ?? []).find((item: AnyContent) => item.slug === slug.value)
  if (!found) {
    throw createError({ statusCode: 404, statusMessage: 'Event not found', fatal: true })
  }
  return found
})

const categoryName = computed<string | undefined>(
  () => (c.value.categories ?? []).find((cat: AnyContent) => cat.id === event.value.category)?.name,
)

const related = computed<AnyContent[]>(() => {
  const all: AnyContent[] = c.value.events ?? []
  return all
    .filter((item) => item.slug !== event.value.slug)
    .sort((a, b) => String(a.dateStart).localeCompare(String(b.dateStart)))
    .slice(0, 3)
})

usePageSeo({
  title: () => event.value.title,
  description: () => event.value.excerpt,
  image: () => event.value.image,
  imageAlt: () => event.value.imageAlt || event.value.title,
  breadcrumbs: () => [
    { label: t('nav.events'), to: '/events' },
    { label: event.value.title },
  ],
  jsonLd: () => [
    eventSchema({
      siteUrl,
      url: seoUrl.value,
      title: event.value.title,
      description: [event.value.excerpt, ...((event.value.description ?? []) as string[])].join(' '),
      image: event.value.image,
      startDate: event.value.dateStart,
      endDate: event.value.dateEnd || undefined,
      location: event.value.location,
      locale: locale.value,
    }),
  ],
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="categoryName"
      :title="event.title"
      :subtitle="event.excerpt"
      :crumbs="[
        { label: t('nav.events'), to: '/events' },
        { label: event.title },
      ]"
    />

    <section class="section">
      <div class="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
        <article>
          <figure class="overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
            <img
              :src="event.image"
              :alt="event.imageAlt"
              width="800"
              height="600"
              class="aspect-[16/10] w-full object-cover"
            />
          </figure>

          <div class="prose-body mt-8">
            <p v-for="(paragraph, i) in event.description" :key="i">{{ paragraph }}</p>
          </div>

          <div
            class="mt-9 flex items-start gap-3 rounded-2xl border border-line bg-surface-2 p-5 text-sm leading-relaxed text-muted"
          >
            <Icon name="info" :size="18" class="mt-0.5 shrink-0 text-accent" />
            <div>
              <p class="font-semibold text-fg">{{ c.labels.beforeYouCome }}</p>
              <p class="mt-1">{{ c.labels.beforeYouComeText }}</p>
            </div>
          </div>

          <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <NuxtLink to="/events" class="link-arrow">
              <Icon name="arrow-left" :size="16" />
              {{ t('labels.backTo') }} {{ t('nav.events') }}
            </NuxtLink>
            <p class="flex items-center gap-2 text-xs text-muted">
              <Icon name="info" :size="14" class="shrink-0" />
              {{ c.note || t('labels.calendarNote') }}
            </p>
          </div>
        </article>

        <aside class="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div class="card p-6">
            <span v-if="categoryName" class="badge">{{ categoryName }}</span>
            <dl class="mt-5 space-y-5 text-sm">
              <div class="flex items-start gap-3.5">
                <span
                  class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent"
                >
                  <Icon name="calendar" :size="19" />
                </span>
                <div class="min-w-0">
                  <dt class="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted">
                    {{ c.labels.gregorianDate }}
                  </dt>
                  <dd class="mt-0.5 font-semibold text-fg">{{ event.gregorianLabel }}</dd>
                  <dt class="mt-3 text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted">
                    {{ c.labels.ethiopianDate }}
                  </dt>
                  <dd class="mt-0.5 font-semibold text-fg">{{ event.ethiopianLabel }}</dd>
                </div>
              </div>
              <div class="flex items-start gap-3.5 border-t border-line pt-5">
                <span
                  class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent"
                >
                  <Icon name="map-pin" :size="19" />
                </span>
                <div class="min-w-0">
                  <dt class="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted">
                    {{ t('labels.location') }}
                  </dt>
                  <dd class="mt-0.5 font-semibold text-fg">{{ event.location }}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div v-if="event.highlights?.length" class="card p-6">
            <h2 class="font-display text-2xl font-semibold text-fg">
              {{ c.labels.highlights }}
            </h2>
            <ul class="mt-4 space-y-3 text-sm text-fg/85">
              <li
                v-for="highlight in event.highlights"
                :key="highlight"
                class="flex items-start gap-2.5"
              >
                <span
                  class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
                >
                  <Icon name="star" :size="12" />
                </span>
                <span>{{ highlight }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-3">
            <NuxtLink to="/visit" class="btn btn-primary w-full">
              <Icon name="map-pin" :size="17" />
              {{ t('actions.planVisit') }}
            </NuxtLink>
            <NuxtLink to="/contact" class="btn btn-outline w-full">
              <Icon name="message-circle" :size="16" />
              {{ t('nav.contact') }}
            </NuxtLink>
          </div>
        </aside>
      </div>
    </section>

    <section v-if="related.length" class="section border-t border-line bg-surface-2">
      <div class="container-page">
        <SectionHeading :title="t('labels.relatedEvents')" />
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <EventCard
            v-for="(item, i) in related"
            :key="item.slug"
            v-reveal="i * 80"
            :event="item"
            :category-name="
              (c.categories ?? []).find((cat: AnyContent) => cat.id === item.category)?.name
            "
          />
        </div>
      </div>
    </section>
  </div>
</template>
