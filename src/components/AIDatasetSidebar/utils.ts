import type { RouteRecordRaw } from 'vue-router'

import type { AIDatasetSidebarNavItemType } from '@/components/AIDatasetSidebar/types'

/**
 * 從路由配置中篩選出需要顯示在側邊欄的路由
 *
 * @param routes - Vue Router 路由配置陣列
 * @param userPermissions - 用戶擁有的權限列表
 * @returns 篩選後的導航項目陣列（使用 route name）
 */
export const filterSidebarRoutes = (
  routes: RouteRecordRaw[],
  userPermissions: string[] | null,
): AIDatasetSidebarNavItemType[] => {
  return routes
    .filter((route) => {
      // 基本條件：必須設定為在側邊欄顯示
      if (!route.meta?.showInSidebar || !route.meta?.icon || !route.meta?.label) {
        return false
      }

      // 權限檢查：如果路由需要特定權限，檢查用戶是否擁有
      if (route.meta.permission && typeof route.meta.permission === 'string') {
        if (!userPermissions || !userPermissions.includes(route.meta.permission)) {
          return false
        }
      }

      return true
    })
    .map((route) => ({
      icon: route.meta!.icon as AIDatasetSidebarNavItemType['icon'],
      label: route.meta!.label as AIDatasetSidebarNavItemType['label'],
      routeName: route.name as string,
    }))
}

/**
 * 檢查路由是否為當前活躍路由
 *
 * @param routeName - 路由名稱
 * @param currentName - 當前路由名稱
 * @returns 是否為活躍路由
 */
export const isActiveRoute = (routeName: string, currentName: string | undefined): boolean => {
  if (!currentName) return false
  // 精確匹配：當前路由名稱必須等於目標路由名稱
  return currentName === routeName
}
