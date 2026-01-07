<script setup lang="ts">
/**
 * @description 上傳檔案頁面
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { ArrowLeftIcon, PlayIcon } from '@heroicons/vue/24/outline'

import { getDatasetAPI } from '@/apiService/apis/datasetAPI'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetParseResultViewModal from '@/components/AIDatasetParseResultViewModal/index.vue'
import { useDatasetUploadPermission } from '@/composables/useDatasetUploadPermission'
import FileUpload from '@/views/UploadView/components/FileUpload/index.vue'
import SectionAppendDate from '@/views/UploadView/components/SectionAppendDate/index.vue'
import SectionDatasetInfo from '@/views/UploadView/components/SectionDatasetInfo/index.vue'
import SectionFileNote from '@/views/UploadView/components/SectionFileNote/index.vue'
import { useFileParser } from '@/views/UploadView/composables/useFileParser'
import { useUploadForm } from '@/views/UploadView/composables/useUploadForm'
import { useUploadFormValidation } from '@/views/UploadView/composables/useUploadFormValidation'
import { SUPPORTED_FILE_TYPES } from '@/views/UploadView/constants'
import type { DatasetInfoForListType } from '@/views/UploadView/types'

defineOptions({
  name: 'UploadView',
})

const route = useRoute()
const router = useRouter()
const showFileParseResultModal = ref(false)
const dataset = ref<DatasetInfoForListType | null>(null)
const isLoadingDataset = ref(false)
const fileUploadRef = ref<InstanceType<typeof FileUpload> | null>(null)

const { uploadedFileInfo, note, formData, setUploadedFileInfo, handleFileRemoved, resetForm } =
  useUploadForm()

// 計算是否需要附加日期
const isAppendDateRequired = computed(() => dataset.value?.isAppendDate ?? false)

const { canUserUploadToDataset } = useDatasetUploadPermission()

// 使用 vee-validate 進行表單驗證
const {
  validateForm,
  appendDate,
  appendDateError,
  handleDateBlur,
  setAppendDateValue,
  fileError,
  clearFileError,
} = useUploadFormValidation({
  uploadedFileInfo,
  isAppendDateRequired,
})

const {
  isLoading,
  parseResult,
  error: parseError,
  parseFile,
  uploadParsedData,
  resetParser,
  abortParsing,
} = useFileParser()

const maxFileSizeMb = computed(() => {
  if (!dataset.value) return 50
  return dataset.value.fileSizeMbLimit
})

const modalParseResult = computed(() => {
  if (!parseResult.value || !uploadedFileInfo.value) return null
  return {
    fileInfo: uploadedFileInfo.value,
    analysisResult: parseResult.value.analysisResponse.analysisResult,
  }
})

const loadDataset = async () => {
  const datasetId = route.params.datasetId
  if (!datasetId || Array.isArray(datasetId)) {
    router.push({ name: 'dashboard' })
    return
  }

  try {
    isLoadingDataset.value = true
    const response = await getDatasetAPI(Number(datasetId))
    dataset.value = response.response
    if (!canUserUploadToDataset(dataset.value)) {
      router.push({ name: 'unauthorized' })
    }
  } catch (err) {
    console.error('載入 Dataset 失敗:', err)
    router.push({ name: 'dashboard' })
  } finally {
    isLoadingDataset.value = false
  }
}

const handleUploadSuccess = (fileInfo: import('@/types/fileTypes').FileInfoType) => {
  setUploadedFileInfo(fileInfo)
  clearFileError() // 檔案上傳成功，清除錯誤訊息
}

const handleFileRemoveWrapper = () => {
  handleFileRemoved()
  resetParser()
  clearFileError() // 檔案移除時清除錯誤訊息
}

const handleParseFile = async () => {
  // 先手動觸發驗證以顯示錯誤訊息
  const isValid = await validateForm()

  // 如果驗證失敗，不執行解析
  if (!isValid) return

  if (!dataset.value || !uploadedFileInfo.value) return

  showFileParseResultModal.value = true
  await parseFile(uploadedFileInfo.value, dataset.value, appendDate.value)
}

const handleReparse = async () => {
  if (!dataset.value || !uploadedFileInfo.value) return
  resetParser()
  await parseFile(uploadedFileInfo.value, dataset.value, appendDate.value)
}

const handleModalClose = () => {
  showFileParseResultModal.value = false
  abortParsing()
  resetParser()
}

const handleUploadComplete = async () => {
  if (!dataset.value || !uploadedFileInfo.value) return

  try {
    const success = await uploadParsedData(
      uploadedFileInfo.value,
      dataset.value,
      formData.value.note,
    )
    if (success) {
      showFileParseResultModal.value = false
      resetForm()
      setAppendDateValue('') // 重置 vee-validate 的日期欄位
      resetParser()
      router.push({ name: 'uploadHistory' })
    }
  } catch (err) {
    console.error('上傳失敗:', err)
  }
}

const handleBack = () => {
  // 取得上一頁的路由資訊
  const historyState = window.history.state
  if (historyState?.back) {
    const previousRoute = router.resolve(historyState.back)
    const previousRouteName = previousRoute.name

    // 如果上一頁是這些頁面之一，則返回上一頁
    if (
      previousRouteName === 'datasetList' ||
      previousRouteName === 'datasetKeyList' ||
      previousRouteName === 'datasetEditUploadFile'
    ) {
      router.back()
      return
    }
  }

  // 其他情況返回 dashboard
  router.push({ name: 'dashboard' })
}

onMounted(() => {
  loadDataset()
})

onBeforeUnmount(() => {
  // 取消所有進行中的請求
  fileUploadRef.value?.abortUpload()
  abortParsing()
})
</script>

<template>
  <div v-if="isLoadingDataset" class="flex items-center justify-center min-h-screen">
    <div class="text-center">
      <div
        class="w-12 h-12 border-4 border-slate-200 border-t-slate-400 rounded-full mx-auto mb-4 animate-spin"
      ></div>
      <p class="text-slate-600">載入資料集資訊中...</p>
    </div>
  </div>

  <div v-else-if="dataset" class="w-full max-w-7xl space-y-8">
    <div class="flex items-center justify-between">
      <AIDatasetPageTitle text="上傳檔案" />
      <AIDatasetButton
        text="返回系統"
        variant="default"
        size="medium"
        :icon="ArrowLeftIcon"
        @click="handleBack"
      />
    </div>

    <!-- 資訊顯示區塊 -->
    <SectionDatasetInfo :dataset-info="dataset" />

    <!-- 檔案上傳區塊 -->
    <FileUpload
      ref="fileUploadRef"
      :max-file-size-mb="maxFileSizeMb"
      :supported-file-types="SUPPORTED_FILE_TYPES"
      @upload-success="handleUploadSuccess"
      @file-removed="handleFileRemoveWrapper"
    />

    <!-- 檔案上傳錯誤訊息 -->
    <div v-if="fileError" class="mt-2">
      <p class="text-sm text-red-600">{{ fileError }}</p>
    </div>

    <!-- 附加日期設定區塊 -->
    <SectionAppendDate
      v-if="dataset.isAppendDate"
      v-model="appendDate"
      :error="appendDateError"
      @blur="handleDateBlur"
    />

    <!-- 檔案備註區塊 -->
    <SectionFileNote v-model="note" />

    <!-- 解析按鈕 -->
    <div class="flex justify-end">
      <AIDatasetButton
        text="解析檔案"
        variant="success"
        size="medium"
        :icon="PlayIcon"
        :disabled="isLoading"
        @click="handleParseFile"
      />
    </div>

    <!-- 解析結果彈窗 -->
    <AIDatasetParseResultViewModal
      :is-open="showFileParseResultModal"
      :parse-result="modalParseResult"
      :is-reloading="isLoading"
      :error="parseError"
      mode="edit"
      @close="handleModalClose"
      @upload="handleUploadComplete"
      @reparse="handleReparse"
    />
  </div>
</template>
