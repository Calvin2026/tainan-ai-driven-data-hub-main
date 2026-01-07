/**
 * @description AIDatasetTable 樣式管理 composable
 *
 * 功能包含：
 * - 表格容器樣式計算
 * - 表格頭部樣式計算
 * - 表格行樣式計算
 * - 欄位對齊樣式計算
 *
 * @param params 樣式計算參數
 * @returns 計算後的樣式類別
 */
import { type ComputedRef, computed } from 'vue'

import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/**
 * useTableStyles 參數類型
 */
export interface UseTableStylesParamsType {
  /**
   * 是否啟用行點擊
   */
  clickable: boolean
}

/**
 * useTableStyles 返回類型
 */
export interface UseTableStylesReturnType {
  /**
   * 表格容器樣式類別
   */
  tableContainerClasses: ComputedRef<string[]>

  /**
   * 表格樣式類別
   */
  tableClasses: ComputedRef<string[]>

  /**
   * 表格頭部樣式類別
   */
  tableHeaderClasses: ComputedRef<string[]>

  /**
   * 表格行樣式類別
   */
  tableRowClasses: ComputedRef<(string | Record<string, boolean>)[]>

  /**
   * 表格儲存格樣式類別
   */
  tableCellClasses: ComputedRef<string[]>

  /**
   * 根據對齊方式取得樣式類別
   */
  getAlignClasses: (align?: AIDatasetTableColumnType['align']) => string[]
}

/**
 * 對齊方式樣式對應表
 */
const ALIGN_CLASSES: Record<NonNullable<AIDatasetTableColumnType['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

/**
 * 表格容器基礎樣式
 */
const TABLE_CONTAINER_CLASSES = [
  'bg-white/50',
  'backdrop-blur-lg',
  'border',
  'border-white/40',
  'rounded-2xl',
  'shadow-lg',
  'shadow-black/5',
  'overflow-auto',
]

/**
 * 表格基礎樣式
 */
const TABLE_CLASSES = ['w-full', 'min-w-max']

/**
 * 表格頭部基礎樣式
 */
const TABLE_HEADER_CLASSES = ['bg-slate-100/60']

/**
 * 表格行基礎樣式
 */
const TABLE_ROW_BASE_CLASSES = ['border-b', 'border-slate-200/20', 'transition-all', 'duration-200']

/**
 * 表格儲存格基礎樣式
 */
const TABLE_CELL_CLASSES = ['px-6', 'py-4']

/**
 * AIDatasetTable 樣式管理 composable
 */
export function useTableStyles(params: UseTableStylesParamsType): UseTableStylesReturnType {
  const { clickable } = params

  const tableContainerClasses = computed(() => [...TABLE_CONTAINER_CLASSES])

  const tableClasses = computed(() => [...TABLE_CLASSES])

  const tableHeaderClasses = computed(() => [...TABLE_HEADER_CLASSES])

  const tableRowClasses = computed(() => [
    ...TABLE_ROW_BASE_CLASSES,
    {
      'hover:bg-slate-300/80': true,
      'cursor-pointer': clickable,
    },
  ])

  const tableCellClasses = computed(() => [...TABLE_CELL_CLASSES])

  const getAlignClasses = (align: AIDatasetTableColumnType['align'] = 'left'): string[] => [
    ALIGN_CLASSES[align],
  ]

  return {
    tableContainerClasses,
    tableClasses,
    tableHeaderClasses,
    tableRowClasses,
    tableCellClasses,
    getAlignClasses,
  }
}
