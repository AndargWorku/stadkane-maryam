<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const props = defineProps<{
  open: boolean
  images: AnyContent[]
  index: number
  hint?: string
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  'update:index': [value: number]
}>()

const { t } = useLocale()
const closeBtn = ref<HTMLButtonElement | null>(null)

const current = computed<AnyContent | null>(() => props.images[props.index] ?? null)

function close() {
  emit('update:open', false)
}

function next() {
  if (props.images.length) emit('update:index', (props.index + 1) % props.images.length)
}

function prev() {
  if (props.images.length) {
    emit('update:index', (props.index - 1 + props.images.length) % props.images.length)
  }
}

function onKey(event: KeyboardEvent) {
  if (!props.open) return
  if (event.key === 'Escape') close()
  else if (event.key === 'ArrowRight') next()
  else if (event.key === 'ArrowLeft') prev()
}

watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return
    document.body.style.overflow = isOpen ? 'hidden' : ''
    window.removeEventListener('keydown', onKey)
    if (isOpen) {
      window.addEventListener('keydown', onKey)
      await nextTick()
      closeBtn.value?.focus()
    }
  },
)

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="open && current"
        class="fixed inset-0 z-[110] flex flex-col bg-espresso-950/95 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        :aria-label="t('labels.expandImage')"
        @click.self="close"
      >
        <div class="flex items-center justify-between gap-4 px-4 py-3 text-cream-100 sm:px-6">
          <span class="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            {{ t('labels.imageOf') }} {{ index + 1 }} {{ t('labels.of') }} {{ images.length }}
          </span>
          <button
            ref="closeBtn"
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/20 text-cream-100 transition hover:border-gold-300 hover:text-gold-200"
            :aria-label="t('actions.close')"
            @click="close"
          >
            <Icon name="x" :size="20" />
          </button>
        </div>

        <div
          class="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-16"
          @click.self="close"
        >
          <button
            type="button"
            class="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream-100/20 bg-espresso-950/60 text-cream-100 backdrop-blur transition hover:border-gold-300 hover:text-gold-200 sm:left-5"
            :aria-label="t('actions.previous')"
            @click="prev"
          >
            <Icon name="chevron-left" :size="22" />
          </button>

          <img
            :key="current.src"
            :src="current.src"
            :alt="current.alt"
            class="max-h-full max-w-full rounded-2xl border border-cream-100/10 object-contain shadow-2xl"
          />

          <button
            type="button"
            class="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream-100/20 bg-espresso-950/60 text-cream-100 backdrop-blur transition hover:border-gold-300 hover:text-gold-200 sm:right-5"
            :aria-label="t('actions.next')"
            @click="next"
          >
            <Icon name="chevron-right" :size="22" />
          </button>
        </div>

        <div class="mx-auto w-full max-w-3xl px-5 pb-5 text-center">
          <p class="text-sm text-cream-100/90 sm:text-base">{{ current.caption }}</p>
          <p
            v-if="current.credit"
            class="mt-1 text-[0.68rem] uppercase tracking-[0.12em] text-cream-100/45"
          >
            {{ current.credit }}
          </p>
          <p v-if="hint" class="mt-2 text-[0.7rem] text-cream-100/40">{{ hint }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
</style>
