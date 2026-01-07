<script setup lang="ts">
/**
 * @description 登入頁面 UI 介面
 */
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'
import { useField, useForm } from 'vee-validate'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import { PASSWORD_RULE_REQUIRED } from '@/constants/passwordConstants'
import { useAuthStore } from '@/stores/authStore'
import type { LoginFormDataType } from '@/views/LoginView/types'

defineOptions({
  name: 'LoginView',
})

// 設定 vee-validate 表單驗證
const { handleSubmit } = useForm<LoginFormDataType>({
  validationSchema: {
    account: 'required:帳號',
    password: PASSWORD_RULE_REQUIRED,
  },
})

// 定義字段驗證
const {
  value: account,
  errorMessage: accountError,
  handleChange: handleAccountBlur,
} = useField<string>('account', undefined, {
  initialValue: '',
})

const {
  value: password,
  errorMessage: passwordError,
  handleChange: handlePasswordBlur,
} = useField<string>('password', undefined, {
  initialValue: '',
})

const showPassword = ref<boolean>(false)
const isSubmitting = ref<boolean>(false)
const authStore = useAuthStore()
const router = useRouter()

const passwordIcon = computed(() => (showPassword.value ? EyeSlashIcon : EyeIcon))

const togglePasswordVisibility = (): void => {
  showPassword.value = !showPassword.value
}

/**
 * 驗證路徑是否為內部路徑（防止 open redirect 攻擊）
 * 防止惡意攻擊跳轉到外部路徑，ex https://evil.com
 */
const isInternalPath = (path: string): boolean => {
  return path.startsWith('/') && !path.startsWith('//')
}

const onSubmit = handleSubmit(async (values: LoginFormDataType) => {
  isSubmitting.value = true

  try {
    // 在組件中處理 API 調用
    const { loginAPI } = await import('@/apiService/apis/authAPI.ts')
    const { response } = await loginAPI({
      account: values.account,
      password: values.password,
    })

    // API 成功後設置到 store
    authStore.setToken(response)

    // 取得登入前的原始路徑
    const redirectPath = sessionStorage.getItem('redirectAfterLogin')
    sessionStorage.removeItem('redirectAfterLogin')

    // 登入成功後跳轉
    if (redirectPath && isInternalPath(redirectPath)) {
      await router.push(redirectPath)
    } else {
      await router.push({ name: 'dashboard' })
    }
  } catch (error) {
    // 錯誤處理由 loginAPI 的 customErrorMessage 處理
    console.error('Login failed:', error)
  } finally {
    isSubmitting.value = false
  }
})
</script>

<template>
  <div class="max-w-md w-full">
    <div
      class="backdrop-blur-lg bg-white/50 rounded-3xl shadow-xl shadow-black/5 border border-white/40 p-8 space-y-8"
    >
      <div class="text-center">
        <AIDatasetPageTitle text="登入" />
      </div>

      <form @submit.prevent="onSubmit" class="space-y-6">
        <div class="space-y-6">
          <AIDatasetInput
            id="account"
            v-model="account"
            type="text"
            size="full"
            label="帳號"
            placeholder="請輸入帳號"
            autocomplete="username"
            :error="accountError"
            @blur="handleAccountBlur"
          />

          <AIDatasetInput
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            size="full"
            label="密碼"
            placeholder="請輸入密碼"
            autocomplete="current-password"
            :right-icon="passwordIcon"
            :error="passwordError"
            @right-icon-click="togglePasswordVisibility"
            @blur="handlePasswordBlur"
          />
        </div>

        <div class="pt-4">
          <AIDatasetButton type="submit" size="full" text="登入" :disabled="isSubmitting" />
        </div>
      </form>
    </div>
  </div>
</template>
