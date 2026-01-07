/**
 * @description 使用者角色常數定義
 *
 * 提供系統預設角色，主要用於預設值和後備機制。
 * 建議使用 roleApis.getRoleListAPI() 取得動態角色資料。
 */
import type { UserRoleType } from '@/types/userTypes'

/**
 * 系統預設角色常數
 * - ADMIN: 管理者角色 (id: 1)
 * - USER: 一般使用者角色 (id: 2)
 */
export const USER_ROLES = {
  ADMIN: { id: 1, name: '管理者' } as UserRoleType,
  USER: { id: 2, name: '使用者' } as UserRoleType,
} as const
