import type { Component } from 'vue'

/**
 * AIDatasetSidebar 組件類型定義
 *
 * 當需要在父組件中傳遞 props 給 AIDatasetSidebar 時：
 * ```typescript
 * interface ParentComponentProps {
 *   // 目前 AIDatasetSidebar 沒有 props，全部從 router 動態生成
 * }
 * ```
 */

/**
 * 單一導航項目類型
 */
export interface AIDatasetSidebarNavItemType {
  icon: Component
  label: string
  /** 路由名稱 (route name) */
  routeName: string
}

/**
 * AIDatasetSidebar 組件 Props 類型
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AIDatasetSidebarPropTypes {
  // 目前沒有額外的 props，全部從 router 動態生成
}

/**
 * 導航項目列表類型 - 提供給 composables 使用
 */
export type AIDatasetSidebarNavItemsType = AIDatasetSidebarNavItemType[]

/**
 * 側邊欄顯示狀態類型 - 提供給 composables 使用
 */
export type AIDatasetSidebarShowLabelsType = boolean

/**
 * 側邊欄狀態變更事件類型 - 提供給 layout 使用
 */
export type AIDatasetSidebarStateChangeEmitType = boolean

/**
 * AIDatasetSidebar 組件 Emits 類型
 */
export interface AIDatasetSidebarEmitTypes {
  /**
   * 側邊欄展開/收合狀態變更事件
   * @param showLabels - 當前顯示標籤狀態
   */
  'state-change': [showLabels: AIDatasetSidebarStateChangeEmitType]
}
