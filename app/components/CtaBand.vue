<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  text?: string
  primary: { label: string; to: string; icon?: string }
  secondary?: { label: string; to: string; icon?: string }
}>()
</script>

<template>
  <section class="burgundy-surface relative overflow-hidden text-cream-50">
    <div class="cross-pattern pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
    <MonasteryEmblem
      class="pointer-events-none absolute -right-10 -top-10 w-56 opacity-[0.08] sm:w-72"
    />
    <div class="container-page relative py-14 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-3xl text-center">
        <Ornament tone="light" class="mb-6" />
        <p v-if="eyebrow" class="eyebrow eyebrow-center justify-center text-gold-300">
          {{ eyebrow }}
        </p>
        <h2 class="mt-3 font-display text-3xl font-semibold leading-tight text-cream-50 sm:text-4xl lg:text-[2.6rem]">
          {{ title }}
        </h2>
        <p v-if="text" class="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
          {{ text }}
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <NuxtLink :to="primary.to" class="btn btn-gold">
            <Icon :name="primary.icon || 'arrow-right'" :size="17" />
            {{ primary.label }}
          </NuxtLink>
          <NuxtLink v-if="secondary" :to="secondary.to" class="btn btn-light-outline">
            <Icon :name="secondary.icon || 'arrow-right'" :size="17" />
            {{ secondary.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
    <div class="tibeb opacity-70" aria-hidden="true" />
  </section>
</template>
