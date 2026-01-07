<script setup lang="ts">
/**
 * @description 全域鍵值列表管理頁面
 *
 * 功能包含：
 * - 全域鍵值列表顯示與管理
 * - 全域鍵值基本資訊展示 (名稱、描述、鍵值、狀態等)
 * - 全域鍵值狀態切換 (啟用/停用)
 * - 全域鍵值刪除與新增功能
 * - 行點擊進入詳細頁面
 */
import { computed } from 'vue'

import { CheckCircleIcon, PlusIcon, TrashIcon, XCircleIcon } from '@heroicons/vue/24/outline'

import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { useAuthStore } from '@/stores/authStore'
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatStatus } from '@/utils/statusUtils'
import { useGlobalKeyList } from '@/views/GlobalKeyView/GlobalKeyListView/composables/useGlobalKeyList'
import { TABLE_COLUMNS } from '@/views/GlobalKeyView/GlobalKeyListView/constants'

defineOptions({
  name: 'GlobalKeyListView',
})

const authStore = useAuthStore()
const { globalKeys, toggleStatus, deleteGlobalKey, addNewGlobalKey, handleRowClick } =
  useGlobalKeyList()

const tableData = computed(() => globalKeys.value)
</script>

<template>
  <div>
    <!-- Page Title -->
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle text="全域欄位" />
    </div>

    <div class="px-6 py-4">
      <!-- 頂部新增按鈕 -->
      <div class="flex justify-end mb-6">
        <AIDatasetButton
          v-if="authStore.hasPermission('DATASET__KEY__CREATE')"
          size="medium"
          :icon="PlusIcon"
          text="新增全域欄位"
          @click="addNewGlobalKey"
        />
      </div>

      <!-- 表格組件 -->
      <AIDatasetTable
        :columns="TABLE_COLUMNS"
        :data="tableData"
        :clickable="authStore.hasPermission('DATASET__KEY__UPDATE')"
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
              @click="deleteGlobalKey(item.id)"
            />
          </div>
        </template>
      </AIDatasetTable>
    </div>
  </div>
</template>
