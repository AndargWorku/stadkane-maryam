<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number | string
    title?: string
  }>(),
  { size: 44 },
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :role="title ? 'img' : undefined"
    :aria-hidden="title ? undefined : 'true'"
  >
    <title v-if="title">{{ title }}</title>
    <circle cx="32" cy="32" r="30.5" stroke="#c69a3a" stroke-width="1.4" />
    <circle cx="32" cy="32" r="27" fill="#611717" />
    <circle cx="32" cy="32" r="27" stroke="#e5c76e" stroke-opacity="0.35" stroke-width="0.8" />
    <path
      d="M21.5 43.5V31.2c0-6 4.7-10.9 10.5-10.9s10.5 4.9 10.5 10.9v12.3"
      stroke="#e5c76e"
      stroke-opacity="0.55"
      stroke-width="1.1"
      stroke-linecap="round"
    />
    <g fill="#e5c76e">
      <rect x="30" y="21.5" width="4" height="23" rx="1" />
      <rect x="22.5" y="30" width="19" height="4" rx="1" />
      <path d="M32 14.5l2.7 4.2h-5.4z" />
      <path d="M32 49.5l2.7-4.2h-5.4z" />
      <path d="M18.5 32l4.2-2.7v5.4z" />
      <path d="M45.5 32l-4.2-2.7v5.4z" />
    </g>
    <rect
      x="28.2"
      y="28.2"
      width="7.6"
      height="7.6"
      transform="rotate(45 32 32)"
      fill="#611717"
      stroke="#f0dea3"
      stroke-width="1.2"
    />
    <circle cx="32" cy="32" r="1.5" fill="#f0dea3" />
  </svg>
</template>
