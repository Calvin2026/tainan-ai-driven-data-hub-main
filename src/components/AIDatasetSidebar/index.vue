<script setup lang="ts">
/**
 * @description 動態側邊欄導航組件
 *
 * 功能包含：
 * - 從 router 配置動態生成導航項目
 * - 支援展開/收合功能並持久化至 localStorage
 * - 響應式設計支援不同螢幕尺寸
 * - 路由導航與活躍狀態檢測
 * - 符合 Glassmorphism 設計規範
 * - 登出功能
 *
 * 導航項目將自動從 router 中篩選 meta.layout === 'sidebar' 的路由
 * 並使用 meta.icon 和 meta.label 作為顯示內容
 */
import { watch } from 'vue'

import {
  ArrowRightStartOnRectangleIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
} from '@heroicons/vue/24/outline'

import { useSidebarNavigation } from '@/components/AIDatasetSidebar/composables/useSidebarNavigation'
import { useSidebarState } from '@/components/AIDatasetSidebar/composables/useSidebarState'
import { SIDEBAR_TRANSITION, SIDEBAR_WIDTH } from '@/components/AIDatasetSidebar/constants'
import type {
  AIDatasetSidebarEmitTypes,
  AIDatasetSidebarPropTypes,
} from '@/components/AIDatasetSidebar/types'
import { useAuthStore } from '@/stores/authStore'

defineOptions({
  name: 'AIDatasetSidebar',
})

defineProps<AIDatasetSidebarPropTypes>()

const emit = defineEmits<AIDatasetSidebarEmitTypes>()

const { showLabels, toggleLabels } = useSidebarState()
const { navItems, navigateToRoute, checkActiveRoute } = useSidebarNavigation()
const authStore = useAuthStore()

const handleToggleLabels = (): void => {
  toggleLabels()
}

const handleLogout = async (): Promise<void> => {
  await authStore.logout()
}

// Watch for showLabels changes and emit state change
watch(
  showLabels,
  (newValue) => {
    emit('state-change', newValue)
  },
  { immediate: true }, // Emit initial value
)
</script>

<template>
  <nav
    :class="[
      'fixed left-0 top-0 h-full bg-white/50 backdrop-blur-lg border-r border-white/40 shadow-xl shadow-black/5 transition-all',
      SIDEBAR_TRANSITION.DURATION,
      showLabels ? SIDEBAR_WIDTH.EXPANDED : SIDEBAR_WIDTH.COLLAPSED,
    ]"
  >
    <div class="flex flex-col h-full px-3 py-6 space-y-3">
      <!-- Toggle Button -->
      <div
        @click="handleToggleLabels"
        class="flex items-center transition-all duration-200 cursor-pointer hover:scale-110"
        :class="showLabels ? 'justify-start pl-2' : 'justify-center'"
      >
        <ChevronDoubleLeftIcon
          v-if="showLabels"
          class="w-4 h-4 text-slate-400 hover:text-slate-600"
        />
        <ChevronDoubleRightIcon v-else class="w-4 h-4 text-slate-400 hover:text-slate-600" />
      </div>

      <!-- Navigation Items -->
      <div
        v-for="(item, index) in navItems"
        :key="index"
        @click="navigateToRoute(item.routeName)"
        :class="[
          'bg-slate-100/80 backdrop-blur-sm border border-slate-200/60 rounded-xl shadow-lg shadow-black/10 flex items-center overflow-hidden transition-all duration-200 space-x-2 p-2 h-10 hover:bg-slate-300/80 hover:shadow-xl hover:scale-[1.02] cursor-pointer',
          showLabels ? 'w-full' : 'w-[34px]',
          checkActiveRoute(item.routeName) ? 'bg-blue-100/80 border-blue-200/60' : '',
        ]"
      >
        <component
          :is="item.icon"
          :class="[
            'w-4 h-4 flex-none',
            checkActiveRoute(item.routeName) ? 'text-blue-700' : 'text-slate-600',
          ]"
        />
        <span
          :class="[
            'text-xs w-[60px] flex-none',
            checkActiveRoute(item.routeName) ? 'text-blue-700' : 'text-slate-600',
          ]"
        >
          {{ item.label }}
        </span>
      </div>

      <!-- Logout Button -->
      <div class="flex-1 flex flex-col justify-end">
        <div
          @click="handleLogout"
          :class="[
            'bg-red-100/80 backdrop-blur-sm border border-red-200/60 rounded-xl shadow-lg shadow-black/10 flex items-center overflow-hidden transition-all duration-200 space-x-2 p-2 h-10 hover:bg-red-300/80 hover:shadow-xl hover:scale-[1.02] cursor-pointer',
            showLabels ? 'w-full' : 'w-[34px]',
          ]"
        >
          <ArrowRightStartOnRectangleIcon class="w-4 h-4 flex-none text-red-700" />
          <span class="text-xs w-[60px] flex-none text-red-700">登出</span>
        </div>
      </div>
    </div>
  </nav>
</template>
