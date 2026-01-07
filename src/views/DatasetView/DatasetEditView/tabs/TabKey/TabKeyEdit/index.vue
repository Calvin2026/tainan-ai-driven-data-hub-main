<script setup lang="ts">
/**
 * @description 資料集鍵值編輯頁面
 *
 * 功能包含：
 * - 資料集鍵值新增功能
 * - 資料集鍵值編輯功能
 * - 鍵值屬性設定 (名稱、鍵值、描述等)
 * - 表單驗證和儲存功能
 * - 響應式設計支援
 *
 * @routes 路由說明
 *   - /dataset/edit/:id/key-list/create: 新增模式
 *   - /dataset/edit/:id/key-list/edit/:keyId: 編輯模式
 */
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetRadio from '@/components/AIDatasetRadio/index.vue'
import { formatCreatedAt } from '@/utils/dateUtils'
import { useDatasetKeyEdit } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/composables/useDatasetKeyEdit'
import { useDatasetKeyEditMode } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/composables/useDatasetKeyEditMode'
import { STATUS_OPTIONS } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/constants'

defineOptions({
  name: 'TabKeyEdit',
})

const router = useRouter()

const {
  isCreateMode,
  isEditMode,

  submitButtonText,
  datasetKeyId,
  datasetId,
} = useDatasetKeyEditMode()

const {
  isLoading,
  datasetKey,
  loadDatasetKey,
  createDatasetKey,
  updateDatasetKey,
  name,
  nameError,
  handleNameBlur,
  key,
  keyError,
  handleKeyBlur,
  description,
  descriptionError,
  handleDescriptionBlur,
  status,
} = useDatasetKeyEdit()

const saveDatasetKey = async () => {
  if (isCreateMode.value && datasetId.value) {
    await createDatasetKey(datasetId.value)
  } else if (datasetKeyId.value) {
    await updateDatasetKey(datasetKeyId.value)
  }
}

const goBack = () => {
  // 回到 Key 列表（使用父路由的 datasetId）
  if (datasetId.value) {
    router.push({ name: 'datasetEditKeyList', params: { id: datasetId.value.toString() } })
  } else if (datasetKey.value?.dataset?.id) {
    router.push({
      name: 'datasetEditKeyList',
      params: { id: datasetKey.value.dataset.id.toString() },
    })
  } else {
    router.push({ name: 'datasetList' })
  }
}

onMounted(async () => {
  if (isEditMode.value && datasetKeyId.value) {
    const success = await loadDatasetKey(datasetKeyId.value)
    if (!success) {
      router.push({ name: 'datasetList' })
    }
  }
})
</script>

<template>
  <div class="space-y-6">
    <!-- 資料集欄位基本資訊表單 -->
    <div
      class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-2xl shadow-lg shadow-black/5 p-6"
    >
      <h3 class="text-lg font-medium text-slate-700 mb-6">欄位資訊</h3>

      <div class="space-y-6">
        <!-- 欄位名稱 -->
        <div>
          <AIDatasetInput
            v-model="name"
            label="欄位名稱"
            placeholder="請輸入欄位名稱 (例: 使用者姓名)"
            size="full"
            :disabled="isLoading"
            :error="nameError"
            required
            @blur="handleNameBlur"
          />
        </div>

        <!-- 欄位鍵值 -->
        <div>
          <AIDatasetInput
            v-model="key"
            label="欄位鍵值"
            placeholder="請輸入欄位鍵值 (例: user_name)"
            size="full"
            :disabled="isLoading"
            :error="keyError"
            required
            @blur="handleKeyBlur"
          />
          <div class="mt-1 text-xs text-slate-500">
            只能包含英文字母、數字和底線，且開頭必須是字母或底線
          </div>
        </div>

        <!-- 欄位描述 -->
        <div>
          <AIDatasetInput
            v-model="description"
            label="欄位描述"
            placeholder="請輸入欄位描述"
            size="full"
            :disabled="isLoading"
            :error="descriptionError"
            @blur="handleDescriptionBlur"
          />
        </div>

        <!-- 狀態選擇 -->
        <div>
          <AIDatasetRadio
            v-model="status"
            label="狀態"
            :options="STATUS_OPTIONS"
            :disabled="isLoading"
            direction="horizontal"
          />
        </div>

        <!-- 編輯模式額外資訊 -->
        <div v-if="isEditMode && datasetKey">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">建立時間</label>
            <div class="bg-gray-100/50 rounded-2xl px-4 py-3 text-slate-600">
              {{ formatCreatedAt(datasetKey.createdAt) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作按鈕 -->
    <div class="flex justify-end space-x-4">
      <AIDatasetButton size="medium" text="取消" @click="goBack" :disabled="isLoading" />
      <AIDatasetButton
        size="medium"
        variant="success"
        :text="submitButtonText"
        @click="saveDatasetKey"
        :disabled="isLoading"
      />
    </div>
  </div>
</template>
