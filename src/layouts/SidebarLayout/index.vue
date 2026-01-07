<script setup lang="ts">
/**
 * @description 側邊欄版面元件
 *
 * 提供含有側邊欄導航的版面配置
 * 使用 AIDatasetSidebar 組件提供動態導航功能
 * 適用於需要側邊欄導航的後台管理頁面
 *
 * @slots default - 主要內容區域
 */
import { computed, ref } from 'vue'

import { SIDEBAR_TRANSITION } from '@/components/AIDatasetSidebar/constants'
import AIDatasetSidebar from '@/components/AIDatasetSidebar/index.vue'
import type { AIDatasetSidebarStateChangeEmitType } from '@/components/AIDatasetSidebar/types'

defineOptions({
  name: 'SidebarLayout',
})

const sidebarRef = ref<InstanceType<typeof AIDatasetSidebar>>()
const showLabels = ref(true) // 預設展開狀態

const handleSidebarStateChange = (newState: AIDatasetSidebarStateChangeEmitType): void => {
  showLabels.value = newState
}

const mainContentClass = computed(() => [
  'transition-all',
  SIDEBAR_TRANSITION.DURATION,
  showLabels.value ? 'ml-32' : 'ml-16',
])
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100">
    <AIDatasetSidebar ref="sidebarRef" @state-change="handleSidebarStateChange" />
    <main :class="mainContentClass">
      <slot />
    </main>
  </div>
</template>
