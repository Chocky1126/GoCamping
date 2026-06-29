import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ActivitySummary } from '@/api/activity'

export interface ActivityFilters {
  keyword: string
  status: number | ''
  difficulty: number | ''
}

export const useActivityStore = defineStore('activity', () => {
  const filters = ref<ActivityFilters>({
    keyword: '',
    status: '',
    difficulty: ''
  })
  const list = ref<ActivitySummary[]>([])

  function setFilters(nextFilters: Partial<ActivityFilters>) {
    filters.value = {
      ...filters.value,
      ...nextFilters
    }
  }

  function setList(nextList: ActivitySummary[]) {
    list.value = nextList
  }

  return {
    filters,
    list,
    setFilters,
    setList
  }
})
