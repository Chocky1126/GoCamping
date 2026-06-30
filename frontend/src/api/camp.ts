import { request } from '@/utils/request'
import { getMockCampDetail, getMockCampList } from './camp.mock'

export interface CampSummary {
  id: number
  name: string
  cover_image?: string
  address?: string
  facilities?: string
  camp_type?: string
  score?: string
}

export interface CampDetail extends CampSummary {
  images?: string[]
  latitude?: number
  longitude?: number
  parking_info?: string
  price_desc?: string
  open_time?: string
  phone?: string
}

export interface CampListResult {
  list: CampSummary[]
  total: number
}

export interface CampListQuery {
  page?: number
  page_size?: number
  keyword?: string
  camp_type?: string
}

export async function withCampMockFallback<T>(source: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await source()
  } catch (error) {
    console.info('[camp] API unavailable, using local mock fallback.', error)
    return fallback()
  }
}

export function getCampList(params: CampListQuery = {}) {
  return withCampMockFallback(
    () =>
      request<CampListResult>('/camp/list', {
        data: params as Record<string, unknown>,
        auth: false,
        silent: true
      }),
    () => getMockCampList(params)
  )
}

export function getCampDetail(id: number) {
  return withCampMockFallback(
    () =>
      request<CampDetail>('/camp/detail', {
        data: { id },
        auth: false,
        silent: true
      }),
    () => getMockCampDetail(id)
  )
}
