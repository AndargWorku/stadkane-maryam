<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    items: { label: string; to?: string }[]
    light?: boolean
  }>(),
  { light: false },
)

const { t } = useLocale()
</script>

<template>
  <nav aria-label="Breadcrumb">
    <ol
      class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-semibold tracking-wide"
      :class="light ? 'text-cream-100/70' : 'text-muted'"
    >
      <li>
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-1 transition-colors"
          :class="light ? 'hover:text-gold-200' : 'hover:text-accent'"
        >
          <Icon name="home" :size="13" />
          {{ t('labels.breadcrumbHome') }}
        </NuxtLink>
      </li>
      <li v-for="(item, i) in props.items" :key="i" class="flex items-center gap-1.5">
        <Icon name="chevron-right" :size="13" class="opacity-60" />
        <NuxtLink
          v-if="item.to && i < props.items.length - 1"
          :to="item.to"
          class="transition-colors"
          :class="light ? 'hover:text-gold-200' : 'hover:text-accent'"
        >
          {{ item.label }}
        </NuxtLink>
        <span
          v-else
          aria-current="page"
          :class="light ? 'text-gold-200' : 'text-fg'"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
