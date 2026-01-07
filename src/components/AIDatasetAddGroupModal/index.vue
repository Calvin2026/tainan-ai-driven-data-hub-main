<script setup lang="ts">
/**
 * @description AIDatasetAddGroupModal 新增群組模態框組件
 *
 * 功能包含：
 * - 多選群組功能
 * - 過濾已存在的群組
 * - 群組資訊顯示 (群組名稱、描述、狀態)
 * - 批量新增確認功能
 *
 * @props isOpen - 模態框是否開啟，必填
 * @props selectedGroupIds - 已選中的群組 ID 陣列，選填
 * @props existingGroupIds - 已存在的群組 ID 陣列，選填
 *
 * @emits close - 模態框關閉事件
 * @emits confirm - 確認新增群組事件，參數為選中的群組資料陣列
 */
import { computed, onMounted, watch } from 'vue'

import { CheckIcon } from '@heroicons/vue/24/outline'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import { useAddGroupModal } from '@/components/AIDatasetAddGroupModal/composables/useAddGroupModal'
import { ADD_GROUP_TABLE_COLUMNS } from '@/components/AIDatasetAddGroupModal/constants'
import type {
  AIDatasetAddGroupModalEmitTypes,
  AIDatasetAddGroupModalPropTypes,
} from '@/components/AIDatasetAddGroupModal/types'
import { isGroupSelected } from '@/components/AIDatasetAddGroupModal/utils'
import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetModal from '@/components/AIDatasetModal/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { formatStatus } from '@/utils/statusUtils'

defineOptions({
  name: 'AIDatasetAddGroupModal',
})

const props = withDefaults(defineProps<AIDatasetAddGroupModalPropTypes>(), {
  selectedGroupIds: () => [],
  existingGroupIds: () => [],
})

const emit = defineEmits<AIDatasetAddGroupModalEmitTypes>()

const {
  selectedIds,
  isLoading,
  hasSelectedGroups,
  selectedGroupsCount,
  loadAllGroups,
  getAvailableGroups,
  handleToggleGroup,
  handleToggleAll,
  getSelectedGroupsData,
  resetForm,
} = useAddGroupModal()

const filteredGroups = computed(() => {
  return getAvailableGroups(props.existingGroupIds) as (DatasetGroupInfoForListType &
    Record<string, unknown>)[]
})

/**
 * 處理關閉模態框
 */
const handleClose = () => {
  emit('close')
}

/**
 * 處理確認新增群組
 */
const handleConfirm = async () => {
  if (!hasSelectedGroups.value) {
    return
  }

  isLoading.value = true
  try {
    const selectedGroups = getSelectedGroupsData()
    emit('confirm', selectedGroups)
  } catch (error) {
    console.error('新增群組時發生錯誤:', error)
  } finally {
    isLoading.value = false
  }
}

/**
 * 處理群組選擇切換
 */
const handleGroupToggle = (groupId: number) => {
  handleToggleGroup(groupId)
}

/**
 * 處理全選/取消全選
 */
const handleSelectAll = () => {
  handleToggleAll(filteredGroups.value)
}

// 載入群組資料
onMounted(() => {
  loadAllGroups()
})

// 監聽模態框開啟狀態，重置表單
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      resetForm()
      selectedIds.value = [...props.selectedGroupIds]
    }
  },
)
</script>

<template>
  <AIDatasetModal
    :is-open="isOpen"
    title="新增群組"
    size="large"
    @close="handleClose"
    @confirm="handleConfirm"
  >
    <template #content>
      <div class="space-y-6">
        <!-- 已選擇群組數量提示 -->
        <div v-if="hasSelectedGroups" class="text-sm text-slate-600">
          已選擇 {{ selectedGroupsCount }} 個群組
        </div>

        <!-- 群組列表 -->
        <div class="max-h-96 overflow-auto">
          <AIDatasetTable
            :columns="ADD_GROUP_TABLE_COLUMNS"
            :data="filteredGroups"
            :empty-message="'沒有可新增的群組'"
          >
            <!-- 選擇欄位 -->
            <template
              #action-select="{
                item,
              }: {
                item: DatasetGroupInfoForListType & Record<string, unknown>
              }"
            >
              <div class="flex justify-center">
                <button
                  type="button"
                  :class="[
                    'w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200',
                    isGroupSelected(item.id, selectedIds)
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : 'border-slate-300 hover:border-blue-400',
                  ]"
                  @click="handleGroupToggle(item.id)"
                >
                  <CheckIcon v-if="isGroupSelected(item.id, selectedIds)" class="w-3 h-3" />
                </button>
              </div>
            </template>

            <!-- 狀態欄位 -->
            <template
              #cell-status="{
                item,
              }: {
                item: DatasetGroupInfoForListType & Record<string, unknown>
              }"
            >
              <AIDatasetBadgeContainer align="center">
                <AIDatasetBadge
                  variant="status"
                  size="medium"
                  :status="item.status"
                  :text="formatStatus(item.status)"
                />
              </AIDatasetBadgeContainer>
            </template>
          </AIDatasetTable>
        </div>

        <!-- 批量操作 -->
        <div v-if="filteredGroups.length > 0" class="flex justify-between items-center">
          <AIDatasetButton size="medium" text="全選" @click="handleSelectAll" />
          <div class="text-sm text-slate-500">共 {{ filteredGroups.length }} 個可選群組</div>
        </div>
      </div>
    </template>

    <template #actions>
      <div class="flex space-x-4">
        <AIDatasetButton size="medium" text="取消" @click="handleClose" :disabled="isLoading" />
        <AIDatasetButton
          size="medium"
          variant="success"
          text="新增"
          @click="handleConfirm"
          :disabled="!hasSelectedGroups || isLoading"
        />
      </div>
    </template>
  </AIDatasetModal>
</template>
