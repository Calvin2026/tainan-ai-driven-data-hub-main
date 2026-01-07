<script setup lang="ts">
/**
 * @description 401/403 錯誤頁面
 *
 * 功能包含：
 * - 顯示友善的無權限錯誤訊息
 * - 提供可能原因說明
 * - 提供返回上一頁功能
 * - 提供導航至上傳紀錄頁面功能
 * - 響應式設計與無障礙支援
 */
import { useRouter } from 'vue-router'

import { ArrowLeftIcon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'

defineOptions({
  name: 'ErrorPageUnauthorizedView',
})

const router = useRouter()

/**
 * 返回首頁
 */
const handleGoBack = () => {
  router.push({ name: 'dashboard' })
}

/**
 * 重新登入
 */
const handleReLogin = () => {
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="flex items-center justify-center px-4">
    <div class="w-full max-w-md text-center">
      <!-- 錯誤圖示與標題 -->
      <div class="mb-8">
        <div class="mx-auto mb-4 flex items-center justify-center rounded-full">
          <AIDatasetPageTitle text="無權限存取" />
        </div>
        <div class="space-y-2 text-gray-600">
          <p class="pb-4">很抱歉，您沒有權限存取此頁面。</p>
          <p class="text-sm">可能的原因：</p>
          <ul class="text-sm text-left space-y-1 bg-gray-50 rounded-lg p-4 mx-4">
            <li>• 登入狀態已過期</li>
            <li>• 帳號權限不足</li>
            <li>• 需要額外授權</li>
            <li>• 此功能僅限特定使用者</li>
          </ul>
        </div>
      </div>

      <!-- 操作按鈕 -->
      <div class="space-y-3">
        <AIDatasetButton
          :icon="ArrowLeftIcon"
          text="返回首頁"
          variant="default"
          size="full"
          @click="handleGoBack"
        />

        <AIDatasetButton
          :icon="ArrowRightOnRectangleIcon"
          text="重新登入"
          variant="success"
          size="full"
          @click="handleReLogin"
        />
      </div>

      <!-- 額外資訊 -->
      <div class="mt-8 text-xs text-gray-500">
        <p>如需協助，請聯繫系統管理員或重新登入</p>
      </div>
    </div>
  </div>
</template>
