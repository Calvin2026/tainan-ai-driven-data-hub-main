import { onMounted, ref } from 'vue'

import { SIDEBAR_DEFAULT_STATE, SIDEBAR_STORAGE_KEY } from '@/components/AIDatasetSidebar/constants'
import type { AIDatasetSidebarShowLabelsType } from '@/components/AIDatasetSidebar/types'

/**
 * 側邊欄狀態管理 composable
 *
 * 提供側邊欄展開/收合狀態的管理功能
 * 包含 localStorage 持久化儲存
 *
 * @returns 側邊欄狀態管理相關的屬性和方法
 */
export const useSidebarState = () => {
  const showLabels = ref<AIDatasetSidebarShowLabelsType>(SIDEBAR_DEFAULT_STATE.SHOW_LABELS)

  /**
   * 切換標籤顯示狀態
   */
  const toggleLabels = (): void => {
    showLabels.value = !showLabels.value
    localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(showLabels.value))
  }

  /**
   * 從 localStorage 載入儲存的狀態
   */
  const loadSavedState = (): void => {
    const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY)
    if (saved !== null) {
      showLabels.value = JSON.parse(saved)
    } else {
      showLabels.value = SIDEBAR_DEFAULT_STATE.SHOW_LABELS
      localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(SIDEBAR_DEFAULT_STATE.SHOW_LABELS))
    }
  }

  onMounted(() => {
    loadSavedState()
  })

  return {
    showLabels,
    toggleLabels,
  }
}
