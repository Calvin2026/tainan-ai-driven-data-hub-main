<script setup lang="ts">
/**
 * @description 允許上傳的群組管理組件
 *
 * 功能包含：
 * - 群組列表顯示與管理
 * - 群組新增、刪除功能
 * - Modal 狀態管理
 * - 空狀態處理
 *
 * @props allowedGroups - 允許上傳的群組列表
 * @props isLoading - 是否正在載入
 *
 * @emits update:allowedGroups - 更新允許上傳的群組列表
 * @emits add-group - 新增群組事件
 * @emits delete-group - 刪除群組事件
 */
import { computed } from 'vue'

import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import AIDatasetAddGroupModal from '@/components/AIDatasetAddGroupModal/index.vue'
import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { useAuthStore } from '@/stores/authStore'
import { formatStatus } from '@/utils/statusUtils'
import { useAllowedGroupsTable } from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/components/AllowedGroupsTable/composables/useAllowedGroupsTable'
import type {
  AllowedGroupsTableEmitTypes,
  AllowedGroupsTablePropTypes,
} from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/components/AllowedGroupsTable/types'
import { groupTableColumns } from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/constants'

defineOptions({
  name: 'AllowedGroupsTable',
})

const props = withDefaults(defineProps<AllowedGroupsTablePropTypes>(), {
  isLoading: false,
})

const emit = defineEmits<AllowedGroupsTableEmitTypes>()

const authStore = useAuthStore()

const { isAddGroupModalOpen, handleOpenAddGroupModal, handleCloseAddGroupModal } =
  useAllowedGroupsTable()

const tableData = computed(
  () => props.allowedGroups as (DatasetGroupInfoForListType & Record<string, unknown>)[],
)

// 計算已存在的群組 ID 列表
const existingGroupIds = computed(() => {
  return props.allowedGroups.map((group) => group.id)
})

// 處理新增群組按鈕點擊
const onAddGroupClick = (): void => {
  handleOpenAddGroupModal()
}

// 處理 Modal 關閉
const onAddGroupModalClose = (): void => {
  handleCloseAddGroupModal()
}

// 處理 Modal 確認新增
const onAddGroupModalConfirm = (newGroups: DatasetGroupInfoForListType[]): void => {
  emit('add-group', newGroups)
  handleCloseAddGroupModal()
}

// 處理刪除群組
const onDeleteGroup = (groupId: number): void => {
  emit('delete-group', groupId)
}
</script>

<template>
  <div class="bg-white/30 backdrop-blur-sm rounded-2xl p-6">
    <!-- 標題與新增按鈕 -->
    <div
      class="flex flex-col items-start gap-4 mb-4 md:flex-row md:justify-between md:items-center md:gap-0"
    >
      <h3 class="text-lg font-medium text-slate-700">允許上傳的群組</h3>
      <AIDatasetButton
        v-if="authStore.hasPermission('DATASET__UPDATE')"
        variant="default"
        size="medium"
        :icon="PlusIcon"
        text="新增上傳群組"
        @click="onAddGroupClick"
        :disabled="isLoading"
      />
    </div>

    <!-- 群組列表 -->
    <div v-if="allowedGroups.length > 0">
      <AIDatasetTable :columns="groupTableColumns" :data="tableData">
        <template #cell-status="{ item }">
          <AIDatasetBadgeContainer align="center">
            <AIDatasetBadge
              variant="status"
              size="medium"
              :status="(item as any).status"
              :text="formatStatus((item as any).status)"
            />
          </AIDatasetBadgeContainer>
        </template>

        <template #action-operations="{ item }">
          <div class="flex items-center justify-center">
            <AIDatasetButton
              size="small"
              variant="danger"
              :icon="TrashIcon"
              :disabled="!authStore.hasPermission('DATASET__UPDATE')"
              @click="onDeleteGroup((item as any).id)"
            />
          </div>
        </template>
      </AIDatasetTable>
    </div>

    <!-- 空狀態 -->
    <div v-else class="text-center py-12">
      <div class="text-slate-400 mb-4">
        <svg class="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      </div>
      <p class="text-slate-500 text-sm mb-4">尚未設定允許上傳的群組</p>
      <p class="text-slate-400 text-xs">點擊「新增群組」按鈕來設定可以上傳檔案的群組</p>
    </div>

    <!-- 新增群組 Modal -->
    <AIDatasetAddGroupModal
      :is-open="isAddGroupModalOpen"
      :existing-group-ids="existingGroupIds"
      @close="onAddGroupModalClose"
      @confirm="onAddGroupModalConfirm"
    />
  </div>
</template>
