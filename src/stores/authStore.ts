/**
 * @description  統一管理認證狀態、token 管理、當前用戶 profile
 *
 * 功能包含：
 * - Token 管理與自動刷新
 * - 用戶登入/登出邏輯
 * - 用戶 Profile 管理
 * - 併發請求處理
 * - Token 過期檢查
 */
import { computed, ref } from 'vue'

import { defineStore } from 'pinia'

import type {
  GetProfileAPIResponseType,
  LoginAPIResponseType,
  PermissionNameType,
} from '@/apiService/apiSchema/authAPISchema'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import {
  STORAGE_KEYS,
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from '@/utils/storageUtils'

// 型別定義
type UserProfileType = GetProfileAPIResponseType
type TokenType = LoginAPIResponseType

interface AuthStateType {
  token: TokenType | null
  user: UserProfileType | null
  role: number | null
  permissions: string[] | null
  refreshPromise: Promise<void> | null
}

/**
 * 認證 Store
 */
export const useAuthStore = defineStore('auth', () => {
  const { showConfirm } = useConfirmDialog()

  // State
  const state = ref<AuthStateType>({
    token: null,
    user: null,
    role: null,
    permissions: null,
    refreshPromise: null,
  })

  // Computed
  const isAuthenticated = computed(() => {
    return !!state.value.token && !isTokenExpired()
  })

  // Actions

  /**
   * 設置 token（純狀態操作）
   */
  const setToken = (token: TokenType): void => {
    state.value.token = token
    setStorageItem(STORAGE_KEYS.AUTH_TOKEN, token)
  }

  /**
   * 設置用戶資料（純狀態操作）
   */
  const setUser = (user: UserProfileType): void => {
    state.value.user = user
  }

  /**
   * 設置用戶角色（純狀態操作）
   */
  const setRole = (role: number): void => {
    state.value.role = role
  }

  /**
   * 設置用戶權限（純狀態操作）
   */
  const setPermissions = (permissions: string[]): void => {
    state.value.permissions = permissions
  }

  /**
   * 檢查用戶是否擁有特定權限
   */
  const hasPermission = (permission: PermissionNameType): boolean => {
    if (!state.value.permissions) return false
    return state.value.permissions.includes(permission)
  }

  /**
   * 檢查用戶是否擁有特定角色
   */
  const hasRole = (roleId: number): boolean => {
    return state.value.role === roleId
  }

  /**
   * 清除認證資料
   */
  const clearAuth = (): void => {
    state.value.token = null
    state.value.user = null
    state.value.role = null
    state.value.permissions = null
    state.value.refreshPromise = null
    removeStorageItem(STORAGE_KEYS.AUTH_TOKEN)
  }

  /**
   * 主動登出（使用者點擊登出按鈕）
   */
  const logout = async (): Promise<void> => {
    await showLogoutDialog()
  }

  /**
   * Token 過期時的登出（401錯誤時自動調用）
   */
  const logoutWithExpired = async (): Promise<void> => {
    await showExpiredDialog()
  }

  /**
   * 顯示登出確認對話框
   */
  const showLogoutDialog = async (): Promise<void> => {
    showConfirm({
      type: 'warning',
      title: '確認登出',
      message: '您確定要登出嗎？',
      confirmText: '確認',
      cancelText: '取消',
      onConfirm: () => {
        clearAuth()
        // 使用 location 進行跳轉，避免 router 依賴問題
        window.location.href = '/login'
      },
    })
  }

  /**
   * 顯示登入過期對話框
   */
  const showExpiredDialog = async (): Promise<void> => {
    showConfirm({
      type: 'warning',
      title: '登入已過期',
      message: '您的登入已過期，請重新登入',
      confirmText: '確認',
      onConfirm: () => {
        clearAuth()
        // 使用 location 進行跳轉，避免 router 依賴問題
        window.location.href = '/login'
      },
    })
  }

  /**
   * 設置 refresh promise（併發控制）
   */
  const setRefreshPromise = (promise: Promise<void> | null): void => {
    state.value.refreshPromise = promise
  }

  /**
   * 取得當前 refresh promise
   */
  const getRefreshPromise = (): Promise<void> | null => {
    return state.value.refreshPromise
  }

  /**
   * 應用初始化時載入 token
   */
  const initAuth = (): void => {
    const savedToken = getStorageItem<TokenType>(STORAGE_KEYS.AUTH_TOKEN)

    if (savedToken) {
      // 延遲驗證策略：不立即驗證，等待需要時才驗證
      state.value.token = savedToken
    }
  }

  /**
   * 檢查 token 是否過期
   */
  const isTokenExpired = (): boolean => {
    if (!state.value.token) return true

    const currentTime = Math.floor(Date.now() / 1000)
    return currentTime >= state.value.token.exp
  }

  /**
   * 檢查 token 是否即將過期
   */
  const isTokenNearExpiry = (minutes: number = 5): boolean => {
    if (!state.value.token) return false

    const currentTime = Math.floor(Date.now() / 1000)
    const expiryBuffer = minutes * 60 // 轉換為秒

    return currentTime + expiryBuffer >= state.value.token.exp
  }

  return {
    // State
    token: computed(() => state.value.token),
    user: computed(() => state.value.user),
    role: computed(() => state.value.role),
    permissions: computed(() => state.value.permissions),
    isAuthenticated,

    // Actions
    setToken,
    setUser,
    setRole,
    setPermissions,
    hasPermission,
    hasRole,
    logout,
    logoutWithExpired,
    clearAuth,
    setRefreshPromise,
    getRefreshPromise,
    initAuth,
    isTokenExpired,
    isTokenNearExpiry,
    showExpiredDialog,
  }
})
