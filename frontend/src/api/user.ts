import { request } from '@/utils/request'

export interface UserProfile {
  id: number
  nickname: string
  avatar?: string
  gender?: number
  city?: string
  mobile?: string
}

export interface LoginResult {
  token: string
  user: UserProfile
}

export function mockLogin(data: { nickname: string; mobile?: string }) {
  return request<LoginResult>('/user/mockLogin', {
    method: 'POST',
    data,
    auth: false
  })
}

export function wxLogin(data: { code: string; encryptedData?: string; iv?: string }) {
  return request<LoginResult>('/user/wxLogin', {
    method: 'POST',
    data,
    auth: false
  })
}

export function getProfile() {
  return request<UserProfile>('/user/profile')
}

export function updateProfile(data: Partial<UserProfile>) {
  return request<UserProfile>('/user/updateProfile', {
    method: 'POST',
    data
  })
}
