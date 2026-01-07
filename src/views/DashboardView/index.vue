<script setup lang="ts">
/**
 * @description Dashboard 歡迎頁面
 *
 * 功能包含：
 * - 顯示歡迎訊息
 * - 展示當前登入用戶基本資訊
 * - 提供系統入口頁面
 */
import { computed } from 'vue'

import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import { useAuthStore } from '@/stores/authStore'

defineOptions({
  name: 'DashboardView',
})

const authStore = useAuthStore()

const welcomeMessage = computed(() => {
  return authStore.user?.name ? `歡迎回來，${authStore.user.name}` : '歡迎使用系統'
})
</script>

<template>
  <div class="max-w-4xl mx-auto p-6">
    <div class="mb-8">
      <AIDatasetPageTitle :text="welcomeMessage" />
    </div>

    <div
      class="backdrop-blur-lg bg-white/50 rounded-3xl shadow-xl shadow-black/5 border border-white/40 p-8 space-y-6"
    >
      <div class="space-y-4">
        <h2 class="text-lg font-medium text-slate-600">災防資料彙整系統</h2>

        <div class="space-y-3 text-slate-600">
          <p>這是一個資料集管理系統，提供完整的資料集建立、編輯、上傳及權限管理功能。</p>
          <p>您可以透過左側選單，選擇需要的功能模組進行操作。</p>
        </div>
      </div>
    </div>
  </div>
</template>
