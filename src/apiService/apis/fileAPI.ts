import { apiManagerWithAuth } from '@/apiService/apiManager'
import type {
  CreateFileUploadRecordAPIRequestType,
  CreateFileUploadRecordAPIResponseType,
  DeleteFileUploadRecordAPIResponseType,
  FileAnalysisAPIRequestType,
  FileAnalysisAPIResponseType,
  GetFileUploadRecordListAPIResponseType,
  UploadFileAPIRequestType,
  UploadFileAPIResponseType,
} from '@/apiService/apiSchema/fileAPISchema'

/** 上傳檔案 API */
export const uploadFileAPI = (
  params: UploadFileAPIRequestType,
  options?: { signal?: AbortSignal },
) => {
  return apiManagerWithAuth<UploadFileAPIResponseType>('post', '/upload', {
    params,
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 30000, // 30 秒
    signal: options?.signal,
  })
}

/** 解析檔案 API */
export const fileAnalysisAPI = (
  params: FileAnalysisAPIRequestType,
  options?: { signal?: AbortSignal },
) => {
  return apiManagerWithAuth<FileAnalysisAPIResponseType>('post', '/upload-analysis', {
    params,
    timeout: 0, // 不設限
    signal: options?.signal,
  })
}

/** 建立上傳紀錄 API */
export const createFileUploadRecordAPI = (params: CreateFileUploadRecordAPIRequestType) => {
  return apiManagerWithAuth<CreateFileUploadRecordAPIResponseType>('post', '/upload-history', {
    params,
  })
}

/** 根據 userId 取得上傳紀錄列表 API */
export const getFileUploadRecordListByUserIdAPI = (userId: number) => {
  return apiManagerWithAuth<GetFileUploadRecordListAPIResponseType>('get', '/upload-history', {
    params: {
      userIds: userId,
    },
  })
}

/** 根據 datasetId 取得上傳紀錄列表 API */
export const getFileUploadRecordListByDatasetIdAPI = (datasetId: number) => {
  return apiManagerWithAuth<GetFileUploadRecordListAPIResponseType>('get', '/upload-history', {
    params: {
      datasetIds: datasetId,
    },
  })
}

/** 刪除上傳紀錄 API */
export const deleteFileUploadRecordAPI = (fileUploadRecordId: number) => {
  return apiManagerWithAuth<DeleteFileUploadRecordAPIResponseType>(
    'delete',
    `/upload-history/${fileUploadRecordId}`,
  )
}
