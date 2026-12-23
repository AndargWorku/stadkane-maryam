<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

defineProps<{
  event: AnyContent
  categoryName?: string
}>()

const { t } = useLocale()
</script>

<template>
  <NuxtLink
    :to="`/events/${event.slug}`"
    class="card card-hover group flex flex-col overflow-hidden"
  >
    <div class="relative aspect-[16/10] overflow-hidden">
      <img
        :src="event.image"
        :alt="event.imageAlt"
        loading="lazy"
        width="800"
        height="600"
        class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-burgundy-950/50 via-transparent to-transparent opacity-70"
        aria-hidden="true"
      />
      <span
        v-if="categoryName"
        class="absolute left-3 top-3 inline-flex items-center rounded-full bg-cream-50/95 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-burgundy-800 shadow-sm"
      >
        {{ categoryName }}
      </span>
      <span
        v-if="event.featured"
        class="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-burgundy-900 shadow"
        :title="t('labels.featured')"
      >
        <Icon name="star" :size="14" />
      </span>
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-center gap-2 text-xs font-semibold text-accent">
        <Icon name="calendar" :size="14" />
        <span>{{ event.gregorianLabel }}</span>
      </div>
      <p class="mt-1 text-[0.72rem] text-muted">{{ event.ethiopianLabel }}</p>

      <h3
        class="mt-3 font-display text-2xl font-semibold leading-snug text-fg transition-colors group-hover:text-accent"
      >
        {{ event.title }}
      </h3>
      <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{{ event.excerpt }}</p>

      <div class="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
        <span class="inline-flex min-w-0 items-center gap-1.5">
          <Icon name="map-pin" :size="14" class="shrink-0" />
          <span class="truncate">{{ event.location }}</span>
        </span>
        <span class="link-arrow shrink-0 text-[0.8rem]">
          {{ t('actions.viewEvent') }}
          <Icon name="arrow-right" :size="15" />
        </span>
      </div>
    </div>
  </NuxtLink>
</template>
