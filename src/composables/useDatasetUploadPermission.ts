/**
 * @description 資料集權限檢查 Composable
 *
 * 提供資料集權限檢查功能，自動從 authStore 獲取用戶資訊和權限
 */
import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'
import { useAuthStore } from '@/stores/authStore'

/**
 * 上傳限制原因類型
 */
export type UploadRestrictionReasonType =
  | 'no-permission'
  | 'dataset-disabled'
  | 'not-in-group'
  | 'ok'

/**
 * 上傳限制資訊類型
 */
export interface UploadRestrictionInfoType {
  canUpload: boolean
  reason: string
  reasonType: UploadRestrictionReasonType
}

/**
 * useDatasetUploadPermission Composable 回傳類型
 */
export interface UseDatasetPermissionUploadReturnType {
  canUserUploadToDataset: (dataset: DatasetInfoForListType | null | undefined) => boolean
  getUploadRestrictionReason: (
    dataset: DatasetInfoForListType | null | undefined,
  ) => UploadRestrictionInfoType
}

/**
 * useDatasetUploadPermission Composable
 *
 * 提供資料集權限檢查功能
 *
 * @returns 權限檢查相關方法
 */
export function useDatasetUploadPermission(): UseDatasetPermissionUploadReturnType {
  const authStore = useAuthStore()

  /**
   * 取得上傳限制的詳細原因
   *
   * @param dataset - 資料集資訊（包含狀態和群組列表）
   * @returns 上傳限制資訊（是否可上傳、原因、原因類型）
   *
   * 檢查順序：
   * 1. 檢查是否有上傳權限 (UPLOAD__ANALYSIS__CREATE)
   * 2. 檢查資料集是否存在且啟用
   * 3. 檢查用戶的群組是否與資料集的開放群組有交集
   * 4. 全部通過則可正常上傳
   */
  const getUploadRestrictionReason = (
    dataset: DatasetInfoForListType | null | undefined,
  ): UploadRestrictionInfoType => {
    // 1. 檢查是否有上傳權限
    if (!authStore.permissions || !authStore.permissions.includes('UPLOAD__ANALYSIS__CREATE')) {
      return {
        canUpload: false,
        reason: '您沒有上傳檔案的權限',
        reasonType: 'no-permission',
      }
    }

    // 2. 檢查資料集是否存在
    if (!dataset) {
      return {
        canUpload: false,
        reason: '資料集資訊載入中，請稍候',
        reasonType: 'dataset-disabled',
      }
    }

    // 3. 檢查資料集狀態是否為啟用
    if (dataset.status === 'DISABLE') {
      return {
        canUpload: false,
        reason: '此資料集尚未啟用，無法進行上傳',
        reasonType: 'dataset-disabled',
      }
    }

    // 4. 檢查用戶資訊是否存在
    if (!authStore.user) {
      return {
        canUpload: false,
        reason: '用戶資訊載入中，請稍候',
        reasonType: 'no-permission',
      }
    }

    // 5. 如果用戶沒有所屬群組，則不允許上傳
    if (!authStore.user.datasetGroupList || authStore.user.datasetGroupList.length === 0) {
      return {
        canUpload: false,
        reason: '您不在此資料集的開放上傳群組內',
        reasonType: 'not-in-group',
      }
    }

    // 6. 檢查用戶的群組是否與資料集的開放群組有交集
    const userGroupIds = authStore.user.datasetGroupList.map((group) => group.id)
    const datasetGroupIds = dataset.datasetGroupList.map((group) => group.id)
    const hasCommonGroup = userGroupIds.some((id) => datasetGroupIds.includes(id))

    if (!hasCommonGroup) {
      return {
        canUpload: false,
        reason: '您不在此資料集的開放上傳群組內',
        reasonType: 'not-in-group',
      }
    }

    // 全部檢查通過
    return {
      canUpload: true,
      reason: '您可以正常上傳檔案到此資料集',
      reasonType: 'ok',
    }
  }

  /**
   * 檢查用戶是否有權限上傳到指定資料集
   *
   * @param dataset - 資料集資訊（包含狀態和群組列表）
   * @returns 是否有上傳權限
   *
   * 注意：此方法內部調用 getUploadRestrictionReason，避免重複的檢查邏輯
   */
  const canUserUploadToDataset = (dataset: DatasetInfoForListType | null | undefined): boolean => {
    return getUploadRestrictionReason(dataset).canUpload
  }

  return {
    canUserUploadToDataset,
    getUploadRestrictionReason,
  }
}
