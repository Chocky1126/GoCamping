import { request } from '@/utils/request'

export interface ActivitySummary {
  id: number
  title: string
  cover_image?: string
  address?: string
  start_time: number
  max_people: number
  joined_people: number
  fee: string
  difficulty: number
  status: number
}

export interface ActivityListResult {
  list: ActivitySummary[]
  total: number
}

export function getActivityList(params: Record<string, unknown> = {}) {
  return request<ActivityListResult>('/activity/list', {
    data: params,
    auth: false
  })
}

export function getActivityDetail(id: number) {
  return request('/activity/detail', {
    data: { id },
    auth: false
  })
}
