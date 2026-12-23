<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'gold' | 'light' | 'dark'
  }>(),
  { tone: 'gold' },
)
</script>

<template>
  <div
    class="flex items-center justify-center gap-3"
    :class="{
      'text-gold-500': tone === 'gold',
      'text-gold-300': tone === 'light',
      'text-primary': tone === 'dark',
    }"
    aria-hidden="true"
  >
    <span class="h-px w-14 bg-current opacity-45 sm:w-20" />
    <span class="flex items-center gap-1.5">
      <span class="h-1.5 w-1.5 rotate-45 bg-current opacity-80" />
      <span class="h-2.5 w-2.5 rotate-45 border border-current" />
      <span class="h-1.5 w-1.5 rotate-45 bg-current opacity-80" />
    </span>
    <span class="h-px w-14 bg-current opacity-45 sm:w-20" />
  </div>
</template>
