<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const { t } = useLocale()
const c = useContent('events')

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.events') }],
  webPageType: 'CollectionPage',
  list: () =>
    ((c.value.events ?? []) as AnyContent[]).map((item) => ({
      name: String(item.title),
      path: `/events/${item.slug}`,
    })),
})

const activeCategory = ref('all')
const activeMonth = ref('all')

const categories = computed(() => [
  { id: 'all', name: t('labels.allCategories') },
  ...((c.value.categories ?? []) as AnyContent[]),
])

const months = computed<string[]>(() => c.value.months ?? [])
const todayIso = computed(() => new Date().toISOString().slice(0, 10))
const eventEnd = (event: AnyContent) => (event.dateEnd || event.dateStart) as string

const filtered = computed<AnyContent[]>(() => {
  const list: AnyContent[] = [...(c.value.events ?? [])].sort((a, b) =>
    String(a.dateStart).localeCompare(String(b.dateStart)),
  )
  return list.filter(
    (event) =>
      (activeCategory.value === 'all' || event.category === activeCategory.value) &&
      (activeMonth.value === 'all' || String(event.month) === activeMonth.value),
  )
})

const upcoming = computed(() => filtered.value.filter((event) => eventEnd(event) >= todayIso.value))
const past = computed(() => filtered.value.filter((event) => eventEnd(event) < todayIso.value))

function categoryName(id: string): string | undefined {
  return (c.value.categories ?? []).find((cat: AnyContent) => cat.id === id)?.name
}
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.events') }]"
    />

    <section class="section">
      <div class="container-page">
        <p
          class="flex items-start gap-3 rounded-2xl border border-line bg-surface-2 p-4 text-sm leading-relaxed text-muted sm:p-5"
        >
          <Icon name="info" :size="18" class="mt-0.5 shrink-0 text-accent" />
          <span>{{ c.note || t('labels.calendarNote') }}</span>
        </p>

        <div
          class="card mt-6 flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              {{ t('labels.category') }}
            </p>
            <div
              class="mt-2.5 flex flex-wrap gap-2"
              role="group"
              :aria-label="t('labels.category')"
            >
              <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                class="chip"
                :class="{ 'chip-active': activeCategory === cat.id }"
                :aria-pressed="activeCategory === cat.id"
                @click="activeCategory = cat.id"
              >
                {{ cat.name }}
              </button>
            </div>
          </div>

          <div class="w-full shrink-0 sm:w-56">
            <label
              for="event-month"
              class="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted"
            >
              {{ c.labels.monthFilter }}
            </label>
            <div class="relative mt-2">
              <select
                id="event-month"
                v-model="activeMonth"
                class="w-full appearance-none rounded-full border border-line bg-surface py-2.5 pl-4 pr-10 text-sm font-semibold text-fg outline-none transition focus:border-gold-500"
              >
                <option value="all">{{ t('labels.allMonths') }}</option>
                <option v-for="(month, i) in months" :key="i" :value="String(i + 1)">
                  {{ month }}
                </option>
              </select>
              <Icon
                name="chevron-down"
                :size="16"
                class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
              />
            </div>
          </div>
        </div>

        <template v-if="upcoming.length || past.length">
          <div v-if="upcoming.length" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <EventCard
              v-for="(event, i) in upcoming"
              :key="event.slug"
              v-reveal="(i % 3) * 80"
              :event="event"
              :category-name="categoryName(event.category)"
            />
          </div>

          <div v-if="past.length" class="mt-14">
            <div class="flex items-center gap-3">
              <h2 class="font-display text-2xl font-semibold text-fg sm:text-3xl">
                {{ t('labels.past') }}
              </h2>
              <span class="h-px flex-1 bg-line" aria-hidden="true" />
            </div>
            <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <EventCard
                v-for="event in past"
                :key="event.slug"
                :event="event"
                :category-name="categoryName(event.category)"
              />
            </div>
          </div>
        </template>

        <div v-else class="card mt-10 p-10 text-center">
          <span
            class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-muted"
          >
            <Icon name="calendar" :size="22" />
          </span>
          <p class="mt-4 font-display text-2xl font-semibold text-fg">{{ t('labels.noEvents') }}</p>
          <button
            type="button"
            class="link-arrow mt-4"
            @click="activeCategory = 'all'; activeMonth = 'all'"
          >
            {{ t('actions.clear') }}
            <Icon name="x" :size="14" />
          </button>
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="t('nav.visit')"
      :title="c.hero.title"
      :text="c.note || t('labels.calendarNote')"
      :primary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
      :secondary="{ label: t('nav.contact'), to: '/contact', icon: 'mail' }"
    />
  </div>
</template>
