<script setup lang="ts">
const { t, ui, locale } = useLocale()
const site = useSite()
const route = useRoute()

const nav = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/teachings', key: 'teachings' },
  { to: '/events', key: 'events' },
  { to: '/gallery', key: 'gallery' },
  { to: '/sermons', key: 'sermons' },
  { to: '/visit', key: 'visit' },
  { to: '/contact', key: 'contact' },
]

const menuOpen = ref(false)
const scrolled = ref(false)
const searchOpen = useState<boolean>('tm-search-open', () => false)

const brandName = computed(() => (locale.value === 'am' ? ui.value.siteNameAm : ui.value.siteName))

function isActive(to: string) {
  return to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`)
}

function openSearch() {
  menuOpen.value = false
  searchOpen.value = true
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

watch(menuOpen, (isOpen) => {
  if (import.meta.client) document.body.style.overflow = isOpen ? 'hidden' : ''
})

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <header class="sticky top-0 z-50">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-primary-fg"
    >
      {{ t('labels.skipToContent') }}
    </a>

    <div class="hidden bg-burgundy-950 text-cream-200/80 lg:block">
      <div class="container-page flex items-center justify-between gap-6 py-1.5 text-[0.72rem] font-medium">
        <div class="flex items-center gap-5">
          <a
            :href="`tel:${site.phoneHref}`"
            class="inline-flex items-center gap-1.5 transition hover:text-gold-300"
          >
            <Icon name="phone" :size="12" />
            {{ site.phone }}
          </a>
          <a
            :href="`mailto:${site.email}`"
            class="inline-flex items-center gap-1.5 transition hover:text-gold-300"
          >
            <Icon name="mail" :size="12" />
            {{ site.email }}
          </a>
        </div>
        <p class="flex items-center gap-2 tracking-wide">
          <span class="h-1 w-1 rotate-45 bg-gold-400" aria-hidden="true" />
          {{ ui.denomination }}
        </p>
      </div>
    </div>

    <div
      class="relative border-b transition-all duration-300"
      :class="
        scrolled
          ? 'border-line shadow-[0_10px_30px_-20px_rgb(33_6_6/0.45)]'
          : 'border-line/60'
      "
      style="background: var(--header-bg); backdrop-filter: blur(14px)"
    >
      <div class="container-page flex h-[4.5rem] items-center justify-between gap-3">
        <NuxtLink
          to="/"
          class="group flex min-w-0 items-center gap-3"
          :aria-label="brandName"
          @click="menuOpen = false"
        >
          <MonasteryEmblem :size="42" class="shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]" />
          <span class="min-w-0 leading-tight">
            <span class="block truncate whitespace-nowrap font-display text-[1.05rem] font-semibold text-fg sm:text-lg xl:text-[1.15rem]">
              {{ brandName }}
            </span>
            <span class="hidden truncate whitespace-nowrap text-[0.52rem] font-bold uppercase tracking-[0.14em] text-accent sm:block">
              {{ ui.denomination }}
            </span>
          </span>
        </NuxtLink>

        <nav class="hidden items-center xl:flex" aria-label="Main">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="relative whitespace-nowrap rounded-full px-1.5 py-2 text-[0.75rem] font-semibold transition-colors"
            :class="isActive(item.to) ? 'text-accent' : 'text-fg/80 hover:text-accent'"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            {{ t(`nav.${item.key}`) }}
            <span
              v-if="isActive(item.to)"
              class="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
              aria-hidden="true"
            />
          </NuxtLink>
        </nav>

        <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg transition hover:border-gold-500 hover:text-accent"
            :aria-label="t('labels.search')"
            :title="`${t('labels.search')} (/)`"
            @click="openSearch"
          >
            <Icon name="search" :size="18" />
          </button>
          <LanguageSwitcher class="hidden sm:inline-flex" />
          <ThemeToggle />
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg transition hover:border-gold-500 hover:text-accent xl:hidden"
            :aria-label="menuOpen ? t('labels.closeMenu') : t('labels.menu')"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
            @click="menuOpen = !menuOpen"
          >
            <Icon :name="menuOpen ? 'x' : 'menu'" :size="20" />
          </button>
        </div>
      </div>

      <Transition name="menu">
        <div
          v-if="menuOpen"
          id="mobile-menu"
          class="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-bg shadow-[0_30px_60px_-20px_rgb(33_6_6/0.45)] xl:hidden"
        >
          <div class="container-page py-6">
            <nav class="flex flex-col" aria-label="Mobile">
              <NuxtLink
                v-for="item in nav"
                :key="item.to"
                :to="item.to"
                class="flex items-center justify-between border-b border-line/70 py-3.5 font-display text-xl font-semibold transition-colors"
                :class="isActive(item.to) ? 'text-accent' : 'text-fg hover:text-accent'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                {{ t(`nav.${item.key}`) }}
                <Icon name="chevron-right" :size="18" class="opacity-50" />
              </NuxtLink>
            </nav>

            <div class="mt-6 flex flex-col gap-4">
              <div class="flex items-center justify-between gap-4">
                <span class="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  {{ t('labels.language') }}
                </span>
                <LanguageSwitcher size="md" />
              </div>
              <NuxtLink to="/visit" class="btn btn-primary w-full" @click="menuOpen = false">
                <Icon name="map-pin" :size="17" />
                {{ t('actions.planVisit') }}
              </NuxtLink>
              <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <a
                  :href="`tel:${site.phoneHref}`"
                  class="inline-flex items-center gap-2 transition hover:text-accent"
                >
                  <Icon name="phone" :size="15" />
                  {{ site.phone }}
                </a>
                <a
                  :href="`mailto:${site.email}`"
                  class="inline-flex items-center gap-2 transition hover:text-accent"
                >
                  <Icon name="mail" :size="15" />
                  {{ site.email }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </header>
</template>

<style>
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
