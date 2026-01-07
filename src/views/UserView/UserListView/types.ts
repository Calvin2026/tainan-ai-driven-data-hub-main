/**
 * UserListView 組件類型定義
 *
 * 這個文件包含 UserListView 的所有類型定義，包括：
 * - 使用者資料類型（使用 API Schema 定義）
 * - 密碼重設相關類型
 *
 * 使用範例：
 * ```typescript
 * import type { UserType } from '@/views/UserView/UserListView/types'
 *
 * const user: UserType = {
 *   id: 1,
 *   name: '張三',
 *   account: 'zhangsan',
 *   email: 'zhangsan@example.com',
 *   phone: '02-1234-5678',
 *   department: '資訊部',
 *   GroupList: [
 *     { id: 1, name: '管理員', description: '管理群組', status: 'enable' }
 *   ],
 *   role: 'admin',
 *   status: 'enable',
 *   note: '系統管理員',
 *   createdAt: new Date()
 * }
 * ```
 */
import type { GetUserListResponseType } from '@/apiService/apiSchema/userAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'

/**
 * 使用者資料類型（使用 API Schema 定義）
 */
export type UserType = GetUserListResponseType['list'][0]

/**
 * 使用者表格資料型別
 */
export type UserTableDataType = AIDatasetTableDataType<UserType>

/**
 * 密碼重設表單類型
 */
export interface PasswordResetFormType {
  /**
   * 新密碼
   */
  password: string

  /**
   * 確認密碼
   */
  confirmPassword: string
}

/**
 * 密碼重設資料類型
 */
export interface PasswordResetDataType {
  /**
   * 要重設密碼的使用者 ID
   */
  userId: number

  /**
   * 新密碼
   */
  password: string
}
