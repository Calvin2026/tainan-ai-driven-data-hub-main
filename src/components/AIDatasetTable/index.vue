<script setup lang="ts" generic="T extends Record<string, unknown>">
/**
 * @description 通用表格組件
 *
 * 功能包含：
 * - 靈活的欄位配置系統
 * - 支援泛型資料類型
 * - 行點擊事件處理
 * - 操作欄位插槽支援
 * - 一致的 Glassmorphism 視覺風格
 * - 響應式設計與無障礙支援
 *
 * @props columns - 欄位配置陣列，定義表格顯示欄位
 * @props data - 表格資料陣列，支援泛型類型
 * @props clickable - 是否啟用行點擊事件，預設 false
 *
 * @emits row-click - 行點擊事件，參數為 (item, index)
 *
 * @slots
 * - action-[key] - 操作欄位插槽，[key] 為欄位配置中的 key
 * - 可在操作欄位中自定義按鈕或其他內容
 *
 * 使用範例：
 * ```vue
 * <AIDatasetTable
 *   :columns="columns"
 *   :data="tableData"
 *   clickable
 *   @row-click="handleRowClick"
 * >
 *   <template #action-operations="{ item, index }">
 *     <AIDatasetButton @click="editItem(item)">編輯</AIDatasetButton>
 *     <AIDatasetButton @click="deleteItem(index)">刪除</AIDatasetButton>
 *   </template>
 * </AIDatasetTable>
 * ```
 */
import { useTableStyles } from '@/components/AIDatasetTable/composables/useTableStyles'
import type {
  AIDatasetTableEmitTypes,
  AIDatasetTablePropTypes,
} from '@/components/AIDatasetTable/types'
import { TABLE_TEXT_SIZES } from '@/constants/typographyConstants'

defineOptions({
  name: 'AIDatasetTable',
})

const props = withDefaults(defineProps<AIDatasetTablePropTypes<T>>(), {
  clickable: false,
})

const emit = defineEmits<AIDatasetTableEmitTypes<T>>()

const {
  tableContainerClasses,
  tableClasses,
  tableHeaderClasses,
  tableRowClasses,
  tableCellClasses,
  getAlignClasses,
} = useTableStyles({
  clickable: props.clickable,
})

// 響應式字級類別
const headerTextClass = TABLE_TEXT_SIZES.header
const bodyTextClass = TABLE_TEXT_SIZES.body

const handleRowClick = (item: T, index: number): void => {
  if (props.clickable) {
    emit('row-click', item, index)
  }
}

const handleActionClick = (event: Event): void => {
  event.stopPropagation()
}

const getCellValue = (item: T, key: string): unknown => {
  return (item as Record<string, unknown>)[key]
}
</script>

<template>
  <div :class="tableContainerClasses">
    <table :class="tableClasses">
      <!-- 表格頭部 -->
      <thead :class="tableHeaderClasses">
        <tr class="border-b border-slate-200/50">
          <th
            v-for="column in columns"
            :key="column.key"
            :class="[
              ...tableCellClasses,
              ...getAlignClasses(column.align),
              'text-slate-700 font-semibold',
              headerTextClass,
            ]"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>

      <!-- 表格內容 -->
      <tbody>
        <tr
          v-for="(item, index) in data"
          :key="index"
          :class="tableRowClasses"
          @click="handleRowClick(item, index)"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            :class="[
              ...tableCellClasses,
              ...getAlignClasses(column.align),
              { 'text-slate-600': !column.isAction },
              bodyTextClass,
            ]"
            @click="column.isAction ? handleActionClick($event) : undefined"
          >
            <!-- 操作欄位插槽 -->
            <template v-if="column.isAction">
              <slot :name="`action-${column.key}`" :item="item" :index="index" />
            </template>

            <!-- 一般資料欄位 -->
            <template v-else>
              <!-- 自訂欄位插槽 -->
              <slot
                :name="`cell-${column.key}`"
                :item="item"
                :index="index"
                :value="getCellValue(item, column.key)"
              >
                <!-- 預設顯示 -->
                {{ getCellValue(item, column.key) }}
              </slot>
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
