<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const props = defineProps<{
  item: AnyContent
  channelUrl?: string
}>()

const sermons = useContent('sermons')
const labels = computed(() => sermons.value.labels as Record<string, string>)

const playing = ref(false)
const hasEmbed = computed(() => !!props.item.youtubeId)
const externalUrl = computed(
  () => (props.item.url as string) || props.channelUrl || 'https://www.youtube.com/',
)
const embedUrl = computed(
  () => `https://www.youtube-nocookie.com/embed/${props.item.youtubeId}?autoplay=1&rel=0`,
)
</script>

<template>
  <article class="card group overflow-hidden">
    <div class="relative aspect-video w-full overflow-hidden bg-espresso-950">
      <template v-if="playing && hasEmbed">
        <iframe
          :src="embedUrl"
          :title="item.title"
          class="absolute inset-0 h-full w-full"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        />
      </template>
      <template v-else>
        <img
          :src="item.poster"
          :alt="item.title"
          loading="lazy"
          width="800"
          height="600"
          class="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
        />
        <span
          class="absolute inset-0 bg-gradient-to-t from-burgundy-950/85 via-burgundy-950/20 to-transparent"
          aria-hidden="true"
        />
        <span
          class="badge absolute left-4 top-4 bg-cream-50/95 text-burgundy-800"
        >
          <Icon name="video" :size="12" />
          {{ labels.videoSermon }}
        </span>

        <button
          v-if="hasEmbed"
          type="button"
          class="absolute inset-0 flex items-center justify-center"
          :aria-label="`${labels.watch}: ${item.title}`"
          @click="playing = true"
        >
          <span
            class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-cream-50/95 text-burgundy-800 shadow-xl transition duration-300 hover:scale-105"
          >
            <Icon name="play" :size="26" />
          </span>
        </button>
        <a
          v-else
          :href="externalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="absolute inset-0 flex items-center justify-center"
          :aria-label="`${labels.watchOnYoutube}: ${item.title}`"
        >
          <span
            class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-cream-50/95 text-burgundy-800 shadow-xl transition duration-300 group-hover:scale-105"
          >
            <Icon name="play" :size="26" />
          </span>
        </a>

        <div class="pointer-events-none absolute bottom-4 left-4 right-4 text-cream-50">
          <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold-300">
            {{ item.category }}
          </p>
          <h3 class="mt-1 font-display text-2xl font-semibold leading-tight">{{ item.title }}</h3>
        </div>
      </template>
    </div>

    <div class="p-5">
      <p class="text-sm leading-relaxed text-muted">{{ item.description }}</p>
      <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p class="text-xs text-muted">
          <span class="font-semibold text-fg">{{ labels.speaker }}:</span>
          {{ item.speaker }} · {{ item.dateLabel }}
        </p>
        <a
          :href="externalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="link-arrow"
        >
          <Icon name="external-link" :size="15" />
          {{ labels.watchOnYoutube }}
        </a>
      </div>
      <p
        v-if="!hasEmbed"
        class="mt-3 flex items-start gap-2 rounded-xl bg-surface-2 px-3 py-2 text-xs leading-relaxed text-muted"
      >
        <Icon name="info" :size="14" class="mt-0.5 shrink-0" />
        {{ labels.videoUnavailable }}
      </p>
    </div>
  </article>
</template>
