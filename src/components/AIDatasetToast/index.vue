<script setup lang="ts">
/**
 * @description Toast 通知組件
 *
 * 功能包含：
 * - 多種嚴重性級別顯示 (success, info, warn, error)
 * - 自動隱藏機制（3 秒後自動隱藏）
 * - 訊息長度限制（最多顯示 3 行，超過部分以省略號顯示）
 * - Hover 暫停消失功能（滑鼠移入時暫停計時器，移出 1 秒後關閉）
 * - 手動關閉功能
 * - 固定位置顯示（畫面上方中央）
 * - 平滑的進出動畫效果
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props severity - Toast 嚴重性級別，分為 success、info、warn、error
 * @props message - 要顯示的訊息內容（超過 3 行會自動截斷）
 * @props isVisible - 控制訊息是否可見
 * @props id - 唯一識別 ID
 *
 * @emits close - 當用戶點擊關閉按鈕或自動隱藏時觸發，參數為 toast ID
 */
import { computed, onMounted, onUnmounted } from 'vue'

import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

import { useStyles } from '@/components/AIDatasetToast/composables/useStyles'
import type {
  AIDatasetToastEmitTypes,
  AIDatasetToastPropTypes,
  ToastSeverityType,
} from '@/components/AIDatasetToast/types'
import { TOAST_TEXT_SIZE } from '@/constants/typographyConstants'

defineOptions({
  name: 'AIDatasetToast',
})

const props = defineProps<AIDatasetToastPropTypes>()

const emit = defineEmits<AIDatasetToastEmitTypes>()

let autoHideTimeoutId: ReturnType<typeof setTimeout> | null = null

const textClass = TOAST_TEXT_SIZE

const { baseClasses, iconClasses, closeButtonClasses } = useStyles({
  severity: computed(() => props.severity),
})

const iconComponent = computed(() => {
  const iconMap: Record<ToastSeverityType, unknown> = {
    success: CheckCircleIcon,
    info: InformationCircleIcon,
    warn: ExclamationTriangleIcon,
    error: XCircleIcon,
  }
  return iconMap[props.severity]
})

const handleClose = (): void => {
  if (autoHideTimeoutId !== null) {
    clearTimeout(autoHideTimeoutId)
    autoHideTimeoutId = null
  }
  emit('close', props.id)
}

/**
 * 暫停自動隱藏計時器（滑鼠移入時觸發）
 */
const handleMouseEnter = (): void => {
  if (autoHideTimeoutId !== null) {
    clearTimeout(autoHideTimeoutId)
    autoHideTimeoutId = null
  }
}

/**
 * 恢復自動隱藏計時器（滑鼠移出時觸發，固定 1 秒後關閉）
 */
const handleMouseLeave = (): void => {
  if (autoHideTimeoutId === null) {
    autoHideTimeoutId = setTimeout(() => {
      handleClose()
    }, 1000)
  }
}

onMounted(() => {
  autoHideTimeoutId = setTimeout(() => {
    handleClose()
  }, 3000)
})

onUnmounted(() => {
  if (autoHideTimeoutId !== null) {
    clearTimeout(autoHideTimeoutId)
  }
})
</script>

<template>
  <Transition name="toast">
    <div
      v-if="isVisible"
      :class="baseClasses"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
    >
      <!-- 圖示 -->
      <component :is="iconComponent" :class="iconClasses" />

      <!-- 訊息內容 -->
      <span :class="['flex-1 leading-relaxed line-clamp-3', textClass]">
        {{ message }}
      </span>

      <!-- 關閉按鈕 -->
      <XMarkIcon :class="closeButtonClasses" @click="handleClose" />
    </div>
  </Transition>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translate(-50%, -100%) scale(0.9);
}

.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -100%) scale(0.9);
}

.toast-enter-to,
.toast-leave-from {
  opacity: 1;
  transform: translate(-50%, 0) scale(1);
}
</style>
