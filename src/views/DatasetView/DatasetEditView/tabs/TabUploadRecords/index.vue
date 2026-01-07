<script setup lang="ts">
/**
 * @description 資料集上傳紀錄 Tab 頁面
 *
 * 功能包含：
 * - 檔案上傳歷史紀錄顯示
 * - 上傳者資訊與時間戳記
 * - 檔案刪除與管理功能
 * - 解析結果查看功能
 * - 上傳統計資訊展示
 *
 * @props datasetId - 資料集 ID，必填
 */
import { computed, onMounted, ref } from 'vue'

import { EyeIcon, TrashIcon } from '@heroicons/vue/24/outline'

import type { FileUploadRecordForListType } from '@/apiService/apiSchema/fileAPISchema'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetConfirmDialog from '@/components/AIDatasetConfirmDialog/index.vue'
import AIDatasetParseResultViewModal from '@/components/AIDatasetParseResultViewModal/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import NoteCellWithModal from '@/components/NoteCellWithModal/index.vue'
import { useToast } from '@/composables/useToast'
import type { TabUploadRecordsPropTypes } from '@/views/DatasetView/DatasetEditView/tabs/TabUploadRecords/types'

import { useTabUploadRecordsApi } from './composables/useTabUploadRecordsApi'
import { useTabUploadRecordsTable } from './composables/useTabUploadRecordsTable'
import { UPLOAD_RECORDS_TABLE_COLUMNS } from './constants'

defineOptions({
  name: 'TabUploadRecords',
})

const props = defineProps<TabUploadRecordsPropTypes>()

// API 管理
const { uploadRecords, isLoading, isDeleting, loadUploadRecords, deleteFile } =
  useTabUploadRecordsApi()

// 成功訊息管理
const { showSuccess } = useToast()

// 表格管理
const {
  formattedTableData,
  confirmDialogState,
  handleDelete,
  handleConfirmDialogConfirm,
  handleConfirmDialogCancel,
  isEmpty,
} = useTabUploadRecordsTable(uploadRecords, deleteFile)

// 解析結果 Modal 管理
const showParseResultModal = ref(false)
const selectedRecord = ref<FileUploadRecordForListType | null>(null)

const parseResultForModal = computed(() => {
  if (!selectedRecord.value) return null
  return {
    fileInfo: selectedRecord.value.file,
    analysisResult: selectedRecord.value.uploadAnalysis.analysisResult,
  }
})

const handleViewParseResult = (record: FileUploadRecordForListType) => {
  selectedRecord.value = record
  showParseResultModal.value = true
}

const handleCloseParseResultModal = () => {
  showParseResultModal.value = false
  selectedRecord.value = null
}

// 組件掛載時載入資料
onMounted(() => {
  loadUploadRecords(props.datasetId)
})

// 自定義確認對話框確認處理（包含成功訊息）
const handleCustomConfirmDialogConfirm = async (): Promise<void> => {
  const { record } = confirmDialogState.value
  const fileName = record?.file.originFileName || '檔案'

  try {
    await handleConfirmDialogConfirm()
    // 顯示成功訊息
    showSuccess(`已成功刪除檔案「${fileName}」`)
  } catch (error) {
    console.error('Delete operation failed:', error)
  }
}

// Helper function to extract note from table item
const getNoteFromItem = (item: Record<string, unknown>): string => {
  return (item.note as string) || ''
}
</script>

<template>
  <div class="space-y-6">
    <!-- 標題區塊 -->
    <div>
      <h2 class="text-xl font-semibold text-slate-700 mb-2">上傳紀錄</h2>
      <p class="text-slate-500">查看資料集的檔案上傳紀錄和管理上傳的檔案</p>
    </div>

    <!-- 上傳紀錄列表區塊 -->
    <div
      class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-2xl shadow-lg shadow-black/5 p-6"
    >
      <!-- 區塊標題 -->
      <div class="mb-6">
        <h3 class="text-lg font-medium text-slate-700 mb-2">上傳紀錄</h3>
        <p class="text-slate-500">查看檔案上傳紀錄</p>
      </div>

      <!-- 載入中狀態 -->
      <div v-if="isLoading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600"
        ></div>
        <p class="mt-4 text-slate-600">載入中...</p>
      </div>

      <!-- 空狀態 -->
      <div v-else-if="isEmpty" class="text-center py-12">
        <div
          class="mx-auto w-16 h-16 bg-slate-100/80 rounded-full flex items-center justify-center mb-4"
        >
          <TrashIcon class="w-8 h-8 text-slate-400" />
        </div>
        <p class="text-slate-600 text-lg mb-2">目前沒有上傳紀錄</p>
        <p class="text-slate-500">上傳檔案後，紀錄會在此處顯示</p>
      </div>

      <!-- 表格內容 -->
      <div v-else>
        <AIDatasetTable :columns="UPLOAD_RECORDS_TABLE_COLUMNS" :data="formattedTableData">
          <!-- 上傳時間欄位 -->
          <template #cell-uloadTime="{ item }">
            <span class="text-slate-600">{{ item.formattedUploadTime }}</span>
          </template>

          <!-- 檔案大小欄位 -->
          <template #cell-sizeMB="{ item }">
            <span class="text-slate-600 font-mono">{{ item.formattedFileSize }}</span>
          </template>

          <!-- 備註欄位 -->
          <template #cell-note="{ item }">
            <NoteCellWithModal :note="getNoteFromItem(item)" />
          </template>

          <!-- 操作欄位 -->
          <template #action-actions="{ index }">
            <div class="flex items-center justify-center gap-2">
              <!-- 查看解析結果按鈕 -->
              <AIDatasetButton
                size="small"
                variant="default"
                :icon="EyeIcon"
                @click="handleViewParseResult(uploadRecords[index])"
              />
              <!-- 刪除按鈕 -->
              <AIDatasetButton
                size="small"
                variant="danger"
                :icon="TrashIcon"
                :disabled="isDeleting"
                @click="handleDelete(uploadRecords[index])"
              />
            </div>
          </template>
        </AIDatasetTable>
      </div>
    </div>

    <!-- 確認對話框 -->
    <AIDatasetConfirmDialog
      :is-open="confirmDialogState.isOpen"
      type="delete"
      title="刪除檔案"
      message="確定要刪除這個上傳檔案嗎？此操作無法復原。"
      confirm-text="刪除"
      cancel-text="取消"
      :is-loading="isDeleting"
      @confirm="handleCustomConfirmDialogConfirm"
      @close="handleConfirmDialogCancel"
    />

    <!-- 解析結果查看 Modal -->
    <AIDatasetParseResultViewModal
      :is-open="showParseResultModal"
      :parse-result="parseResultForModal"
      mode="view"
      @close="handleCloseParseResultModal"
    />
  </div>
</template>
