import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'

/**
 * 檢查群組是否已被選中
 */
export const isGroupSelected = (groupId: number, selectedIds: number[]): boolean => {
  return selectedIds.includes(groupId)
}

/**
 * 切換群組選擇狀態
 */
export const toggleGroupSelection = (groupId: number, currentSelectedIds: number[]): number[] => {
  if (currentSelectedIds.includes(groupId)) {
    return currentSelectedIds.filter((id) => id !== groupId)
  }
  return [...currentSelectedIds, groupId]
}

/**
 * 取得已選擇的群組資料
 */
export const getSelectedGroups = (
  selectedIds: number[],
  allGroups: DatasetGroupInfoForListType[],
): DatasetGroupInfoForListType[] => {
  return allGroups.filter((group) => selectedIds.includes(group.id))
}
