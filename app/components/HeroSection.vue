<script setup lang="ts">
import type { AnyContent } from '~/composables/useContent'

const props = defineProps<{
  hero: AnyContent
  nextEvent?: AnyContent | null
}>()

const { t } = useLocale()

const badge = computed(() => {
  if (props.nextEvent) {
    return {
      label: t('labels.nextFeast'),
      text: props.nextEvent.title as string,
      meta: `${props.nextEvent.ethiopianLabel} · ${props.nextEvent.gregorianLabel}`,
      to: `/events/${props.nextEvent.slug}`,
    }
  }
  return {
    label: props.hero.badge?.label ?? t('labels.nextFeast'),
    text: props.hero.badge?.text ?? '',
    meta: props.hero.badge?.meta ?? '',
    to: '/events',
  }
})
</script>

<template>
  <section class="hero-surface relative isolate overflow-hidden text-cream-50">
    <div class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />
    <div class="grain pointer-events-none absolute inset-0" aria-hidden="true" />

    <div
      class="container-page relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20 xl:py-24"
    >
      <div>
        <p class="eyebrow animate-fade-up text-gold-300">{{ hero.eyebrow }}</p>
        <h1
          class="animate-fade-up mt-5 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-cream-50 text-shadow-hero sm:text-6xl xl:text-[4.4rem]"
          style="animation-delay: 80ms"
        >
          {{ hero.titleLine1 }}
          <span class="text-gradient-gold block italic">{{ hero.titleHighlight }}</span>
        </h1>
        <p
          class="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-cream-100/80 sm:text-lg"
          style="animation-delay: 160ms"
        >
          {{ hero.subtitle }}
        </p>

        <div
          class="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
          style="animation-delay: 240ms"
        >
          <NuxtLink to="/visit" class="btn btn-gold">
            <Icon name="map-pin" :size="17" />
            {{ hero.primaryCta }}
          </NuxtLink>
          <NuxtLink to="/teachings" class="btn btn-light-outline">
            <Icon name="book-open" :size="17" />
            {{ hero.secondaryCta }}
          </NuxtLink>
        </div>

        <ul
          class="animate-fade-up mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-cream-100/75"
          style="animation-delay: 320ms"
        >
          <li v-for="chip in hero.chips" :key="chip" class="inline-flex items-center gap-2">
            <span
              class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold-400/20 text-gold-300"
              aria-hidden="true"
            >
              <Icon name="check" :size="12" />
            </span>
            {{ chip }}
          </li>
        </ul>
      </div>

      <div
        class="animate-fade-in relative mx-auto mb-10 w-full max-w-md lg:mb-0 lg:max-w-none"
        style="animation-delay: 150ms"
      >
        <div
          class="absolute -inset-4 rounded-[3rem] bg-gold-400/10 blur-2xl"
          aria-hidden="true"
        />
        <div
          class="arch relative overflow-hidden border border-gold-300/30 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)]"
        >
          <img
            :src="hero.image"
            :alt="hero.imageAlt"
            width="800"
            height="1000"
            class="aspect-[4/5] w-full object-cover object-[68%_55%]"
            fetchpriority="high"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-burgundy-950/55 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <NuxtLink
          :to="badge.to"
          class="group absolute -bottom-5 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl border border-gold-300/25 bg-burgundy-950/90 p-4 shadow-xl backdrop-blur-md transition duration-300 hover:border-gold-300/60 sm:bottom-6 sm:left-auto sm:right-4 sm:w-auto sm:max-w-[19rem] sm:translate-x-0"
        >
          <span class="flex items-start gap-3">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300"
            >
              <Icon name="calendar-heart" :size="19" />
            </span>
            <span class="min-w-0">
              <span class="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-300">
                {{ badge.label }}
              </span>
              <span class="mt-0.5 block font-display text-lg font-semibold leading-snug text-cream-50">
                {{ badge.text }}
              </span>
              <span class="mt-0.5 block text-xs leading-relaxed text-cream-100/65">
                {{ badge.meta }}
              </span>
            </span>
          </span>
        </NuxtLink>
      </div>
    </div>

    <div
      class="relative hidden items-center justify-center gap-3 pb-6 text-[0.66rem] font-bold uppercase tracking-[0.22em] text-cream-100/45 md:flex"
    >
      <span class="h-7 w-px bg-gradient-to-b from-transparent to-gold-300/70" aria-hidden="true" />
      {{ hero.scroll }}
      <span class="h-7 w-px bg-gradient-to-b from-transparent to-gold-300/70" aria-hidden="true" />
    </div>

    <div class="tibeb opacity-80" aria-hidden="true" />
  </section>
</template>
