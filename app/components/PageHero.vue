<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    crumbs?: { label: string; to?: string }[]
  }>(),
  { crumbs: () => [] },
)
</script>

<template>
  <section class="hero-surface relative overflow-hidden text-cream-50">
    <div class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
    <div class="grain pointer-events-none absolute inset-0" aria-hidden="true" />
    <MonasteryEmblem
      class="pointer-events-none absolute right-4 top-1/2 hidden w-40 -translate-y-1/2 opacity-[0.13] lg:block xl:right-10 xl:w-56"
    />
    <div class="container-page relative py-12 sm:py-16 md:py-20">
      <Breadcrumbs v-if="crumbs.length" :items="crumbs" light class="mb-7" />
      <p v-if="eyebrow" class="eyebrow text-gold-300">{{ eyebrow }}</p>
      <h1
        class="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] text-cream-50 text-shadow-hero sm:text-5xl lg:text-6xl"
      >
        {{ title }}
      </h1>
      <p v-if="subtitle" class="mt-5 max-w-2xl text-base leading-relaxed text-cream-100/80 sm:text-lg">
        {{ subtitle }}
      </p>
      <slot />
    </div>
    <div class="tibeb relative opacity-80" aria-hidden="true" />
  </section>
</template>
