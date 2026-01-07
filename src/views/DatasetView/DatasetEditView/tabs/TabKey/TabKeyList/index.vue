<script setup lang="ts">
/**
 * @description 資料集 Key 列表頁面
 *
 * 功能包含：
 * - 資料集 Key 列表顯示與管理
 * - Key 新增、編輯、刪除功能
 * - Key 屬性設定 (名稱、描述、類型)
 * - Key 狀態切換
 * - Key 驗證與狀態管理
 *
 * @props mode - 頁面模式 (create/edit)，必填
 * @props datasetId - 資料集 ID，必填
 */
import { computed, watch } from 'vue'

import { CheckCircleIcon, PlusIcon, TrashIcon, XCircleIcon } from '@heroicons/vue/24/outline'

import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { useAuthStore } from '@/stores/authStore'
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatStatus } from '@/utils/statusUtils'
import { useTabKeyList } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyList/composables/useTabKeyList'
import { TABLE_COLUMNS } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyList/constants'
import type {
  DatasetEditViewDatasetIdType,
  DatasetEditViewModeType,
} from '@/views/DatasetView/DatasetEditView/types'

defineOptions({
  name: 'TabKeyList',
})

const props = defineProps<TabKeyListPropTypes>()
const authStore = useAuthStore()

interface TabKeyListPropTypes {
  /**
   * 頁面模式
   */
  mode: DatasetEditViewModeType

  /**
   * 資料集 ID（編輯模式時提供）
   */
  datasetId: DatasetEditViewDatasetIdType
}

const {
  datasetKeys,
  toggleStatus,
  deleteDatasetKey,
  addNewDatasetKey,
  handleRowClick,
  loadDatasetKeys,
} = useTabKeyList()

const tableData = computed(() => datasetKeys.value)

// 監聽 datasetId 變化
watch(
  () => props.datasetId,
  (newDatasetId) => {
    if (newDatasetId && props.mode === 'edit') {
      loadDatasetKeys(newDatasetId)
    }
  },
  { immediate: true },
)
</script>

<template>
  <!-- 列表內容 -->
  <div>
    <!-- 資料 key 列表區塊 -->
    <div
      class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-2xl shadow-lg shadow-black/5 p-6"
    >
      <!-- 頂部新增按鈕 -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h3 class="text-lg font-medium text-slate-700 mb-2">資料 Key 列表</h3>
        </div>
        <AIDatasetButton
          v-if="datasetId && authStore.hasPermission('DATASET__KEY__CREATE')"
          size="medium"
          :icon="PlusIcon"
          text="新增欄位"
          @click="addNewDatasetKey(datasetId)"
        />
      </div>

      <!-- 表格組件 -->
      <AIDatasetTable
        :columns="TABLE_COLUMNS"
        :data="tableData"
        clickable
        @row-click="handleRowClick"
      >
        <!-- 名稱欄位 -->
        <template #cell-name="{ item }">
          <div class="flex flex-col">
            <span class="text-slate-700 font-medium text-sm">{{ item.name }}</span>
            <span
              class="text-slate-500 text-sm mt-1 truncate block max-w-48"
              :title="item.description"
              >{{ item.description }}</span
            >
          </div>
        </template>

        <!-- 鍵值欄位 -->
        <template #cell-key="{ item }">
          <span class="text-slate-700 font-mono text-sm">{{ item.key }}</span>
        </template>

        <!-- 狀態欄位 -->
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

        <!-- 建立時間欄位 -->
        <template #cell-createdAt="{ item }">
          <span class="text-slate-600 text-sm">{{ formatCreatedAt(item.createdAt) }}</span>
        </template>

        <!-- 操作欄位 -->
        <template #action-operations="{ item }">
          <div class="flex items-center justify-center space-x-2">
            <!-- 狀態切換 -->
            <AIDatasetButton
              size="small"
              :variant="item.status === 'ENABLE' ? 'success' : 'default'"
              :icon="item.status === 'ENABLE' ? CheckCircleIcon : XCircleIcon"
              :disabled="!authStore.hasPermission('DATASET__KEY__UPDATE')"
              @click="toggleStatus(item.id)"
            />

            <!-- 刪除 -->
            <AIDatasetButton
              size="small"
              variant="danger"
              :icon="TrashIcon"
              :disabled="!authStore.hasPermission('DATASET__KEY__DELETE')"
              @click="deleteDatasetKey(item.id)"
            />
          </div>
        </template>
      </AIDatasetTable>
    </div>
  </div>
</template>
