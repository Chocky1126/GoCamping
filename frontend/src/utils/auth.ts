import { PROFILE_STORAGE_KEY, TOKEN_STORAGE_KEY } from './constants'
import type { UserProfile } from '@/api/user'

export function getToken(): string {
  return uni.getStorageSync(TOKEN_STORAGE_KEY) || ''
}

export function setToken(token: string): void {
  uni.setStorageSync(TOKEN_STORAGE_KEY, token)
}

export function clearToken(): void {
  uni.removeStorageSync(TOKEN_STORAGE_KEY)
}

export function getStoredProfile(): UserProfile | null {
  return uni.getStorageSync(PROFILE_STORAGE_KEY) || null
}

export function setStoredProfile(profile: UserProfile): void {
  uni.setStorageSync(PROFILE_STORAGE_KEY, profile)
}

export function clearStoredProfile(): void {
  uni.removeStorageSync(PROFILE_STORAGE_KEY)
}
