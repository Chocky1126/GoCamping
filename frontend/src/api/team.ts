import { request } from '@/utils/request'

export function getTeamMembers(activityId: number) {
  return request('/team/memberList', {
    data: { activity_id: activityId }
  })
}

export function getApplyList(activityId: number) {
  return request('/team/applyList', {
    data: { activity_id: activityId }
  })
}
