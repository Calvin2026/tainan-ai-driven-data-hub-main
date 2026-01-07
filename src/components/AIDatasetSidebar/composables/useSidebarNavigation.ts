import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import type { AIDatasetSidebarNavItemsType } from '@/components/AIDatasetSidebar/types'
import { filterSidebarRoutes, isActiveRoute } from '@/components/AIDatasetSidebar/utils'
import { useAuthStore } from '@/stores/authStore'

/**
 * 側邊欄導航管理 composable
 *
 * 提供動態導航項目生成和路由導航功能
 * 從 router 配置中自動生成導航項目
 *
 * @returns 導航相關的屬性和方法
 */
export const useSidebarNavigation = () => {
  const router = useRouter()
  const route = useRoute()
  const authStore = useAuthStore()

  /**
   * 從路由配置動態生成導航項目
   * 根據用戶權限過濾可顯示的導航項目
   */
  const navItems = computed<AIDatasetSidebarNavItemsType>(() => {
    return filterSidebarRoutes(router.getRoutes(), authStore.permissions)
  })

  /**
   * 導航到指定路由
   *
   * @param routeName - 目標路由名稱
   */
  const navigateToRoute = (routeName: string): void => {
    router.push({ name: routeName })
  }

  /**
   * 檢查指定路由是否為當前活躍路由
   *
   * @param routeName - 要檢查的路由名稱
   * @returns 是否為活躍路由
   */
  const checkActiveRoute = (routeName: string): boolean => {
    return isActiveRoute(routeName, route.name as string | undefined)
  }

  return {
    navItems,
    navigateToRoute,
    checkActiveRoute,
  }
}
