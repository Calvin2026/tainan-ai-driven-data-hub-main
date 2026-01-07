/**
 * @description File 檔案 API 相關型別定義
 */
import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'
import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import type { FileAnalysisResultType, FileInfoType } from '@/types/fileTypes'

export interface FileUploadRecordForListType {
  id: number
  note: string
  file: FileInfoType
  dataset: DatasetInfoForListType
  user: UserInfoForListType
  uploadAnalysis: Omit<FileAnalysisAPIResponseType, 'file' | 'dataset'>
}
/** 上傳檔案 API */
export type UploadFileAPIRequestType = {
  file: Blob
}
export type UploadFileAPIResponseType = FileInfoType

/** 解析檔案 API */
export type FileAnalysisAPIRequestType = {
  file: FileInfoType
  dataset: DatasetInfoForListType
  appendDate: Date | null
}
export interface FileAnalysisAPIResponseType {
  id: number
  createdAt: Date
  updatedAt: Date
  appendDate: Date
  failureReason: string
  file: FileInfoType
  dataset: DatasetInfoForListType
  analysisResult: FileAnalysisResultType
}

/** 建立上傳紀錄 API */
export type CreateFileUploadRecordAPIRequestType = {
  file: FileInfoType
  dataset: DatasetInfoForListType
  uploadAnalysis: { id: number }
  note: string
}
export type CreateFileUploadRecordAPIResponseType = FileUploadRecordForListType

/** 取得上傳紀錄列表 API */
export type GetFileUploadRecordListAPIResponseType = {
  list: FileUploadRecordForListType[]
  meta: {
    totalCount: number
    currentPageCount: number
    currentPage: number
    totalPage: number
  }
}

/** 刪除上傳紀錄 API */
export type DeleteFileUploadRecordAPIResponseType = null
