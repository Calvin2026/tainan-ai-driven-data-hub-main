import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import * as confirmDialogModule from '@/composables/useConfirmDialog'
import { useAuthStore } from '@/stores/authStore'
import { STORAGE_KEYS, getStorageItem } from '@/utils/storageUtils'

import {
  createExactlyExpiredToken,
  createMockToken,
  createMockUser,
  createNearExpiryToken,
  setupAuthenticatedStore,
  setupExpiredTokenStore,
  setupUnauthenticatedStore,
} from './helpers'

// Mock useConfirmDialog
vi.mock('@/composables/useConfirmDialog', () => ({
  useConfirmDialog: vi.fn(),
}))

describe('authStore', () => {
  let mockShowConfirm: ReturnType<typeof vi.fn>
  let mockLocationHref: string

  beforeEach(() => {
    // Clear
    localStorage.clear()
    vi.restoreAllMocks()

    // Initialize Pinia
    setActivePinia(createPinia())

    // Mock useConfirmDialog - 只 mock 測試需要的 showConfirm
    mockShowConfirm = vi.fn()
    vi.mocked(confirmDialogModule.useConfirmDialog).mockReturnValue({
      showConfirm: mockShowConfirm,
    } as Pick<ReturnType<typeof confirmDialogModule.useConfirmDialog>, 'showConfirm'> as ReturnType<
      typeof confirmDialogModule.useConfirmDialog
    >)

    // Mock window.location.href
    mockLocationHref = ''
    vi.stubGlobal('location', {
      get href() {
        return mockLocationHref
      },
      set href(value: string) {
        mockLocationHref = value
      },
    })
  })

  describe('Token 管理', () => {
    it('setToken 應該設置 token 並同步到 localStorage', () => {
      const store = useAuthStore()
      const mockToken = createMockToken()

      store.setToken(mockToken)

      expect(store.token).toEqual(mockToken)
      expect(getStorageItem(STORAGE_KEYS.AUTH_TOKEN)).toEqual(mockToken)
    })

    it('initAuth 應該從 localStorage 載入已存在的 token', () => {
      const mockToken = createMockToken({ token: 'saved-token' })
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, JSON.stringify(mockToken))

      const store = useAuthStore()
      store.initAuth()

      expect(store.token).toEqual(mockToken)
    })

    it('initAuth 當 localStorage 無 token 時應該保持 null', () => {
      const store = useAuthStore()
      store.initAuth()

      expect(store.token).toBeNull()
    })

    it('isTokenExpired 當 token 未過期時應該返回 false', () => {
      const store = setupAuthenticatedStore()

      expect(store.isTokenExpired()).toBe(false)
    })

    it('isTokenExpired 當 token 已過期時應該返回 true', () => {
      const store = setupExpiredTokenStore()

      expect(store.isTokenExpired()).toBe(true)
    })

    it('isTokenExpired 當無 token 時應該返回 true', () => {
      const store = setupUnauthenticatedStore()

      expect(store.isTokenExpired()).toBe(true)
    })

    it('isTokenNearExpiry 當 token 即將過期時應該返回 true', () => {
      const store = useAuthStore()
      const mockToken = createNearExpiryToken(4)

      store.setToken(mockToken)

      expect(store.isTokenNearExpiry(5)).toBe(true) // 檢查5分鐘內
    })

    it('isTokenNearExpiry 當 token 距離過期還很久時應該返回 false', () => {
      const store = useAuthStore()
      const mockToken = createMockToken()

      store.setToken(mockToken)

      expect(store.isTokenNearExpiry(5)).toBe(false) // 檢查5分鐘內
    })

    it('isTokenNearExpiry 當無 token 時應該返回 false', () => {
      const store = setupUnauthenticatedStore()

      expect(store.isTokenNearExpiry(5)).toBe(false)
    })

    it('isTokenExpired 當 token 正好在過期時間點時應該返回 true', () => {
      const store = useAuthStore()
      const mockToken = createExactlyExpiredToken()

      store.setToken(mockToken)

      expect(store.isTokenExpired()).toBe(true)
    })
  })

  describe('用戶資料管理', () => {
    it('setUser 應該設置用戶資料', () => {
      const store = useAuthStore()
      const mockUser = createMockUser()

      store.setUser(mockUser)

      expect(store.user).toEqual(mockUser)
    })
  })

  describe('權限管理', () => {
    it('setPermissions 應該設置權限列表', () => {
      const store = useAuthStore()
      const mockPermissions = ['USER__VIEW', 'USER__CREATE']

      store.setPermissions(mockPermissions)

      expect(store.permissions).toEqual(mockPermissions)
    })

    it('hasPermission 當用戶擁有指定權限時應該返回 true', () => {
      const store = useAuthStore()
      store.setPermissions(['USER__VIEW', 'USER__CREATE', 'DATASET__VIEW'])

      expect(store.hasPermission('USER__VIEW')).toBe(true)
      expect(store.hasPermission('USER__CREATE')).toBe(true)
    })

    it('hasPermission 當用戶沒有指定權限時應該返回 false', () => {
      const store = useAuthStore()
      store.setPermissions(['USER__VIEW'])

      expect(store.hasPermission('USER__DELETE')).toBe(false)
    })

    it('hasPermission 當權限未設置時應該返回 false', () => {
      const store = useAuthStore()

      expect(store.hasPermission('USER__VIEW')).toBe(false)
    })
  })

  describe('認證狀態', () => {
    it('isAuthenticated 當有有效 token 時應該返回 true', () => {
      const store = setupAuthenticatedStore()

      expect(store.isAuthenticated).toBe(true)
    })

    it('isAuthenticated 當 token 已過期時應該返回 false', () => {
      const store = setupExpiredTokenStore()

      expect(store.isAuthenticated).toBe(false)
    })

    it('isAuthenticated 當無 token 時應該返回 false', () => {
      const store = setupUnauthenticatedStore()

      expect(store.isAuthenticated).toBe(false)
    })
  })

  describe('登出功能', () => {
    it('logout 應該呼叫 showConfirm 顯示登出對話框', async () => {
      const store = useAuthStore()

      await store.logout()

      expect(mockShowConfirm).toHaveBeenCalledWith({
        type: 'warning',
        title: '確認登出',
        message: '您確定要登出嗎？',
        confirmText: '確認',
        cancelText: '取消',
        onConfirm: expect.any(Function),
      })
    })

    it('logout 點擊確認後應該清除認證狀態並跳轉到登入頁', async () => {
      const store = useAuthStore()
      const mockToken = createMockToken()
      const mockUser = createMockUser()

      // 設置認證狀態
      store.setToken(mockToken)
      store.setUser(mockUser)
      store.setPermissions(['USER__VIEW'])

      // 呼叫 logout
      await store.logout()

      // 取得 onConfirm 回調函數
      const showConfirmCall = mockShowConfirm.mock.calls[0][0]
      const onConfirm = showConfirmCall.onConfirm

      // 執行 onConfirm
      onConfirm()

      // 驗證認證狀態已清除
      expect(store.token).toBeNull()
      expect(store.user).toBeNull()
      expect(store.permissions).toBeNull()
      expect(store.isAuthenticated).toBe(false)
      expect(getStorageItem(STORAGE_KEYS.AUTH_TOKEN)).toBeNull()

      // 驗證跳轉到登入頁
      expect(mockLocationHref).toBe('/login')
    })

    it('logoutWithExpired 應該呼叫 showConfirm 顯示過期對話框', async () => {
      const store = useAuthStore()

      await store.logoutWithExpired()

      expect(mockShowConfirm).toHaveBeenCalledWith({
        type: 'warning',
        title: '登入已過期',
        message: '您的登入已過期，請重新登入',
        confirmText: '確認',
        onConfirm: expect.any(Function),
      })
    })

    it('logoutWithExpired 點擊確認後應該清除認證狀態並跳轉到登入頁', async () => {
      const store = useAuthStore()
      const mockToken = createMockToken()
      const mockUser = createMockUser()

      // 設置認證狀態
      store.setToken(mockToken)
      store.setUser(mockUser)
      store.setPermissions(['USER__VIEW'])

      // 呼叫 logoutWithExpired
      await store.logoutWithExpired()

      // 取得 onConfirm 回調函數
      const showConfirmCall = mockShowConfirm.mock.calls[0][0]
      const onConfirm = showConfirmCall.onConfirm

      // 執行 onConfirm
      onConfirm()

      // 驗證認證狀態已清除
      expect(store.token).toBeNull()
      expect(store.user).toBeNull()
      expect(store.permissions).toBeNull()
      expect(store.isAuthenticated).toBe(false)
      expect(getStorageItem(STORAGE_KEYS.AUTH_TOKEN)).toBeNull()

      // 驗證跳轉到登入頁
      expect(mockLocationHref).toBe('/login')
    })

    it('showExpiredDialog 應該呼叫 showConfirm 顯示過期對話框', async () => {
      const store = useAuthStore()

      await store.showExpiredDialog()

      expect(mockShowConfirm).toHaveBeenCalledWith({
        type: 'warning',
        title: '登入已過期',
        message: '您的登入已過期，請重新登入',
        confirmText: '確認',
        onConfirm: expect.any(Function),
      })
    })
  })

  describe('併發控制', () => {
    it('setRefreshPromise 和 getRefreshPromise 應該正確設置和取得 promise', async () => {
      const store = useAuthStore()
      const mockPromise = Promise.resolve()

      store.setRefreshPromise(mockPromise)

      const retrievedPromise = store.getRefreshPromise()
      expect(retrievedPromise).not.toBeNull()
      expect(retrievedPromise).toBeInstanceOf(Promise)
    })

    it('setRefreshPromise 應該可以設置為 null', () => {
      const store = useAuthStore()
      const mockPromise = Promise.resolve()

      store.setRefreshPromise(mockPromise)
      store.setRefreshPromise(null)

      expect(store.getRefreshPromise()).toBeNull()
    })
  })

  describe('整合測試', () => {
    it('完整認證流程: setToken → setUser → setPermissions → isAuthenticated', () => {
      const store = useAuthStore()
      const mockToken = createMockToken()
      const mockUser = createMockUser()
      const mockPermissions = ['USER__VIEW', 'DATASET__VIEW']

      store.setToken(mockToken)
      store.setUser(mockUser)
      store.setPermissions(mockPermissions)

      expect(store.isAuthenticated).toBe(true)
      expect(store.token).toEqual(mockToken)
      expect(store.user).toEqual(mockUser)
      expect(store.permissions).toEqual(mockPermissions)
      expect(store.hasPermission('USER__VIEW')).toBe(true)
    })

    it('完整登出流程: clearAuth → 所有狀態清空', () => {
      const store = useAuthStore()
      const mockToken = createMockToken()
      const mockUser = createMockUser()

      store.setToken(mockToken)
      store.setUser(mockUser)
      store.setPermissions(['USER__VIEW'])
      store.setRefreshPromise(Promise.resolve())

      store.clearAuth()

      expect(store.token).toBeNull()
      expect(store.user).toBeNull()
      expect(store.permissions).toBeNull()
      expect(store.getRefreshPromise()).toBeNull()
      expect(store.isAuthenticated).toBe(false)
      expect(getStorageItem(STORAGE_KEYS.AUTH_TOKEN)).toBeNull()
    })
  })
})
