<script setup lang="ts">
import type { TabsItem, TimelineItem } from '@nuxt/ui'

type TimelineCategory = 'work' | 'education'
type TimelineFilter = 'all' | TimelineCategory

interface Organization {
  name: string
  url: string
  logo: string
  color: string
  rounded?: boolean
}

export interface ExperienceItem {
  date: string
  title: string
  description: string
  icon: string
  category?: TimelineCategory
  company?: Organization
  institution?: Organization
}

interface MergedTimelineItem extends TimelineItem {
  category?: TimelineCategory
  organization?: Organization
}

interface Props {
  title: string
  items: ExperienceItem[]
  filterable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  filterable: false
})

const { t } = useI18n()
const colorMode = useColorMode()

const activeFilter = ref<TimelineFilter>('all')

const hasMultipleCategories = computed(() => {
  const categories = new Set(props.items.map(item => item.category).filter(Boolean))
  return categories.size > 1
})

const showFilters = computed(() => props.filterable && hasMultipleCategories.value)

const filterTabs = computed<TabsItem[]>(() => [
  {
    label: t('timeline.all'),
    value: 'all'
  },
  {
    label: t('timeline.work'),
    value: 'work',
    icon: 'i-lucide-briefcase'
  },
  {
    label: t('timeline.education'),
    value: 'education',
    icon: 'i-lucide-graduation-cap'
  }
])

const timelineItems = computed<MergedTimelineItem[]>(() => {
  const filtered = activeFilter.value === 'all'
    ? props.items
    : props.items.filter(item => item.category === activeFilter.value)

  return filtered.map(exp => ({
    date: exp.date,
    title: exp.title,
    description: exp.description,
    icon: exp.icon,
    category: exp.category,
    organization: exp.company || exp.institution
  }))
})
</script>

<template>
  <UPageCard
    variant="ghost"
    spotlight
    spotlight-color="primary"
    :ui="{
      wrapper: 'w-full',
      body: 'w-full'
    }"
  >
    <template #body>
      <div class="flex flex-wrap items-center justify-between gap-3 w-full">
        <h2 class="text-left text-xl sm:text-xl lg:text-2xl font-medium text-highlighted">
          {{ title }}
        </h2>

        <UTabs
          v-if="showFilters"
          v-model="activeFilter"
          :items="filterTabs"
          :content="false"
          size="xs"
          color="neutral"
          variant="pill"
          :ui="{
            root: 'w-auto',
            list: 'bg-elevated/60 p-1 rounded-lg',
            indicator: 'rounded-md bg-default shadow-xs',
            trigger: 'px-2.5 py-1 text-xs font-medium data-[state=active]:text-highlighted data-[state=inactive]:text-muted'
          }"
        />
      </div>
    </template>

    <Motion
      :initial="{ opacity: 0, y: 20 }"
      :while-in-view="({ opacity: 1, y: 0 } as any)"
      :transition="{ delay: 0.4 }"
      :in-view-options="{ once: true }"
    >
      <UTimeline
        :items="timelineItems"
        size="xs"
        color="primary"
        class="w-full"
      >
        <template #date="{ item }">
          <div class="inline-flex flex-wrap items-center gap-2 mb-0.5">
            <span>{{ item.date }}</span>
            <UBadge
              v-if="item.category"
              :label="t(`timeline.${item.category}`)"
              :icon="item.category === 'education' ? 'i-lucide-graduation-cap' : 'i-lucide-briefcase'"
              :color="item.category === 'education' ? 'neutral' : 'primary'"
              variant="subtle"
              size="xs"
            />
          </div>
        </template>

        <template #title="{ item }">
          <ULink
            v-if="item.organization"
            :to="item.organization.url"
            target="_blank"
            class="inline-flex flex-wrap items-center gap-1.5 hover:underline mb-1 text-xs sm:text-sm text-wrap"
          >
            <span>{{ item.title }}</span>
            <span class="text-muted">@</span>
            <span :style="{ color: getTextColor(item.organization.color, colorMode.value) }">{{ item.organization.name }}</span>
            <NuxtImg
              :src="item.organization.logo"
              width="24"
              height="24"
              loading="lazy"
              format="webp"
              quality="70"
              :alt="`${item.organization.name} Logo`"
              :class="['size-5 sm:size-6', item.organization.rounded === false ? 'rounded-none' : 'rounded-sm']"
            />
          </ULink>
          <span v-else>{{ item.title }}</span>
        </template>
      </UTimeline>
    </Motion>
  </UPageCard>
</template>
