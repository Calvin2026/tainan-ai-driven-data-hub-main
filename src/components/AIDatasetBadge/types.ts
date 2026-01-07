/**
 * @description AIDatasetBadge 元件類型定義
 */

/**
 * Badge 尺寸類型
 */
export type AIDatasetBadgeSize = 'small' | 'medium'

/**
 * Badge 樣式變體類型
 */
export type AIDatasetBadgeVariant = 'status' | 'datasetGroup' | 'dataType' | 'required' | 'optional'

/**
 * Badge 狀態類型 (用於 status variant)
 */
export type AIDatasetBadgeStatus = 'ENABLE' | 'DISABLE'

/**
 * Badge 元件 Props 類型
 */
export interface AIDatasetBadgeProps {
  /**
   * Badge 顯示文字
   */
  text: string

  /**
   * Badge 樣式變體
   * @default 'datasetGroup'
   */
  variant?: AIDatasetBadgeVariant

  /**
   * Badge 尺寸
   * @default 'small'
   */
  size?: AIDatasetBadgeSize

  /**
   * 狀態值 (只在 variant='status' 時使用)
   */
  status?: AIDatasetBadgeStatus
}

/**
 * Badge 容器元件 Props 類型
 */
export interface AIDatasetBadgeContainerProps {
  /**
   * 容器對齊方式
   * @default 'left'
   */
  align?: 'left' | 'center' | 'right'
}
