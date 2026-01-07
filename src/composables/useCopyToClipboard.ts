/**
 * @description 複製到剪貼簿功能的 Composable
 *
 * 提供文字複製到剪貼簿的功能，並整合 Toast 通知
 *
 * 功能包含：
 * - 使用 Clipboard API 複製文字
 * - 自動顯示成功/失敗的 Toast 通知
 * - 錯誤處理與降級方案
 *
 * 使用範例：
 * ```typescript
 * const { copyToClipboard } = useCopyToClipboard()
 *
 * // 複製文字
 * await copyToClipboard('要複製的文字')
 * ```
 */
import { useToast } from '@/composables/useToast'

export function useCopyToClipboard() {
  const { showSuccess, showError } = useToast()

  /**
   * 複製文字到剪貼簿
   *
   * @param text 要複製的文字內容
   * @param successMessage 複製成功時顯示的訊息（可選）
   * @returns Promise<boolean> 是否複製成功
   */
  const copyToClipboard = async (
    text: string,
    successMessage: string = '已複製到剪貼簿',
  ): Promise<boolean> => {
    try {
      // 檢查瀏覽器是否支援 Clipboard API
      if (!navigator.clipboard) {
        throw new Error('瀏覽器不支援 Clipboard API')
      }

      await navigator.clipboard.writeText(text)
      showSuccess(successMessage)
      return true
    } catch (err) {
      console.error('複製到剪貼簿失敗:', err)
      showError('複製失敗，請手動複製')
      return false
    }
  }

  return {
    copyToClipboard,
  }
}
