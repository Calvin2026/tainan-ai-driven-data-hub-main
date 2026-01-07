<script setup lang="ts">
/**
 * @description 檔案解析結果查看彈窗組件
 *
 * 功能包含：
 * - Modal 形式顯示解析結果
 * - JSON 格式化展示解析數據
 * - 檔案基本資訊顯示
 * - 資料筆數顯示
 * - 可展開/收合的完整解析結果（分為 key、globalKey、data 三區塊）
 * - 支援查看模式和編輯模式
 * - 載入狀態處理
 * - 背景滾動鎖定
 *
 * @props isOpen - 是否顯示 Modal
 * @props parseResult - 解析結果數據
 * @props isReloading - 是否正在載入
 * @props error - 錯誤訊息
 * @props mode - 模式，'view'（查看，預設）或 'edit'（編輯）
 *   - view: 只顯示關閉按鈕
 *   - edit: 顯示上傳資料和重新解析按鈕
 *
 * @emits close - 關閉 Modal 事件
 * @emits upload - 上傳數據事件（僅 edit 模式）
 * @emits reparse - 重新解析事件（僅 edit 模式）
 */
import { computed, onUnmounted, ref, watch } from 'vue'

import {
  ArrowPathIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import type {
  AIDatasetParseResultViewModalEmitTypes,
  AIDatasetParseResultViewModalPropTypes,
} from '@/components/AIDatasetParseResultViewModal/types'
import { useAuthStore } from '@/stores/authStore'
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatFileSize, formatFileType } from '@/utils/fileUtils'

defineOptions({
  name: 'AIDatasetParseResultViewModal',
})

const props = withDefaults(defineProps<AIDatasetParseResultViewModalPropTypes>(), {
  parseResult: null,
  isReloading: false,
  error: null,
  mode: 'view',
})

const emit = defineEmits<AIDatasetParseResultViewModalEmitTypes>()

const authStore = useAuthStore()

const showFullResult = ref<boolean>(false)

const dataCount = computed(() => {
  return props.parseResult?.analysisResult?.data?.length ?? 0
})

const formattedKeyData = computed(() => {
  if (!props.parseResult?.analysisResult?.key) return ''
  return JSON.stringify(props.parseResult.analysisResult.key, null, 2)
})

const formattedGlobalKeyData = computed(() => {
  if (!props.parseResult?.analysisResult?.globalKey) return ''
  return JSON.stringify(props.parseResult.analysisResult.globalKey, null, 2)
})

const formattedData = computed(() => {
  if (!props.parseResult?.analysisResult?.data) return ''
  return JSON.stringify(props.parseResult.analysisResult.data, null, 2)
})

const toggleFullResult = () => {
  showFullResult.value = !showFullResult.value
}

const handleClose = () => {
  emit('close')
}

const handleUpload = () => {
  emit('upload')
}

const handleReparse = () => {
  emit('reparse')
}

// 監聽 Modal 開關狀態，控制背景滾動
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      // Modal 打開時鎖定背景滾動
      document.body.style.overflow = 'hidden'
    } else {
      // Modal 關閉時恢復背景滾動
      document.body.style.overflow = ''
    }
  },
  { immediate: true },
)

