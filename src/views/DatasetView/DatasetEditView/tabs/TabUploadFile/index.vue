<script setup lang="ts">
/**
 * @description 資料集上傳檔案 Tab 頁面
 *
 * 功能包含：
 * - 顯示上傳檔案的說明文字
 * - 檢查上傳限制並顯示詳細原因
 * - 提供前往上傳頁面的按鈕（符合條件時）
 *
 * 顯示 4 種狀態：
 * 1. no-permission - 用戶沒有上傳權限
 * 2. dataset-disabled - 資料集未啟用
 * 3. not-in-group - 用戶不在可上傳群組內
 * 4. ok - 可正常前往上傳
 *
 * @props datasetId - 資料集 ID，必填
 */
import { computed, inject } from 'vue'
import { useRouter } from 'vue-router'

import {
  ArrowUpTrayIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  LockClosedIcon,
  NoSymbolIcon,
} from '@heroicons/vue/24/outline'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import { useDatasetUploadPermission } from '@/composables/useDatasetUploadPermission'
import { DATASET_INJECTION_KEY } from '@/views/DatasetView/DatasetEditView/constants'
import type { TabUploadFilePropTypes } from '@/views/DatasetView/DatasetEditView/tabs/TabUploadFile/types'

defineOptions({
  name: 'TabUploadFile',
})

const props = defineProps<TabUploadFilePropTypes>()

const router = useRouter()

// Inject dataset from parent
const dataset = inject(DATASET_INJECTION_KEY)

// 使用權限檢查 composable
const { getUploadRestrictionReason } = useDatasetUploadPermission()

// 計算上傳限制資訊
const uploadRestriction = computed(() => {
  return getUploadRestrictionReason(dataset?.value)
})

// 根據限制類型取得對應的圖示
const statusIcon = computed(() => {
  switch (uploadRestriction.value.reasonType) {
    case 'ok':
      return CheckCircleIcon
    case 'no-permission':
      return LockClosedIcon
    case 'dataset-disabled':
      return NoSymbolIcon
    case 'not-in-group':
      return ExclamationTriangleIcon
    default:
      return ExclamationTriangleIcon
  }
})

// 前往上傳頁面
const handleGoToUpload = () => {
  if (!props.datasetId) return
  router.push({ name: 'upload', params: { datasetId: props.datasetId } })
}
</script>

<template>
  <div class="space-y-6">
    <!-- 標題區塊 -->
    <div>
      <h2 class="text-xl font-semibold text-slate-700 mb-2">上傳檔案</h2>
    </div>

    <AIDatasetButton
      v-if="uploadRestriction.canUpload"
      text="前往上傳頁面"
      variant="success"
      size="medium"
      :icon="ArrowUpTrayIcon"
      @click="handleGoToUpload"
    />

    <template v-else>
      <div
        class="bg-white/30 backdrop-blur-sm rounded-2xl p-6 border-2 transition-all duration-200 text-orange-600 bg-orange-50/50"
      >
        <div class="flex items-start space-x-4">
          <component :is="statusIcon" class="w-8 h-8 flex-shrink-0 mt-1" />
          <div>
            <h3 class="text-lg font-semibold mb-2">無法上傳</h3>
            <p class="text-sm leading-relaxed">
              {{ uploadRestriction.reason }}
            </p>
          </div>
        </div>
      </div>

      <!-- 額外說明（根據不同狀態顯示不同的提示） -->
      <div class="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-sm text-slate-600">
        <template v-if="uploadRestriction.reasonType === 'no-permission'">
          <p>若需要上傳權限，請聯絡系統管理員。</p>
        </template>
        <template v-else-if="uploadRestriction.reasonType === 'dataset-disabled'">
          <p>請在「基本資訊」頁面中啟用此資料集後，即可進行上傳。</p>
        </template>
        <template v-else-if="uploadRestriction.reasonType === 'not-in-group'">
          <p>若需要加入此資料集的上傳群組，請聯絡資料集管理員。</p>
        </template>
      </div>
    </template>
  </div>
</template>
