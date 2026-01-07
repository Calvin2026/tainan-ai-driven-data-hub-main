/**
 * @description 資料群組編輯頁面邏輯處理 composable
 *
 * 功能包含：
 * - 群組資料載入與編輯
 * - 表單驗證與儲存
 * - 路由模式判斷
 * - API 錯誤處理
 */
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useField, useForm } from 'vee-validate'

import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import {
  createDatasetGroupAPI,
  getDatasetGroupAPI,
  updateDatasetGroupAPI,
} from '@/apiService/apis/datasetGroupAPI'
import { useToast } from '@/composables/useToast'
import { DEFAULT_GROUP_FORM } from '@/views/DatasetGroupView/DatasetGroupEditView/constants'
import type {
  GroupEditFormType,
  GroupEditGroupType,
  GroupEditModeType,
} from '@/views/DatasetGroupView/DatasetGroupEditView/types'

export const useDatasetGroupEdit = () => {
  const route = useRoute()
  const router = useRouter()
  const { showSuccess } = useToast()

  const isLoading = ref(false)
  const group = ref<GroupEditGroupType | null>(null)

  // 設定 vee-validate 表單驗證
  const { handleSubmit } = useForm<GroupEditFormType>({
    validationSchema: {
      name: 'required:群組名稱',
      description: 'required:群組描述',
    },
  })

  // 定義字段驗證
  const {
    value: name,
    errorMessage: nameError,
    handleChange: handleNameBlur,
  } = useField<string>('name', undefined, {
    initialValue: DEFAULT_GROUP_FORM.name,
  })

  const {
    value: description,
    errorMessage: descriptionError,
    handleChange: handleDescriptionBlur,
  } = useField<string>('description', undefined, {
    initialValue: DEFAULT_GROUP_FORM.description,
  })

  const { value: status } = useField<GroupEditFormType['status']>('status', undefined, {
    initialValue: DEFAULT_GROUP_FORM.status,
  })

  // 計算屬性：表單錯誤
  const formErrors = computed(() => ({
    name: nameError.value,
    description: descriptionError.value,
  }))

  const mode = computed<GroupEditModeType>(() => {
    return route.name === 'datasetGroupCreate' ? 'create' : 'edit'
  })

  const pageTitle = computed(() => {
    return mode.value === 'create' ? '新增上傳群組' : '編輯上傳群組'
  })

  const isCreateMode = computed(() => mode.value === 'create')
  const isEditMode = computed(() => mode.value === 'edit')

  const groupId = computed(() => {
    if (route.name === 'datasetGroupCreate') {
      return null
    }
    const id = route.params.id
    return typeof id === 'string' ? parseInt(id, 10) : null
  })

  /**
   * 載入群組資料 (編輯模式)
   */
  const loadGroupData = async (id: number) => {
    isLoading.value = true
    try {
      const response = await getDatasetGroupAPI(id)
      group.value = response.response

      // 設定表單欄位值
      name.value = group.value.name
      description.value = group.value.description
      status.value = group.value.status
    } catch (error) {
      console.error('載入群組資料時發生錯誤:', error)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 儲存群組資料
   */
  const saveGroup = async (userList: UserInfoForListType[] = []) => {
    await handleSubmit(async (formData: GroupEditFormType) => {
      isLoading.value = true
      try {
        if (isCreateMode.value) {
          await createDatasetGroupAPI({
            ...formData,
            userList,
          })
          showSuccess('已成功新增上傳群組')
          router.push({ name: 'datasetGroupList' })
        } else if (groupId.value) {
          await updateDatasetGroupAPI(groupId.value, {
            ...group.value!,
            ...formData,
            userList,
          })
          if (group.value) {
            group.value.name = formData.name
            group.value.description = formData.description
            group.value.status = formData.status
          }
          showSuccess(`已成功更新上傳群組「${formData.name}」`)
          router.push({ name: 'datasetGroupList' })
        }
      } catch (error) {
        console.error('儲存群組時發生錯誤:', error)
      } finally {
        isLoading.value = false
      }
    })()
  }

  /**
   * 返回列表頁
   */
  const goBack = () => {
    router.push({ name: 'datasetGroupList' })
  }

  return {
    // State
    isLoading,
    formErrors,
    group,

    // Form fields
    name,
    description,
    status,
    nameError,
    descriptionError,
    handleNameBlur,
    handleDescriptionBlur,

    // Computed
    mode,
    pageTitle,
    isCreateMode,
    isEditMode,
    groupId,

    // Methods
    loadGroupData,
    saveGroup,
    goBack,
  }
}
