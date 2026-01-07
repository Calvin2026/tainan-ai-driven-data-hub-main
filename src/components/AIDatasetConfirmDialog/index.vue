<script setup lang="ts">
/**
 * @description 通用確認對話框組件
 *
 * 功能包含：
 * - 多種確認類型支援 (delete, warning, info, success)
 * - 預設圖標和顏色配置
 * - 自訂標題、訊息和按鈕文字
 * - 載入狀態管理和視覺回饋
 * - 基於 AIDatasetModal 實作，重用既有邏輯
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props isOpen - 對話框是否開啟，必填
 * @props type - 確認類型，必填
 *   - delete: 刪除確認 (紅色危險樣式)
 *   - warning: 警告確認 (黃色警告樣式)
 *   - info: 資訊確認 (藍色資訊樣式)
 *   - success: 成功確認 (綠色成功樣式)
 *
 * @props title - 對話框標題文字，必填
 * @props message - 確認訊息內容，必填
 * @props confirmText - 確認按鈕文字，預設 '確認'
 * @props cancelText - 取消按鈕文字，預設 '取消'
 * @props isLoading - 是否處於載入狀態，預設 false
 * @props size - 對話框尺寸，預設 'medium'
 *
 * @emits close - 對話框關閉事件
 * @emits confirm - 確認按鈕點擊事件
 */
import { computed } from 'vue'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import {
  CONFIRM_DIALOG_CONFIG,
  DEFAULT_CANCEL_TEXT,
  DEFAULT_CONFIRM_TEXT,
} from '@/components/AIDatasetConfirmDialog/constants'
import type {
  AIDatasetConfirmDialogEmitTypes,
  AIDatasetConfirmDialogPropTypes,
} from '@/components/AIDatasetConfirmDialog/types'
import AIDatasetModal from '@/components/AIDatasetModal/index.vue'

defineOptions({
  name: 'AIDatasetConfirmDialog',
})

const props = withDefaults(defineProps<AIDatasetConfirmDialogPropTypes>(), {
  confirmText: DEFAULT_CONFIRM_TEXT,
  cancelText: DEFAULT_CANCEL_TEXT,
  isLoading: false,
  size: 'medium',
})

const emit = defineEmits<AIDatasetConfirmDialogEmitTypes>()

const currentConfig = computed(() => CONFIRM_DIALOG_CONFIG[props.type])

const handleClose = (): void => {
  if (!props.isLoading) {
    emit('close')
  }
}

const handleConfirm = (): void => {
  if (!props.isLoading) {
    emit('confirm')
  }
}
</script>

<template>
  <AIDatasetModal :is-open="isOpen" :title="title" :size="size" @close="handleClose">
    <template #content>
      <!-- 對話框內容 -->
      <div class="flex items-start space-x-4">
        <component
          :is="currentConfig.icon"
          :class="['w-6 h-6 flex-shrink-0', currentConfig.iconColor]"
        />
        <p class="text-sm text-slate-600 leading-relaxed flex-1">
          {{ message }}
        </p>
      </div>

      <!-- 載入遮罩 -->
      <div
        v-if="isLoading"
        class="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg"
      >
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    </template>

    <template #actions="{ close }">
      <div class="flex justify-end space-x-3">
        <AIDatasetButton
          variant="default"
          size="medium"
          :text="cancelText"
          :disabled="isLoading"
          @click="close"
        />
        <AIDatasetButton
          :variant="currentConfig.confirmButtonVariant"
          size="medium"
          :text="confirmText"
          :disabled="isLoading"
          @click="handleConfirm"
        />
      </div>
    </template>
  </AIDatasetModal>
</template>
