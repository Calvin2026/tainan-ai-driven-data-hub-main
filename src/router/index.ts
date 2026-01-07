import { createRouter, createWebHistory } from 'vue-router'

import {
  CogIcon,
  DocumentArrowUpIcon,
  FolderIcon,
  HomeIcon,
  KeyIcon,
  LockClosedIcon,
  UserGroupIcon,
} from '@heroicons/vue/24/outline'

import type { RouterMetaType } from '@/router/types'
import { useAuthStore } from '@/stores/authStore'

// 擴展 Vue Router 類型，讓 meta 屬性使用我們定義的類型
declare module 'vue-router' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface RouteMeta extends RouterMetaType {}
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: { name: 'dashboard' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView/index.vue'),
      meta: { layout: 'centered', needAuth: false },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/DashboardView/index.vue'),
      meta: {
        layout: 'sidebar',
        showInSidebar: true,
        icon: HomeIcon,
        label: '首頁',
        needAuth: true,
      },
    },
    {
      path: '/user',
      name: 'user',
      component: () => import('@/views/UserView/index.vue'),
      meta: {
        layout: 'sidebar',
        showInSidebar: true,
        icon: UserGroupIcon,
        label: '人員管理',
        needAuth: true,
        permission: 'USER__VIEW',
      },
      redirect: '/user/list',
      children: [
        {
          path: 'list',
          name: 'userList',
          component: () => import('@/views/UserView/UserListView/index.vue'),
          meta: { needAuth: true, permission: 'USER__VIEW' },
        },
        {
          path: 'create',
          name: 'userCreate',
          component: () => import('@/views/UserView/UserEditView/index.vue'),
          meta: { needAuth: true, permission: 'USER__CREATE' },
        },
        {
          path: 'edit/:id',
          name: 'userEdit',
          component: () => import('@/views/UserView/UserEditView/index.vue'),
          meta: { needAuth: true, permission: 'USER__UPDATE' },
        },
      ],
    },
    {
      path: '/dataset-group',
      name: 'datasetGroup',
      component: () => import('@/views/DatasetGroupView/index.vue'),
      meta: {
        layout: 'sidebar',
        showInSidebar: true,
        icon: LockClosedIcon,
        label: '上傳群組',
        needAuth: true,
        permission: 'DATASET__GROUP__VIEW',
      },
      redirect: '/dataset-group/list',
      children: [
        {
          path: 'list',
          name: 'datasetGroupList',
          component: () => import('@/views/DatasetGroupView/DatasetGroupListView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__GROUP__VIEW' },
        },
        {
          path: 'create',
          name: 'datasetGroupCreate',
          component: () => import('@/views/DatasetGroupView/DatasetGroupEditView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__GROUP__CREATE' },
        },
        {
          path: 'edit/:id',
          name: 'datasetGroupEdit',
          component: () => import('@/views/DatasetGroupView/DatasetGroupEditView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__GROUP__UPDATE' },
        },
      ],
    },
    {
      path: '/global-key',
      name: 'globalKey',
      component: () => import('@/views/GlobalKeyView/index.vue'),
      meta: {
        layout: 'sidebar',
        showInSidebar: true,
        icon: KeyIcon,
        label: '全域欄位',
        needAuth: true,
        permission: 'DATASET__KEY__VIEW',
      },
      redirect: '/global-key/list',
      children: [
        {
          path: 'list',
          name: 'globalKeyList',
          component: () => import('@/views/GlobalKeyView/GlobalKeyListView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__KEY__VIEW' },
        },
        {
          path: 'create',
          name: 'globalKeyCreate',
          component: () => import('@/views/GlobalKeyView/GlobalKeyEditView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__KEY__CREATE' },
        },
        {
          path: 'edit/:id',
          name: 'globalKeyEdit',
          component: () => import('@/views/GlobalKeyView/GlobalKeyEditView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__KEY__UPDATE' },
        },
      ],
    },
    {
      path: '/dataset',
      name: 'dataset',
      component: () => import('@/views/DatasetView/index.vue'),
      meta: {
        layout: 'sidebar',
        showInSidebar: true,
        icon: FolderIcon,
        label: '資料集',
        needAuth: true,
        permission: 'DATASET__VIEW',
      },
      redirect: '/dataset/list',
      children: [
        {
          path: 'list',
          name: 'datasetList',
          component: () => import('@/views/DatasetView/DatasetListView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__VIEW' },
        },
        {
          path: 'create',
          name: 'datasetCreate',
          component: () => import('@/views/DatasetView/DatasetEditView/index.vue'),
          meta: { needAuth: true, permission: 'DATASET__CREATE' },
        },
        {
          path: 'edit/:id',
          name: 'datasetEdit',
          component: () => import('@/views/DatasetView/DatasetEditView/index.vue'),
          meta: { needAuth: true },
          redirect: (to) => {
            const authStore = useAuthStore()

            // 檢查使用者權限，決定預設 tab
            // 有 DATASET__UPDATE 權限 -> base-info，否則一律 -> upload-records
            if (authStore.hasPermission('DATASET__UPDATE')) {
              return { name: 'datasetEditBaseInfo', params: { id: to.params.id } }
            }

            return { name: 'datasetEditUploadRecords', params: { id: to.params.id } }
          },
          children: [
            {
              path: 'base-info',
              name: 'datasetEditBaseInfo',
              component: () =>
                import('@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/index.vue'),
              meta: { needAuth: true, permission: 'DATASET__UPDATE' },
            },
            {
              path: 'key-list',
              name: 'datasetEditKeyList',
              component: () => import('@/views/DatasetView/DatasetEditView/tabs/TabKey/index.vue'),
              meta: { needAuth: true, permission: 'DATASET__KEY__VIEW' },
              redirect: (to) => ({ name: 'datasetKeyList', params: { id: to.params.id } }),
              children: [
                {
                  path: '',
                  name: 'datasetKeyList',
                  component: () =>
                    import('@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyList/index.vue'),
                  meta: { needAuth: true, permission: 'DATASET__KEY__VIEW' },
                },
                {
                  path: 'create',
                  name: 'datasetKeyCreate',
                  component: () =>
                    import('@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/index.vue'),
                  meta: { needAuth: true, permission: 'DATASET__KEY__CREATE' },
                },
                {
                  path: 'edit/:keyId',
                  name: 'datasetKeyEdit',
                  component: () =>
                    import('@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/index.vue'),
                  meta: { needAuth: true, permission: 'DATASET__KEY__UPDATE' },
                },
              ],
            },
            {
              path: 'upload-records',
              name: 'datasetEditUploadRecords',
              component: () =>
                import('@/views/DatasetView/DatasetEditView/tabs/TabUploadRecords/index.vue'),
              meta: { needAuth: true, permission: 'UPLOAD__HISTORY__VIEW' },
            },
            {
              path: 'upload-file',
              name: 'datasetEditUploadFile',
              component: () =>
                import('@/views/DatasetView/DatasetEditView/tabs/TabUploadFile/index.vue'),
              meta: { needAuth: true, permission: 'UPLOAD__ANALYSIS__CREATE' },
            },
          ],
        },
      ],
    },
    {
      path: '/upload/:datasetId',
      name: 'upload',
      meta: {
        layout: 'centered',
        showInSidebar: false,
        icon: CogIcon,
        label: '上傳檔案',
        needAuth: true,
        permission: 'UPLOAD__ANALYSIS__CREATE',
      },
      component: () => import('@/views/UploadView/index.vue'),
    },
    {
      path: '/upload-history',
      name: 'uploadHistory',
      meta: {
        layout: 'sidebar',
        showInSidebar: true,
        icon: DocumentArrowUpIcon,
        label: '上傳紀錄',
        needAuth: true,
        permission: 'UPLOAD__HISTORY__VIEW',
      },
      component: () => import('@/views/UploadHistoryView/index.vue'),
    },
    {
      path: '/unauthorized',
      name: 'unauthorized',
      component: () => import('@/views/ErrorPageUnauthorizedView/index.vue'),
      meta: { layout: 'centered', needAuth: false },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: () => import('@/views/ErrorPageNotFoundView/index.vue'),
      meta: { layout: 'centered', needAuth: false },
    },
  ],
})

