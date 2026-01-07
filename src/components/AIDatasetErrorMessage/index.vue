<script setup lang="ts">
/**
 * @description 通用錯誤訊息元件
 *
 * 功能包含：
 * - 統一錯誤訊息顯示樣式
 * - 條件式顯示錯誤訊息
 * - 可自定義間距
 * - 一致的色彩
 *
 * @props error - 錯誤訊息文字，當為空值時不顯示
 * @props spacing - 錯誤訊息與上方元件的間距，預設 'default'
 *   - small: mt-1 間距
 *   - default: mt-2 間距
 */
import { useStyles } from '@/components/AIDatasetErrorMessage/composables/useStyles'
import type { AIDatasetErrorMessagePropTypes } from '@/components/AIDatasetErrorMessage/types'

defineOptions({
  name: 'AIDatasetErrorMessage',
})

const props = withDefaults(defineProps<AIDatasetErrorMessagePropTypes>(), {
  error: null,
  spacing: 'default',
})

const { errorClasses } = useStyles({
  spacing: props.spacing,
})
</script>

<template>
  <p v-if="error" :class="errorClasses">
    {{ error }}
  </p>
</template>