// 組件卸載時恢復背景滾動
onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <!-- Modal Overlay -->
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
    @click="handleClose"
  >
    <!-- Modal Content -->
    <div
      class="bg-white/90 backdrop-blur-lg border border-white/40 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
      @click.stop
    >
      <!-- Modal Header -->
      <div class="flex items-center justify-between p-6 border-b border-slate-200/50">
        <h2 class="text-2xl font-semibold text-slate-700">檔案解析結果</h2>
        <AIDatasetButton variant="default" size="small" :icon="XMarkIcon" @click="handleClose" />
      </div>

      <!-- Modal Body -->
      <div class="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
        <div v-if="parseResult" class="space-y-6">
          <!-- 檔案基本資訊 -->
          <div class="bg-slate-50/60 rounded-2xl p-6">
            <h3 class="text-lg font-semibold text-slate-700 mb-4">檔案資訊</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span class="text-sm font-medium text-slate-600">檔案名稱：</span>
                <span class="text-slate-700">{{ parseResult.fileInfo.originFileName }}</span>
              </div>
              <div>
                <span class="text-sm font-medium text-slate-600">檔案大小：</span>
                <span class="text-slate-700">{{
                  formatFileSize(parseResult.fileInfo.fileSize)
                }}</span>
              </div>
              <div>
                <span class="text-sm font-medium text-slate-600">檔案類型：</span>
                <span class="text-slate-700">{{
                  formatFileType(parseResult.fileInfo.fileType)
                }}</span>
              </div>
              <div>
                <span class="text-sm font-medium text-slate-600">上傳時間：</span>
                <span class="text-slate-700">{{
                  formatCreatedAt(parseResult.fileInfo.createdAt)
                }}</span>
              </div>
            </div>
          </div>

          <!-- 解析結果 -->
          <div class="bg-slate-50/60 rounded-2xl p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-slate-700">
                結果<span class="text-slate-500 font-normal ml-2">(共 {{ dataCount }} 筆資料)</span>
              </h3>

              <button
                @click="toggleFullResult"
                class="flex items-center space-x-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:underline transition-colors duration-200 cursor-pointer"
              >
                <span>{{ showFullResult ? '隱藏完整解析結果' : '查看完整解析結果' }}</span>
                <component :is="showFullResult ? ChevronUpIcon : ChevronDownIcon" class="w-4 h-4" />
              </button>
            </div>

            <!-- 完整解析結果（展開時顯示） -->
            <div v-if="showFullResult" class="space-y-4">
              <!-- Key 區塊 -->
              <h4 class="text-sm font-semibold text-slate-600 mb-2">Key</h4>
              <div class="bg-white/60 rounded-xl p-4">
                <div class="overflow-x-auto">
                  <pre class="text-sm text-slate-700 whitespace-pre-wrap">{{
                    formattedKeyData
                  }}</pre>
                </div>
              </div>

              <!-- Global Key 區塊 -->
              <h4 class="text-sm font-semibold text-slate-600 mb-2">Global Key</h4>
              <div class="bg-white/60 rounded-xl p-4">
                <div class="overflow-x-auto">
                  <pre class="text-sm text-slate-700 whitespace-pre-wrap">{{
                    formattedGlobalKeyData
                  }}</pre>
                </div>
              </div>

              <!-- Data 區塊 -->
              <h4 class="text-sm font-semibold text-slate-600 mb-2">Data</h4>
              <div class="bg-white/60 rounded-xl p-4">
                <div class="overflow-x-auto">
                  <pre class="text-sm text-slate-700 whitespace-pre-wrap">{{ formattedData }}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 載入狀態 -->
        <div v-else-if="isReloading" class="text-center py-12">
          <div
            class="w-12 h-12 border-4 border-slate-200 border-t-slate-400 rounded-full mx-auto mb-4 animate-spin"
          ></div>
          <p class="text-slate-600">正在解析檔案...</p>
        </div>

        <!-- 錯誤狀態 -->
        <div v-else-if="error" class="text-center py-12">
          <div class="bg-red-100/80 border border-red-200/60 rounded-2xl p-6">
            <div class="flex flex-col items-center space-y-3">
              <ExclamationTriangleIcon class="w-12 h-12 text-red-600" />
              <div>
                <h3 class="text-lg font-semibold text-red-800 mb-2">解析失敗</h3>
                <p class="text-sm text-red-600">{{ error }}</p>
              </div>
              <p class="text-xs text-slate-500 mt-2">請點擊下方「重新解析」按鈕重試</p>
            </div>
          </div>
        </div>

        <!-- 無數據狀態 -->
        <div v-else class="text-center py-12">
          <p class="text-slate-600">暫無解析結果</p>
        </div>
      </div>

      <!-- Modal Footer -->
      <div
        class="flex items-center justify-end space-x-4 p-6 border-t border-slate-200/50 bg-slate-50/30"
      >
        <!-- 編輯模式才顯示重新解析和上傳按鈕 -->
        <template v-if="mode === 'edit'">
          <AIDatasetButton
            text="重新解析"
            variant="default"
            size="medium"
            :icon="ArrowPathIcon"
            :disabled="isReloading"
            @click="handleReparse"
          />
          <AIDatasetButton
            v-if="authStore.hasPermission('UPLOAD__HISTORY__CREATE')"
            text="上傳資料"
            variant="success"
            size="medium"
            :disabled="!parseResult || isReloading"
            @click="handleUpload"
          />
        </template>
      </div>
    </div>
  </div>
</template>
