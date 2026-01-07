/**
 * @description 資料集鍵值列表整合管理 composable
 *
 * 功能包含：
 * - 整合 API 管理和操作邏輯
 * - 確認對話框 UI 狀態管理
 * - 資料集鍵值狀態切換和刪除操作
 * - 操作成功/失敗訊息處理
 * - 提供統一介面給 View 使用
 */
import { useRouter } from 'vue-router'

import { useConfirmDialog } from '@/composables/useConfirmDialog'
import { useToast } from '@/composables/useToast'
import { useTabKeyListApi } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyList/composables/useTabKeyListApi'
import type { DatasetKeyInfoForListType } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyList/types'

export const useTabKeyList = () => {
  const router = useRouter()
  const { showConfirm } = useConfirmDialog()
  const { showSuccess } = useToast()

  // 使用 API 管理 composable
  const {
    datasetKeys,
    isLoading,
    loadDatasetKeys,
    findDatasetKeyById,
    updateDatasetKey,
    deleteDatasetKey: apiDeleteDatasetKey,
  } = useTabKeyListApi()

  /**
   * 執行狀態切換操作
   */
  const executeToggleStatus = async (id: number): Promise<void> => {
    const datasetKey = findDatasetKeyById(id)
    if (!datasetKey) return

    const newStatus = datasetKey.status === 'ENABLE' ? 'DISABLE' : 'ENABLE'
    const statusText = newStatus === 'ENABLE' ? '啟用' : '停用'

    try {
      await updateDatasetKey(id, {
        ...datasetKey,
        status: newStatus,
      })
      showSuccess(`已成功${statusText}欄位「${datasetKey.name}」`)
    } catch (error) {
      // 錯誤已由 apiManager 的 errorHandler 處理
      console.error(`${statusText}欄位失敗: `, error)
    }
  }

  /**
   * 執行刪除操作
   */
  const executeDeleteDatasetKey = async (id: number): Promise<void> => {
    const datasetKey = findDatasetKeyById(id)
    if (!datasetKey) return

    try {
      await apiDeleteDatasetKey(id)
      showSuccess(`已成功刪除欄位「${datasetKey.name}」`)
    } catch (error) {
      // 錯誤已由 apiManager 的 errorHandler 處理
      console.error('刪除欄位失敗: ', error)
    }
  }

  /**
   * 取得狀態切換確認訊息
   */
  const getToggleStatusConfirmMessage = (
    id: number,
  ): { title: string; message: string; confirmText: string } => {
    const datasetKey = findDatasetKeyById(id)
    if (!datasetKey) return { title: '', message: '', confirmText: '' }

    const newStatus = datasetKey.status === 'ENABLE' ? '停用' : '啟用'
    return {
      title: '確認變更狀態',
      message: `確定要${newStatus}「${datasetKey.name}」欄位嗎？`,
      confirmText: `${newStatus}欄位`,
    }
  }

  /**
   * 取得刪除確認訊息
   */
  const getDeleteConfirmMessage = (
    id: number,
  ): { title: string; message: string; confirmText: string } => {
    const datasetKey = findDatasetKeyById(id)
    if (!datasetKey) return { title: '', message: '', confirmText: '' }

    return {
      title: '確認刪除欄位',
      message: `確定要刪除「${datasetKey.name}」欄位嗎？刪除後無法復原。`,
      confirmText: '刪除',
    }
  }

  /**
   * 切換資料集鍵值狀態 (啟用/停用) - UI 操作入口
   */
  const toggleStatus = (id: number): void => {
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
   * 刪除資料集鍵值 - UI 操作入口
   */
  const deleteDatasetKey = (id: number): void => {
    const confirmConfig = getDeleteConfirmMessage(id)
    if (!confirmConfig.title) return

    showConfirm({
      type: 'delete',
      title: confirmConfig.title,
      message: confirmConfig.message,
      confirmText: confirmConfig.confirmText,
      onConfirm: () => executeDeleteDatasetKey(id),
    })
  }

  /**
   * 新增資料集鍵值
   */
  const addNewDatasetKey = (datasetId: number): void => {
    router.push({ name: 'datasetKeyCreate', params: { id: datasetId.toString() } })
  }

  /**
   * 編輯資料集鍵值
   */
  const editDatasetKey = (keyId: number, datasetId?: number): void => {
    // 從當前路由取得 datasetId
    const currentDatasetId = datasetId || router.currentRoute.value.params.id
    router.push({
      name: 'datasetKeyEdit',
      params: {
        id: currentDatasetId.toString(),
        keyId: keyId.toString(),
      },
    })
  }

  /**
   * 處理行點擊
   */
  const handleRowClick = (datasetKey: DatasetKeyInfoForListType): void => {
    editDatasetKey(datasetKey.id)
  }

  /**
   * 前往上傳頁面 - UI 操作入口
   */
  const navigateToUpload = (datasetId: number): void => {
    router.push({ name: 'upload', params: { datasetId: datasetId.toString() } })
  }

  return {
    // 狀態 (來自 API composable)
    datasetKeys,
    isLoading,

    // 方法
    loadDatasetKeys,
    toggleStatus,
    deleteDatasetKey,
    addNewDatasetKey,
    editDatasetKey,
    handleRowClick,
    navigateToUpload,
  }
}
