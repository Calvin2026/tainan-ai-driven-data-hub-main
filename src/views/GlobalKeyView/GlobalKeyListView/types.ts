/**
 * @description GlobalKeyListView 型別定義
 */
import type { GetDatasetKeyListResponseType } from '@/apiService/apiSchema/datasetKeyAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'

/**
 * @description 全域鍵值列表項目型別
 * 使用 API schema 的型別定義，從列表回應中提取單一項目型別
 */
export type GlobalKeyInfoForListType = GetDatasetKeyListResponseType['list'][number]

/**
 * @description 全域鍵值表格資料型別
 */
export type GlobalKeyTableDataType = AIDatasetTableDataType<GlobalKeyInfoForListType>
