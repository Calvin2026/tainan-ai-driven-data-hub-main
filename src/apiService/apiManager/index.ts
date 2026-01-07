/**
 * @fileoverview API Manager - 統一的 HTTP 請求處理工具
 *
 * ## 兩種函式選用：
 * - `apiManagerWithoutAuth`: 公開 API (登入、註冊等)
 * - `apiManagerWithAuth`: 需要登入的 API (使用者資料、管理操作等)
 *
 * ## 參數說明：
 * @param method - HTTP 方法：'get' | 'post' | 'put' | 'patch' | 'delete'
 * @param url - API 路徑，例如：'/users'、'/user-auth/login'
 * @param option.params - 請求參數 (GET=query, POST/PUT=body)
 * @param option.error.customErrorMessage - 根據狀態碼自定義錯誤：{ 400: '錯誤訊息', 401: '另一個訊息' }
 *
 * @example 詳細使用範例請參考 ./example.ts
 */
import type { AxiosError } from 'axios'

import { axiosInstance } from '@/apiService/apiManager/config'
import type { ApiOptionType, ApiResponseType, HttpMethodType } from '@/apiService/apiManager/types'
import { handle401Error, handleTokenRefresh } from '@/apiService/apiManager/utils/authHandler'
import { handleApiError } from '@/apiService/apiManager/utils/errorHandler'
import { buildRequestConfig } from '@/apiService/apiManager/utils/requestBuilder'
import { handleApiSuccess } from '@/apiService/apiManager/utils/responseHandler'
import router from '@/router'
import { useAuthStore } from '@/stores/authStore'

export const apiManagerWithoutAuth = async <T = unknown>(
  method: HttpMethodType,
  url: string,
  option?: ApiOptionType,
): Promise<ApiResponseType<T>> => {
  try {
    const config = buildRequestConfig(method, url, option)
    const response = await axiosInstance.request<T>(config)
    return handleApiSuccess(response)
  } catch (error) {
    throw handleApiError(error as AxiosError, option)
  }
}

// 性能優化：避免每次 API 調用都檢查 token
let lastTokenCheck = 0
const TOKEN_CHECK_INTERVAL = 60000 // 1分鐘緩存

export const apiManagerWithAuth = async <T = unknown>(
  method: HttpMethodType,
  url: string,
  option?: ApiOptionType,
): Promise<ApiResponseType<T>> => {
  const authStore = useAuthStore()
  const now = Date.now()

  // 1. 主動檢查 token 是否即將過期（5分鐘內）- 使用時間緩存優化
  if (now - lastTokenCheck > TOKEN_CHECK_INTERVAL) {
    if (authStore.isTokenNearExpiry(5)) {
      await handleTokenRefresh()
    }
    lastTokenCheck = now
  }

  // 2. 添加 Authorization header
  const config = buildRequestConfig(method, url, {
    ...option,
    headers: {
      ...option?.headers,
      Authorization: `Bearer ${authStore.token?.token}`,
    },
  })

  try {
    const response = await axiosInstance.request<T>(config)
    return handleApiSuccess(response)
  } catch (error) {
    const axiosError = error as AxiosError

    // 3. 被動處理 401 錯誤
    if (axiosError.response?.status === 401) {
      return await handle401Error(axiosError, config, method, url, option)
    }

    // 4. 處理 403 錯誤：導向 ErrorPageUnauthorizedView
    if (axiosError.response?.status === 403) {
      router.push({ name: 'unauthorized' })
    }

    throw handleApiError(axiosError, option)
  }
}
