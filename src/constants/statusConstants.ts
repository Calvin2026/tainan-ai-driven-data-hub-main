/**
 * @description 狀態常數定義
 *
 * 統一管理所有狀態相關的常數定義，避免重複定義並確保一致性
 *
 * 功能包含：
 * - 狀態 Label 對應表
 * - 狀態選項陣列
 * - 狀態樣式對應表
 *
 * 使用範例：
 * ```typescript
 * import { STATUS_LABELS, STATUS_OPTIONS } from '@/utils/statusConstants'
 *
 * // 用於表單選項
 * <select>
 *   {STATUS_OPTIONS.map(option => (
 *     <option key={option.value} value={option.value}>
 *       {option.label}
 *     </option>
 *   ))}
 * </select>
 * ```
 */

/**
 * @description 基本狀態類型
 *
 * 所有狀態都基於這個基礎類型
 */
export type BaseStatusType = 'ENABLE' | 'DISABLE'

/**
 * @description 狀態 Label 對應表
 *
 * 統一定義所有狀態的顯示文字，確保整個應用程式的狀態顯示一致性
 */
export const STATUS_LABELS: Record<BaseStatusType, string> = {
  ENABLE: '啟用',
  DISABLE: '停用',
}

/**
 * @description 狀態選項陣列
 *
 * 用於表單元件 (下拉選單、單選框等) 的選項資料
 * 每個選項包含 value (狀態值) 和 label (顯示文字)
 */
export const STATUS_OPTIONS = [
  { value: 'ENABLE' as BaseStatusType, label: STATUS_LABELS.ENABLE },
  { value: 'DISABLE' as BaseStatusType, label: STATUS_LABELS.DISABLE },
]

/**
 * @description 狀態樣式對應表
 *
 * 用於 UI 元件的視覺樣式，例如狀態標籤、徽章等
 * 統一管理狀態的顏色主題，確保視覺一致性
 */
export const STATUS_STYLE_MAP: Record<BaseStatusType, string> = {
  ENABLE: 'bg-green-100/80 text-green-700 px-2 py-1 rounded-full text-xs font-medium',
  DISABLE: 'bg-gray-100/80 text-gray-600 px-2 py-1 rounded-full text-xs font-medium',
}

/**
 * @description 狀態基礎 CSS 類別對應表
 *
 * 提供更精簡的 CSS 類別，適用於需要自訂樣式的場景
 */
export const STATUS_BASE_CLASS_MAP: Record<BaseStatusType, string> = {
  ENABLE: 'bg-green-100/80 text-green-700',
  DISABLE: 'bg-gray-100/80 text-gray-600',
}
