<script setup lang="ts">
/**
 * @description 使用者列表管理頁面
 *
 * 功能包含：
 * - 使用者列表顯示與管理
 * - 使用者基本資訊展示 (姓名、帳號、部門、群組等)
 * - 使用者狀態切換 (啟用/停用)
 * - 密碼重設功能 (模態框形式)
 * - 使用者刪除與新增功能
 * - 表格分頁與搜尋功能
 * - 行點擊進入詳細頁面
 */
import { computed, onMounted, ref } from 'vue'

import {
  CheckCircleIcon,
  KeyIcon,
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
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatUserStatus } from '@/utils/userUtils'
import PasswordResetModal from '@/views/UserView/UserListView/components/PasswordResetModal/index.vue'
import { useUserList } from '@/views/UserView/UserListView/composables/useUserList'
import { tableColumns } from '@/views/UserView/UserListView/constants'
import type { UserType } from '@/views/UserView/UserListView/types'

defineOptions({
  name: 'UserListView',
})

const authStore = useAuthStore()
const { users, loadUsers, toggleStatus, deleteUser, addNewUser, handleRowClick } = useUserList()

const tableData = computed(() => users.value)

const isPasswordResetModalOpen = ref(false)
const selectedUserForPasswordReset = ref<UserType | null>(null)

/**
 * 開啟密碼重設模態框
 */
const openPasswordResetModal = (user: UserType): void => {
  selectedUserForPasswordReset.value = user
  isPasswordResetModalOpen.value = true
}

/**
 * 關閉密碼重設模態框
 */
const closePasswordResetModal = (): void => {
  isPasswordResetModalOpen.value = false
  selectedUserForPasswordReset.value = null
}

/**
 * 處理密碼重設成功
 */
const handlePasswordResetSuccess = (): void => {
  closePasswordResetModal()
}

onMounted(() => {
  loadUsers()
})
</script>

<template>
  <div>
    <!-- Page Title -->
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle text="人員管理" />
    </div>

    <div class="px-6 py-4">
      <!-- 頂部新增按鈕 -->
      <div class="flex justify-end mb-6">
        <AIDatasetButton
          v-if="authStore.hasPermission('USER__CREATE')"
          size="medium"
          :icon="PlusIcon"
          text="新增人員"
          @click="addNewUser"
        />
      </div>

      <!-- 表格組件 -->
      <AIDatasetTable
        :columns="tableColumns"
        :data="tableData"
        :clickable="authStore.hasPermission('USER__UPDATE')"
        @row-click="handleRowClick"
      >
        <!-- 姓名欄位 -->
        <template #cell-name="{ item }">
          <span class="text-slate-700 font-medium">{{ item.name }}</span>
        </template>

        <!-- 帳號欄位 -->
        <template #cell-account="{ item }">
          <span class="text-slate-600 font-mono text-sm">{{ item.userAccount.account }}</span>
        </template>

        <!-- 電子郵件欄位 -->
        <template #cell-email="{ item }">
          <span class="text-slate-600 text-sm">{{ item.email }}</span>
        </template>

        <!-- 部門欄位 -->
        <template #cell-department="{ item }">
          <span class="text-slate-600">{{ item.department }}</span>
        </template>

        <!-- 所屬群組欄位 -->
        <template #cell-datasetGroups="{ item }">
          <AIDatasetBadgeContainer v-if="item.datasetGroupList && item.datasetGroupList.length > 0">
            <AIDatasetBadge
              v-for="datasetGroup in item.datasetGroupList"
              :key="datasetGroup.id"
              variant="datasetGroup"
              :text="datasetGroup.name"
            />
          </AIDatasetBadgeContainer>
          <span v-else class="text-slate-500 italic text-sm">無設定群組</span>
        </template>

        <!-- 角色欄位 -->
        <template #cell-role="{ item }">
          <span class="text-slate-600">{{ item.role.name }}</span>
        </template>

        <!-- 狀態欄位 -->
        <template #cell-status="{ item }">
          <AIDatasetBadgeContainer align="center">
            <AIDatasetBadge
              variant="status"
              size="medium"
              :status="item.status"
              :text="formatUserStatus(item.status)"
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
            <!-- 重設密碼 -->
            <AIDatasetButton
              size="small"
              variant="default"
              :icon="KeyIcon"
              :disabled="!authStore.hasPermission('USER__UPDATE')"
              @click="openPasswordResetModal(item)"
            />

            <!-- 狀態切換 -->
            <AIDatasetButton
              size="small"
              :variant="item.status === 'ENABLE' ? 'success' : 'default'"
              :icon="item.status === 'ENABLE' ? CheckCircleIcon : XCircleIcon"
              :disabled="!authStore.hasPermission('USER__UPDATE')"
              @click="toggleStatus(item.id)"
            />

            <!-- 刪除 -->
            <AIDatasetButton
              size="small"
              variant="danger"
              :icon="TrashIcon"
              :disabled="!authStore.hasPermission('USER__DELETE')"
              @click="deleteUser(item.id)"
            />
          </div>
        </template>
      </AIDatasetTable>
    </div>

    <!-- 密碼重設模態框 -->
    <PasswordResetModal
      :is-open="isPasswordResetModalOpen"
      :user="selectedUserForPasswordReset"
      @close="closePasswordResetModal"
      @success="handlePasswordResetSuccess"
    />
  </div>
</template>
