<script setup lang="ts">
/**
 * @description 資料集基本資訊 Tab 頁面
 * @props mode - 頁面模式 (create/edit)，必填
 * @props datasetId - 資料集 ID (編輯模式時提供)
 */
import { computed, inject, watch } from 'vue'
import { useRouter } from 'vue-router'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetCheckbox from '@/components/AIDatasetCheckbox/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetRadio from '@/components/AIDatasetRadio/index.vue'
import AIDatasetTextarea from '@/components/AIDatasetTextarea/index.vue'
import {
  DATASET_INJECTION_KEY,
  DATASET_STATUS_OPTIONS,
} from '@/views/DatasetView/DatasetEditView/constants'
import AllowedGroupsTable from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/components/AllowedGroupsTable/index.vue'
import { useTabBaseInfoApi } from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/composables/useTabBaseInfoApi'
import { useTabBaseInfoValidation } from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/composables/useTabBaseInfoValidation'
import type { TabBaseInfoPropTypes } from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/types'

defineOptions({
  name: 'TabBaseInfo',
})

const props = defineProps<TabBaseInfoPropTypes>()

const router = useRouter()

// Inject dataset from parent
const dataset = inject(DATASET_INJECTION_KEY)

// Use specialized composables
const {
  handleSubmit,
  setFieldValue,
  setValues,
  name,
  nameError,
  handleNameChange,
  description,
  descriptionError,
  handleDescriptionChange,
  parsingMethod,
  parsingMethodError,
  handleParsingMethodChange,
  status,
  isAppendDate,
  fileSizeMbLimit,
  fileSizeMbLimitError,
  handleFileSizeMbLimitChange,
  note,
} = useTabBaseInfoValidation()
const { allowedGroups, isSaving, saveDataset } = useTabBaseInfoApi(dataset)

const submitButtonText = computed(() => {
  return props.mode === 'create' ? '新增' : '儲存'
})

const handleCancel = () => {
  router.push({ name: 'datasetList' })
}

const handleFormSubmit = handleSubmit(async (formData) => {
  try {
    await saveDataset(props.mode, formData, props.datasetId)
    router.push({ name: 'datasetList' })
  } catch (error) {
    console.error('儲存失敗:', error)
  }
})

// Watch dataset changes and populate form in edit mode
watch(
  () => dataset?.value,
  (newDataset) => {
    if (props.mode === 'edit' && newDataset) {
      const formData = {
        name: newDataset.name,
        description: newDataset.description,
        parsingMethod: newDataset.parsingMethod,
        status: newDataset.status,
        isAppendDate: newDataset.isAppendDate,
        fileSizeMbLimit: newDataset.fileSizeMbLimit,
        note: newDataset.note,
      }
      setValues(formData)
      allowedGroups.value = newDataset.datasetGroupList || []
    }
  },
  { immediate: true },
)

// 處理新增群組
const handleAddGroup = (newGroups: DatasetGroupInfoForListType[]) => {
  // 合併新群組到現有群組列表
  const updatedGroups = [...allowedGroups.value, ...newGroups]
  allowedGroups.value = updatedGroups
}

// 處理刪除群組
const handleDeleteGroup = (groupId: number) => {
  // 從群組列表中移除指定 ID 的群組
  allowedGroups.value = allowedGroups.value.filter((group) => group.id !== groupId)
}
</script>

<template>
  <div class="space-y-6">
    <!-- 標題 -->
    <div>
      <h2 class="text-xl font-semibold text-slate-700 mb-2">基本資訊</h2>
      <p class="text-slate-500">
        {{ mode === 'create' ? '設定新資料集的基本資訊' : '編輯資料集的基本資訊和權限設定' }}
      </p>
    </div>

    <!-- 基本資訊表單區塊 -->
    <div class="bg-white/30 backdrop-blur-sm rounded-2xl p-6">
      <h3 class="text-lg font-medium text-slate-700 mb-4">表單設定</h3>

      <div class="space-y-4">
        <!-- 名稱 -->
        <div>
          <AIDatasetInput
            :model-value="name"
            label="名稱"
            placeholder="請輸入資料集名稱"
            size="full"
            :error="nameError"
            required
            @update:model-value="handleNameChange"
          />
        </div>

        <!-- 描述 -->
        <div>
          <AIDatasetTextarea
            :model-value="description"
            label="描述"
            placeholder="請輸入資料集描述"
            :rows="3"
            size="full"
            :error="descriptionError"
            @update:model-value="handleDescriptionChange"
          />
        </div>

        <!-- 解析方式 -->
        <div>
          <AIDatasetTextarea
            :model-value="parsingMethod"
            label="解析方式"
            placeholder="請輸入解析方式的詳細說明 (例如：CSV格式，包含標題行，使用逗號分隔；JSON格式，巢狀結構等)"
            :rows="3"
            size="full"
            :error="parsingMethodError"
            required
            @update:model-value="handleParsingMethodChange"
          />
        </div>

        <!-- 狀態 -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">狀態</label>
          <AIDatasetRadio
            :model-value="status"
            :options="[...DATASET_STATUS_OPTIONS]"
            name="status"
            direction="horizontal"
            @update:model-value="(value) => setFieldValue('status', value as 'ENABLE' | 'DISABLE')"
          />
        </div>

        <!-- 是否附加日期 -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2"
            >是否附加日期（該日期代表資料更新時間）</label
          >
          <AIDatasetCheckbox
            :model-value="isAppendDate"
            id="isAppendDate"
            @update:model-value="(value) => setFieldValue('isAppendDate', value as boolean)"
          >
            附加
          </AIDatasetCheckbox>
        </div>

        <!-- 檔案大小限制 -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">檔案大小限制 (MB)</label>
          <AIDatasetInput
            :model-value="fileSizeMbLimit?.toString() || ''"
            type="number"
            placeholder="請輸入檔案大小限制 (MB)"
            size="full"
            :error="fileSizeMbLimitError"
            @update:model-value="
              (value) => handleFileSizeMbLimitChange(value ? parseFloat(value) : 0)
            "
          />
        </div>

        <!-- 備註 -->
        <div>
          <AIDatasetTextarea
            :model-value="note"
            label="備註"
            placeholder="請輸入備註資訊"
            :rows="3"
            size="full"
            @update:model-value="(value) => setFieldValue('note', value)"
          />
        </div>
      </div>
    </div>

    <!-- 允許上傳的群組區塊 -->
    <AllowedGroupsTable
      :allowed-groups="allowedGroups"
      :is-loading="false"
      @add-group="handleAddGroup"
      @delete-group="handleDeleteGroup"
    />

    <!-- 操作按鈕 -->
    <div class="flex justify-end space-x-4">
      <AIDatasetButton variant="default" text="取消" @click="handleCancel" :disabled="isSaving" />
      <AIDatasetButton
        variant="success"
        :text="submitButtonText"
        @click="handleFormSubmit"
        :disabled="isSaving"
      />
    </div>
  </div>
</template>
