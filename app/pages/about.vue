<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const { t } = useLocale()
const c = useContent('about')

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.about') }],
  webPageType: 'AboutPage',
})

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
const galleryImages = computed<AnyContent[]>(() => c.value.gallery.images ?? [])

function openImage(index: number) {
  lightboxIndex.value = index
  lightboxOpen.value = true
}
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.about') }]"
    />

    <section class="section">
      <div class="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div v-reveal>
          <p class="eyebrow">{{ c.overview.eyebrow }}</p>
          <h2 class="mt-3 font-display text-3xl font-semibold leading-[1.12] text-fg sm:text-4xl lg:text-[2.75rem]">
            {{ c.overview.title }}
          </h2>
          <div class="prose-body mt-6">
            <p v-for="(paragraph, i) in c.overview.paragraphs" :key="i">{{ paragraph }}</p>
          </div>
          <p
            v-if="c.overview.note"
            class="mt-7 flex items-start gap-3 rounded-2xl border border-line bg-surface-2 p-4 text-sm leading-relaxed text-muted"
          >
            <Icon name="info" :size="17" class="mt-0.5 shrink-0 text-accent" />
            <span>{{ c.overview.note }}</span>
          </p>
        </div>

        <div v-reveal="120" class="relative">
          <div class="absolute -inset-3 rounded-[2.5rem] bg-accent-soft/70" aria-hidden="true" />
          <figure class="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-2.5 shadow-soft">
            <img
              :src="c.overview.image"
              :alt="c.overview.imageAlt"
              loading="lazy"
              width="800"
              height="600"
              class="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
            />
            <figcaption class="px-2 pb-1 pt-3 text-center text-xs font-medium text-muted">
              {{ c.overview.imageCaption }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page">
        <SectionHeading
          :eyebrow="c.significance.eyebrow"
          :title="c.significance.title"
          :text="c.significance.text"
          align="center"
        />
        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(item, i) in c.significance.items"
            :key="item.title"
            v-reveal="i * 80"
            class="card card-hover flex flex-col p-6"
          >
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent"
            >
              <Icon :name="item.icon" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-2xl font-semibold leading-snug text-fg">
              {{ item.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <SectionHeading
          :eyebrow="c.history.eyebrow"
          :title="c.history.title"
          :text="c.history.text"
        />

        <ol
          class="relative mt-10 space-y-5 before:absolute before:bottom-3 before:left-[6.5px] before:top-3 before:w-px before:bg-line sm:before:left-[12.5rem]"
        >
          <li
            v-for="(item, i) in c.history.timeline"
            :key="i"
            v-reveal="(i % 3) * 70"
            class="relative grid gap-2 pl-8 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:pl-0"
          >
            <span
              class="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-gold-500 bg-bg sm:left-[calc(12.5rem-0.4375rem)]"
              aria-hidden="true"
            />
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-accent sm:pt-3 sm:text-right">
              {{ item.period }}
            </p>
            <div class="card p-5 sm:p-6">
              <h3 class="font-display text-xl font-semibold leading-snug text-fg sm:text-2xl">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {{ item.text }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page">
        <SectionHeading :title="c.mission.eyebrow" align="center" />

        <div class="mt-10 grid gap-5 md:grid-cols-2">
          <article v-reveal class="card relative overflow-hidden p-7 sm:p-8">
            <span class="absolute right-6 top-6 text-gold-500/15" aria-hidden="true">
              <Icon name="church" :size="72" :stroke-width="1" />
            </span>
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-fg"
            >
              <Icon name="church" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-2xl font-semibold text-fg sm:text-3xl">
              {{ c.mission.missionTitle }}
            </h3>
            <p class="mt-3 text-[0.95rem] leading-relaxed text-muted">
              {{ c.mission.missionText }}
            </p>
          </article>

          <article v-reveal="100" class="card relative overflow-hidden p-7 sm:p-8">
            <span class="absolute right-6 top-6 text-gold-500/15" aria-hidden="true">
              <Icon name="sunrise" :size="72" :stroke-width="1" />
            </span>
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent"
            >
              <Icon name="sunrise" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-2xl font-semibold text-fg sm:text-3xl">
              {{ c.mission.visionTitle }}
            </h3>
            <p class="mt-3 text-[0.95rem] leading-relaxed text-muted">
              {{ c.mission.visionText }}
            </p>
          </article>
        </div>

        <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="(value, i) in c.mission.values"
            :key="value.title"
            v-reveal="i * 70"
            class="rounded-2xl border border-line bg-surface p-5"
          >
            <p class="flex items-center gap-2 font-display text-xl font-semibold text-fg">
              <span class="h-1.5 w-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
              {{ value.title }}
            </p>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ value.text }}</p>
          </div>
        </div>

        <p class="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Icon name="info" :size="15" class="mt-0.5 shrink-0" />
          {{ c.mission.note }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <SectionHeading
          :eyebrow="c.gallery.eyebrow"
          :title="c.gallery.title"
          :text="c.gallery.text"
          align="center"
        />
        <div class="mt-10">
          <GalleryGrid
            :images="galleryImages"
            :expand-label="t('labels.expandImage')"
            @open="openImage"
          />
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="c.significance.eyebrow"
      :title="c.significance.title"
      :text="c.significance.text"
      :primary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
      :secondary="{ label: t('nav.contact'), to: '/contact', icon: 'mail' }"
    />

    <LightboxModal
      v-model:open="lightboxOpen"
      v-model:index="lightboxIndex"
      :images="galleryImages"
    />
  </div>
</template>
