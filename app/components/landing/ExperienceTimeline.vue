<script setup lang="ts">
import type { IndexEnCollectionItem, IndexEsCollectionItem } from '@nuxt/content'
import type { ExperienceItem } from '~/components/BaseTimeline.vue'

const props = defineProps<{
  page: IndexEnCollectionItem | IndexEsCollectionItem
}>()

const { t } = useI18n()

const MONTH_MAP: Record<string, number> = {
  jan: 0,
  ene: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  abr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  ago: 7,
  sep: 8,
  set: 8,
  oct: 9,
  nov: 10,
  dec: 11,
  dic: 11
}

function parseStartDate(dateRange: string): number {
  const start = dateRange.split('-')[0]?.trim() ?? ''
  const yearMatch = start.match(/\d{4}/)
  const year = yearMatch ? Number(yearMatch[0]) : 0
  const monthMatch = start.toLowerCase().match(/[a-záéíóú]{3}/)
  const month = monthMatch ? (MONTH_MAP[monthMatch[0]] ?? 0) : 0
  return year * 12 + month
}

const mergedItems = computed<ExperienceItem[]>(() => {
  const workItems: ExperienceItem[] = (props.page.experience?.items ?? []).map(item => ({
    ...item,
    category: 'work'
  }))

  const educationItems: ExperienceItem[] = (props.page.education?.items ?? []).map(item => ({
    ...item,
    category: 'education'
  }))

  return [...workItems, ...educationItems].sort(
    (a, b) => parseStartDate(b.date) - parseStartDate(a.date)
  )
})
</script>

<template>
  <BaseTimeline
    :title="t('timeline.title')"
    :items="mergedItems"
    filterable
  />
</template>
