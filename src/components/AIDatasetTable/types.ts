export interface AIDatasetTableColumnType {
  key: string
  label: string
  align?: 'left' | 'center' | 'right'

  isAction?: boolean
}

export interface AIDatasetTablePropTypes<T = Record<string, unknown>> {
  columns: AIDatasetTableColumnType[]
  data: T[]
  clickable?: boolean
}

export type AIDatasetTableRowClickEmitType<T = Record<string, unknown>> = [item: T, index: number]

export interface AIDatasetTableEmitTypes<T = Record<string, unknown>> {
  'row-click': AIDatasetTableRowClickEmitType<T>
}

export interface AIDatasetTableSlotTypes<T = Record<string, unknown>> {
  [key: `action-${string}`]: (props: { item: T; index: number }) => unknown
  [key: `cell-${string}`]: (props: { item: T; index: number; value: unknown }) => unknown
}

/**
 * 通用表格資料型別
 * 用於避免在模板中直接使用角括號型別宣告
 * @template T - 資料項目的基礎型別
 */
export type AIDatasetTableDataType<T> = (T & Record<string, unknown>)[]
