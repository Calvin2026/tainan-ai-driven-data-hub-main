import type { AxiosResponse } from 'axios'

import type { ApiSuccessResponseType } from '@/apiService/apiManager/types'

export const handleApiSuccess = <T>(response: AxiosResponse<T>): ApiSuccessResponseType<T> => {
  return {
    headers: response.headers,
    response: response.data,
  }
}
