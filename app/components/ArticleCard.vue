<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

defineProps<{
  article: AnyContent
  categoryName?: string
}>()

const { t, formatDate } = useLocale()
</script>

<template>
  <NuxtLink
    :to="`/teachings/${article.slug}`"
    class="card card-hover group flex flex-col overflow-hidden"
  >
    <div class="relative aspect-[16/10] overflow-hidden">
      <img
        :src="article.image"
        :alt="article.imageAlt"
        loading="lazy"
        width="800"
        height="600"
        class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-burgundy-950/45 via-transparent to-transparent opacity-70"
        aria-hidden="true"
      />
      <span
        v-if="categoryName"
        class="absolute left-3 top-3 inline-flex items-center rounded-full bg-cream-50/95 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-burgundy-800 shadow-sm"
      >
        {{ categoryName }}
      </span>
      <span
        v-if="article.featured"
        class="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-burgundy-900 shadow"
        :title="t('labels.featured')"
      >
        <Icon name="star" :size="14" />
      </span>
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <h3
        class="font-display text-2xl font-semibold leading-snug text-fg transition-colors group-hover:text-accent"
      >
        {{ article.title }}
      </h3>
      <p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">{{ article.excerpt }}</p>

      <div class="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
        <span class="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
          <span class="inline-flex items-center gap-1.5">
            <Icon name="calendar" :size="13" />
            {{ formatDate(article.date) }}
          </span>
          <span class="opacity-40" aria-hidden="true">·</span>
          <span>{{ article.readTime }} {{ t('labels.readTime') }}</span>
        </span>
      </div>
      <span class="link-arrow mt-3 text-[0.82rem]">
        {{ t('actions.readArticle') }}
        <Icon name="arrow-right" :size="15" />
      </span>
    </div>
  </NuxtLink>
</template>
