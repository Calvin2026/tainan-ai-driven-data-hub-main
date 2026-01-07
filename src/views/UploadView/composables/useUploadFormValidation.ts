/**
 * @description 上傳表單驗證 Composable
 *
 * 功能包含：
 * - 使用 vee-validate 進行表單驗證
 * - 管理附加日期欄位驗證
 * - 提供表單提交處理
 * - 整合檔案上傳驗證邏輯
 *
 * @returns handleSubmit - 表單提交處理函數（包裝解析操作）
 * @returns appendDate - 附加日期值
 * @returns appendDateError - 附加日期錯誤訊息
 * @returns handleDateBlur - 日期欄位失焦處理
 * @returns isFormValid - 表單是否有效（包含檔案上傳與日期驗證）
 * @returns setAppendDateValue - 設定附加日期值
 */
import { type Ref, computed, ref } from 'vue'

import { useField } from 'vee-validate'

import type { FileInfoType } from '@/types/fileTypes'

export interface UseUploadFormValidationParamsType {
  uploadedFileInfo: Ref<FileInfoType | null>
  isAppendDateRequired: Ref<boolean>
}

export interface UseUploadFormValidationReturnType {
  validateForm: () => Promise<boolean>
  appendDate: Ref<string>
  appendDateError: Ref<string | undefined>
  handleDateBlur: (event: FocusEvent) => void
  setAppendDateValue: (value: string) => void
  fileError: Ref<string>
  clearFileError: () => void
}

export function useUploadFormValidation(
  params: UseUploadFormValidationParamsType,
): UseUploadFormValidationReturnType {
  const { uploadedFileInfo, isAppendDateRequired } = params

  // 檔案錯誤狀態
  const fileError = ref<string>('')

  const setFileError = (error: string) => {
    fileError.value = error
  }

  const clearFileError = () => {
    fileError.value = ''
  }

  // 定義附加日期欄位驗證（動態驗證規則）
  const validationRules = computed(() => {
    if (isAppendDateRequired.value) {
      return 'required:附加日期|date'
    }
    return 'date'
  })

  const {
    value: appendDate,
    errorMessage: appendDateError,
    handleBlur: handleDateBlur,
    setValue: setAppendDateValue,
    validate: validateField,
  } = useField<string>('appendDate', validationRules, {
    initialValue: '',
  })

  // 手動觸發表單驗證
  const validateForm = async (): Promise<boolean> => {
    // 先檢查檔案是否已上傳
    if (!uploadedFileInfo.value) {
      setFileError('請先上傳檔案')
      return false
    }

    // 清除檔案錯誤
    clearFileError()

    // 如果不需要附加日期，直接返回 true
    if (!isAppendDateRequired.value) return true

    // 手動觸發欄位驗證
    const result = await validateField()
    return result.valid
  }

  return {
    validateForm,
    appendDate,
    appendDateError,
    handleDateBlur,
    setAppendDateValue,
    fileError,
    clearFileError,
  }
}
