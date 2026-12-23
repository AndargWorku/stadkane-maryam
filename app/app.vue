<script setup lang="ts">
const { htmlLang } = useLocale()

const siteName = 'St. Tsadkane Mariam Monastery'

useHead({
  htmlAttrs: { lang: htmlLang, dir: 'ltr' },
  titleTemplate: (title?: string) =>
    title && title !== siteName ? `${title} · ${siteName}` : siteName,
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
