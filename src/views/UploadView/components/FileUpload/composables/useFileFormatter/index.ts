import { type Ref, computed } from 'vue'

import { FILE_UPLOAD_FILE_TYPE_CONFIGS } from '@/views/UploadView/components/FileUpload/constants'
import type { FileUploadSupportedFileTypesArrayType } from '@/views/UploadView/components/FileUpload/types'

/**
 * @description 檔案格式化 Composable
 *
 * 提供檔案格式化相關功能：
 * - 檔案類型顯示字串
 * - HTML accept 屬性生成
 *
 * @param maxFileSizeMb - 最大檔案大小限制（單位：MB）
 * @param supportedFileTypes - 支援的檔案副檔名陣列
 * @returns 格式化相關的函數與計算屬性
 */
export const useFileFormatter = (
  maxFileSizeMb: Ref<number>,
  supportedFileTypes: Ref<FileUploadSupportedFileTypesArrayType>,
) => {
  /**
   * 支援的檔案類型顯示字串
   */
  const acceptedFileTypesString = computed(() => {
    const configs = FILE_UPLOAD_FILE_TYPE_CONFIGS.filter((config) =>
      supportedFileTypes.value.includes(config.extension),
    )
    return configs.map((config) => config.description).join('、')
  })

  /**
   * 最大檔案大小顯示字串
   */
  const maxFileSizeString = computed(() => `${maxFileSizeMb.value.toFixed(2)} MB`)

  /**
   * HTML input accept 屬性值
   */
  const acceptAttribute = computed(() =>
    supportedFileTypes.value.map((ext: string) => `.${ext}`).join(','),
  )

  return {
    acceptedFileTypesString,
    maxFileSizeString,
    acceptAttribute,
  }
}
