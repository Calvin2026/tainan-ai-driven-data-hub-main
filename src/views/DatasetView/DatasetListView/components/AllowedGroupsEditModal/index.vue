<script setup lang="ts">
/**
 * @description 群組權限編輯 Modal 組件
 *
 * 功能包含：
 * - 以 checkbox 清單顯示所有可用群組
 * - 已選群組預設為勾選狀態
 * - 簡潔直觀的 UI 設計
 * - 取消和儲存操作
 *
 * @props
 * - isOpen: boolean - Modal 是否開啟
 * - datasetId: number - 資料集 ID
 * - currentGroups: DatasetGroupInfoForListType[] - 當前已設定的群組列表
 * - availableGroups: DatasetGroupInfoForListType[] - 所有可用的群組列表
 *
 * @emits
 * - close: () => void - 關閉 Modal 事件
 * - save: (datasetId: number, selectedGroupIds: number[]) => void - 儲存變更事件
 */
import { computed, ref, watch } from 'vue'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetCheckbox from '@/components/AIDatasetCheckbox/index.vue'
import type { AIDatasetCheckboxOptionType } from '@/components/AIDatasetCheckbox/types'
import AIDatasetModal from '@/components/AIDatasetModal/index.vue'
import type {
  AllowedGroupsEditModalEmitTypes,
  AllowedGroupsEditModalPropTypes,
} from '@/views/DatasetView/DatasetListView/components/AllowedGroupsEditModal/types'

defineOptions({
  name: 'AllowedGroupsEditModal',
})

const props = defineProps<AllowedGroupsEditModalPropTypes>()
const emit = defineEmits<AllowedGroupsEditModalEmitTypes>()

// 選中的群組 ID 陣列（checkbox 元件使用 string[]）
const selectedGroupIds = ref<string[]>([])

// 轉換可用群組為 checkbox options 格式
const checkboxOptions = computed<AIDatasetCheckboxOptionType[]>(() => {
  return props.availableGroups.map((group) => ({
    value: group.id.toString(),
    label: `${group.name} - ${group.description}`,
    disabled: group.status !== 'ENABLE',
  }))
})

// 重置選擇狀態
const resetSelection = (): void => {
  selectedGroupIds.value = props.currentGroups?.map((group) => group.id.toString()) || []
}

// 監聽 Modal 開啟狀態，重置選擇
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      resetSelection()
    }
  },
  { immediate: true },
)

// 監聽 currentGroups 變化，確保資料同步
watch(
  () => props.currentGroups,
  () => {
    if (props.isOpen) {
      resetSelection()
    }
  },
  { deep: true, immediate: true },
)

// 檢查是否有變更
const hasChanges = computed(() => {
  const originalIds = props.currentGroups.map((group) => group.id.toString()).sort()
  const currentIds = [...selectedGroupIds.value].sort()
  return JSON.stringify(originalIds) !== JSON.stringify(currentIds)
})

// 處理關閉 Modal
const handleClose = (): void => {
  emit('close')
}

// 處理儲存變更（轉換回 number[] 給 API）
const handleSave = (): void => {
  const numberIds = selectedGroupIds.value.map((id) => parseInt(id, 10))
  emit('save', props.datasetId, numberIds)
}
</script>

<template>
  <AIDatasetModal :is-open="isOpen" title="上傳群組權限管理" size="large" @close="handleClose">
    <template #content>
      <div>
        <div
          class="bg-slate-50/50 backdrop-blur-sm rounded-xl p-4 border border-white/60 max-h-[400px] overflow-y-auto"
        >
          <AIDatasetCheckbox
            v-model="selectedGroupIds"
            :options="checkboxOptions"
            label="選擇允許上傳的群組"
            direction="vertical"
          />
        </div>
      </div>
    </template>

    <template #actions="{ close }">
      <div class="flex justify-end space-x-3">
        <AIDatasetButton variant="default" size="medium" text="取消" @click="close" />
        <AIDatasetButton
          variant="success"
          size="medium"
          text="儲存"
          :disabled="!hasChanges"
          @click="handleSave"
        />
      </div>
    </template>
  </AIDatasetModal>
</template>
