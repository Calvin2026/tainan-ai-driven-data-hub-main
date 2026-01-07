<script setup lang="ts">
/**
 * @description 檔案備註區塊組件
 *
 * 功能包含：
 * - 備註文字輸入
 * - v-model 雙向綁定
 * - 符合 Glassmorphism 設計風格
 * - 提供多行文字輸入
 *
 * @props modelValue - v-model 綁定的備註值
 * @emits update:modelValue - 更新備註值事件
 */
import { computed } from 'vue'

import AIDatasetTextarea from '@/components/AIDatasetTextarea/index.vue'
import type {
  SectionFileNoteEmitTypes,
  SectionFileNotePropTypes,
} from '@/views/UploadView/components/SectionFileNote/types'

defineOptions({
  name: 'SectionFileNote',
})

const props = withDefaults(defineProps<SectionFileNotePropTypes>(), {
  modelValue: '',
})

const emit = defineEmits<SectionFileNoteEmitTypes>()

const noteValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
})
</script>

<template>
  <div
    class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
  >
    <!-- 標題 -->
    <div class="border-b border-slate-200/50 pb-4 mb-6">
      <h2 class="text-xl font-semibold text-slate-700">檔案備註</h2>
    </div>

    <!-- 備註輸入 -->
    <div class="space-y-4">
      <AIDatasetTextarea
        v-model="noteValue"
        label="備註內容"
        placeholder="請輸入檔案備註資訊..."
        size="full"
        :rows="4"
      />
    </div>
  </div>
</template>
