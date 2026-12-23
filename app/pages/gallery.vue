<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'
import { imageGallerySchema } from '~/utils/seo-schema'

const { t, locale } = useLocale()
const c = useContent('gallery')
const site = useSite()
const config = useRuntimeConfig()
const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
const pageUrl = computed(() => `${siteUrl}/gallery`)
const seoImages = computed<{ src: string; alt?: string; caption?: string; credit?: string }[]>(() =>
  ((c.value.albums ?? []) as AnyContent[]).flatMap(
    (album) => (album.images ?? []) as { src: string; alt?: string; caption?: string; credit?: string }[],
  ),
)

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.gallery') }],
  webPageType: 'CollectionPage',
  mainEntityId: () => `${pageUrl.value}#gallery`,
  jsonLd: () => [
    imageGallerySchema({
      siteUrl,
      url: pageUrl.value,
      title: c.value.seo.title,
      description: c.value.seo.description,
      locale: locale.value,
      images: seoImages.value,
    }),
  ],
})

const albums = computed<AnyContent[]>(() => c.value.albums ?? [])

const activeAlbum = ref('all')

const albumOptions = computed(() => [
  { slug: 'all', title: c.value.labels.allAlbums as string },
  ...albums.value.map((album) => ({ slug: album.slug as string, title: album.title as string })),
])

const visibleAlbums = computed<AnyContent[]>(() =>
  activeAlbum.value === 'all'
    ? albums.value
    : albums.value.filter((album) => album.slug === activeAlbum.value),
)

const allImages = computed<AnyContent[]>(() =>
  visibleAlbums.value.flatMap((album) => (album.images ?? []) as AnyContent[]),
)

function albumOffset(index: number): number {
  return visibleAlbums.value
    .slice(0, index)
    .reduce((total, album) => total + (((album.images as AnyContent[]) ?? []).length), 0)
}

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

function openImage(index: number) {
  lightboxIndex.value = index
  lightboxOpen.value = true
}

watch(activeAlbum, () => {
  lightboxOpen.value = false
  lightboxIndex.value = 0
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.gallery') }]"
    />

    <section class="section">
      <div class="container-page">
        <div class="flex flex-wrap items-center gap-2" role="group" :aria-label="t('labels.filterBy')">
          <button
            v-for="album in albumOptions"
            :key="album.slug"
            type="button"
            class="chip"
            :class="{ 'chip-active': activeAlbum === album.slug }"
            :aria-pressed="activeAlbum === album.slug"
            @click="activeAlbum = album.slug"
          >
            {{ album.title }}
          </button>
        </div>

        <template v-if="allImages.length">
          <article
            v-for="(album, albumIndex) in visibleAlbums"
            :key="album.slug"
            class="mt-12 first:mt-10"
          >
            <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div class="max-w-2xl">
                <p class="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                  {{ album.date }}
                </p>
                <h2 class="mt-1 font-display text-2xl font-semibold leading-snug text-fg sm:text-3xl">
                  {{ album.title }}
                </h2>
                <p class="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {{ album.description }}
                </p>
              </div>
              <span class="inline-flex items-center gap-2 text-xs font-semibold text-muted">
                <Icon name="camera" :size="15" class="text-accent" />
                {{ album.images.length }} {{ c.labels.images }}
              </span>
            </div>

            <div class="mt-5">
              <GalleryGrid
                :images="album.images"
                :expand-label="t('labels.expandImage')"
                @open="(index) => openImage(albumOffset(albumIndex) + index)"
              />
            </div>
          </article>
        </template>

        <div v-else class="card mt-10 p-10 text-center">
          <Icon name="image" :size="32" class="mx-auto text-accent" />
          <p class="mt-4 font-display text-2xl font-semibold text-fg">{{ t('labels.galleryEmpty') }}</p>
        </div>
      </div>
    </section>

    <section
      v-if="c.videos?.items?.length"
      class="section border-y border-line bg-surface-2"
    >
      <div class="container-page">
        <SectionHeading
          :eyebrow="c.videos.eyebrow || c.labels.selectedVideos"
          :title="c.videos.title"
          :text="c.videos.text"
          align="center"
        />
        <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <VideoEmbed
            v-for="(video, i) in c.videos.items"
            :key="video.title"
            v-reveal="(i % 3) * 80"
            :item="video"
            :channel-url="site.youtubeChannelUrl"
          />
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="t('nav.visit')"
      :title="c.hero.title"
      :text="c.hero.subtitle"
      :primary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
      :secondary="{ label: t('actions.viewSermons'), to: '/sermons', icon: 'video' }"
    />

    <LightboxModal
      v-model:open="lightboxOpen"
      v-model:index="lightboxIndex"
      :images="allImages"
      :hint="c.labels.lightboxHint"
    />
  </div>
</template>
