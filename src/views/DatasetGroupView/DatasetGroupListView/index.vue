<script setup lang="ts">
/**
 * @description 資料集群組權限管理
 */
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { CheckCircleIcon, PlusIcon, TrashIcon, XCircleIcon } from '@heroicons/vue/24/outline'

import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { useAuthStore } from '@/stores/authStore'
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatStatus } from '@/utils/statusUtils'

import { useDatasetGroupList } from './composables/useDatasetGroupList'
import { tableColumns } from './constants'
import type { GroupType } from './types'

defineOptions({
  name: 'GroupListView',
})

const router = useRouter()
const authStore = useAuthStore()
const { groups, isLoading, loadGroups, toggleStatus, deleteGroup } = useDatasetGroupList()

const addNewGroup = () => {
  router.push({ name: 'datasetGroupCreate' })
}

const handleRowClickToEditGroup = (group: GroupType) => {
  router.push({ name: 'datasetGroupEdit', params: { id: group.id.toString() } })
}

onMounted(async () => {
  try {
    await loadGroups()
  } catch (err) {
    console.error('Failed to load groups on mount:', err)
  }
})
</script>
<template>
  <div>
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle text="上傳群組" />
    </div>

    <div class="px-6 py-4">
      <!-- 新增 -->
      <div class="flex justify-end mb-6">
        <AIDatasetButton
          v-if="authStore.hasPermission('DATASET__GROUP__CREATE')"
          size="medium"
          :icon="PlusIcon"
          text="新增上傳群組"
          @click="addNewGroup"
        />
      </div>

      <!-- 表格 -->
      <AIDatasetTable
        :columns="tableColumns"
        :data="groups"
        :loading="isLoading"
        :clickable="authStore.hasPermission('DATASET__GROUP__UPDATE')"
        @row-click="handleRowClickToEditGroup"
      >
        <!-- 群組名稱欄位 -->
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

        <!-- 人員數量欄位 -->
        <template #cell-userCount="{ item }">
          <span class="text-slate-600">{{ item.userCount }} 人</span>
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
          <span class="text-slate-600 text-sm">{{
            formatCreatedAt(new Date(item.createdAt))
          }}</span>
        </template>

        <!-- 操作欄位 -->
        <template #action-operations="{ item }">
          <div class="flex items-center justify-center space-x-2">
            <!-- 狀態切換 -->
            <AIDatasetButton
              size="small"
              :variant="item.status === 'ENABLE' ? 'success' : 'default'"
              :icon="item.status === 'ENABLE' ? CheckCircleIcon : XCircleIcon"
              :disabled="!authStore.hasPermission('DATASET__GROUP__UPDATE')"
              @click="toggleStatus(item.id)"
            />

            <!-- 刪除 -->
            <AIDatasetButton
              size="small"
              variant="danger"
              :icon="TrashIcon"
              :disabled="!authStore.hasPermission('DATASET__GROUP__DELETE')"
              @click="deleteGroup(item.id)"
            />
          </div>
        </template>
      </AIDatasetTable>
    </div>
  </div>
</template>
