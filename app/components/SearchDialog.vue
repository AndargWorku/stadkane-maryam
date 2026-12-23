<script setup lang="ts">
import type { SearchItem } from '~/composables/useSearch'

const { t } = useLocale()
const route = useRoute()
const { search, suggestions } = useSearch()

const open = useState<boolean>('tm-search-open', () => false)
const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

const results = computed(() => search(query.value))
const hasQuery = computed(() => query.value.trim().length > 0)

const typeMeta: Record<SearchItem['type'], { icon: string; key: string }> = {
  page: { icon: 'home', key: 'labels.page' },
  teaching: { icon: 'book-open', key: 'labels.teaching' },
  event: { icon: 'calendar-heart', key: 'labels.event' },
  sermon: { icon: 'headphones', key: 'labels.sermon' },
  service: { icon: 'church', key: 'labels.service' },
}

function typeLabel(type: SearchItem['type']) {
  return t(typeMeta[type].key)
}

function typeIcon(type: SearchItem['type']) {
  return typeMeta[type].icon
}

function close() {
  open.value = false
}

async function go(to: string) {
  open.value = false
  await navigateTo(to)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown' && results.value.length) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % results.value.length
  } else if (event.key === 'ArrowUp' && results.value.length) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + results.value.length) % results.value.length
  } else if (event.key === 'Enter' && results.value.length) {
    event.preventDefault()
    const item = results.value[activeIndex.value]
    if (item) go(item.to)
  } else if (event.key === 'Escape') {
    close()
  }
}

function globalKey(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const typing =
    !!target &&
    (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    open.value = !open.value
    return
  }
  if (event.key === '/' && !typing && !open.value) {
    event.preventDefault()
    open.value = true
  }
}

function setBodyLock(locked: boolean) {
  if (!import.meta.client) return
  document.body.style.overflow = locked ? 'hidden' : ''
}

watch(query, () => {
  activeIndex.value = 0
})

watch(open, async (isOpen) => {
  setBodyLock(isOpen)
  if (isOpen) {
    query.value = ''
    activeIndex.value = 0
    await nextTick()
    inputRef.value?.focus()
  }
})

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

onMounted(() => {
  window.addEventListener('keydown', globalKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', globalKey)
  setBodyLock(false)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-[100] flex items-start justify-center bg-espresso-950/70 p-4 backdrop-blur-sm sm:p-6"
        @click.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="t('labels.search')"
          class="mt-[8vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_100px_-30px_rgb(0_0_0/0.6)]"
        >
          <div class="flex items-center gap-3 border-b border-line px-5">
            <Icon name="search" :size="19" class="shrink-0 text-accent" />
            <input
              ref="inputRef"
              v-model="query"
              type="search"
              :placeholder="t('labels.searchPlaceholder')"
              :aria-label="t('labels.search')"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              class="h-14 w-full min-w-0 bg-transparent text-base text-fg outline-none placeholder:text-muted/70"
              @keydown="onKeydown"
            />
            <button
              v-if="query"
              type="button"
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg"
              :aria-label="t('actions.clear')"
              @click="query = ''"
            >
              <Icon name="x" :size="16" />
            </button>
            <button
              type="button"
              class="hidden shrink-0 rounded-lg border border-line bg-surface-2 px-2 py-1 text-[0.65rem] font-bold text-muted transition hover:text-fg sm:inline-flex"
              :aria-label="t('actions.close')"
              @click="close"
            >
              ESC
            </button>
          </div>

          <div class="max-h-[56vh] overflow-y-auto p-2.5">
            <div v-if="!hasQuery" class="p-4">
              <p class="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
                {{ t('labels.quickLinks') }}
              </p>
              <div class="mt-3 flex flex-wrap gap-2">
                <button
                  v-for="item in suggestions"
                  :key="item.to"
                  type="button"
                  class="chip"
                  @click="query = item.title"
                >
                  <Icon :name="typeIcon(item.type)" :size="14" />
                  {{ item.title }}
                </button>
              </div>
              <p class="mt-5 flex items-center gap-2 text-xs text-muted">
                <Icon name="info" :size="14" />
                {{ t('labels.searchHint') }} · {{ t('labels.searchShortcut') }}
              </p>
            </div>

            <template v-else-if="results.length">
              <p class="px-3 pb-1 pt-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
                {{ results.length }} {{ t('labels.results') }}
              </p>
              <ul role="listbox" :aria-label="t('labels.search')" class="mt-1 space-y-1">
                <li v-for="(item, i) in results" :key="item.to + item.title" role="none">
                  <button
                    type="button"
                    role="option"
                    :aria-selected="i === activeIndex"
                    class="flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition-colors"
                    :class="i === activeIndex ? 'bg-surface-2' : 'hover:bg-surface-2/60'"
                    @mouseenter="activeIndex = i"
                    @click="go(item.to)"
                  >
                    <span
                      class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
                    >
                      <Icon :name="typeIcon(item.type)" :size="17" />
                    </span>
                    <span class="min-w-0 flex-1">
                      <span class="flex flex-wrap items-center gap-2">
                        <span class="font-semibold text-fg">{{ item.title }}</span>
                        <span class="badge">{{ typeLabel(item.type) }}</span>
                      </span>
                      <span
                        v-if="item.excerpt"
                        class="mt-1 line-clamp-1 block text-xs leading-relaxed text-muted"
                      >
                        {{ item.excerpt }}
                      </span>
                      <span v-if="item.meta" class="mt-1 block text-[0.7rem] font-semibold text-accent">
                        {{ item.meta }}
                      </span>
                    </span>
                    <Icon name="arrow-up-right" :size="16" class="mt-1 shrink-0 text-muted/60" />
                  </button>
                </li>
              </ul>
            </template>

            <div v-else class="px-6 py-12 text-center">
              <span
                class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-muted"
              >
                <Icon name="search" :size="22" />
              </span>
              <p class="mt-4 font-display text-xl font-semibold text-fg">
                {{ t('labels.noResults') }}
              </p>
              <p class="mx-auto mt-1 max-w-sm text-sm text-muted">
                {{ t('labels.noResultsHint') }}
              </p>
            </div>
          </div>

          <div
            class="hidden items-center justify-between border-t border-line bg-surface-2/50 px-5 py-2.5 text-[0.7rem] font-medium text-muted sm:flex"
          >
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center gap-1">
                <kbd class="rounded border border-line bg-surface px-1.5 py-0.5 text-[0.65rem] font-bold">↑</kbd>
                <kbd class="rounded border border-line bg-surface px-1.5 py-0.5 text-[0.65rem] font-bold">↓</kbd>
                {{ t('labels.search') }}
              </span>
              <span class="inline-flex items-center gap-1">
                <kbd class="rounded border border-line bg-surface px-1.5 py-0.5 text-[0.65rem] font-bold">↵</kbd>
                {{ t('actions.viewDetails') }}
              </span>
            </div>
            <span class="inline-flex items-center gap-2">
              <kbd class="rounded border border-line bg-surface px-1.5 py-0.5 text-[0.65rem] font-bold">Esc</kbd>
              {{ t('actions.close') }}
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.22s ease;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div,
.modal-leave-to > div {
  opacity: 0;
  transform: translateY(-12px) scale(0.98);
}
</style>
