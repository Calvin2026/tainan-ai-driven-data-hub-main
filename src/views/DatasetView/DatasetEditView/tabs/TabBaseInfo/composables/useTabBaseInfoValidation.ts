/**
 * @description TabBaseInfo validation logic composable
 *
 * Handles:
 * - Form validation using vee-validate
 * - Validation error state
 * - Field-specific validation
 */
import { type Ref } from 'vue'

import { useField, useForm } from 'vee-validate'

import {
  DEFAULT_FORM_DATA,
  VALIDATION_SCHEMA,
} from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/constants'
import type { DatasetEditViewFormDataType } from '@/views/DatasetView/DatasetEditView/types'

export interface UseTabBaseInfoValidationReturnType {
  handleSubmit: ReturnType<typeof useForm<DatasetEditViewFormDataType>>['handleSubmit']
  setFieldValue: ReturnType<typeof useForm<DatasetEditViewFormDataType>>['setFieldValue']
  setValues: ReturnType<typeof useForm<DatasetEditViewFormDataType>>['setValues']

  name: Ref<string>
  nameError: Ref<string | undefined>
  handleNameChange: (value: string) => void

  description: Ref<string>
  descriptionError: Ref<string | undefined>
  handleDescriptionChange: (value: string) => void

  parsingMethod: Ref<string>
  parsingMethodError: Ref<string | undefined>
  handleParsingMethodChange: (value: string) => void

  status: Ref<'ENABLE' | 'DISABLE'>
  isAppendDate: Ref<boolean>

  fileSizeMbLimit: Ref<number>
  fileSizeMbLimitError: Ref<string | undefined>
  handleFileSizeMbLimitChange: (value: number) => void

  note: Ref<string>

  getFormData: () => DatasetEditViewFormDataType
}

/**
 * TabBaseInfo validation logic composable
 */
export function useTabBaseInfoValidation(): UseTabBaseInfoValidationReturnType {
  // Setup vee-validate form
  const { handleSubmit, setFieldValue, setValues } = useForm<DatasetEditViewFormDataType>({
    validationSchema: VALIDATION_SCHEMA,
  })

  // Define form fields with validation
  const {
    value: name,
    errorMessage: nameError,
    handleChange: handleNameChange,
  } = useField<string>('name', undefined, {
    initialValue: DEFAULT_FORM_DATA.name,
  })

  const {
    value: description,
    errorMessage: descriptionError,
    handleChange: handleDescriptionChange,
  } = useField<string>('description', undefined, {
    initialValue: DEFAULT_FORM_DATA.description,
  })

  const {
    value: parsingMethod,
    errorMessage: parsingMethodError,
    handleChange: handleParsingMethodChange,
  } = useField<string>('parsingMethod', undefined, {
    initialValue: DEFAULT_FORM_DATA.parsingMethod,
  })

  const { value: status } = useField<'ENABLE' | 'DISABLE'>('status', undefined, {
    initialValue: DEFAULT_FORM_DATA.status,
  })

  const { value: isAppendDate } = useField<boolean>('isAppendDate', undefined, {
    initialValue: DEFAULT_FORM_DATA.isAppendDate,
  })

  const {
    value: fileSizeMbLimit,
    errorMessage: fileSizeMbLimitError,
    handleChange: handleFileSizeMbLimitChange,
  } = useField<number>('fileSizeMbLimit', undefined, {
    initialValue: DEFAULT_FORM_DATA.fileSizeMbLimit,
  })

  const { value: note } = useField<string>('note', undefined, {
    initialValue: DEFAULT_FORM_DATA.note,
  })

  /**
   * Get current form data
   */
  const getFormData = (): DatasetEditViewFormDataType => {
    return {
      name: name.value,
      description: description.value,
      parsingMethod: parsingMethod.value,
      status: status.value,
      isAppendDate: isAppendDate.value,
      fileSizeMbLimit: fileSizeMbLimit.value,
      note: note.value,
    }
  }

  return {
    handleSubmit,
    setFieldValue,
    setValues,

    // Form fields
    name,
    nameError,
    handleNameChange,
    description,
    descriptionError,
    handleDescriptionChange,
    parsingMethod,
    parsingMethodError,
    handleParsingMethodChange,
    status,
    isAppendDate,
    fileSizeMbLimit,
    fileSizeMbLimitError,
    handleFileSizeMbLimitChange,
    note,

    getFormData,
  }
}
