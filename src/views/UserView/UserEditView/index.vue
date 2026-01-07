<script setup lang="ts">
/**
 * @description UserEditView 單一使用者新增/編輯頁面
 *
 * 功能包含：
 * - 支援新增模式和編輯模式
 * - 使用者基本資訊編輯 (姓名、帳號、密碼、電子郵件、部門、群組、電話、角色、狀態、備註)
 * - 表單驗證和儲存功能
 * - 群組多選功能
 * - 響應式設計支援
 *
 * @routes 路由說明
 *   - /user/create: 新增模式
 *   - /user/edit/:id: 編輯模式 (id 為使用者 ID)
 */
import { computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import AIDatasetAddGroupModal from '@/components/AIDatasetAddGroupModal/index.vue'
import AIDatasetBadge from '@/components/AIDatasetBadge/index.vue'
import AIDatasetBadgeContainer from '@/components/AIDatasetBadgeContainer/index.vue'
import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetRadio from '@/components/AIDatasetRadio/index.vue'
import AIDatasetSelect from '@/components/AIDatasetSelect/index.vue'
import AIDatasetTable from '@/components/AIDatasetTable/index.vue'
import AIDatasetTextarea from '@/components/AIDatasetTextarea/index.vue'
import { useToast } from '@/composables/useToast'
import { formatCreatedAt } from '@/utils/dateUtils'
import { usePasswordInput } from '@/views/UserView/UserEditView/composables/usePasswordInput'
import { useUserDatasetGroups } from '@/views/UserView/UserEditView/composables/useUserDatasetGroups'
import { useUserEditApi } from '@/views/UserView/UserEditView/composables/useUserEditApi'
import { useUserEditForm } from '@/views/UserView/UserEditView/composables/useUserEditForm'
import { useUserEditMode } from '@/views/UserView/UserEditView/composables/useUserEditMode'
import {
  BUTTON_TEXT,
  FORM_SECTION_TITLES,
  USER_DATASET_GROUP_TABLE_COLUMNS,
  USER_STATUS_OPTIONS,
} from '@/views/UserView/UserEditView/constants'
import { formatGroupStatus } from '@/views/UserView/UserEditView/utils'

defineOptions({
  name: 'UserEditView',
})

const router = useRouter()
const { showSuccess } = useToast()

// 使用各種 composables
const { mode, isCreateMode, isEditMode, userId, pageTitle, submitButtonText, requiresPassword } =
  useUserEditMode()

const {
  isLoading,
  user,
  datasetGroupOptions,
  roleOptions,
  allRoles,
  loadUser,
  createUser,
  updateUser,
  initializeData,
} = useUserEditApi()

const {
  handleSubmit,
  resetToDefaults,
  populateFormFromUser,
  getFormData,
  name,
  nameError,
  handleNameBlur,
  account,
  accountError,
  handleAccountBlur,
  password,
  passwordError,
  handlePasswordBlur,
  confirmPassword,
  confirmPasswordError,
  handleConfirmPasswordBlur,
  email,
  emailError,
  handleEmailBlur,
  phone,
  phoneError,
  handlePhoneBlur,
  department,
  departmentError,
  handleDepartmentBlur,
  note,
  noteError,
  handleNoteBlur,
  roleId,
  status,
  datasetGroups,
} = useUserEditForm(mode)

const {
  showPassword,
  showConfirmPassword,
  passwordIcon,
  confirmPasswordIcon,
  togglePasswordVisibility,
  toggleConfirmPasswordVisibility,
} = usePasswordInput()

const {
  userGroups,
  isAddGroupModalOpen,
  existingGroupIds,
  initializeUserGroups,
  removeGroup,
  addNewGroup,
  handleAddGroupModalClose,
  handleAddGroupModalConfirm,
  getCurrentGroupIds,
  getCurrentGroupList,
} = useUserDatasetGroups()

const tableData = computed(() => userGroups.value)

const handleAddGroupModalConfirmWithUser = (newGroups: DatasetGroupInfoForListType[]) => {
  handleAddGroupModalConfirm(newGroups)
  // 同步更新 datasetGroups (用於表單提交)
  datasetGroups.value = getCurrentGroupIds()
}

/**
 * 儲存人員資料
 */
const saveUser = handleSubmit(async () => {
  const formData = getFormData()
  const currentGroupList = getCurrentGroupList()
  const selectedRole = allRoles.value.find((role) => role.id === formData.roleId)

  if (!selectedRole) {
    console.error('找不到選定的角色')
    return
  }

  try {
    if (isCreateMode.value) {
      const createData = {
        name: formData.name,
        account: formData.account,
        password: formData.password,
        email: formData.email,
        phone: formData.phone,
        department: formData.department,
        datasetGroupList: currentGroupList,
        role: selectedRole,
        status: formData.status,
        note: formData.note,
      }

      await createUser(createData)
      showSuccess('已成功新增人員')
    } else if (userId.value) {
      const updateData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        department: formData.department,
        datasetGroupList: currentGroupList,
        role: selectedRole,
        status: formData.status,
        note: formData.note,
      }

      await updateUser(userId.value, updateData)
      showSuccess('已成功更新人員資料')
    }

    router.push({ name: 'userList' })
  } catch (error) {
    // 錯誤已由 apiManager 的 errorHandler 處理
    console.error('儲存人員資料失敗: ', error)
  }
})

