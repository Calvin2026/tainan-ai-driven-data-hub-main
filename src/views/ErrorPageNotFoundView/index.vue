<script setup lang="ts">
/**
 * @description 404 錯誤頁面
 *
 * 功能包含：
 * - 顯示友善的 404 錯誤訊息
 * - 提供返回上一頁功能
 * - 提供導航至上傳紀錄頁面功能
 * - 響應式設計與無障礙支援
 */
import { useRouter } from 'vue-router'

import { ArrowLeftIcon, DocumentIcon } from '@heroicons/vue/24/outline'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'

defineOptions({
  name: 'ErrorPageNotFoundView',
})

const router = useRouter()

/**
 * 返回上一頁
 */
const handleGoBack = () => {
  router.go(-1)
}

/**
 * 導航至上傳紀錄頁面
 */
const handleGoToDashboard = () => {
  router.push({ name: 'dashboard' })
}
</script>

<template>
  <div class="flex items-center justify-center px-4">
    <div class="w-full max-w-md text-center">
      <!-- 錯誤圖示與標題 -->
      <div class="mb-8">
        <div class="mx-auto mb-4 flex items-center justify-center rounded-full">
          <AIDatasetPageTitle text="找不到頁面" />
        </div>
        <div class="space-y-2 text-gray-600">
          <p class="pb-4">很抱歉，您要找的頁面不存在。</p>
          <p class="text-sm">可能的原因：</p>
          <ul class="text-sm text-left space-y-1 bg-gray-50 rounded-lg p-4 mx-4">
            <li>• 網址輸入錯誤</li>
            <li>• 頁面已被移動或刪除</li>
            <li>• 連結已過期</li>
          </ul>
        </div>
      </div>

      <!-- 操作按鈕 -->
      <div class="space-y-3">
        <AIDatasetButton
          :icon="ArrowLeftIcon"
          text="返回上一頁"
          variant="default"
          size="full"
          @click="handleGoBack"
        />

        <AIDatasetButton
          :icon="DocumentIcon"
          text="返回總覽"
          variant="success"
          size="full"
          @click="handleGoToDashboard"
        />
      </div>

      <!-- 額外資訊 -->
      <div class="mt-8 text-xs text-gray-500">
        <p>如果問題持續發生，請聯繫系統管理員</p>
      </div>
    </div>
  </div>
</template>
