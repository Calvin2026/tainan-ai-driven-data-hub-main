/**
 * @description 密碼輸入控制 composable
 *
 * 功能包含：
 * - 密碼顯示/隱藏狀態管理
 * - 密碼圖示計算
 * - 可重用的密碼輸入邏輯
 */
import { computed, ref } from 'vue'

import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'

export const usePasswordInput = () => {
  const showPassword = ref(false)
  const showConfirmPassword = ref(false)

  /**
   * 密碼顯示圖示
   */
  const passwordIcon = computed(() => (showPassword.value ? EyeSlashIcon : EyeIcon))

  /**
   * 確認密碼顯示圖示
   */
  const confirmPasswordIcon = computed(() => (showConfirmPassword.value ? EyeSlashIcon : EyeIcon))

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
   * 重置密碼顯示狀態
   */
  const resetPasswordVisibility = (): void => {
    showPassword.value = false
    showConfirmPassword.value = false
  }

  return {
    // 狀態
    showPassword,
    showConfirmPassword,

    // 計算屬性
    passwordIcon,
    confirmPasswordIcon,

    // 方法
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
    resetPasswordVisibility,
  }
}
