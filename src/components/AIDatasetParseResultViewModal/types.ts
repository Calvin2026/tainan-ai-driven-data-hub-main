import type { FileAnalysisResultType, FileInfoType } from '@/types/fileTypes'

export interface AIDatasetParseResultViewModalParsedResultType {
  fileInfo: FileInfoType
  analysisResult: FileAnalysisResultType
}

export interface AIDatasetParseResultViewModalPropTypes {
  isOpen: boolean
  parseResult?: AIDatasetParseResultViewModalParsedResultType | null
  isReloading?: boolean
  error?: string | null
  mode?: 'view' | 'edit'
}

export interface AIDatasetParseResultViewModalEmitTypes {
  close: []
  upload: []
  reparse: []
}
