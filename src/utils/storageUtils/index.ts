/**
 * @description 安全的本地存儲工具
 *
 * 提供安全、一致的本地存儲操作
 *
 * 功能包含：
 * - 安全的存儲和讀取
 * - 錯誤處理
 * - 型別支援
 */

export * from './constants'

/**
 * 安全地將資料存儲到 localStorage
 */
export const setStorageItem = <T>(key: string, value: T): boolean => {
  try {
    const serializedValue = JSON.stringify(value)
    localStorage.setItem(key, serializedValue)
    return true
  } catch (error) {
    console.error(`Failed to set storage item for key: ${key}`, error)
    return false
  }
}

/**
 * 安全地從 localStorage 讀取資料
 */
export const getStorageItem = <T>(key: string): T | null => {
  try {
    const item = localStorage.getItem(key)

    if (item === null) {
      return null
    }

    return JSON.parse(item) as T
  } catch (error) {
    console.error(`Failed to get storage item for key: ${key}`, error)
    return null
  }
}

/**
 * 安全地移除 localStorage 項目
 */
export const removeStorageItem = (key: string): boolean => {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Failed to remove storage item for key: ${key}`, error)
    return false
  }
}
