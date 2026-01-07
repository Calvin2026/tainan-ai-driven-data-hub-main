<script setup lang="ts">
/**
 * @description 全域鍵值管理主頁面
 *
 * 功能包含：
 * - 全域鍵值管理路由容器
 * - 子路由渲染 (鍵值列表、鍵值編輯頁面)
 * - 鍵值配置管理導航
 */
defineOptions({
  name: 'GlobalKeyView',
})
</script>
<template>
  <router-view></router-view>
</template>