/**
 * 取消編輯
 */
const cancelEdit = (): void => {
  router.push({ name: 'userList' })
}

/**
 * 監聽使用者資料變化，填充表單
 */
watch(
  user,
  (newUser) => {
    if (newUser && isEditMode.value) {
      populateFormFromUser(newUser)
      // 初始化使用者群組表格資料
      if (newUser.datasetGroupList) {
        initializeUserGroups(newUser.datasetGroupList)
      }
    }
  },
  { immediate: true },
)

/**
 * 監聽 datasetGroups 變化，同步更新表格
 */
watch(
  datasetGroups,
  (newGroupIds) => {
    if (newGroupIds && datasetGroupOptions.value) {
      const groupsData = datasetGroupOptions.value.filter((group) => newGroupIds.includes(group.id))
      initializeUserGroups(groupsData)
    }
  },
  { immediate: true },
)

/**
 * 初始化頁面資料
 */
onMounted(async () => {
  await initializeData()

  if (isEditMode.value && userId.value) {
    await loadUser(userId.value)
  } else if (isCreateMode.value) {
    resetToDefaults()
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
      <!-- 使用者基本資訊表單 -->
      <div
        class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
      >
        <h2 class="text-lg font-semibold text-slate-600 mb-6">
          {{ FORM_SECTION_TITLES.BASIC_INFO }}
        </h2>

        <form @submit.prevent class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 姓名 -->
            <div>
              <AIDatasetInput
                v-model="name"
                label="姓名"
                placeholder="請輸入姓名"
                size="full"
                :disabled="isLoading"
                :error="nameError"
                required
                @blur="handleNameBlur"
              />
            </div>

            <!-- 帳號 -->
            <div>
              <AIDatasetInput
                v-model="account"
                label="帳號"
                placeholder="請輸入帳號"
                size="full"
                :disabled="isLoading || isEditMode"
                :readonly="isEditMode"
                :error="accountError"
                autocomplete="username"
                required
                @blur="handleAccountBlur"
              />
            </div>
          </div>

          <!-- 密碼欄位 (僅新增模式) -->
          <div v-if="requiresPassword" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 密碼 -->
            <div>
              <AIDatasetInput
                v-model="password"
                label="密碼"
                placeholder="請輸入密碼"
                :type="showPassword ? 'text' : 'password'"
                size="full"
                :disabled="isLoading"
                :error="passwordError"
                :right-icon="passwordIcon"
                autocomplete="new-password"
                required
                @right-icon-click="togglePasswordVisibility"
                @blur="handlePasswordBlur"
              />
            </div>

            <!-- 確認密碼 -->
            <div>
              <AIDatasetInput
                v-model="confirmPassword"
                label="確認密碼"
                placeholder="請再次輸入密碼"
                :type="showConfirmPassword ? 'text' : 'password'"
                size="full"
                :disabled="isLoading"
                :error="confirmPasswordError"
                :right-icon="confirmPasswordIcon"
                autocomplete="new-password"
                required
                @right-icon-click="toggleConfirmPasswordVisibility"
                @blur="handleConfirmPasswordBlur"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 電子郵件 -->
            <div>
              <AIDatasetInput
                v-model="email"
                label="電子郵件"
                placeholder="請輸入電子郵件"
                type="email"
                size="full"
                :disabled="isLoading"
                :error="emailError"
                required
                @blur="handleEmailBlur"
              />
            </div>

            <!-- 電話 -->
            <div>
              <AIDatasetInput
                v-model="phone"
                label="電話"
                placeholder="請輸入電話號碼"
                size="full"
                :disabled="isLoading"
                :error="phoneError"
                required
                @blur="handlePhoneBlur"
              />
            </div>
          </div>

          <!-- 部門 -->
          <div>
            <AIDatasetInput
              v-model="department"
              label="部門"
              placeholder="請輸入部門"
              size="full"
              :disabled="isLoading"
              :error="departmentError"
              required
              @blur="handleDepartmentBlur"
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 角色 -->
            <div>
              <AIDatasetSelect
                v-model="roleId"
                label="角色"
                placeholder="請選擇角色"
                :options="roleOptions"
                :disabled="isLoading"
                size="full"
              />
            </div>

            <!-- 狀態 -->
            <div>
              <AIDatasetRadio
                v-model="status"
                label="狀態"
                :options="USER_STATUS_OPTIONS"
                :disabled="isLoading"
              />
            </div>
          </div>

          <!-- 備註 -->
          <div>
            <AIDatasetTextarea
              v-model="note"
              label="備註"
              placeholder="請輸入備註"
              size="full"
              :disabled="isLoading"
              :error="noteError"
              @blur="handleNoteBlur"
            />
          </div>

          <!-- 編輯模式額外資訊 -->
          <div v-if="isEditMode && user">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">建立時間</label>
              <div class="bg-gray-100/50 rounded-2xl px-4 py-3 text-slate-600">
                {{ formatCreatedAt(user.createdAt) }}
              </div>
            </div>
          </div>
        </form>
      </div>

      <!-- 所屬資料集群組 -->
      <div
        class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
      >
        <div
          class="flex flex-col items-start gap-4 mb-6 md:flex-row md:justify-between md:items-center md:gap-0"
        >
          <h2 class="text-lg font-semibold text-slate-600">
            {{ FORM_SECTION_TITLES.DATASET_GROUPS }}
          </h2>
          <AIDatasetButton size="medium" :icon="PlusIcon" text="新增群組" @click="addNewGroup" />
        </div>

        <AIDatasetTable :columns="USER_DATASET_GROUP_TABLE_COLUMNS" :data="tableData">
          <!-- 狀態欄位 -->
          <template #cell-status="{ item }">
            <AIDatasetBadgeContainer align="center">
              <AIDatasetBadge
                variant="status"
                size="medium"
                :status="item.status"
                :text="formatGroupStatus(item.status)"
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
                @click="removeGroup(item.id)"
              />
            </div>
          </template>
        </AIDatasetTable>
      </div>

      <!-- 操作按鈕 -->
      <div class="flex justify-end space-x-4">
        <AIDatasetButton
          variant="default"
          :text="BUTTON_TEXT.CANCEL"
          :disabled="isLoading"
          @click="cancelEdit"
        />
        <AIDatasetButton
          variant="success"
          :text="submitButtonText"
          :disabled="isLoading"
          @click="saveUser"
        />
      </div>
    </div>

    <!-- 新增群組模態框 -->
    <AIDatasetAddGroupModal
      :is-open="isAddGroupModalOpen"
      :existing-group-ids="existingGroupIds"
      @close="handleAddGroupModalClose"
      @confirm="handleAddGroupModalConfirmWithUser"
    />
  </div>
</template>
