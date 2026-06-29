import { API_BASE_URL } from './constants'
import { clearStoredProfile, clearToken, getToken } from './auth'

export interface ApiResponse<T> {
  code: 0 | 1
  msg: string
  data: T
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: Record<string, unknown>
  auth?: boolean
  silent?: boolean
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const token = getToken()
  const header: Record<string, string> = {}

  if (options.auth !== false && token) {
    header.Authorization = `Bearer ${token}`
  }

  const response = await uni.request({
    url: `${API_BASE_URL}${url}`,
    method: options.method ?? 'GET',
    data: options.data,
    header
  })

  const payload = response.data as ApiResponse<T>

  if (response.statusCode === 401) {
    clearToken()
    clearStoredProfile()
    uni.navigateTo({ url: '/pages/user/login' })
    throw new Error('登录已失效')
  }

  if (!payload || payload.code !== 1) {
    const message = payload?.msg || '请求失败'
    if (!options.silent) {
      uni.showToast({ title: message, icon: 'none' })
    }
    throw new Error(message)
  }

  return payload.data
}

export async function uploadFile(filePath: string): Promise<{ url: string }> {
  const token = getToken()
  const response = await uni.uploadFile({
    url: `${API_BASE_URL}/common/upload`,
    filePath,
    name: 'file',
    header: token ? { Authorization: `Bearer ${token}` } : {}
  })

  const payload = JSON.parse(response.data) as ApiResponse<{ url: string }>

  if (payload.code !== 1) {
    const message = payload.msg || '上传失败'
    uni.showToast({ title: message, icon: 'none' })
    throw new Error(message)
  }

  return payload.data
}
