/**
 * @description 資料集列表整合管理 composable
 */
import { useRouter } from 'vue-router'

import { useConfirmDialog } from '@/composables/useConfirmDialog'
import { useCopyToClipboard } from '@/composables/useCopyToClipboard'
import { useDatasetUploadPermission } from '@/composables/useDatasetUploadPermission'
import { useToast } from '@/composables/useToast'
import { useAuthStore } from '@/stores/authStore'
import { formatStatus } from '@/utils/statusUtils'

import type { DatasetIdType } from '../types'
import { useDatasetApi } from './useDatasetApi'

export const useDatasetList = () => {
  const router = useRouter()
  const authStore = useAuthStore()
  const { showConfirm } = useConfirmDialog()
  const { showSuccess, showWarn } = useToast()
  const { copyToClipboard } = useCopyToClipboard()

  // 使用權限檢查 composable
  const { canUserUploadToDataset } = useDatasetUploadPermission()

  // 使用 API 管理 composable
  const {
    datasets,
    availableGroups,
    isLoading,
    loadDatasets,
    loadAvailableGroups,
    updateDataset,
    deleteDataset: apiDeleteDataset,
    findDatasetById,
  } = useDatasetApi()

  /**
   * 執行狀態切換操作
   */
  const executeToggleStatus = async (id: DatasetIdType): Promise<void> => {
    const dataset = findDatasetById(id)
    if (!dataset) return

    const newStatus = dataset.status === 'ENABLE' ? 'DISABLE' : 'ENABLE'
    const statusText = formatStatus(newStatus)

    try {
      await updateDataset(id, {
        ...dataset,
        status: newStatus,
      })

      showSuccess(`資料集「${dataset.name}」已成功${statusText}`)
    } catch (err) {
      console.error('Failed to toggle dataset status:', err)
    }
  }

  /**
   * 執行刪除操作
   */
  const executeDeleteDataset = async (id: DatasetIdType): Promise<void> => {
    const dataset = findDatasetById(id)
    if (!dataset) return

    try {
      await apiDeleteDataset(id)
      showSuccess(`資料集「${dataset.name}」已成功刪除`)
    } catch (err) {
      console.error('Failed to delete dataset:', err)
    }
  }

  /**
   * 執行群組權限儲存操作
   */
  const executeGroupPermissionSave = async (
    datasetId: DatasetIdType,
    newGroupIds: number[],
  ): Promise<void> => {
    const dataset = findDatasetById(datasetId)
    if (!dataset) return

    try {
      // 找出新選擇的群組
      const newGroups = availableGroups.value.filter((g) => newGroupIds.includes(g.id))

      await updateDataset(datasetId, {
        ...dataset,
        datasetGroupList: newGroups,
      })

      showSuccess(`資料集「${dataset.name}」的群組權限已更新`)
    } catch (err) {
      console.error('Failed to update group permissions:', err)
    }
  }

  /**
   * 取得狀態切換確認訊息
   */
  const getToggleStatusConfirmMessage = (
    id: DatasetIdType,
  ): { title: string; message: string; confirmText: string } => {
    const dataset = findDatasetById(id)
    if (!dataset) return { title: '', message: '', confirmText: '' }

    const newStatus = dataset.status === 'ENABLE' ? 'DISABLE' : 'ENABLE'
    const action = formatStatus(newStatus)
    const effect = dataset.status === 'ENABLE' ? '將無法接受新的檔案上傳' : '將重新開放檔案上傳'

    return {
      title: '確認變更狀態',
      message: `您確定要${action}資料集「${dataset.name}」嗎？${action}後${effect}。`,
      confirmText: '確認變更',
    }
  }

  /**
   * 取得刪除確認訊息
   */
  const getDeleteConfirmMessage = (
    id: DatasetIdType,
  ): { title: string; message: string; confirmText: string } => {
    const dataset = findDatasetById(id)
    if (!dataset) return { title: '', message: '', confirmText: '' }

    return {
      title: '確認刪除資料集',
      message: `您確定要刪除資料集「${dataset.name}」嗎？此操作無法復原。`,
      confirmText: '刪除',
    }
  }

  /**
   * 切換資料集狀態 (啟用/停用) - UI 操作入口
   */
  const toggleStatus = (id: DatasetIdType): void => {
    const confirmConfig = getToggleStatusConfirmMessage(id)
    if (!confirmConfig.title) return

    showConfirm({
      type: 'warning',
      title: confirmConfig.title,
      message: confirmConfig.message,
      confirmText: confirmConfig.confirmText,
      onConfirm: () => executeToggleStatus(id),
    })
  }

  /**
   * 刪除資料集 - UI 操作入口
   */
  const deleteDataset = (id: DatasetIdType): void => {
    const confirmConfig = getDeleteConfirmMessage(id)
    if (!confirmConfig.title) return

    showConfirm({
      type: 'delete',
      title: confirmConfig.title,
      message: confirmConfig.message,
      confirmText: confirmConfig.confirmText,
      onConfirm: () => executeDeleteDataset(id),
    })
  }

  /**
   * 儲存群組權限 - UI 操作入口
   */
  const saveGroupPermission = async (
    datasetId: DatasetIdType,
    newGroupIds: number[],
  ): Promise<void> => {
    await executeGroupPermissionSave(datasetId, newGroupIds)
  }

  /**
   * 前往上傳頁面 - UI 操作入口
   */
  const navigateToUpload = (datasetId: DatasetIdType): void => {
    const dataset = findDatasetById(datasetId)
    if (!dataset) return

    // 使用統一的權限檢查
    if (!canUserUploadToDataset(dataset)) {
      // 根據具體原因顯示不同的提示
      if (!authStore.hasPermission('UPLOAD__ANALYSIS__CREATE')) {
        showWarn('您沒有上傳權限')
      } else if (dataset.status === 'DISABLE') {
        showWarn('此資料集尚未啟用，請先啟用後再進行上傳')
      } else {
        showWarn('您所屬的群組沒有此資料集的上傳權限')
      }
      return
    }

    router.push({ name: 'upload', params: { datasetId: datasetId.toString() } })
  }

  /**
   * 複製上傳 URL - UI 操作入口
   */
  const copyUploadUrl = async (datasetId: DatasetIdType): Promise<void> => {
    const dataset = findDatasetById(datasetId)
    if (!dataset) return

    const uploadUrl = `${window.location.origin}/upload/${datasetId}`
    await copyToClipboard(uploadUrl, '上傳連結已複製到剪貼簿')
  }

  return {
    // 狀態 (來自 API composable)
    datasets,
    availableGroups,
    isLoading,

    // 方法
    loadDatasets,
    loadAvailableGroups,
    canUserUploadToDataset,
    toggleStatus,
    deleteDataset,
    saveGroupPermission,
    navigateToUpload,
    copyUploadUrl,
  }
}
