<script setup lang="ts">
/**
 * @description 備註欄位顯示元件（含 Modal）
 *
 * Features include:
 * - 文字截斷顯示（單行）
 * - 超過長度顯示「查看更多」按鈕
 * - 點擊開啟 Modal 顯示完整備註
 * - 內部管理 Modal 開關狀態
 * - 空備註狀態處理
 *
 * @props note - 備註內容
 */
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import { DocumentTextIcon } from '@heroicons/vue/24/outline'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetModal from '@/components/AIDatasetModal/index.vue'
import type { NoteCellWithModalPropTypes } from '@/components/NoteCellWithModal/types'

defineOptions({
  name: 'NoteCellWithModal',
})

const props = withDefaults(defineProps<NoteCellWithModalPropTypes>(), {
  note: '',
})

// Modal 開關狀態
const isModalOpen = ref<boolean>(false)

// 備註文字 DOM 元素
const noteTextRef = ref<HTMLElement | null>(null)

// 是否被截斷（基於實際寬度）
const isTruncated = ref<boolean>(false)

// 是否有備註內容
const hasNote = computed<boolean>(() => {
  return Boolean(props.note && props.note.trim().length > 0)
})

/**
 * 檢查文字是否溢出容器
 */
const checkTruncation = (): void => {
  if (noteTextRef.value) {
    isTruncated.value = noteTextRef.value.scrollWidth > noteTextRef.value.clientWidth
  }
}

/**
 * 開啟 Modal
 */
const openModal = (): void => {
  isModalOpen.value = true
}

/**
 * 關閉 Modal
 */
const closeModal = (): void => {
  isModalOpen.value = false
}

// 元件掛載後檢查截斷狀態
onMounted(() => {
  checkTruncation()
})

// 監聽 note 變化並重新檢查
watch(
  () => props.note,
  () => {
    nextTick(() => {
      checkTruncation()
    })
  },
)
</script>

<template>
  <div class="flex items-center gap-1">
    <!-- 備註文字顯示區域 -->
    <div v-if="hasNote" class="flex-1 min-w-0 max-w-md">
      <span ref="noteTextRef" class="block truncate text-slate-600">{{ note }}</span>
    </div>

    <!-- 空備註狀態 -->
    <div v-else class="text-slate-400 text-sm">無備註</div>

    <!-- 查看更多按鈕 -->
    <button
      v-if="isTruncated"
      type="button"
      class="flex-shrink-0 text-blue-500 hover:text-blue-600 hover:underline text-sm font-medium transition-colors cursor-pointer"
      @click.stop="openModal"
    >
      查看更多
    </button>

    <!-- 備註內容 Modal -->
    <AIDatasetModal :is-open="isModalOpen" title="備註內容" size="large" @close="closeModal">
      <template #content>
        <!-- 有備註內容 -->
        <div v-if="hasNote" class="prose max-w-none">
          <p class="text-slate-700 whitespace-pre-wrap">{{ note }}</p>
        </div>

        <!-- 空狀態 -->
        <div v-else class="text-center py-8">
          <div
            class="mx-auto w-16 h-16 bg-slate-100/80 rounded-full flex items-center justify-center mb-4"
          >
            <DocumentTextIcon class="w-8 h-8 text-slate-400" />
          </div>
          <p class="text-slate-500 text-sm">目前沒有備註內容</p>
        </div>
      </template>

      <template #actions="{ close }">
        <AIDatasetButton variant="default" text="關閉" @click="close" />
      </template>
    </AIDatasetModal>
  </div>
</template>
