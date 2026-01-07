<script setup lang="ts">
/**
 * @description 使用者管理主頁面
 *
 * 功能包含：
 * - 使用者管理路由容器
 * - 子路由渲染 (使用者列表、使用者編輯頁面)
 * - 使用者權限管理導航
 */
defineOptions({
  name: 'UserView',
})
</script>
<template>
  <router-view></router-view>
</template>
