<script setup lang="ts">
/**
 * @description 通用模態框組件
 *
 * 功能包含：
 * - 多種尺寸選擇支援
 * - 自訂標題和內容插槽
 * - 背景點擊關閉功能
 * - ESC 鍵關閉功能
 * - 自動 body 滾動管理
 * - 無障礙支援與鍵盤導航
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props isOpen - 模態框是否開啟，必填
 * @props title - 模態框標題文字，必填
 * @props size - 模態框尺寸，預設 'medium'
 *   - small: 小型模態框 (max-w-sm)
 *   - medium: 中型模態框 (max-w-md)
 *   - large: 大型模態框 (max-w-lg)
 *
 * @emits close - 模態框關閉事件
 * @emits confirm - 模態框確認事件
 *
 * @slots content - 模態框內容插槽
 * @slots actions - 模態框按鈕區域插槽，提供 close 和 confirm 方法
 */
import { nextTick, onMounted, onUnmounted, watch } from 'vue'

import { useModalStyles } from '@/components/AIDatasetModal/composables/useStyles'
import type {
  AIDatasetModalEmitTypes,
  AIDatasetModalPropTypes,
} from '@/components/AIDatasetModal/types'

defineOptions({
  name: 'AIDatasetModal',
})

const props = withDefaults(defineProps<AIDatasetModalPropTypes>(), {
  size: 'medium',
})

const emit = defineEmits<AIDatasetModalEmitTypes>()

const {
  modalContainerClasses,
  modalContentClasses,
  modalTitleClasses,
  modalButtonContainerClasses,
} = useModalStyles(props.size)

/**
 * 處理關閉事件
 */
const handleClose = () => {
  emit('close')
}

/**
 * 處理確認事件
 */
const handleConfirm = () => {
  emit('confirm')
}

/**
 * 處理背景點擊關閉
 */
const handleBackdropClick = (event: MouseEvent) => {
  if (event.target === event.currentTarget) {
    handleClose()
  }
}

/**
 * 處理 ESC 鍵關閉
 */
const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    handleClose()
  }
}

/**
 * 管理 body 滾動
 */
const toggleBodyScroll = (disable: boolean) => {
  if (disable) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// 監聽模態框開啟狀態
watch(
  () => props.isOpen,
  (isOpen) => {
    toggleBodyScroll(isOpen)
    if (isOpen) {
      nextTick(() => {
        document.addEventListener('keydown', handleEscapeKey)
      })
    } else {
      document.removeEventListener('keydown', handleEscapeKey)
    }
  },
)

onMounted(() => {
  if (props.isOpen) {
    toggleBodyScroll(true)
    document.addEventListener('keydown', handleEscapeKey)
  }
})

onUnmounted(() => {
  toggleBodyScroll(false)
  document.removeEventListener('keydown', handleEscapeKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" :class="modalContainerClasses" @click="handleBackdropClick">
        <div :class="modalContentClasses">
          <div class="p-6">
            <!-- 模態框標題 -->
            <h2 :class="modalTitleClasses">
              {{ title }}
            </h2>

            <!-- 模態框內容插槽 -->
            <div class="mb-4">
              <slot name="content" />
            </div>

            <!-- 模態框按鈕區域 -->
            <div :class="modalButtonContainerClasses">
              <slot name="actions" :close="handleClose" :confirm="handleConfirm" />
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.95);
}
</style>
