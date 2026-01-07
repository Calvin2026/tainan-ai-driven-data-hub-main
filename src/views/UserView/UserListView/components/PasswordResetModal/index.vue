<script setup lang="ts">
/**
 * @description 密碼重設模態框組件
 *
 * 功能包含：
 * - 密碼重設表單
 * - 密碼顯示/隱藏切換
 * - 表單驗證
 * - 使用者資訊顯示
 *
 * @props isOpen - 模態框是否開啟，必填
 * @props user - 要重設密碼的使用者，必填
 *
 * @emits close - 關閉模態框事件
 * @emits success - 密碼重設成功事件
 */
import { watch } from 'vue'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetModal from '@/components/AIDatasetModal/index.vue'
import { usePasswordReset } from '@/views/UserView/UserListView/components/PasswordResetModal/composables/usePasswordReset'
import {
  BUTTON_TEXT,
  LABEL_TEXT,
  MODAL_SIZE,
  MODAL_TITLE,
  PLACEHOLDER_TEXT,
} from '@/views/UserView/UserListView/components/PasswordResetModal/constants'
import type {
  PasswordResetModalEmitTypes,
  PasswordResetModalPropTypes,
} from '@/views/UserView/UserListView/components/PasswordResetModal/types'
import { formatUserDisplayText } from '@/views/UserView/UserListView/components/PasswordResetModal/utils'

defineOptions({
  name: 'PasswordResetModal',
})

const props = defineProps<PasswordResetModalPropTypes>()

const emit = defineEmits<PasswordResetModalEmitTypes>()

const {
  selectedUser,
  showPassword,
  showConfirmPassword,
  password,
  passwordError,
  confirmPassword,
  confirmPasswordError,
  passwordIcon,
  confirmPasswordIcon,
  isPasswordResetFormValid,
  togglePasswordVisibility,
  toggleConfirmPasswordVisibility,
  handlePasswordBlur,
  handleConfirmPasswordBlur,
  setSelectedUser,
  resetModalState,
  handlePasswordResetConfirm,
} = usePasswordReset()

// 監聽 props.user 變化
watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      setSelectedUser(newUser)
    }
  },
  { immediate: true },
)

/**
 * 關閉模態框
 */
const handleClose = (): void => {
  resetModalState()
  emit('close')
}

/**
 * 處理密碼重設確認
 */
const handleConfirm = async (): Promise<void> => {
  const success = await handlePasswordResetConfirm()
  if (success) {
    emit('success')
    emit('close')
  }
}
</script>

<template>
  <AIDatasetModal
    :is-open="isOpen"
    :title="MODAL_TITLE"
    :size="MODAL_SIZE"
    @close="handleClose"
    @confirm="handleConfirm"
  >
    <template #content>
      <div v-if="selectedUser">
        <form @submit.prevent class="space-y-4">
          <!-- 用戶資訊 -->
          <div class="bg-gray-50 p-3 rounded-md">
            <p class="text-sm text-slate-600">
              <span class="font-medium">{{ LABEL_TEXT.USER_INFO }}</span>
              {{ formatUserDisplayText(selectedUser.name, selectedUser.userAccount.account) }}
            </p>
          </div>

          <!-- 隱藏的帳號欄位（給 Chrome 密碼管理器識別） -->
          <input
            type="text"
            :value="selectedUser.userAccount.account"
            autocomplete="username"
            readonly
            tabindex="-1"
            class="sr-only"
            aria-hidden="true"
          />

          <!-- 新密碼欄位 -->
          <div>
            <AIDatasetInput
              v-model="password"
              :label="LABEL_TEXT.PASSWORD"
              :type="showPassword ? 'text' : 'password'"
              size="full"
              :placeholder="PLACEHOLDER_TEXT.PASSWORD"
              :right-icon="passwordIcon"
              :error="passwordError"
              autocomplete="new-password"
              required
              @right-icon-click="togglePasswordVisibility"
              @blur="handlePasswordBlur"
            />
          </div>

          <!-- 確認密碼欄位 -->
          <div>
            <AIDatasetInput
              v-model="confirmPassword"
              :label="LABEL_TEXT.CONFIRM_PASSWORD"
              :type="showConfirmPassword ? 'text' : 'password'"
              size="full"
              :placeholder="PLACEHOLDER_TEXT.CONFIRM_PASSWORD"
              :right-icon="confirmPasswordIcon"
              :error="confirmPasswordError"
              autocomplete="new-password"
              required
              @right-icon-click="toggleConfirmPasswordVisibility"
              @blur="handleConfirmPasswordBlur"
            />
          </div>
        </form>
      </div>
    </template>

    <template #actions="{ close, confirm }">
      <AIDatasetButton size="medium" variant="default" :text="BUTTON_TEXT.CANCEL" @click="close" />
      <AIDatasetButton
        size="medium"
        variant="success"
        :text="BUTTON_TEXT.CONFIRM"
        :disabled="!isPasswordResetFormValid"
        @click="confirm"
      />
    </template>
  </AIDatasetModal>
</template>
