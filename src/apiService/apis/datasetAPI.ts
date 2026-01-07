import { apiManagerWithAuth } from '@/apiService/apiManager'
import type {
  CreateDatasetRequestType,
  CreateDatasetResponseType,
  DeleteDatasetResponseType,
  GetDatasetListResponseType,
  GetDatasetResponseType,
  UpdateDatasetRequestType,
  UpdateDatasetResponseType,
} from '@/apiService/apiSchema/datasetAPISchema'

/** 建立 Dataset API */
export const createDatasetAPI = (params: CreateDatasetRequestType) => {
  return apiManagerWithAuth<CreateDatasetResponseType>('post', '/dataset', {
    params,
  })
}

/** 取得所有 Dataset API */
export const getDatasetListAPI = () => {
  return apiManagerWithAuth<GetDatasetListResponseType>('get', '/dataset')
}

/** 取得單一 Dataset API */
export const getDatasetAPI = (datasetId: number) => {
  return apiManagerWithAuth<GetDatasetResponseType>('get', `/dataset/${datasetId}`)
}

/** 更新 Dataset  API */
export const updateDatasetListAPI = (datasetId: number, params: UpdateDatasetRequestType) => {
  return apiManagerWithAuth<UpdateDatasetResponseType>('patch', `/dataset/${datasetId}`, { params })
}

/** 刪除 Dataset  API */
export const deleteDatasetListAPI = (datasetId: number) => {
  return apiManagerWithAuth<DeleteDatasetResponseType>('delete', `/dataset/${datasetId}`)
}
