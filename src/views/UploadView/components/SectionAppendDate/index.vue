<script setup lang="ts">
/**
 * @description 附加日期設定區塊組件
 *
 * 功能包含：
 * - 日期輸入與選擇
 * - v-model 雙向綁定
 * - 符合 Glassmorphism 設計風格
 * - 當資料集需要附加日期時顯示
 *
 * @props modelValue - v-model 綁定的日期值 (YYYY-MM-DD 格式)
 * @props error - 錯誤訊息文字
 * @emits update:modelValue - 更新日期值事件
 * @emits blur - 失焦事件
 */
import { computed } from 'vue'

import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import type {
  SectionAppendDateEmitTypes,
  SectionAppendDatePropTypes,
} from '@/views/UploadView/components/SectionAppendDate/types'

defineOptions({
  name: 'SectionAppendDate',
})

const props = withDefaults(defineProps<SectionAppendDatePropTypes>(), {
  modelValue: '',
  error: '',
})

const emit = defineEmits<SectionAppendDateEmitTypes>()

const dateValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
})

const handleDateBlur = (event: FocusEvent) => {
  emit('blur', event)
}
</script>

<template>
  <div
    class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
  >
    <!-- 標題 -->
    <div class="border-b border-slate-200/50 pb-4 mb-6">
      <h2 class="text-xl font-semibold text-slate-700">附加日期設定</h2>
    </div>

    <!-- 日期選擇 -->
    <div class="space-y-4">
      <AIDatasetInput
        v-model="dateValue"
        type="date"
        label="選擇日期"
        :error="error"
        size="full"
        required
        @blur="handleDateBlur"
      />
      <p class="text-sm text-slate-500">日期代表資料更新時間</p>
    </div>
  </div>
</template>
