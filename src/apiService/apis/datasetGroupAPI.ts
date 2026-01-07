import { apiManagerWithAuth } from '@/apiService/apiManager'
import type {
  CreateDatasetGroupRequestType,
  CreateDatasetGroupResponseType,
  DeleteDatasetGroupResponseType,
  GetDatasetGroupListResponseType,
  GetDatasetGroupResponseType,
  UpdateDatasetGroupRequestType,
  UpdateDatasetGroupResponseType,
} from '@/apiService/apiSchema/datasetGroupAPISchema'

/** 建立 Dataset 群組 API */
export const createDatasetGroupAPI = (params: CreateDatasetGroupRequestType) => {
  return apiManagerWithAuth<CreateDatasetGroupResponseType>('post', '/dataset-group', {
    params,
  })
}

/** 取得所有 Dataset 群組 API */
export const getDatasetGroupListAPI = () => {
  return apiManagerWithAuth<GetDatasetGroupListResponseType>('get', '/dataset-group')
}

/** 取得單一 Dataset 群組 API */
export const getDatasetGroupAPI = (groupId: number) => {
  return apiManagerWithAuth<GetDatasetGroupResponseType>('get', `/dataset-group/${groupId}`)
}

/** 修改 Dataset 群組 API */
export const updateDatasetGroupAPI = (groupId: number, params: UpdateDatasetGroupRequestType) => {
  return apiManagerWithAuth<UpdateDatasetGroupResponseType>('patch', `/dataset-group/${groupId}`, {
    params,
  })
}

/** 刪除 Dataset 群組 API */
export const deleteDatasetGroupAPI = (groupId: number) => {
  return apiManagerWithAuth<DeleteDatasetGroupResponseType>('delete', `/dataset-group/${groupId}`)
}
