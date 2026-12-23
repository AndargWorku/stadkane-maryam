<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const { t } = useLocale()
const c = useContent('teachings')

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.teachings') }],
  webPageType: 'CollectionPage',
  list: () =>
    ((c.value.articles ?? []) as AnyContent[]).map((article) => ({
      name: String(article.title),
      path: `/teachings/${article.slug}`,
    })),
})

const activeCategory = ref('all')

const categories = computed(() => [
  { id: 'all', name: t('labels.allCategories') },
  ...((c.value.categories ?? []) as AnyContent[]),
])

const filtered = computed<AnyContent[]>(() => {
  const articles: AnyContent[] = c.value.articles ?? []
  return activeCategory.value === 'all'
    ? articles
    : articles.filter((article) => article.category === activeCategory.value)
})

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
      :crumbs="[{ label: t('nav.teachings') }]"
    />

    <section class="section">
      <div class="container-page">
        <div class="flex flex-wrap items-center gap-2" role="group" :aria-label="t('labels.filterBy')">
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

        <div
          v-if="filtered.length"
          class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <ArticleCard
            v-for="(article, i) in filtered"
            :key="article.slug"
            v-reveal="(i % 3) * 80"
            :article="article"
            :category-name="categoryName(article.category)"
          />
        </div>

        <div v-else class="card mt-10 p-10 text-center">
          <Icon name="book-open" :size="32" class="mx-auto text-accent" />
          <p class="mt-4 font-display text-2xl font-semibold text-fg">{{ t('labels.noTeachings') }}</p>
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :text="c.hero.subtitle"
      :primary="{ label: t('actions.viewEvents'), to: '/events', icon: 'calendar-heart' }"
      :secondary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
    />
  </div>
</template>
