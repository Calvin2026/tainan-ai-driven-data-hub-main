import axios, { type AxiosError } from 'axios'

import type { ApiErrorResponseType, ApiOptionType } from '@/apiService/apiManager/types'
import {
  DEFAULT_ERROR_MESSAGE,
  HTTP_STATUS_MESSAGES,
} from '@/apiService/apiManager/utils/errorHandler/constants'
import { useToast } from '@/composables/useToast'

export const getErrorMessage = (
  statusCode: number,
  customErrorMessage?: Record<number, string>,
  apiResponse?: unknown,
): string => {
  // 第一優先：開發者自定義錯誤訊息（根據 status code）
  if (customErrorMessage) {
    const statusSpecificMessage = customErrorMessage[statusCode]
    if (statusSpecificMessage && statusSpecificMessage.trim()) {
      return statusSpecificMessage
    }
  }

  // 第二優先：後端 API 回應的 message 欄位
  if (apiResponse && typeof apiResponse === 'object' && apiResponse !== null) {
    const responseData = apiResponse as Record<string, unknown>
    if (typeof responseData.message === 'string' && responseData.message.trim()) {
      return responseData.message
    }
  }

  // 第三優先：constants 中預設的 HTTP 狀態碼訊息
  return HTTP_STATUS_MESSAGES[statusCode] || DEFAULT_ERROR_MESSAGE
}

export const handleDefaultError = (errorMessage: string): void => {
  const { showError } = useToast()
  showError(errorMessage)
}

export const shouldUseDefaultErrorHandle = (isUseDefaultErrorHandle?: boolean): boolean => {
  return isUseDefaultErrorHandle !== false
}

export const handleApiError = (error: AxiosError, option?: ApiOptionType): ApiErrorResponseType => {
  const isCancelled = axios.isCancel(error)
  const statusCode = error.response?.status || 0
  const apiResponse = error.response?.data
  const customErrorMessage = option?.error?.customErrorMessage

  const errorMessage = isCancelled
    ? 'Request cancelled'
    : getErrorMessage(statusCode, customErrorMessage, apiResponse)

  // 取消請求時不顯示 toast
  if (!isCancelled && shouldUseDefaultErrorHandle(option?.error?.isUseDefaultErrorHandle)) {
    handleDefaultError(errorMessage)
  }

  const apiError = new Error(errorMessage) as ApiErrorResponseType
  apiError.statusCode = statusCode
  apiError.errorMessage = errorMessage
  apiError.response = apiResponse || null

  return apiError
}
