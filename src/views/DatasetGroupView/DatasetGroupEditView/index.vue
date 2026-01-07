<script setup lang="ts">
/**
 * @description GroupEditView 單一群組新增/編輯頁面
 *
 * @routes 路由說明
 *   - /dataset-group/create: 新增模式
 *   - /dataset-group/edit/:id: 編輯模式 (id 為群組 ID)
 */
import { computed, onMounted } from 'vue'

import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'

import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetRadio from '@/components/AIDatasetRadio/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { STATUS_OPTIONS } from '@/constants/statusConstants'
import { formatCreatedAt } from '@/utils/dateUtils'
import AddUserModal from '@/views/DatasetGroupView/DatasetGroupEditView/components/AddUserModal/index.vue'
import { useDatasetGroupEdit } from '@/views/DatasetGroupView/DatasetGroupEditView/composables/useDatasetGroupEdit'
import { useDatasetGroupUsers } from '@/views/DatasetGroupView/DatasetGroupEditView/composables/useDatasetGroupUsers'
import { GROUP_USER_TABLE_COLUMNS } from '@/views/DatasetGroupView/DatasetGroupEditView/constants'
import { formatUserStatus } from '@/views/DatasetGroupView/DatasetGroupEditView/utils'

defineOptions({
  name: 'DatasetGroupEditView',
})

const {
  isLoading,
  group,
  name,
  description,
  status,
  nameError,
  descriptionError,
  handleNameBlur,
  handleDescriptionBlur,
  pageTitle,
  isCreateMode,
  isEditMode,
  groupId,
  loadGroupData,
  saveGroup,
  goBack,
} = useDatasetGroupEdit()

const {
  users,
  isAddUserModalOpen,
  existingUserIds,
  loadGroupUsers,
  removeUser,
  addNewUser,
  handleAddUserModalClose,
  handleAddUserModalConfirm,
  getCurrentUserList,
} = useDatasetGroupUsers()

const tableData = computed(() => users.value)

const handleAddUserModalConfirmWithGroup = (newUsers: UserInfoForListType[]) => {
  handleAddUserModalConfirm(newUsers)
}

const handleSaveGroup = async () => {
  await saveGroup(getCurrentUserList())
}

onMounted(async () => {
  if (isEditMode.value && groupId.value) {
    await loadGroupData(groupId.value)
    if (group.value) {
      // 載入屬於此群組的使用者資料
      await loadGroupUsers(groupId.value)
    }
  }
})
</script>

<template>
  <div>
    <!-- Page Title -->
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle :text="pageTitle" />
    </div>

    <div class="px-6 py-4 space-y-8">
      <!-- 群組基本資訊表單 -->
      <div
        class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
      >
        <h2 class="text-lg font-semibold text-slate-600 mb-6">上傳群組資訊</h2>

        <div class="space-y-6">
          <!-- 群組名稱 -->
          <div>
            <AIDatasetInput
              v-model="name"
              label="上傳群組名稱"
              placeholder="請輸入上傳群組名稱"
              size="full"
              :disabled="isLoading"
              :error="nameError"
              required
              @blur="handleNameBlur"
            />
          </div>

          <!-- 群組描述 -->
          <div>
            <AIDatasetInput
              v-model="description"
              label="上傳群組描述"
              placeholder="請輸入上傳群組描述"
              size="full"
              :disabled="isLoading"
              :error="descriptionError"
              required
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
          <div v-if="isEditMode && group" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">人員數量</label>
              <div class="bg-gray-100/50 rounded-2xl px-4 py-3 text-slate-600">
                {{ group.userCount }} 人
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">建立時間</label>
              <div class="bg-gray-100/50 rounded-2xl px-4 py-3 text-slate-600">
                {{ formatCreatedAt(group.createdAt) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 群組人員管理 -->
      <div
        class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
      >
        <div
          class="flex flex-col items-start gap-4 mb-6 md:flex-row md:justify-between md:items-center md:gap-0"
        >
          <h2 class="text-lg font-semibold text-slate-600">群組人員</h2>
          <AIDatasetButton size="medium" :icon="PlusIcon" text="新增人員" @click="addNewUser" />
        </div>

        <AIDatasetTable :columns="GROUP_USER_TABLE_COLUMNS" :data="tableData">
          <!-- 帳號欄位 -->
          <template #cell-account="{ item }">
            <span class="text-slate-600">{{ item.userAccount.account }}</span>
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

          <!-- 操作欄位 -->
          <template #action-operations="{ item }">
            <div class="flex items-center justify-center">
              <!-- 刪除 -->
              <AIDatasetButton
                size="small"
                variant="danger"
                :icon="TrashIcon"
                @click="removeUser(item.id)"
              />
            </div>
          </template>
        </AIDatasetTable>
      </div>

      <!-- 操作按鈕 -->
      <div class="flex justify-end space-x-4">
        <AIDatasetButton size="medium" text="取消" @click="goBack" :disabled="isLoading" />
        <AIDatasetButton
          size="medium"
          variant="success"
          :text="isCreateMode ? '新增' : '儲存變更'"
          @click="handleSaveGroup"
          :disabled="isLoading"
        />
      </div>
    </div>

    <!-- 新增人員模態框 -->
    <AddUserModal
      :is-open="isAddUserModalOpen"
      :existing-user-ids="existingUserIds"
      @close="handleAddUserModalClose"
      @confirm="handleAddUserModalConfirmWithGroup"
    />
  </div>
</template>
