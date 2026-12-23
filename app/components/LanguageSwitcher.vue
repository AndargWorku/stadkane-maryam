<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'sm' | 'md'
  }>(),
  { size: 'sm' },
)

const { locale, setLocale, t } = useLocale()

const options: { code: 'en' | 'am'; short: string; long: string; lang: string }[] = [
  { code: 'en', short: 'EN', long: 'English', lang: 'en' },
  { code: 'am', short: 'አማ', long: 'አማርኛ', lang: 'am' },
]
</script>

<template>
  <div
    class="inline-flex items-center rounded-full border border-line bg-surface p-0.5"
    role="group"
    :aria-label="t('labels.language')"
  >
    <button
      v-for="opt in options"
      :key="opt.code"
      type="button"
      :lang="opt.lang"
      :aria-pressed="locale === opt.code"
      :title="opt.long"
      class="rounded-full font-bold transition"
      :class="[
        size === 'sm' ? 'px-2.5 py-1 text-[0.7rem]' : 'px-3.5 py-1.5 text-xs',
        locale === opt.code
          ? 'bg-primary text-primary-fg shadow-sm'
          : 'text-muted hover:text-fg',
      ]"
      @click="setLocale(opt.code)"
    >
      {{ size === 'sm' ? opt.short : opt.long }}
    </button>
  </div>
</template>
