<script setup lang="ts">
/**
 * @description 資料集列表頁面
 */
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import {
  ArrowUpTrayIcon,
  CheckCircleIcon,
  DocumentDuplicateIcon,
  LockClosedIcon,
  PlusIcon,
  TrashIcon,
  XCircleIcon,
} from '@heroicons/vue/24/outline'

import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { useAuthStore } from '@/stores/authStore'
import { formatStatus } from '@/utils/statusUtils'
import AllowedGroupsEditModal from '@/views/DatasetView/DatasetListView/components/AllowedGroupsEditModal/index.vue'

import { useDatasetList } from './composables/useDatasetList'
import { tableColumns } from './constants'
import type { DatasetIdType, DatasetType, GroupPermissionModalStateType } from './types'

defineOptions({
  name: 'DatasetListView',
})

const router = useRouter()
const authStore = useAuthStore()

// Composables
const {
  datasets,
  availableGroups,
  isLoading,
  loadDatasets,
  loadAvailableGroups,
  canUserUploadToDataset,
  toggleStatus,
  deleteDataset,
  saveGroupPermission,
  navigateToUpload,
  copyUploadUrl,
} = useDatasetList()

// 群組權限編輯 Modal 狀態
const groupModalState = ref<GroupPermissionModalStateType>({
  isOpen: false,
  selectedDatasetId: 0,
})
const selectedDataset = ref<DatasetType | null>(null)

// 新增資料集
const addNewDataset = (): void => {
  router.push({ name: 'datasetCreate' })
}

// 處理列點擊 - 編輯資料集
const handleRowClick = (dataset: DatasetType): void => {
  router.push({ name: 'datasetEdit', params: { id: dataset.id.toString() } })
}

// 群組權限變更
const changeGroupPermission = (id: DatasetIdType): void => {
  const dataset = datasets.value.find((d) => d.id === id)
  if (dataset) {
    groupModalState.value = {
      isOpen: true,
      selectedDatasetId: id,
    }
    selectedDataset.value = dataset
  }
}

// 處理群組權限 Modal 關閉
const handleGroupModalClose = (): void => {
  groupModalState.value = {
    isOpen: false,
    selectedDatasetId: 0,
  }
  selectedDataset.value = null
}

// 處理群組權限儲存包裝
const handleGroupPermissionSaveWrapper = async (
  datasetId: DatasetIdType,
  newGroupIds: number[],
): Promise<void> => {
  await saveGroupPermission(datasetId, newGroupIds)
  handleGroupModalClose()
}

onMounted(async () => {
  try {
    await Promise.all([loadDatasets(), loadAvailableGroups()])
  } catch (err) {
    console.error('Failed to load data on mount:', err)
  }
})
</script>

<template>
  <div>
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle text="資料集" />
    </div>

    <div class="px-6 py-4">
      <div class="flex justify-end mb-6">
        <AIDatasetButton
          v-if="authStore.hasPermission('DATASET__CREATE')"
          size="medium"
          :icon="PlusIcon"
          text="新增資料集"
          @click="addNewDataset"
        />
      </div>

      <AIDatasetTable
        :columns="tableColumns"
        :data="datasets"
        :loading="isLoading"
        :clickable="
          authStore.hasPermission('DATASET__VIEW') || authStore.hasPermission('DATASET__UPDATE')
        "
        @row-click="handleRowClick"
      >
        <!-- 名稱欄位 -->
        <template #cell-name="{ item }">
          <div class="flex flex-col">
            <span class="text-slate-700 font-medium">{{ item.name }}</span>
            <span
              class="text-slate-500 text-sm mt-1 truncate block max-w-48"
              :title="item.description"
              >{{ item.description }}</span
            >
          </div>
        </template>

        <template #cell-status="{ item }">
          <AIDatasetBadgeContainer align="center">
            <AIDatasetBadge
              variant="status"
              size="medium"
              :status="item.status"
              :text="formatStatus(item.status)"
            />
          </AIDatasetBadgeContainer>
        </template>

        <template #cell-allowedGroups="{ item }">
          <AIDatasetBadgeContainer v-if="item.datasetGroupList && item.datasetGroupList.length > 0">
            <AIDatasetBadge
              v-for="group in item.datasetGroupList"
              :key="group.id"
              variant="datasetGroup"
              :text="group.name"
            />
          </AIDatasetBadgeContainer>
          <span v-else class="text-slate-500 italic text-sm">無設定群組</span>
        </template>

        <template #action-operations="{ item }">
          <div class="flex items-center justify-center space-x-2">
            <AIDatasetButton
              size="small"
              variant="default"
              :icon="ArrowUpTrayIcon"
              :disabled="!canUserUploadToDataset(item)"
              @click="navigateToUpload(item.id)"
            />

            <AIDatasetButton
              size="small"
              variant="default"
              :icon="DocumentDuplicateIcon"
              :disabled="item.status === 'DISABLE'"
              @click="copyUploadUrl(item.id)"
            />

            <AIDatasetButton
              size="small"
              variant="default"
              :icon="LockClosedIcon"
              :disabled="!authStore.hasPermission('DATASET__UPDATE')"
              @click="changeGroupPermission(item.id)"
            />

            <AIDatasetButton
              size="small"
              :variant="item.status === 'ENABLE' ? 'success' : 'default'"
              :icon="item.status === 'ENABLE' ? CheckCircleIcon : XCircleIcon"
              :disabled="!authStore.hasPermission('DATASET__UPDATE')"
              @click="toggleStatus(item.id)"
            />

            <AIDatasetButton
              size="small"
              variant="danger"
              :icon="TrashIcon"
              :disabled="!authStore.hasPermission('DATASET__DELETE')"
              @click="deleteDataset(item.id)"
            />
          </div>
        </template>
      </AIDatasetTable>
    </div>

    <AllowedGroupsEditModal
      v-if="selectedDataset"
      :is-open="groupModalState.isOpen"
      :dataset-id="groupModalState.selectedDatasetId"
      :current-groups="selectedDataset.datasetGroupList || []"
      :available-groups="availableGroups"
      @close="handleGroupModalClose"
      @save="handleGroupPermissionSaveWrapper"
    />
  </div>
</template>

<style scoped></style>
