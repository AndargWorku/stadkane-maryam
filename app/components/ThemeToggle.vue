<script setup lang="ts">
const { theme, toggleTheme, initTheme } = useTheme()
const { t } = useLocale()

onMounted(initTheme)

const label = computed(() =>
  theme.value === 'dark' ? t('labels.lightMode') : t('labels.darkMode'),
)
</script>

<template>
  <button
    type="button"
    class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg transition hover:border-gold-500 hover:text-accent"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <Icon name="sun" :size="18" class="hidden dark:block" />
    <Icon name="moon" :size="18" class="block dark:hidden" />
  </button>
</template>
