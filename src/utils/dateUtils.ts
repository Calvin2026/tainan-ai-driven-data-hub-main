/**
 * 日期格式化工具函數
 *
 * 這個文件包含統一的日期格式化工具函數，用於：
 * - 統一日期時間顯示格式
 * - 提供各種日期格式化選項
 * - 確保整個專案的日期顯示一致性
 */

/**
 * 格式化建立時間 (包含日期和時間)
 * 用於列表頁面顯示完整的建立時間資訊
 * @param date 日期物件或日期字串
 * @returns 格式化後的日期時間字串 (例: 2024/01/15 上午10:30)，無效輸入返回 '-'
 */
export const formatCreatedAt = (date: Date | string): string => {
  // 驗證輸入
  if (!date) {
    return '-'
  }

  const dateObj = typeof date === 'string' ? new Date(date) : date

  // 檢查是否為有效的 Date 物件
  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    return '-'
  }

  return dateObj.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}
