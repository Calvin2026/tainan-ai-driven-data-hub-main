<script setup lang="ts">
/**
 * @description 檔案上傳組件
 *
 * 功能包含：
 * - 拖拽上傳支援
 * - 點擊上傳支援
 * - 檔案驗證 (類型、大小)
 * - 自動上傳至伺服器
 * - 上傳狀態處理 (無檔案/上傳中/錯誤/成功)
 * - 檔案資訊顯示與刪除功能
 * - 視覺回饋與錯誤提示
 *
 * @props maxFileSizeMb - 檔案大小限制（單位：MB），必填
 * @props supportedFileTypes - 支援的檔案副檔名陣列，必填
 *
 * @emits uploadSuccess - 上傳成功事件，參數為 FileInfoType
 * @emits uploadFailed - 上傳失敗事件，參數為錯誤訊息
 * @emits fileRemoved - 檔案移除事件
 * @emits validationError - 檔案驗證錯誤事件，參數為錯誤類型
 */
import { toRefs } from 'vue'

import {
  DocumentArrowUpIcon,
  DocumentCheckIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import { formatFileSize } from '@/utils/fileUtils'
import { useDragAndDrop } from '@/views/UploadView/components/FileUpload/composables/useDragAndDrop'
import { useFileFormatter } from '@/views/UploadView/components/FileUpload/composables/useFileFormatter'
import { useFileUpload } from '@/views/UploadView/components/FileUpload/composables/useFileUpload'
import { useFileValidation } from '@/views/UploadView/components/FileUpload/composables/useFileValidation'
import type {
  FileUploadEmitTypes,
  FileUploadPropTypes,
} from '@/views/UploadView/components/FileUpload/types'

defineOptions({
  name: 'FileUpload',
})

const props = defineProps<FileUploadPropTypes>()
const emit = defineEmits<FileUploadEmitTypes>()

// 將 props 轉為響應式引用
const { maxFileSizeMb, supportedFileTypes } = toRefs(props)

const { validateFile } = useFileValidation(maxFileSizeMb, supportedFileTypes)

const { acceptedFileTypesString, maxFileSizeString, acceptAttribute } = useFileFormatter(
  maxFileSizeMb,
  supportedFileTypes,
)

const { uploadStatus, uploadedFileInfo, errorMessage, handleFileSelect, removeFile, abortUpload } =
  useFileUpload(validateFile, emit)

const {
  isDragOver,
  fileInputRef,
  handleDrop,
  handleDragOver,
  handleDragLeave,
  handleFileInput,
  triggerFileInput,
} = useDragAndDrop(handleFileSelect)

// 暴露 abortUpload 方法給父組件
defineExpose({
  abortUpload,
})
</script>

<template>
  <div
    class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
  >
    <!-- 標題 -->
    <div class="border-b border-slate-200/50 pb-4 mb-6">
      <h2 class="text-xl font-semibold text-slate-700">檔案上傳</h2>
    </div>

    <!-- 上傳區域 -->
    <div
      v-if="uploadStatus === 'idle'"
      :class="[
        'border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-200',
        isDragOver
          ? 'border-blue-400 bg-blue-50/50'
          : 'border-slate-300/50 hover:border-slate-400/50 hover:bg-slate-50/30',
      ]"
      @drop="handleDrop"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @click="triggerFileInput"
    >
      <DocumentArrowUpIcon class="w-16 h-16 text-slate-400 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-slate-600 mb-2">上傳檔案</h3>
      <p class="text-slate-500 mb-4">拖拽檔案到此處或點擊選擇檔案</p>
      <p class="text-sm text-slate-400">
        支援格式：{{ acceptedFileTypesString }} | 最大大小：{{ maxFileSizeString }}
      </p>

      <input
        ref="fileInputRef"
        type="file"
        :accept="acceptAttribute"
        class="hidden"
        @change="handleFileInput"
      />
    </div>

    <!-- 上傳中狀態 -->
    <div
      v-else-if="uploadStatus === 'uploading'"
      class="bg-blue-100/80 border border-blue-200/60 rounded-3xl p-6"
    >
      <div class="flex items-center space-x-3">
        <div
          class="w-5 h-5 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"
        ></div>
        <p class="text-blue-700 font-medium">正在上傳檔案至伺服器...</p>
      </div>
    </div>

    <!-- 上傳成功狀態 -->
    <div
      v-else-if="uploadStatus === 'success' && uploadedFileInfo"
      class="bg-green-100/80 border border-green-200/60 rounded-3xl p-6"
    >
      <div class="flex items-start justify-between">
        <div class="flex items-center space-x-3">
          <DocumentCheckIcon class="w-6 h-6 text-green-600" />
          <div>
            <h3 class="text-lg font-medium text-green-800">
              {{ uploadedFileInfo.originFileName }}
            </h3>
            <p class="text-sm text-green-600">{{ formatFileSize(uploadedFileInfo.fileSize) }}</p>
          </div>
        </div>
        <AIDatasetButton @click="removeFile" variant="danger" size="small" :icon="XMarkIcon" />
      </div>
    </div>

    <!-- 上傳錯誤狀態 -->
    <div
      v-else-if="uploadStatus === 'error'"
      class="bg-red-100/80 border border-red-200/60 rounded-3xl p-6"
    >
      <div class="flex items-center space-x-3">
        <ExclamationTriangleIcon class="w-6 h-6 text-red-600" />
        <div>
          <h3 class="text-lg font-medium text-red-800">上傳失敗</h3>
          <p class="text-sm text-red-600">{{ errorMessage }}</p>
        </div>
      </div>
      <div class="mt-4">
        <AIDatasetButton @click="removeFile" text="重新選擇" size="full" />
      </div>
    </div>
  </div>
</template>
