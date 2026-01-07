import { ref } from 'vue'

/**
 * @description 拖拽功能 Composable
 *
 * 提供檔案拖拽上傳功能：
 * - 拖拽狀態管理
 * - 拖拽事件處理
 * - 檔案拖放處理
 *
 * @param handleFileSelect - 檔案選擇處理函數
 * @returns 拖拽相關的響應式變數與事件處理函數
 */
export const useDragAndDrop = (handleFileSelect: (file: File) => void) => {
  /**
   * isDragOver - 為了處理樣式變化
   */
  const isDragOver = ref(false)
  const fileInputRef = ref<HTMLInputElement | null>(null)

  /**
   * 處理檔案拖放事件
   * @param event - 拖放事件
   */
  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    isDragOver.value = false

    const files = event.dataTransfer?.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  /**
   * 處理拖拽經過事件
   * @param event - 拖拽事件
   */
  const handleDragOver = (event: DragEvent) => {
    event.preventDefault()
    isDragOver.value = true
  }

  /**
   * 處理拖拽離開事件
   */
  const handleDragLeave = () => {
    isDragOver.value = false
  }

  /**
   * 處理檔案輸入變化事件
   * @param event - 輸入變化事件
   */
  const handleFileInput = (event: Event) => {
    const target = event.target as HTMLInputElement
    const files = target.files

    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  /**
   * 觸發檔案輸入選擇
   */
  const triggerFileInput = () => {
    fileInputRef.value?.click()
  }

  return {
    isDragOver,
    fileInputRef,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleFileInput,
    triggerFileInput,
  }
}
