<script setup lang="ts">
const { initTheme } = useTheme()

onMounted(initTheme)
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main id="main-content" class="flex-1" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
    <SearchDialog />
    <BackToTop />
  </div>
</template>
