export type HttpMethodType = 'get' | 'post' | 'put' | 'patch' | 'delete'

export interface ApiErrorOptionType {
  isUseDefaultErrorHandle?: boolean
  customErrorMessage?: Record<number, string>
}

export interface ApiOptionType {
  params?: unknown
  error?: ApiErrorOptionType
  headers?: Record<string, string>
  timeout?: number
  signal?: AbortSignal
}

export interface ApiSuccessResponseType<T = unknown> {
  headers: Record<string, unknown>
  response: T
}

export interface ApiErrorResponseType extends Error {
  statusCode: number
  errorMessage: string
  response: unknown
}

export type ApiResponseType<T = unknown> = ApiSuccessResponseType<T>

export interface AxiosRequestConfigType {
  method: HttpMethodType
  url: string
  params?: unknown
  data?: unknown
  headers?: Record<string, string>
  timeout?: number
  signal?: AbortSignal
}
