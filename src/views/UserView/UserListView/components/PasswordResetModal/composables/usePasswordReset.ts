/**
 * @description 密碼重設 composable
 *
 * 功能包含：
 * - 密碼重設表單管理
 * - 密碼顯示/隱藏狀態控制
 * - 表單驗證邏輯
 * - 密碼重設 API 呼叫
 */
import { computed, ref } from 'vue'

import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'
import { useField, useForm } from 'vee-validate'

import { updateUserPasswordAPI } from '@/apiService/apis/userAPI'
import { useToast } from '@/composables/useToast'
import { PASSWORD_RULE_NEW_REQUIRE_STRONG } from '@/constants/passwordConstants'
import type { PasswordResetFormType } from '@/views/UserView/UserListView/components/PasswordResetModal/types'
import type { UserType } from '@/views/UserView/UserListView/types'

export const usePasswordReset = () => {
  const { showSuccess } = useToast()

  // 狀態管理
  const selectedUser = ref<UserType | null>(null)
  const showPassword = ref(false)
  const showConfirmPassword = ref(false)

  // 設定 vee-validate 表單驗證
  const { handleSubmit: handlePasswordReset, resetForm: resetPasswordForm } =
    useForm<PasswordResetFormType>({
      validationSchema: {
        password: PASSWORD_RULE_NEW_REQUIRE_STRONG,
        confirmPassword: 'required:確認密碼|passwordMatch:@password',
      },
    })

  // 定義密碼欄位驗證
  const {
    value: password,
    errorMessage: passwordError,
    handleBlur: handlePasswordBlur,
  } = useField<string>('password', undefined, {
    initialValue: '',
  })

  const {
    value: confirmPassword,
    errorMessage: confirmPasswordError,
    handleBlur: handleConfirmPasswordBlur,
  } = useField<string>('confirmPassword', undefined, {
    initialValue: '',
  })

  // 計算屬性
  const passwordIcon = computed(() => (showPassword.value ? EyeSlashIcon : EyeIcon))
  const confirmPasswordIcon = computed(() => (showConfirmPassword.value ? EyeSlashIcon : EyeIcon))
  const isPasswordResetFormValid = computed(() => {
    return (
      password.value && confirmPassword.value && !passwordError.value && !confirmPasswordError.value
    )
  })

  /**
   * 切換密碼顯示狀態
   */
  const togglePasswordVisibility = (): void => {
    showPassword.value = !showPassword.value
  }

  /**
   * 切換確認密碼顯示狀態
   */
  const toggleConfirmPasswordVisibility = (): void => {
    showConfirmPassword.value = !showConfirmPassword.value
  }

  /**
   * 重設表單狀態
   */
  const resetModalState = (): void => {
    selectedUser.value = null
    resetPasswordForm()
    showPassword.value = false
    showConfirmPassword.value = false
  }

  /**
   * 設定要重設密碼的使用者
   */
  const setSelectedUser = (user: UserType): void => {
    selectedUser.value = user
    resetPasswordForm()
    showPassword.value = false
    showConfirmPassword.value = false
  }

  /**
   * 處理密碼重設確認
   */
  const handlePasswordResetConfirm = handlePasswordReset(async (values: PasswordResetFormType) => {
    if (!selectedUser.value) return

    try {
      await updateUserPasswordAPI(selectedUser.value.id, {
        newPassword: values.password,
      })
      showSuccess(`已成功重設使用者「${selectedUser.value.name}」的密碼`)
      resetModalState()
      return true // 表示成功
    } catch (error) {
      console.error('重設密碼時發生錯誤:', error)
      // 錯誤已由 apiManager 的 errorHandler 處理
      return false // 表示失敗
    }
  })

  return {
    // 狀態
    selectedUser,
    showPassword,
    showConfirmPassword,
    password,
    passwordError,
    confirmPassword,
    confirmPasswordError,

    // 計算屬性
    passwordIcon,
    confirmPasswordIcon,
    isPasswordResetFormValid,

    // 方法
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
    handlePasswordBlur,
    handleConfirmPasswordBlur,
    setSelectedUser,
    resetModalState,
    handlePasswordResetConfirm,
  }
}
