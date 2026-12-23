<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const { t } = useLocale()
const c = useContent('home')
const eventsContent = useContent('events')
const servicesContent = useContent('services')
const teachingsContent = useContent('teachings')
const sermonsContent = useContent('sermons')
const galleryContent = useContent('gallery')
const site = useSite()

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
})

function categoryName(id: string, source: AnyContent): string | undefined {
  return (source.categories ?? []).find((cat: AnyContent) => cat.id === id)?.name
}

const todayIso = computed(() => new Date().toISOString().slice(0, 10))
const eventEnd = (event: AnyContent) => (event.dateEnd || event.dateStart) as string

const allEvents = computed<AnyContent[]>(() =>
  [...(eventsContent.value.events ?? [])].sort((a: AnyContent, b: AnyContent) =>
    String(a.dateStart).localeCompare(String(b.dateStart)),
  ),
)
const nextEvent = computed<AnyContent | null>(
  () => allEvents.value.find((event) => eventEnd(event) >= todayIso.value) ?? null,
)
const upcomingEvents = computed(() =>
  allEvents.value.filter((event) => eventEnd(event) >= todayIso.value).slice(0, 3),
)

const featuredTeachings = computed<AnyContent[]>(() => {
  const all: AnyContent[] = teachingsContent.value.articles ?? []
  const featured = all.filter((article) => article.featured)
  const rest = all.filter((article) => !article.featured)
  return [...featured, ...rest].slice(0, 3)
})

const previewServices = computed<AnyContent[]>(() =>
  (servicesContent.value.services ?? []).slice(0, 6),
)

const previewSermons = computed<AnyContent[]>(() =>
  (sermonsContent.value.items ?? []).slice(0, 2),
)

const previewGallery = computed<AnyContent[]>(() =>
  (galleryContent.value.albums ?? [])
    .map((album: AnyContent) => ({ ...album.images?.[0], album: album.title }))
    .filter((image: AnyContent) => image?.src)
    .slice(0, 4),
)
</script>

