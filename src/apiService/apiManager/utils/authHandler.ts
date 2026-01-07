import type { AxiosError } from 'axios'

import { axiosInstance } from '@/apiService/apiManager/config'
import type {
  ApiOptionType,
  ApiResponseType,
  AxiosRequestConfigType,
  HttpMethodType,
} from '@/apiService/apiManager/types'
import { handleApiError } from '@/apiService/apiManager/utils/errorHandler'
import { buildRequestConfig } from '@/apiService/apiManager/utils/requestBuilder'
import { handleApiSuccess } from '@/apiService/apiManager/utils/responseHandler'
import { useAuthStore } from '@/stores/authStore'

/**
 * 併發處理機制 - 確保同時間只有一個 refresh 請求
 */
export const handleTokenRefresh = async (): Promise<void> => {
  const authStore = useAuthStore()

  // 檢查是否已有 refresh promise
  const existingPromise = authStore.getRefreshPromise()
  if (existingPromise) {
    return existingPromise
  }

  // 建立新的 refresh promise
  const refreshPromise = performTokenRefresh()
  authStore.setRefreshPromise(refreshPromise)

  try {
    await refreshPromise
  } finally {
    authStore.setRefreshPromise(null)
  }
}

/**
 * 執行實際的 token refresh（純 API 調用）
 */
const performTokenRefresh = async (): Promise<void> => {
  const authStore = useAuthStore()

  // 檢查是否有當前 token
  if (!authStore.token) {
    throw new Error('No token available for refresh')
  }

  try {
    const { refreshTokenAPI } = await import('@/apiService/apis/authAPI.ts')
    const response = await refreshTokenAPI({
      token: authStore.token.token,
    })

    // 使用 store 的 setter 更新 token
    authStore.setToken(response.response)
  } catch (error) {
    // refresh 失敗，清除認證資料
    await authStore.logoutWithExpired()
    throw error
  }
}

/**
 * 處理 401 錯誤
 */
export const handle401Error = async <T>(
  error: AxiosError,
  originalConfig: AxiosRequestConfigType,
  method: HttpMethodType,
  url: string,
  option?: ApiOptionType,
): Promise<ApiResponseType<T>> => {
  const authStore = useAuthStore()

  // 檢查是否為 refreshTokenAPI 請求
  if (originalConfig.url?.includes('/refresh-token')) {
    // refreshTokenAPI 401 - 直接清除認證並跳轉
    await authStore.logoutWithExpired()
    throw handleApiError(error, option)
  }

  // 其他 API 401 - 嘗試 refresh token
  try {
    await handleTokenRefresh()

    // refresh 成功，重試原請求
    const newConfig = buildRequestConfig(method, url, {
      ...option,
      headers: {
        ...option?.headers,
        Authorization: `Bearer ${authStore.token?.token}`,
      },
    })

    const response = await axiosInstance.request<T>(newConfig)
    return handleApiSuccess(response)
  } catch {
    // refresh 失敗，清除認證並跳轉
    await authStore.logoutWithExpired()
    throw handleApiError(error, option)
  }
}
