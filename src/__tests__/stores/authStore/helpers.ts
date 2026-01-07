/**
 * authStore 測試用的 Helper 函數
 *
 * 提供建立 mock 物件和 store setup 的工具函數，減少測試中的重複程式碼
 */
import type {
  GetProfileAPIResponseType,
  LoginAPIResponseType,
} from '@/apiService/apiSchema/authAPISchema'
import { useAuthStore } from '@/stores/authStore'

/**
 * 建立有效的 mock token
 *
 * @param overrides - 可選的覆蓋屬性
 * @returns 有效的 LoginAPIResponseType（預設1小時後過期）
 *
 * @example
 * const token = createMockToken()
 * const customToken = createMockToken({ token: 'custom-token', exp: now + 7200 })
 */
export const createMockToken = (
  overrides?: Partial<LoginAPIResponseType>,
): LoginAPIResponseType => {
  const now = Math.floor(Date.now() / 1000)
  return {
    token: 'test-token',
    iat: now,
    exp: now + 3600, // 預設1小時後過期
    ...overrides,
  }
}

/**
 * 建立已過期的 mock token
 *
 * @returns 已過期的 LoginAPIResponseType（1小時前過期）
 *
 * @example
 * const expiredToken = createExpiredToken()
 */
export const createExpiredToken = (): LoginAPIResponseType => {
  const now = Math.floor(Date.now() / 1000)
  return createMockToken({
    iat: now - 7200, // 2小時前簽發
    exp: now - 3600, // 1小時前過期
  })
}

/**
 * 建立即將過期的 mock token
 *
 * @param minutesToExpiry - 距離過期的分鐘數（預設4分鐘）
 * @returns 即將過期的 LoginAPIResponseType
 *
 * @example
 * const nearExpiryToken = createNearExpiryToken() // 4分鐘後過期
 * const customNearExpiryToken = createNearExpiryToken(10) // 10分鐘後過期
 */
export const createNearExpiryToken = (minutesToExpiry: number = 4): LoginAPIResponseType => {
  const now = Math.floor(Date.now() / 1000)
  return createMockToken({
    iat: now,
    exp: now + minutesToExpiry * 60, // 指定分鐘後過期
  })
}

/**
 * 建立正好在過期時間點的 mock token
 *
 * @returns 正好在過期時間點的 LoginAPIResponseType（currentTime === exp）
 *
 * @example
 * const token = createExactlyExpiredToken()
 * // token.exp === Math.floor(Date.now() / 1000)
 */
export const createExactlyExpiredToken = (): LoginAPIResponseType => {
  const now = Math.floor(Date.now() / 1000)
  return createMockToken({
    iat: now - 3600, // 1小時前簽發
    exp: now, // 正好現在過期
  })
}

/**
 * 建立 mock 用戶資料
 *
 * @param overrides - 可選的覆蓋屬性
 * @returns GetProfileAPIResponseType
 *
 * @example
 * const user = createMockUser()
 * const customUser = createMockUser({ name: 'John Doe', email: 'john@example.com' })
 */
export const createMockUser = (
  overrides?: Partial<GetProfileAPIResponseType>,
): GetProfileAPIResponseType => {
  return {
    id: 1,
    name: 'Test User',
    email: 'test@example.com',
    phone: '0912345678',
    department: 'Test Department',
    note: 'Test Note',
    status: 'ENABLE',
    createdAt: new Date(),
    updatedAt: new Date(),
    userAccount: {
      id: 1,
      account: 'testuser',
      lastLoginAt: new Date().toISOString(),
    },
    datasetGroupList: [],
    ...overrides,
  }
}

/**
 * 建立已認證狀態的 store (有效 token)
 *
 * @returns 已設置有效 token 的 authStore 實例
 *
 * @example
 * const store = setupAuthenticatedStore()
 * expect(store.isAuthenticated).toBe(true)
 */
export const setupAuthenticatedStore = (): ReturnType<typeof useAuthStore> => {
  const store = useAuthStore()
  store.setToken(createMockToken())
  return store
}

/**
 * 建立未認證狀態的 store (無 token)
 *
 * @returns 未設置 token 的 authStore 實例
 *
 * @example
 * const store = setupUnauthenticatedStore()
 * expect(store.isAuthenticated).toBe(false)
 */
export const setupUnauthenticatedStore = (): ReturnType<typeof useAuthStore> => {
  return useAuthStore()
}

/**
 * 建立 token 已過期的 store
 *
 * @returns 已設置過期 token 的 authStore 實例
 *
 * @example
 * const store = setupExpiredTokenStore()
 * expect(store.isTokenExpired()).toBe(true)
 */
export const setupExpiredTokenStore = (): ReturnType<typeof useAuthStore> => {
  const store = useAuthStore()
  store.setToken(createExpiredToken())
  return store
}
