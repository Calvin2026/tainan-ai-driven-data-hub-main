import { apiManagerWithAuth } from '@/apiService/apiManager'
import type { GetRoleListResponseType } from '@/apiService/apiSchema/roleAPISchema'

/** 取得所有角色資料 API */
export const getRoleListAPI = () => {
  return apiManagerWithAuth<GetRoleListResponseType>('get', '/role')
}
