import { apiManagerWithAuth, apiManagerWithoutAuth } from '@/apiService/apiManager'
import type {
  GetProfileAPIResponseType,
  GetRoleAndPermissionAPIResponseType,
  LoginAPIRequestType,
  LoginAPIResponseType,
  RefrechTokenAPIRequestType,
  RefrechTokenAPIResponseType,
} from '@/apiService/apiSchema/authAPISchema'

/** 登入 API */
export const loginAPI = (params: LoginAPIRequestType) => {
  return apiManagerWithoutAuth<LoginAPIResponseType>('post', '/user-auth/login', {
    params,
  })
}

/** refresh token API */
export const refreshTokenAPI = (params: RefrechTokenAPIRequestType) => {
  return apiManagerWithoutAuth<RefrechTokenAPIResponseType>('post', '/user-auth/refresh-token', {
    params,
  })
}

//** 取得 profile */
export const getProfileAPI = () => {
  return apiManagerWithAuth<GetProfileAPIResponseType>('get', '/user-auth/profile')
}

//** 取得 role & permission API */
export const getRoleAndPermissionAPI = () => {
  return apiManagerWithAuth<GetRoleAndPermissionAPIResponseType>('get', '/user-auth/permission')
}
