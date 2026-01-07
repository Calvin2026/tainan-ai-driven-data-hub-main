/**
 * @description 檔案解析處理 Composable
 *
 * 功能包含：
 * - 檔案解析狀態管理
 * - 串接檔案解析 API
 * - 解析結果儲存
 * - 解析資料上傳處理
 * - 錯誤狀態管理
 *
 * @returns isLoading - 解析載入狀態
 * @returns parseResult - 檔案解析結果
 * @returns error - 錯誤訊息
 * @returns parseFile - 檔案解析函數
 * @returns uploadParsedData - 上傳解析資料函數
 * @returns resetParser - 重置解析狀態函數
 */
import { ref } from 'vue'

import { createFileUploadRecordAPI, fileAnalysisAPI } from '@/apiService/apis/fileAPI'
import type { FileInfoType } from '@/types/fileTypes'
import type { DatasetInfoForListType, ParseResultType } from '@/views/UploadView/types'

export function useFileParser() {
  const isLoading = ref(false)
  const parseResult = ref<ParseResultType | null>(null)
  const error = ref<string | null>(null)
  let abortController: AbortController | null = null

  const parseFile = async (
    uploadedFileInfo: FileInfoType,
    dataset: DatasetInfoForListType,
    appendDate: string | null,
  ) => {
    try {
      // 創建新的 AbortController
      abortController = new AbortController()

      isLoading.value = true
      error.value = null

      const analysisResponse = await fileAnalysisAPI(
        {
          file: uploadedFileInfo,
          dataset,
          appendDate: appendDate ? new Date(appendDate) : null,
        },
        { signal: abortController.signal },
      )

      parseResult.value = {
        analysisResponse: analysisResponse.response,
      }
    } catch (err) {
      // 如果是取消請求，不處理錯誤
      if (err instanceof Error && err.message === 'Request cancelled') {
        return
      }
      error.value = err instanceof Error ? err.message : '解析失敗'
      parseResult.value = null
    } finally {
      isLoading.value = false
    }
  }

  const uploadParsedData = async (
    uploadedFileInfo: FileInfoType,
    dataset: DatasetInfoForListType,
    note: string,
  ): Promise<boolean> => {
    if (!parseResult.value) return false

    try {
      await createFileUploadRecordAPI({
        file: uploadedFileInfo,
        dataset,
        uploadAnalysis: { id: parseResult.value.analysisResponse.id },
        note,
      })

      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : '上傳失敗'
      return false
    }
  }

  const resetParser = () => {
    isLoading.value = false
    parseResult.value = null
    error.value = null
  }

  /**
   * 取消解析請求
   */
  const abortParsing = () => {
    if (abortController) {
      abortController.abort()
      abortController = null
    }
  }

  return {
    isLoading,
    parseResult,
    error,
    parseFile,
    uploadParsedData,
    resetParser,
    abortParsing,
  }
}
