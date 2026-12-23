<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const props = defineProps<{
  item: AnyContent
}>()

const sermons = useContent('sermons')
const labels = computed(() => sermons.value.labels as Record<string, string>)

const audioEl = ref<HTMLAudioElement | null>(null)
const playing = ref(false)
const muted = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const error = ref(false)
const activeId = useState<string | null>('tm-audio-active', () => null)

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const displayDuration = computed(() => {
  if (duration.value && Number.isFinite(duration.value)) return formatTime(duration.value)
  return (props.item.duration as string) || '0:00'
})

const progress = computed(() =>
  duration.value && Number.isFinite(duration.value)
    ? Math.min(100, Math.max(0, (currentTime.value / duration.value) * 100))
    : 0,
)

async function togglePlay() {
  const el = audioEl.value
  if (!el) return
  error.value = false
  if (el.paused) {
    try {
      activeId.value = props.item.slug as string
      await el.play()
    } catch {
      error.value = true
    }
  } else {
    el.pause()
  }
}

function onLoaded() {
  const el = audioEl.value
  if (el && Number.isFinite(el.duration)) duration.value = el.duration
}

function onTime() {
  if (audioEl.value) currentTime.value = audioEl.value.currentTime
}

function onSeek(event: Event) {
  const value = Number((event.target as HTMLInputElement).value)
  if (audioEl.value) {
    audioEl.value.currentTime = value
    currentTime.value = value
  }
}

function toggleMute() {
  const el = audioEl.value
  if (!el) return
  el.muted = !el.muted
  muted.value = el.muted
}

watch(activeId, (id) => {
  const el = audioEl.value
  if (el && id !== props.item.slug && !el.paused) el.pause()
})

watch(
  () => props.item.slug,
  () => {
    audioEl.value?.pause()
    playing.value = false
    currentTime.value = 0
    duration.value = 0
    error.value = false
  },
)
</script>

<template>
  <article class="card p-4 sm:p-5">
    <div class="flex flex-col gap-4 sm:flex-row sm:gap-5">
      <div class="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-28">
        <img
          :src="item.poster"
          :alt="item.title"
          loading="lazy"
          width="800"
          height="600"
          class="h-full w-full object-cover"
        />
        <span
          class="absolute inset-0 bg-gradient-to-t from-burgundy-950/55 to-transparent"
          aria-hidden="true"
        />
        <span
          class="absolute bottom-2 left-2 inline-flex max-w-[calc(100%-1rem)] items-center gap-1 truncate rounded-full bg-burgundy-950/70 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-gold-200 backdrop-blur"
        >
          <Icon name="headphones" :size="11" />
          {{ item.category }}
        </span>
      </div>

      <div class="min-w-0 flex-1">
        <h3 class="font-display text-xl font-semibold leading-snug text-fg sm:text-2xl">
          {{ item.title }}
        </h3>
        <p class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span class="inline-flex items-center gap-1.5">
            <Icon name="clock" :size="13" />
            {{ item.dateLabel }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Icon name="headphones" :size="13" />
            {{ item.speaker }}
          </span>
        </p>
        <p class="mt-2.5 text-sm leading-relaxed text-muted">{{ item.description }}</p>

        <div class="mt-4 flex items-center gap-3">
          <button
            type="button"
            class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg shadow transition hover:-translate-y-0.5 hover:bg-primary-hover"
            :aria-label="playing ? labels.pause : labels.play"
            :aria-pressed="playing"
            @click="togglePlay"
          >
            <Icon :name="playing ? 'pause' : 'play'" :size="18" />
          </button>

          <div class="min-w-0 flex-1">
            <input
              type="range"
              min="0"
              :max="duration || 30"
              step="0.1"
              :value="currentTime"
              class="range-gold audio-progress h-1 w-full cursor-pointer"
              :style="{ '--progress': `${progress}%` }"
              :aria-label="item.title"
              :aria-valuetext="`${formatTime(currentTime)} / ${displayDuration}`"
              @input="onSeek"
            />
            <div
              class="mt-1.5 flex items-center justify-between text-[0.7rem] font-semibold tabular-nums text-muted"
            >
              <span>{{ formatTime(currentTime) }}</span>
              <span>{{ displayDuration }}</span>
            </div>
          </div>

          <button
            type="button"
            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition hover:border-gold-500 hover:text-accent"
            :aria-label="muted ? labels.unmute : labels.mute"
            :aria-pressed="muted"
            @click="toggleMute"
          >
            <Icon :name="muted ? 'volume-x' : 'volume-2'" :size="16" />
          </button>
        </div>

        <p
          v-if="error"
          class="mt-2 flex items-center gap-1.5 text-xs font-medium text-burgundy-500 dark:text-gold-300"
          role="alert"
        >
          <Icon name="alert-circle" :size="14" />
          {{ labels.audioError }}
        </p>
      </div>
    </div>

    <audio
      ref="audioEl"
      :src="item.src"
      preload="metadata"
      @loadedmetadata="onLoaded"
      @durationchange="onLoaded"
      @timeupdate="onTime"
      @play="playing = true"
      @pause="playing = false"
      @ended="playing = false; currentTime = 0"
      @error="error = true"
    />
  </article>
</template>
