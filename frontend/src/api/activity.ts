import { request } from '@/utils/request'
import { getMockActivityDetail, getMockActivityList } from './activity.mock'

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

export interface ActivityLeader {
  id: number
  nickname: string
  avatar?: string
  city?: string
}

export interface ActivityCampSite {
  id: number
  name: string
  address?: string
  score?: string
  phone?: string
}

export type ActivityApplyStatus = 0 | 1 | 2 | 3 | null
export type ActivityAuditMode = 'auto' | 'manual'

export interface ActivityDetail extends ActivitySummary {
  content?: string
  camp_site_id?: number
  meeting_place?: string
  latitude?: number
  longitude?: number
  end_time: number
  apply_deadline?: number
  suitable_people?: string
  equipment?: string
  audit_mode: ActivityAuditMode
  leader: ActivityLeader
  camp_site?: ActivityCampSite | null
  apply_status: ActivityApplyStatus
  is_favorite: boolean
}

export interface ActivityListResult {
  list: ActivitySummary[]
  total: number
}

export interface ActivityListQuery {
  page?: number
  page_size?: number
  keyword?: string
  status?: number | ''
  camp_site_id?: number | ''
  difficulty?: number | ''
}

export async function withActivityMockFallback<T>(source: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await source()
  } catch (error) {
    console.info('[activity] API unavailable, using local mock fallback.', error)
    return fallback()
  }
}

export function getActivityList(params: ActivityListQuery = {}) {
  return withActivityMockFallback(
    () =>
      request<ActivityListResult>('/activity/list', {
        data: params as Record<string, unknown>,
        auth: false,
        silent: true
      }),
    () => getMockActivityList(params)
  )
}

export function getActivityDetail(id: number) {
  return withActivityMockFallback(
    () =>
      request<ActivityDetail>('/activity/detail', {
        data: { id },
        auth: false,
        silent: true
      }),
    () => getMockActivityDetail(id)
  )
}
