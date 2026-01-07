<script setup lang="ts">
/**
 * @description 應用程式根元件
 *
 * 根據路由 meta.layout 屬性動態渲染對應的版面元件
 * 支援的版面類型：
 * - 'centered': 置中版面 (用於登入等頁面)
 * - 'sidebar': 側邊欄版面 (用於主要功能頁面)
 * - 無定義: 直接渲染路由內容
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import AIDatasetConfirmDialog from '@/components/AIDatasetConfirmDialog/index.vue'
import AIDatasetToast from '@/components/AIDatasetToast/index.vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import { useToast } from '@/composables/useToast'
import CenteredLayout from '@/layouts/CenteredLayout.vue'
import SidebarLayout from '@/layouts/SidebarLayout/index.vue'

// composables
const route = useRoute()
const { toasts, removeToast } = useToast()
const { confirmState, handleConfirm, handleCancel } = useConfirmDialog()

// computed
const currentLayout = computed(() => {
  return route.meta?.layout as string | undefined
})

const layoutComponent = computed(() => {
  switch (currentLayout.value) {
    case 'centered':
      return CenteredLayout
    case 'sidebar':
      return SidebarLayout
    default:
      return null
  }
})

const handleToastClose = (id: string): void => {
  removeToast(id)
}
</script>

<template>
  <component :is="layoutComponent" v-if="layoutComponent">
    <router-view />
  </component>
  <router-view v-else />

  <!-- Toast 容器 - 支援多個 Toast 堆疊顯示 -->
  <div class="toast-container">
    <AIDatasetToast
      v-for="(toast, index) in toasts"
      :key="toast.id"
      :id="toast.id"
      :severity="toast.severity"
      :message="toast.message"
      :is-visible="true"
      :style="{ top: `${1 + index * 5}rem` }"
      @close="handleToastClose"
    />
  </div>

  <!-- 全域確認對話框 -->
  <AIDatasetConfirmDialog
    :is-open="confirmState.isOpen"
    :type="confirmState.type"
    :title="confirmState.title"
    :message="confirmState.message"
    :confirm-text="confirmState.confirmText"
    :cancel-text="confirmState.cancelText"
    :is-loading="confirmState.isLoading"
    @confirm="handleConfirm"
    @close="handleCancel"
  />
</template>

<style scoped></style>
