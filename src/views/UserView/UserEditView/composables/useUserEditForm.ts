/**
 * @description 使用者編輯表單 composable
 *
 * 功能包含：
 * - 表單欄位管理
 * - 表單驗證邏輯
 * - 表單資料重置和設定
 * - 動態驗證規則（新增/編輯模式）
 */
import { type Ref, computed } from 'vue'

import { useField, useForm } from 'vee-validate'

import { DEFAULT_USER_FORM, VALIDATION_SCHEMA } from '@/views/UserView/UserEditView/constants'
import type {
  UserEditFormType,
  UserEditModeType,
  UserEditUserType,
} from '@/views/UserView/UserEditView/types'

export const useUserEditForm = (mode: Ref<UserEditModeType>) => {
  // 動態驗證規則
  const validationSchema = computed(() => {
    // 新增模式需要密碼驗證
    if (mode.value === 'create') {
      return {
        ...VALIDATION_SCHEMA.BASE,
        ...VALIDATION_SCHEMA.CREATE_MODE,
      }
    }

    return VALIDATION_SCHEMA.BASE
  })

  const { handleSubmit, setFieldValue, resetForm } = useForm<UserEditFormType>({
    validationSchema,
  })

  // 定義表單欄位
  const {
    value: name,
    errorMessage: nameError,
    handleChange: handleNameBlur,
  } = useField<string>('name', undefined, {
    initialValue: DEFAULT_USER_FORM.name,
  })

  const {
    value: account,
    errorMessage: accountError,
    handleChange: handleAccountBlur,
  } = useField<string>('account', undefined, {
    initialValue: DEFAULT_USER_FORM.account,
  })

  const {
    value: password,
    errorMessage: passwordError,
    handleChange: handlePasswordBlur,
  } = useField<string>('password', undefined, {
    initialValue: DEFAULT_USER_FORM.password,
  })

  const {
    value: confirmPassword,
    errorMessage: confirmPasswordError,
    handleChange: handleConfirmPasswordBlur,
  } = useField<string>('confirmPassword', undefined, {
    initialValue: DEFAULT_USER_FORM.confirmPassword,
  })

  const {
    value: email,
    errorMessage: emailError,
    handleChange: handleEmailBlur,
  } = useField<string>('email', undefined, {
    initialValue: DEFAULT_USER_FORM.email,
  })

  const {
    value: phone,
    errorMessage: phoneError,
    handleChange: handlePhoneBlur,
  } = useField<string>('phone', undefined, {
    initialValue: DEFAULT_USER_FORM.phone,
  })

  const {
    value: department,
    errorMessage: departmentError,
    handleChange: handleDepartmentBlur,
  } = useField<string>('department', undefined, {
    initialValue: DEFAULT_USER_FORM.department,
  })

  const {
    value: note,
    errorMessage: noteError,
    handleChange: handleNoteBlur,
  } = useField<string>('note', undefined, {
    initialValue: DEFAULT_USER_FORM.note,
  })

  const { value: roleId } = useField<number | null>('roleId', undefined, {
    initialValue: DEFAULT_USER_FORM.roleId,
  })

  const { value: status } = useField<'ENABLE' | 'DISABLE'>('status', undefined, {
    initialValue: DEFAULT_USER_FORM.status,
  })

  const { value: datasetGroups } = useField<number[]>('datasetGroups', undefined, {
    initialValue: DEFAULT_USER_FORM.datasetGroups || [],
  })

  /**
   * 從使用者資料填充表單
   */
  const populateFormFromUser = (user: UserEditUserType): void => {
    setFieldValue('name', user.name)
    setFieldValue('account', user.userAccount.account)
    setFieldValue('email', user.email)
    setFieldValue('phone', user.phone)
    setFieldValue('department', user.department)
    setFieldValue('note', user.note)
    setFieldValue('roleId', user.role.id)
    setFieldValue('status', user.status)
    setFieldValue(
      'datasetGroups',
      user.datasetGroupList.map((group) => group.id),
    )
  }

  /**
   * 重置表單到預設值
   */
  const resetToDefaults = (): void => {
    resetForm({
      values: DEFAULT_USER_FORM,
    })
  }

  /**
   * 取得表單資料用於 API 提交
   */
  const getFormData = (): UserEditFormType => {
    return {
      name: name.value,
      account: account.value,
      password: password.value,
      confirmPassword: confirmPassword.value,
      email: email.value,
      phone: phone.value,
      department: department.value,
      note: note.value,
      roleId: roleId.value!,
      status: status.value,
      datasetGroups: datasetGroups.value,
    }
  }

  return {
    // 表單處理
    handleSubmit,
    resetToDefaults,
    populateFormFromUser,
    getFormData,

    // 表單欄位
    name,
    nameError,
    handleNameBlur,
    account,
    accountError,
    handleAccountBlur,
    password,
    passwordError,
    handlePasswordBlur,
    confirmPassword,
    confirmPasswordError,
    handleConfirmPasswordBlur,
    email,
    emailError,
    handleEmailBlur,
    phone,
    phoneError,
    handlePhoneBlur,
    department,
    departmentError,
    handleDepartmentBlur,
    note,
    noteError,
    handleNoteBlur,
    roleId,
    status,
    datasetGroups,
  }
}
