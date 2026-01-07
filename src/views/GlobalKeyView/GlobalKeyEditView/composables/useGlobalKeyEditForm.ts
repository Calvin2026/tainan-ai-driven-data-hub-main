/**
 * @description 全域鍵值編輯表單 composable
 *
 * 功能包含：
 * - 表單欄位管理
 * - 表單驗證邏輯 (使用 vee-validate)
 * - 表單資料重置和設定
 */
import { useField, useForm } from 'vee-validate'

import {
  DEFAULT_GLOBAL_KEY_FORM,
  VALIDATION_SCHEMA,
} from '@/views/GlobalKeyView/GlobalKeyEditView/constants'
import type {
  GlobalKeyFormType,
  GlobalKeyInfoType,
} from '@/views/GlobalKeyView/GlobalKeyEditView/types'

export const useGlobalKeyEditForm = () => {
  const { handleSubmit, setFieldValue, resetForm } = useForm<GlobalKeyFormType>({
    validationSchema: VALIDATION_SCHEMA,
  })

  // 定義表單欄位
  const {
    value: name,
    errorMessage: nameError,
    handleChange: handleNameBlur,
  } = useField<string>('name', undefined, {
    initialValue: DEFAULT_GLOBAL_KEY_FORM.name,
  })

  const {
    value: key,
    errorMessage: keyError,
    handleChange: handleKeyBlur,
  } = useField<string>('key', undefined, {
    initialValue: DEFAULT_GLOBAL_KEY_FORM.key,
  })

  const {
    value: description,
    errorMessage: descriptionError,
    handleChange: handleDescriptionBlur,
  } = useField<string>('description', undefined, {
    initialValue: DEFAULT_GLOBAL_KEY_FORM.description,
  })

  const { value: status } = useField<'ENABLE' | 'DISABLE'>('status', undefined, {
    initialValue: DEFAULT_GLOBAL_KEY_FORM.status,
  })

  /**
   * 從全域鍵值資料填充表單
   */
  const populateFormFromGlobalKey = (globalKey: GlobalKeyInfoType): void => {
    setFieldValue('name', globalKey.name)
    setFieldValue('key', globalKey.key)
    setFieldValue('description', globalKey.description)
    setFieldValue('status', globalKey.status)
  }

  /**
   * 重置表單到預設值
   */
  const resetToDefaults = (): void => {
    resetForm({
      values: DEFAULT_GLOBAL_KEY_FORM,
    })
  }

  /**
   * 取得表單資料用於 API 提交
   */
  const getFormData = (): GlobalKeyFormType => {
    return {
      name: name.value,
      key: key.value,
      description: description.value,
      status: status.value,
    }
  }

  return {
    // 表單處理
    handleSubmit,
    resetToDefaults,
    populateFormFromGlobalKey,
    getFormData,

    // 表單欄位
    name,
    nameError,
    handleNameBlur,
    key,
    keyError,
    handleKeyBlur,
    description,
    descriptionError,
    handleDescriptionBlur,
    status,
  }
}
