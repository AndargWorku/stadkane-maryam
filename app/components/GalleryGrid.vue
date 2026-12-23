<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

withDefaults(
  defineProps<{
    images: AnyContent[]
    expandLabel?: string
  }>(),
  { expandLabel: 'View larger image' },
)

const emit = defineEmits<{ open: [index: number] }>()
</script>

<template>
  <div class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
    <button
      v-for="(img, i) in images"
      :key="`${img.src}-${i}`"
      v-reveal="(i % 4) * 70"
      type="button"
      class="group relative overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift"
      :aria-label="`${expandLabel}: ${img.caption || img.alt}`"
      @click="emit('open', i)"
    >
      <span class="block aspect-[4/3] overflow-hidden">
        <img
          :src="img.src"
          :alt="img.alt"
          loading="lazy"
          width="800"
          height="600"
          class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </span>
      <span
        class="pointer-events-none absolute inset-0 bg-gradient-to-t from-burgundy-950/85 via-burgundy-950/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      />
      <span
        class="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        <span class="flex items-end justify-between gap-2">
          <span class="text-sm font-medium leading-snug text-cream-50">{{ img.caption }}</span>
          <span
            class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-50/15 text-cream-50 backdrop-blur"
          >
            <Icon name="maximize-2" :size="15" />
          </span>
        </span>
      </span>
    </button>
  </div>
</template>
