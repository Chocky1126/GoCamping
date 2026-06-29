import { request } from '@/utils/request'

export interface CampSummary {
  id: number
  name: string
  cover_image?: string
  address?: string
  facilities?: string
  score?: string
}

export interface CampListResult {
  list: CampSummary[]
  total: number
}

export function getCampList(params: Record<string, unknown> = {}) {
  return request<CampListResult>('/camp/list', {
    data: params,
    auth: false
  })
}

export function getCampDetail(id: number) {
  return request('/camp/detail', {
    data: { id },
    auth: false
  })
}
