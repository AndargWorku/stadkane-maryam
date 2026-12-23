<script setup lang="ts">
const { t, locale } = useLocale()
const c = useContent('services')

usePageSeo({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  breadcrumbs: () => [{ label: t('nav.services') }],
})

const schedule = computed(() => c.value.schedule)
</script>

<template>
  <div>
    <PageHero
      :eyebrow="c.hero.eyebrow"
      :title="c.hero.title"
      :subtitle="c.hero.subtitle"
      :crumbs="[{ label: t('nav.services') }]"
    />

    <section class="section border-b border-line bg-surface-2">
      <div class="container-page">
        <SectionHeading :title="c.intro.title" :text="c.intro.text" align="center" />

        <div class="mt-12 grid gap-6 lg:grid-cols-2">
          <article
            v-for="(service, i) in c.services"
            :id="service.id"
            :key="service.id"
            v-reveal="(i % 2) * 80"
            class="card card-hover scroll-mt-28 p-6 sm:p-8"
          >
            <div class="flex items-start gap-4">
              <span
                class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent"
              >
                <Icon :name="service.icon" :size="22" />
              </span>
              <div class="min-w-0">
                <h3 class="font-display text-2xl font-semibold leading-snug text-fg sm:text-[1.7rem]">
                  {{ service.name }}
                </h3>
                <p
                  v-if="locale === 'en' && service.amharicName"
                  class="mt-0.5 font-am text-base font-semibold text-accent"
                  lang="am"
                >
                  {{ service.amharicName }}
                </p>
              </div>
            </div>

            <p class="mt-5 text-[0.95rem] font-medium leading-relaxed text-fg/90">
              {{ service.summary }}
            </p>
            <p class="mt-3 text-sm leading-relaxed text-muted">{{ service.description }}</p>

            <ul class="mt-5 grid gap-2.5 border-t border-line pt-5 text-sm text-fg/85">
              <li
                v-for="point in service.points"
                :key="point"
                class="flex items-start gap-2.5"
              >
                <span class="mt-0.5 inline-flex h-4 w-4 shrink-0 rotate-45 items-center justify-center bg-gold-500/90" aria-hidden="true" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-page">
        <SectionHeading :eyebrow="schedule.eyebrow" :title="schedule.title" align="center" />

        <div v-if="schedule.verified" class="mx-auto mt-10 max-w-3xl">
          <div class="card overflow-hidden">
            <table class="w-full text-left text-sm">
              <thead class="bg-surface-2 text-xs font-bold uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th class="px-5 py-3.5">{{ t('labels.service') }}</th>
                  <th class="px-5 py-3.5">{{ t('labels.date') }}</th>
                  <th class="px-5 py-3.5">{{ t('labels.duration') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(row, i) in schedule.rows"
                  :key="i"
                  class="border-t border-line"
                >
                  <td class="px-5 py-4 font-semibold text-fg">{{ row.service }}</td>
                  <td class="px-5 py-4 text-muted">{{ row.day }}</td>
                  <td class="px-5 py-4 text-muted">{{ row.time }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
            <Icon name="info" :size="15" class="mt-0.5 shrink-0" />
            {{ schedule.verifiedNote }}
          </p>
        </div>

        <div v-else class="card mx-auto mt-10 max-w-3xl p-7 text-center sm:p-10">
          <span
            class="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent"
          >
            <Icon name="clock" :size="26" />
          </span>
          <h3 class="mt-5 font-display text-2xl font-semibold text-fg sm:text-3xl">
            {{ schedule.unverifiedTitle }}
          </h3>
          <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {{ schedule.unverifiedText }}
          </p>
          <NuxtLink to="/contact" class="btn btn-primary mt-7">
            <Icon name="message-circle" :size="17" />
            {{ schedule.cta }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-surface-2">
      <div class="container-page">
        <SectionHeading :eyebrow="c.guidance.eyebrow" :title="c.guidance.title" align="center" />

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(item, i) in c.guidance.items"
            :key="item.title"
            v-reveal="(i % 3) * 80"
            class="card p-6"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent"
            >
              <Icon :name="item.icon" :size="20" />
            </span>
            <h3 class="mt-4 font-display text-xl font-semibold leading-snug text-fg">
              {{ item.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ item.text }}</p>
          </article>
        </div>

        <p class="mt-7 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Icon name="info" :size="15" class="mt-0.5 shrink-0" />
          {{ c.guidance.note }}
        </p>
      </div>
    </section>

    <CtaBand
      :eyebrow="t('nav.visit')"
      :title="c.guidance.title"
      :text="c.guidance.note"
      :primary="{ label: t('actions.planVisit'), to: '/visit', icon: 'map-pin' }"
      :secondary="{ label: t('nav.contact'), to: '/contact', icon: 'mail' }"
    />
  </div>
</template>
