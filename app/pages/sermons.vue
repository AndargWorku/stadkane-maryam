<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const { t } = useLocale()
const c = useContent('sermons')
const site = useSite()

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.sermons') }],
  webPageType: 'CollectionPage',
})

const typeFilter = ref<'all' | 'audio' | 'video'>('all')
const languageFilter = ref<'all' | 'en' | 'am'>('all')

const labels = computed(() => c.value.labels as Record<string, any>)

const typeOptions = computed(() => [
  { id: 'all', label: labels.value.allTypes as string },
  { id: 'audio', label: labels.value.audio as string },
  { id: 'video', label: labels.value.video as string },
])

const languageOptions = computed(() => [
  { id: 'all', label: labels.value.allLanguages as string },
  { id: 'en', label: labels.value.languages.en as string },
  { id: 'am', label: labels.value.languages.am as string },
])

const filtered = computed<AnyContent[]>(() =>
  ((c.value.items ?? []) as AnyContent[]).filter(
    (item) =>
      (typeFilter.value === 'all' || item.type === typeFilter.value) &&
      (languageFilter.value === 'all' || item.language === languageFilter.value),
  ),
)

const audioItems = computed(() => filtered.value.filter((item) => item.type === 'audio'))
const videoItems = computed(() => filtered.value.filter((item) => item.type === 'video'))

function resetFilters() {
  typeFilter.value = 'all'
  languageFilter.value = 'all'
}
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.sermons') }]"
    />

    <section class="section">
      <div class="container-page">
        <div
          class="card flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              {{ t('labels.filterBy') }}
            </p>
            <div class="mt-2.5 flex flex-wrap gap-2" role="group" :aria-label="t('labels.filterBy')">
              <button
                v-for="option in typeOptions"
                :key="option.id"
                type="button"
                class="chip"
                :class="{ 'chip-active': typeFilter === option.id }"
                :aria-pressed="typeFilter === option.id"
                @click="typeFilter = option.id as 'all' | 'audio' | 'video'"
              >
                {{ option.label }}
              </button>
            </div>
          </div>

          <div>
            <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              {{ labels.languageFilter }}
            </p>
            <div
              class="mt-2.5 flex flex-wrap gap-2"
              role="group"
              :aria-label="labels.languageFilter"
            >
              <button
                v-for="option in languageOptions"
                :key="option.id"
                type="button"
                class="chip"
                :class="{ 'chip-active': languageFilter === option.id }"
                :aria-pressed="languageFilter === option.id"
                @click="languageFilter = option.id as 'all' | 'en' | 'am'"
              >
                {{ option.label }}
              </button>
            </div>
          </div>
        </div>

        <template v-if="filtered.length">
          <div v-if="audioItems.length" class="mt-12">
            <div class="flex items-center gap-3">
              <span
                class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent"
              >
                <Icon name="headphones" :size="19" />
              </span>
              <h2 class="font-display text-2xl font-semibold text-fg sm:text-3xl">
                {{ labels.audioSermon }}
              </h2>
              <span class="h-px flex-1 bg-line" aria-hidden="true" />
            </div>
            <div class="mt-5 grid gap-5 lg:grid-cols-2">
              <MediaPlayer
                v-for="(item, i) in audioItems"
                :key="item.slug"
                v-reveal="(i % 2) * 80"
                :item="item"
                class="scroll-mt-28"
              />
            </div>
          </div>

          <div v-if="videoItems.length" :class="audioItems.length ? 'mt-14' : 'mt-12'">
            <div class="flex items-center gap-3">
              <span
                class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent"
              >
                <Icon name="video" :size="19" />
              </span>
              <h2 class="font-display text-2xl font-semibold text-fg sm:text-3xl">
                {{ labels.videoSermon }}
              </h2>
              <span class="h-px flex-1 bg-line" aria-hidden="true" />
            </div>
            <div class="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <VideoEmbed
                v-for="(item, i) in videoItems"
                :key="item.slug || item.title"
                v-reveal="(i % 3) * 80"
                :item="item"
                :channel-url="site.youtubeChannelUrl"
              />
            </div>
          </div>
        </template>

        <div v-else class="card mt-10 p-10 text-center">
          <span
            class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-muted"
          >
            <Icon name="headphones" :size="22" />
          </span>
          <p class="mt-4 font-display text-2xl font-semibold text-fg">{{ labels.noResults }}</p>
          <button type="button" class="link-arrow mt-4" @click="resetFilters">
            {{ t('actions.clear') }}
            <Icon name="x" :size="14" />
          </button>
        </div>

        <p
          v-if="c.note"
          class="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-surface-2 p-4 text-sm leading-relaxed text-muted sm:p-5"
        >
          <Icon name="info" :size="18" class="mt-0.5 shrink-0 text-accent" />
          <span>{{ c.note }}</span>
        </p>
      </div>
    </section>

    <CtaBand
      :eyebrow="t('nav.visit')"
      :title="c.hero.title"
      :text="c.hero.subtitle"
      :primary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
      :secondary="{ label: t('actions.readTeachings'), to: '/teachings', icon: 'book-open' }"
    />
  </div>
</template>
