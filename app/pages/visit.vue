<script setup lang="ts">
const { t } = useLocale()
const c = useContent('visit')

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.visit') }],
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.visit') }]"
    />

    <section class="section">
      <div class="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div v-reveal>
          <h2 class="font-display text-3xl font-semibold leading-[1.12] text-fg sm:text-4xl lg:text-[2.75rem]">
            {{ c.intro.title }}
          </h2>
          <div class="prose-body mt-6">
            <p v-for="(paragraph, i) in c.intro.paragraphs" :key="i">{{ paragraph }}</p>
          </div>
        </div>

        <div v-reveal="120" class="relative">
          <div class="absolute -inset-3 rounded-[2.5rem] bg-accent-soft/70" aria-hidden="true" />
          <figure class="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-2.5 shadow-soft">
            <img
              :src="c.intro.image"
              :alt="c.intro.imageAlt"
              loading="lazy"
              width="800"
              height="600"
              class="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
            />
          </figure>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page">
        <SectionHeading :eyebrow="c.info.eyebrow" :title="c.info.title" align="center" />

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(card, i) in c.info.cards"
            :key="card.title"
            v-reveal="i * 70"
            class="card flex flex-col p-6"
          >
            <span
              class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent"
            >
              <Icon :name="card.icon" :size="22" />
            </span>
            <h3 class="mt-5 font-display text-2xl font-semibold leading-snug text-fg">
              {{ card.title }}
            </h3>
            <ul class="mt-3 space-y-1.5 text-sm leading-relaxed text-fg/85">
              <li
                v-for="(line, j) in card.lines"
                :key="j"
                :class="j === 0 ? 'font-semibold text-fg' : ''"
              >
                {{ line }}
              </li>
            </ul>
            <div v-if="card.note" class="mt-auto pt-5">
              <p
                class="flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-muted"
              >
                <Icon name="info" :size="14" class="mt-0.5 shrink-0" />
                <span>{{ card.note }}</span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <SectionHeading :eyebrow="c.guidance.eyebrow" :title="c.guidance.title" align="center" />

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(item, i) in c.guidance.items"
            :key="item.title"
            v-reveal="(i % 3) * 80"
            class="card p-6"
          >
            <div class="flex items-center gap-3.5">
              <span
                class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent"
              >
                <Icon :name="item.icon" :size="20" />
              </span>
              <h3 class="font-display text-xl font-semibold leading-snug text-fg sm:text-2xl">
                {{ item.title }}
              </h3>
            </div>
            <p class="mt-3.5 text-sm leading-relaxed text-muted">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div v-reveal>
          <SectionHeading :eyebrow="c.directions.eyebrow" :title="c.directions.title" />
          <div class="prose-body mt-5">
            <p v-for="(paragraph, i) in c.directions.paragraphs" :key="i">{{ paragraph }}</p>
          </div>
          <p
            v-if="c.directions.note"
            class="mt-6 flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed text-muted"
          >
            <Icon name="info" :size="17" class="mt-0.5 shrink-0 text-accent" />
            <span>{{ c.directions.note }}</span>
          </p>
        </div>

        <div v-reveal="120" class="card overflow-hidden p-2.5">
          <div class="overflow-hidden rounded-2xl border border-line bg-surface-2">
            <iframe
              :src="c.map.embedUrl"
              :title="c.map.title"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="aspect-[4/3] w-full border-0 sm:aspect-[16/10]"
            />
          </div>
          <div class="p-4 sm:p-5">
            <p class="eyebrow">{{ c.map.eyebrow }}</p>
            <h3 class="mt-2 font-display text-2xl font-semibold text-fg">{{ c.map.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ c.map.text }}</p>
            <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                :href="c.map.mapUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                <Icon name="map-pin" :size="17" />
                {{ c.map.openLabel }}
              </a>
              <p class="flex items-start gap-2 text-xs leading-relaxed text-muted">
                <Icon name="info" :size="14" class="mt-0.5 shrink-0" />
                {{ c.map.fallbackText }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaBand
      :eyebrow="t('nav.contact')"
      :title="c.hero.title"
      :text="c.hero.subtitle"
      :primary="{ label: t('nav.contact'), to: '/contact', icon: 'message-circle' }"
      :secondary="{ label: t('actions.viewEvents'), to: '/events', icon: 'calendar-heart' }"
    />
  </div>
</template>