<template>
  <div>
    <HeroSection :hero="c.hero" :next-event="nextEvent" />

    <section class="section">
      <div class="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div v-reveal>
          <p class="eyebrow">{{ c.intro.eyebrow }}</p>
          <h2 class="mt-3 font-display text-3xl font-semibold leading-[1.12] text-fg sm:text-4xl lg:text-[2.75rem]">
            {{ c.intro.title }}
          </h2>
          <div class="prose-body mt-6">
            <p v-for="(paragraph, i) in c.intro.paragraphs" :key="i">{{ paragraph }}</p>
          </div>

          <figure class="mt-8 border-l-2 border-gold-500 pl-5">
            <blockquote class="font-display text-xl italic leading-relaxed text-fg sm:text-2xl">
              “{{ c.intro.quote }}”
            </blockquote>
            <figcaption class="mt-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-accent">
              {{ c.intro.quoteRef }}
            </figcaption>
          </figure>

          <dl class="mt-9 grid gap-5 border-t border-line pt-7 sm:grid-cols-3">
            <div v-for="stat in c.intro.stats" :key="stat.label">
              <dt class="font-display text-2xl font-semibold text-accent">{{ stat.value }}</dt>
              <dd class="mt-1 text-xs leading-relaxed text-muted">{{ stat.label }}</dd>
            </div>
          </dl>
        </div>

        <div v-reveal="120" class="relative">
          <div class="absolute -inset-3 rounded-[2.5rem] bg-accent-soft/70" aria-hidden="true" />
          <figure class="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-2.5 shadow-soft">
            <img
              :src="c.intro.image"
              :alt="c.intro.imageAlt"
              loading="lazy"
              width="800"
              height="600"
              class="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
            />
            <figcaption class="px-2 pb-1 pt-3 text-center text-xs font-medium text-muted">
              {{ c.intro.imageCaption }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="pb-16 sm:pb-20">
      <div class="container-page">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLink
            v-for="(link, i) in c.quickLinks"
            :key="link.to"
            v-reveal="i * 80"
            :to="link.to"
            class="card card-hover group flex flex-col p-6"
          >
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent transition duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-fg"
            >
              <Icon :name="link.icon" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-xl font-semibold leading-snug text-fg">
              {{ link.title }}
            </h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-muted">{{ link.text }}</p>
            <span class="link-arrow mt-4">
              {{ t('actions.learnMore') }}
              <Icon name="arrow-right" :size="15" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            :eyebrow="c.services.eyebrow"
            :title="c.services.title"
            :text="c.services.text"
          />
          <NuxtLink to="/services" class="btn btn-outline shrink-0">
            {{ t('actions.viewAll') }}
            <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="(service, i) in previewServices"
            :key="service.id"
            v-reveal="(i % 3) * 80"
            :to="`/services#${service.id}`"
            class="card card-hover group flex flex-col p-6"
          >
            <div class="flex items-start justify-between gap-3">
              <span
                class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent"
              >
                <Icon :name="service.icon" :size="21" />
              </span>
              <span
                v-if="service.amharicName"
                class="font-am text-base font-semibold text-muted"
                lang="am"
              >
                {{ service.amharicName }}
              </span>
            </div>
            <h3 class="mt-4 font-display text-2xl font-semibold leading-snug text-fg transition-colors group-hover:text-accent">
              {{ service.name }}
            </h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-muted">{{ service.summary }}</p>
            <span class="link-arrow mt-4">
              {{ t('actions.learnMore') }}
              <Icon name="arrow-right" :size="15" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            :eyebrow="c.teachings.eyebrow"
            :title="c.teachings.title"
            :text="c.teachings.text"
          />
          <NuxtLink to="/teachings" class="btn btn-outline shrink-0">
            {{ t('actions.readTeachings') }}
            <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ArticleCard
            v-for="(article, i) in featuredTeachings"
            :key="article.slug"
            v-reveal="i * 90"
            :article="article"
            :category-name="categoryName(article.category, teachingsContent)"
          />
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            :eyebrow="c.events.eyebrow"
            :title="c.events.title"
            :text="c.events.text"
          />
          <NuxtLink to="/events" class="btn btn-outline shrink-0">
            {{ t('actions.viewEvents') }}
            <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>

        <div v-if="upcomingEvents.length" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <EventCard
            v-for="(event, i) in upcomingEvents"
            :key="event.slug"
            v-reveal="i * 90"
            :event="event"
            :category-name="categoryName(event.category, eventsContent)"
          />
        </div>
        <p v-else class="mt-10 text-sm text-muted">{{ t('labels.noEvents') }}</p>

        <p class="mt-8 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Icon name="info" :size="15" class="mt-0.5 shrink-0" />
          {{ eventsContent.note }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            :eyebrow="c.gallery.eyebrow"
            :title="c.gallery.title"
            :text="c.gallery.text"
          />
          <NuxtLink to="/gallery" class="btn btn-outline shrink-0">
            {{ t('labels.viewGallery') }}
            <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <NuxtLink
            v-for="(image, i) in previewGallery"
            :key="image.src"
            v-reveal="i * 70"
            to="/gallery"
            class="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-soft"
            :aria-label="`${t('labels.viewGallery')}: ${image.caption}`"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              loading="lazy"
              width="800"
              height="600"
              class="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span
              class="absolute inset-0 bg-gradient-to-t from-burgundy-950/85 via-burgundy-950/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <span
              class="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <span class="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold-300">
                {{ image.album }}
              </span>
              <span class="mt-1 block text-sm font-medium leading-snug text-cream-50">
                {{ image.caption }}
              </span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="burgundy-surface relative overflow-hidden text-cream-50">
      <div class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />
      <div class="container-page relative py-14 sm:py-16 lg:py-20">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            :eyebrow="c.sermons.eyebrow"
            :title="c.sermons.title"
            :text="c.sermons.text"
            light
          />
          <NuxtLink to="/sermons" class="btn btn-light-outline shrink-0">
            {{ t('labels.viewSermons') }}
            <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-5 sm:grid-cols-2">
          <NuxtLink
            v-for="item in previewSermons"
            :key="item.slug"
            :to="`/sermons#${item.slug}`"
            class="group flex flex-col gap-5 rounded-3xl border border-cream-100/15 bg-cream-100/5 p-4 transition duration-300 hover:border-gold-300/50 hover:bg-cream-100/10 sm:flex-row sm:items-center sm:p-5"
          >
            <div class="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-40">
              <img
                :src="item.poster"
                :alt="item.title"
                loading="lazy"
                width="800"
                height="600"
                class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span class="absolute inset-0 bg-gradient-to-t from-burgundy-950/60 to-transparent" aria-hidden="true" />
              <span
                class="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-burgundy-950/75 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-gold-200 backdrop-blur"
              >
                <Icon :name="item.type === 'audio' ? 'headphones' : 'video'" :size="11" />
                {{ sermonsContent.labels[item.type === 'audio' ? 'audioSermon' : 'videoSermon'] }}
              </span>
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold-300">
                {{ item.category }} · {{ item.dateLabel }}
              </p>
              <h3 class="mt-1.5 font-display text-xl font-semibold leading-snug text-cream-50 sm:text-2xl">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-cream-100/70">
                {{ item.description }}
              </p>
              <span class="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-gold-300">
                <Icon :name="item.type === 'audio' ? 'play' : 'video'" :size="15" />
                {{ item.type === 'audio' ? t('actions.listenSermon') : t('actions.watchVideo') }}
                <Icon name="arrow-right" :size="15" />
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
      <div class="tibeb opacity-70" aria-hidden="true" />
    </section>

    <section class="section">
      <div class="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div v-reveal class="relative order-2 lg:order-1">
          <div class="absolute -inset-3 rounded-[2.5rem] bg-accent-soft/70" aria-hidden="true" />
          <img
            :src="c.visit.image"
            :alt="c.visit.imageAlt"
            loading="lazy"
            width="800"
            height="600"
            class="relative aspect-[4/3] w-full rounded-[2rem] border border-line object-cover shadow-soft"
          />
        </div>

        <div v-reveal="100" class="order-1 lg:order-2">
          <p class="eyebrow">{{ c.visit.eyebrow }}</p>
          <h2 class="mt-3 font-display text-3xl font-semibold leading-[1.12] text-fg sm:text-4xl lg:text-[2.75rem]">
            {{ c.visit.title }}
          </h2>
          <p class="mt-4 text-base leading-relaxed text-muted sm:text-lg">{{ c.visit.text }}</p>

          <ul class="mt-6 space-y-3">
            <li
              v-for="point in c.visit.points"
              :key="point"
              class="flex items-start gap-3 text-sm font-medium text-fg sm:text-base"
            >
              <span
                class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg"
              >
                <Icon name="check" :size="12" />
              </span>
              {{ point }}
            </li>
          </ul>

          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/visit" class="btn btn-primary">
              <Icon name="map-pin" :size="17" />
              {{ t('actions.planVisit') }}
            </NuxtLink>
            <a :href="`tel:${site.phoneHref}`" class="btn btn-outline">
              <Icon name="phone" :size="16" />
              {{ t('actions.callNow') }}
            </a>
          </div>
          <p class="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted">
            <Icon name="info" :size="15" class="mt-0.5 shrink-0" />
            {{ t('labels.confirmBeforeVisit') }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
