export const TOKEN_STORAGE_KEY = 'camping_team_token'
export const PROFILE_STORAGE_KEY = 'camping_team_profile'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const ACTIVITY_STATUS_MAP: Record<number, string> = {
  0: '待审核',
  1: '报名中',
  2: '已满员',
  3: '已结束',
  4: '已取消',
  5: '审核拒绝'
}

export const APPLY_STATUS_MAP: Record<number, string> = {
  0: '待审核',
  1: '已通过',
  2: '已拒绝',
  3: '已取消'
}
