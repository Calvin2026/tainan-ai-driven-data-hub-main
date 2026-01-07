<script setup lang="ts">
/**
 * @description 資料集管理主頁面
 *
 * 功能包含：
 * - 資料集路由容器
 * - 子路由渲染 (列表、編輯、詳情等頁面)
 * - 導航狀態管理
 */
defineOptions({
  name: 'DatasetView',
})
</script>
<template>
  <router-view></router-view>
</template>
