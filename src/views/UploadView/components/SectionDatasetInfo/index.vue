<script setup lang="ts">
/**
 * @description 資訊顯示區塊組件
 *
 * 顯示 Dataset 的基本資訊，包含：
 * - Dataset 名稱與簡短描述
 * - 解析方式說明
 * - 支援的檔案類型與大小限制
 * - 附加日期設定與備註
 * - 使用卡片式佈局展示各項資訊
 *
 * @props datasetInfo - Dataset 基本資訊物件
 */
import type { SectionDatasetInfoPropTypes } from '@/views/UploadView/components/SectionDatasetInfo/types'

defineOptions({
  name: 'SectionDatasetInfo',
})

defineProps<SectionDatasetInfoPropTypes>()
</script>

<template>
  <div
    class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8 space-y-6"
  >
    <!-- 標題 -->
    <div class="border-b border-slate-200/50 pb-4">
      <h2 class="text-xl font-semibold text-slate-700">資料集資訊</h2>
    </div>

    <!-- 資訊項目 -->
    <div class="space-y-4">
      <!-- Dataset 名稱 -->
      <div class="space-y-2">
        <h3 class="text-sm font-medium text-slate-600">Dataset 名稱</h3>
        <p class="text-slate-600 bg-slate-50/60 rounded-2xl px-4 py-3">
          {{ datasetInfo.name }}
        </p>
      </div>

      <!-- 簡短描述 -->
      <div class="space-y-2">
        <h3 class="text-sm font-medium text-slate-600">簡短描述</h3>
        <p class="text-slate-600 bg-slate-50/60 rounded-2xl px-4 py-3">
          {{ datasetInfo.description }}
        </p>
      </div>

      <!-- 解析方式 -->
      <div class="space-y-2">
        <h3 class="text-sm font-medium text-slate-600">解析方式</h3>
        <p class="text-slate-600 bg-slate-50/60 rounded-2xl px-4 py-3 leading-relaxed">
          {{ datasetInfo.parsingMethod }}
        </p>
      </div>

      <!-- 檔案資訊 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- 最大檔案大小 -->
        <div class="space-y-2">
          <h3 class="text-sm font-medium text-slate-600">最大檔案大小</h3>
          <p class="text-slate-600 bg-slate-50/60 rounded-2xl px-4 py-3">
            {{ datasetInfo.fileSizeMbLimit }} MB
          </p>
        </div>

        <!-- 附加日期 -->
        <div class="space-y-2">
          <h3 class="text-sm font-medium text-slate-600">附加日期</h3>
          <p class="text-slate-600 bg-slate-50/60 rounded-2xl px-4 py-3">
            {{ datasetInfo.isAppendDate ? '是' : '否' }}
          </p>
        </div>
      </div>

      <!-- 備註 -->
      <div class="space-y-2">
        <h3 class="text-sm font-medium text-slate-600">備註</h3>
        <p class="text-slate-600 bg-slate-50/60 rounded-2xl px-4 py-3">
          {{ datasetInfo.note || '無' }}
        </p>
      </div>
    </div>
  </div>
</template>
