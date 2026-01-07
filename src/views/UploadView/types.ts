import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'
import type {
  FileAnalysisAPIResponseType,
  FileUploadRecordForListType,
} from '@/apiService/apiSchema/fileAPISchema'
import type { FileAnalysisResultType, FileInfoType } from '@/types/fileTypes'

export interface UploadFormDataType {
  uploadedFileInfo: FileInfoType | null
  note: string
}

export interface ParseResultType {
  analysisResponse: FileAnalysisAPIResponseType
}

export type {
  DatasetInfoForListType,
  FileAnalysisAPIResponseType,
  FileAnalysisResultType,
  FileInfoType,
  FileUploadRecordForListType,
}
