<script setup lang="ts">
/**
 * @description 新增人員模態框組件
 *
 * 功能包含：
 * - 多選人員功能
 * - 過濾已存在群組的人員
 * - 人員資訊顯示 (姓名、部門、角色)
 * - 批量新增確認功能
 *
 * @props isOpen - 模態框是否開啟，必填
 * @props existingUserIds - 已存在群組的使用者 ID 陣列，必填
 *
 * @emits close - 模態框關閉事件
 * @emits confirm - 確認新增人員事件，參數為選中的使用者 ID 陣列
 */
import { computed, onMounted, watch } from 'vue'

import { CheckIcon } from '@heroicons/vue/24/outline'

import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetModal from '@/components/AIDatasetModal/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import { useAddUserModal } from '@/views/DatasetGroupView/DatasetGroupEditView/components/AddUserModal/composables/useAddUserModal'
import { ADD_USER_TABLE_COLUMNS } from '@/views/DatasetGroupView/DatasetGroupEditView/components/AddUserModal/constants'
import type {
  AddUserModalEmitTypes,
  AddUserModalPropTypes,
} from '@/views/DatasetGroupView/DatasetGroupEditView/components/AddUserModal/types'
import { isUserSelected } from '@/views/DatasetGroupView/DatasetGroupEditView/components/AddUserModal/utils'

defineOptions({
  name: 'AddUserModal',
})

const props = withDefaults(defineProps<AddUserModalPropTypes>(), {
  selectedUserIds: () => [],
  existingUserIds: () => [],
})

const emit = defineEmits<AddUserModalEmitTypes>()

const {
  selectedIds,
  isLoading,
  hasSelectedUsers,
  selectedUsersCount,
  loadAllUsers,
  getAvailableUsers,
  handleToggleUser,
  handleToggleAll,
  getSelectedUsersData,
  resetForm,
} = useAddUserModal()

const filteredUsers = computed(() => {
  return getAvailableUsers(props.existingUserIds) as (UserInfoForListType &
    Record<string, unknown>)[]
})

/**
 * 處理關閉模態框
 */
const handleClose = () => {
  emit('close')
}

/**
 * 處理確認新增人員
 */
const handleConfirm = async () => {
  if (!hasSelectedUsers.value) {
    return
  }

  isLoading.value = true
  try {
    const selectedUsers = getSelectedUsersData()
    // 直接回傳完整的 UserInfoForListType 資料，避免在 useDatasetGroupUsers 中重複調用 API
    emit('confirm', selectedUsers)
  } catch (error) {
    console.error('新增人員時發生錯誤:', error)
  } finally {
    isLoading.value = false
  }
}

/**
 * 處理使用者選擇切換
 */
const handleUserToggle = (userId: number) => {
  handleToggleUser(userId)
}

/**
 * 處理全選/取消全選
 */
const handleSelectAll = () => {
  handleToggleAll(filteredUsers.value)
}

// 載入使用者資料
onMounted(() => {
  loadAllUsers()
})

// 監聽模態框開啟狀態，重置表單
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      resetForm()
      selectedIds.value = [...props.selectedUserIds]
    }
  },
)
</script>

<template>
  <AIDatasetModal
    :is-open="isOpen"
    title="新增人員"
    size="large"
    @close="handleClose"
    @confirm="handleConfirm"
  >
    <template #content>
      <div class="space-y-6">
        <!-- 已選擇人員數量提示 -->
        <div v-if="hasSelectedUsers" class="text-sm text-slate-600">
          已選擇 {{ selectedUsersCount }} 位人員
        </div>

        <!-- 人員列表 -->
        <div class="max-h-96 overflow-auto">
          <AIDatasetTable
            :columns="ADD_USER_TABLE_COLUMNS"
            :data="filteredUsers"
            :empty-message="'沒有可新增的人員'"
          >
            <!-- 選擇欄位 -->
            <template #action-select="{ item }">
              <div class="flex justify-center">
                <button
                  type="button"
                  :class="[
                    'w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200',
                    isUserSelected(item.id, selectedIds)
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : 'border-slate-300 hover:border-blue-400',
                  ]"
                  @click="handleUserToggle(item.id)"
                >
                  <CheckIcon v-if="isUserSelected(item.id, selectedIds)" class="w-3 h-3" />
                </button>
              </div>
            </template>
          </AIDatasetTable>
        </div>

        <!-- 批量操作 -->
        <div v-if="filteredUsers.length > 0" class="flex justify-between items-center">
          <AIDatasetButton size="medium" text="全選" @click="handleSelectAll" />
          <div class="text-sm text-slate-500">共 {{ filteredUsers.length }} 位可選人員</div>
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
          :disabled="!hasSelectedUsers || isLoading"
        />
      </div>
    </template>
  </AIDatasetModal>
</template>
