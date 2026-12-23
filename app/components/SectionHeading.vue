<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    text?: string
    align?: 'left' | 'center'
    light?: boolean
    as?: 'h1' | 'h2'
  }>(),
  { align: 'left', light: false, as: 'h2' },
)
</script>

<template>
  <div
    class="max-w-3xl"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <p
      v-if="eyebrow"
      class="eyebrow"
      :class="[align === 'center' ? 'eyebrow-center' : '', light ? 'text-gold-300' : '']"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="as"
      class="mt-3 font-display text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.75rem]"
      :class="light ? 'text-cream-50' : 'text-fg'"
    >
      {{ title }}
    </component>
    <p
      v-if="text"
      class="mt-4 text-base leading-relaxed sm:text-lg"
      :class="light ? 'text-cream-100/75' : 'text-muted'"
    >
      {{ text }}
    </p>
    <slot />
  </div>
</template>
