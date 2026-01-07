<script setup lang="ts">
/**
 * @description 置中版面元件
 *
 * 提供全螢幕漸層背景與置中容器的版面配置
 * 適用於登入頁面等需要置中顯示的頁面
 *
 * @slots default - 頁面內容
 */

// defineOptions -> name
defineOptions({
  name: 'CenteredLayout',
})
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <slot />
  </div>
</template>
