import { apiManagerWithAuth } from '@/apiService/apiManager'
import type {
  CreateDatasetKeyRequestType,
  CreateDatasetKeyResponseType,
  DeleteDatasetKeyResponseType,
  GetDatasetKeyListResponseType,
  GetDatasetKeyResponseType,
  UpdateDatasetKeyRequestType,
  UpdateDatasetKeyResponseType,
} from '@/apiService/apiSchema/datasetKeyAPISchema'

/** 建立資料集鍵值 API */
export const createDatasetKeyAPI = (params: CreateDatasetKeyRequestType) => {
  return apiManagerWithAuth<CreateDatasetKeyResponseType>('post', '/dataset-key', {
    params,
  })
}

/** 取得所有資料集鍵值 API */
export const getDatasetKeyListAPI = () => {
  return apiManagerWithAuth<GetDatasetKeyListResponseType>('get', '/dataset-key')
}

/** 根據條件取得資料集鍵值列表 API */
export const getDatasetKeyListByFilterAPI = (filters?: {
  datasetIds?: string
  isGlobal?: boolean
}) => {
  return apiManagerWithAuth<GetDatasetKeyListResponseType>('get', '/dataset-key', {
    params: filters,
  })
}

/** 取得單一資料集鍵值 API */
export const getDatasetKeyAPI = (datasetKeyId: number) => {
  return apiManagerWithAuth<GetDatasetKeyResponseType>('get', `/dataset-key/${datasetKeyId}`)
}

/** 修改資料集鍵值 API */
export const updateDatasetKeyAPI = (datasetKeyId: number, params: UpdateDatasetKeyRequestType) => {
  return apiManagerWithAuth<UpdateDatasetKeyResponseType>('patch', `/dataset-key/${datasetKeyId}`, {
    params,
  })
}

/** 刪除資料集鍵值 API */
export const deleteDatasetKeyAPI = (datasetKeyId: number) => {
  return apiManagerWithAuth<DeleteDatasetKeyResponseType>('delete', `/dataset-key/${datasetKeyId}`)
}