// 路由守衛 - 權限檢查
router.beforeEach(async (to, _from, next) => {
  const authStore = useAuthStore()

  // 如果已登入且訪問登入頁面，重導向到首頁
  if (to.name === 'login' && authStore.isAuthenticated) {
    next({ name: 'dashboard' })
    return
  }

  // 檢查路由是否需要認證
  if (to.meta.needAuth) {
    // 檢查是否有有效的 token
    if (!authStore.isAuthenticated) {
      sessionStorage.setItem('redirectAfterLogin', to.fullPath)
      next('/login')
      return
    }

    // 只在沒有 user profile 時才呼叫 API，避免重複請求
    if (!authStore.user) {
      const profileSuccess = await fetchUserProfile(authStore)
      if (!profileSuccess) {
        next('/login')
        return
      }
    }

    // 只在沒有 permissions 或 role 時才呼叫 API，避免重複請求
    if (!authStore.permissions || authStore.role === null) {
      const permissionsSuccess = await fetchPermissions(authStore)
      if (!permissionsSuccess) {
        next('/login')
        return
      }
    }

    // 檢查路由是否需要特定權限
    if (to.meta.permission) {
      const hasPermission = authStore.hasPermission(to.meta.permission)
      if (!hasPermission) {
        next('/unauthorized')
        return
      }
    }

    next()
  } else {
    // 不需要認證的路由，直接進入
    next()
  }
})

/**
 * 取得用戶 Profile 資訊
 */
const fetchUserProfile = async (authStore: ReturnType<typeof useAuthStore>): Promise<boolean> => {
  try {
    const { getProfileAPI } = await import('@/apiService/apis/authAPI.ts')
    const response = await getProfileAPI()
    authStore.setUser(response.response)
    return true
  } catch {
    // token 無效或 API 失敗，清除認證並跳轉登入
    authStore.clearAuth()
    return false
  }
}

/**
 * 取得用戶 Permissions 資訊
 */
const fetchPermissions = async (authStore: ReturnType<typeof useAuthStore>): Promise<boolean> => {
  try {
    const { getRoleAndPermissionAPI } = await import('@/apiService/apis/authAPI.ts')
    const { response } = await getRoleAndPermissionAPI()

    const role = response.role?.id ?? null
    const permissions = (response.permissions || []).map((p) => p.name)

    if (role === null) {
      throw new Error('Role not found in API response')
    }

    authStore.setRole(role)
    authStore.setPermissions(permissions)
    return true
  } catch (error) {
    // API 失敗，清除認證並跳轉登入
    console.error('Failed to fetch permissions:', error)
    authStore.clearAuth()
    return false
  }
}

export default router
