import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getProfile, mockLogin as requestMockLogin, type UserProfile } from '@/api/user'
import { clearStoredProfile, clearToken, getStoredProfile, getToken, setStoredProfile, setToken } from '@/utils/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(getToken())
  const profile = ref<UserProfile | null>(getStoredProfile())
  const isLoggedIn = computed(() => Boolean(token.value))

  async function mockLogin(nickname = '露营体验官') {
    const result = await requestMockLogin({
      nickname,
      mobile: '13800000000'
    })

    token.value = result.token
    profile.value = result.user
    setToken(result.token)
    setStoredProfile(result.user)
  }

  async function fetchProfile() {
    const result = await getProfile()
    profile.value = result
    setStoredProfile(result)
  }

  function logout() {
    token.value = ''
    profile.value = null
    clearToken()
    clearStoredProfile()
  }

  return {
    token,
    profile,
    isLoggedIn,
    mockLogin,
    fetchProfile,
    logout
  }
})
