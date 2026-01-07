import type { UserRoleType } from '@/types/userTypes'

// 取得角色列表
export type GetRoleListResponseType = {
  list: UserRoleType[]
  meta: {
    totalCount: number
    currentPageCount: number
    currentPage: number
    totalPage: number
  }
}
