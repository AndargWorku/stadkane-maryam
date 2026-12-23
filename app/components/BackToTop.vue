<script setup lang="ts">
const { t } = useLocale()
const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 600
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Transition name="fade">
    <button
      v-if="visible"
      type="button"
      class="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-fg shadow-[0_10px_25px_-8px_rgb(97_23_23/0.6)] transition hover:-translate-y-1 hover:bg-primary-hover dark:shadow-[0_10px_25px_-8px_rgb(217_180_92/0.5)]"
      :aria-label="t('actions.backToTop')"
      :title="t('actions.backToTop')"
      @click="toTop"
    >
      <Icon name="arrow-up" :size="19" />
    </button>
  </Transition>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
