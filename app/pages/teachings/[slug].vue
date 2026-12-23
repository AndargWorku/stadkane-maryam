<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'
import { articleSchema } from '~/utils/seo-schema'

const route = useRoute()
const { t, formatDate, locale } = useLocale()
const c = useContent('teachings')
const config = useRuntimeConfig()
const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

const slug = computed(() => String(route.params.slug))
const seoUrl = computed(() => `${siteUrl}/teachings/${slug.value}`)

const item = computed<AnyContent>(() => {
  const found = (c.value.articles ?? []).find((article: AnyContent) => article.slug === slug.value)
  if (!found) {
    throw createError({ statusCode: 404, statusMessage: 'Teaching not found', fatal: true })
  }
  return found
})

const categoryName = computed<string | undefined>(
  () => (c.value.categories ?? []).find((cat: AnyContent) => cat.id === item.value.category)?.name,
)

const related = computed<AnyContent[]>(() => {
  const all: AnyContent[] = c.value.articles ?? []
  const others = all.filter((article) => article.slug !== item.value.slug)
  const sameCategory = others.filter((article) => article.category === item.value.category)
  return [...sameCategory, ...others.filter((article) => article.category !== item.value.category)].slice(0, 3)
})

usePageSeo({
  title: () => item.value.title,
  description: () => item.value.excerpt,
  image: () => item.value.image,
  imageAlt: () => item.value.imageAlt || item.value.title,
  type: 'article',
  breadcrumbs: () => [
    { label: t('nav.teachings'), to: '/teachings' },
    { label: item.value.title },
  ],
  publishedTime: () => item.value.date,
  modifiedTime: () => item.value.date,
  section: () => categoryName.value,
  jsonLd: () => [
    articleSchema({
      siteUrl,
      url: seoUrl.value,
      title: item.value.title,
      description: item.value.excerpt,
      image: item.value.image,
      datePublished: item.value.date,
      dateModified: item.value.date,
      author: item.value.author,
      section: categoryName.value,
      locale: locale.value,
    }),
  ],
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="categoryName"
      :title="item.title"
      :subtitle="item.excerpt"
      :crumbs="[
        { label: t('nav.teachings'), to: '/teachings' },
        { label: item.title },
      ]"
    />

    <section class="section">
      <div class="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
        <article>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
            <span class="inline-flex items-center gap-2">
              <Icon name="feather" :size="15" class="text-accent" />
              {{ item.author }}
            </span>
            <span class="inline-flex items-center gap-2">
              <Icon name="calendar" :size="15" class="text-accent" />
              {{ formatDate(item.date) }}
            </span>
            <span class="inline-flex items-center gap-2">
              <Icon name="clock" :size="15" class="text-accent" />
              {{ item.readTime }} {{ t('labels.readTime') }}
            </span>
          </div>

          <figure class="mt-6 overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
            <img
              :src="item.image"
              :alt="item.imageAlt"
              width="800"
              height="600"
              class="aspect-[16/9] w-full object-cover"
            />
          </figure>

          <div class="prose-body mt-9">
            <template v-for="(block, i) in item.body" :key="i">
              <p v-if="block.type === 'p'">{{ block.text }}</p>
              <h3 v-else-if="block.type === 'h2'">{{ block.text }}</h3>
              <blockquote v-else-if="block.type === 'quote'">
                “{{ block.text }}”
                <footer
                  v-if="block.cite"
                  class="mt-3 font-body text-xs font-bold uppercase not-italic tracking-[0.14em] text-accent"
                >
                  — {{ block.cite }}
                </footer>
              </blockquote>
              <ul v-else-if="block.type === 'list'">
                <li v-for="(listItem, j) in block.items" :key="j">{{ listItem }}</li>
              </ul>
            </template>
          </div>

          <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <NuxtLink to="/teachings" class="link-arrow">
              <Icon name="arrow-left" :size="16" />
              {{ t('labels.backTo') }} {{ t('nav.teachings') }}
            </NuxtLink>
            <p v-if="item.source" class="text-xs text-muted">
              <span class="font-semibold">{{ t('labels.source') }}:</span> {{ item.source }}
            </p>
          </div>
        </article>

        <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div v-if="related.length" class="card p-6">
            <h2 class="font-display text-2xl font-semibold text-fg">
              {{ t('labels.relatedArticles') }}
            </h2>
            <ul class="mt-4 space-y-4">
              <li v-for="rel in related" :key="rel.slug" class="border-t border-line pt-4 first:border-t-0 first:pt-0">
                <NuxtLink :to="`/teachings/${rel.slug}`" class="group block">
                  <p class="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-accent">
                    {{ categoryName && rel.category === item.category ? categoryName : '' }}
                  </p>
                  <p class="mt-1 font-display text-lg font-semibold leading-snug text-fg transition-colors group-hover:text-accent">
                    {{ rel.title }}
                  </p>
                  <span class="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-accent">
                    {{ t('actions.readArticle') }}
                    <Icon name="arrow-right" :size="13" class="transition-transform group-hover:translate-x-1" />
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div class="burgundy-surface relative overflow-hidden rounded-3xl p-6 text-cream-50">
            <div class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
            <div class="relative">
              <span
                class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300"
              >
                <Icon name="map-pin" :size="21" />
              </span>
              <h2 class="mt-4 font-display text-2xl font-semibold text-cream-50">
                {{ t('actions.planVisit') }}
              </h2>
              <p class="mt-2 text-sm leading-relaxed text-cream-100/75">
                {{ t('labels.confirmBeforeVisit') }}
              </p>
              <NuxtLink to="/visit" class="btn btn-gold mt-5 w-full">
                {{ t('nav.visit') }}
                <Icon name="arrow-right" :size="16" />
              </NuxtLink>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>
