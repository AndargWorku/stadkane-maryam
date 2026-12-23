<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const { t } = useLocale()

const is404 = computed(() => props.error.statusCode === 404)

useHead({
  title: () => `${props.error.statusCode || 500} — ${is404.value ? t('labels.notFoundTitle') : t('labels.errorTitle')}`,
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'googlebot', content: 'noindex, nofollow' },
  ],
})
</script>

<template>
  <div
    class="hero-surface relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center text-cream-50"
  >
    <div class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
    <div class="grain pointer-events-none absolute inset-0" aria-hidden="true" />
    <MonasteryEmblem class="relative w-20 opacity-90 sm:w-24" />
    <Ornament tone="light" class="relative mt-6" />

    <p class="eyebrow eyebrow-center relative mt-6 justify-center text-gold-300">
      {{ is404 ? t('labels.notFoundTitle') : t('labels.errorTitle') }}
    </p>
    <p class="relative mt-3 font-display text-7xl font-semibold leading-none text-gold-300 sm:text-8xl">
      {{ error.statusCode || 500 }}
    </p>
    <h1 class="relative mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight text-cream-50 sm:text-4xl">
      {{ is404 ? t('labels.notFoundTitle') : t('labels.errorTitle') }}
    </h1>
    <p class="relative mt-4 max-w-lg text-base leading-relaxed text-cream-100/75">
      {{ is404 ? t('labels.notFoundText') : t('labels.errorText') }}
    </p>

    <div class="relative mt-9 flex flex-wrap items-center justify-center gap-3">
      <NuxtLink to="/" class="btn btn-gold">
        <Icon name="home" :size="17" />
        {{ t('nav.home') }}
      </NuxtLink>
      <NuxtLink to="/contact" class="btn btn-light-outline">
        <Icon name="mail" :size="17" />
        {{ t('nav.contact') }}
      </NuxtLink>
    </div>
    <div class="tibeb absolute bottom-0 left-0 right-0 opacity-70" aria-hidden="true" />
  </div>
</template>
