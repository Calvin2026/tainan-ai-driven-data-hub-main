import type {
  ApiOptionType,
  AxiosRequestConfigType,
  HttpMethodType,
} from '@/apiService/apiManager/types'

export const buildRequestConfig = (
  method: HttpMethodType,
  url: string,
  option?: ApiOptionType,
): AxiosRequestConfigType => {
  const config: AxiosRequestConfigType = {
    method,
    url,
  }

  if (option?.params) {
    if (method === 'get') {
      config.params = option.params
    } else {
      config.data = option.params
    }
  }

  if (option?.headers) {
    config.headers = option.headers
  }

  if (option?.timeout !== undefined) {
    config.timeout = option.timeout
  }

  if (option?.signal) {
    config.signal = option.signal
  }

  return config
}
