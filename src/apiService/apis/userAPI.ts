import { apiManagerWithAuth } from '@/apiService/apiManager'
import type {
  CreateUserRequestType,
  CreateUserResponseType,
  DeleteUserResponseType,
  GetUserListResponseType,
  GetUserResponseType,
  UpdateUserPasswordRequestType,
  UpdateUserPasswordResponseType,
  UpdateUserRequestType,
  UpdateUserResponseType,
} from '@/apiService/apiSchema/userAPISchema'

/** 建立後台使用者資料 API */
export const createUserAPI = (params: CreateUserRequestType) => {
  return apiManagerWithAuth<CreateUserResponseType>('post', '/user', {
    params,
  })
}

/** 取得所有後台使用者資料 API */
export const getUserListAPI = () => {
  return apiManagerWithAuth<GetUserListResponseType>('get', '/user')
}

/** 根據 datasetGroupId 取得所有後台使用者資料 API */
export const getUserListByDatasetGroupIdAPI = (datasetGroupId: number) => {
  return apiManagerWithAuth<GetUserListResponseType>('get', '/user', {
    params: {
      datasetGroupIds: datasetGroupId,
    },
  })
}

/** 取得單一後台使用者資料 API */
export const getUserAPI = (userId: number) => {
  return apiManagerWithAuth<GetUserResponseType>('get', `/user/${userId}`)
}

/** 修改後台使用者資料 API */
export const updateUserAPI = (userId: number, params: UpdateUserRequestType) => {
  return apiManagerWithAuth<UpdateUserResponseType>('patch', `/user/${userId}`, {
    params,
  })
}

/** 刪除後台使用者資料 API */
export const deleteUserAPI = (userId: number) => {
  return apiManagerWithAuth<DeleteUserResponseType>('delete', `/user/${userId}`)
}

/** 重置後台使用者密碼 API */
export const updateUserPasswordAPI = (userId: number, params: UpdateUserPasswordRequestType) => {
  return apiManagerWithAuth<UpdateUserPasswordResponseType>(
    'post',
    `/user/${userId}/action/reset-password`,
    {
      params,
    },
  )
}
