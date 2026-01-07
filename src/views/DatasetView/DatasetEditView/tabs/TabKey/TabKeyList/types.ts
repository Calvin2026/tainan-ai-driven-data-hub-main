/**
 * @description TabKeyList 型別定義
 */
import type { GetDatasetKeyListResponseType } from '@/apiService/apiSchema/datasetKeyAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'

/**
 * @description 資料集鍵值列表項目型別
 * 使用 API schema 的型別定義，從列表回應中提取單一項目型別
 */
export type DatasetKeyInfoForListType = GetDatasetKeyListResponseType['list'][number]

/**
 * @description 資料集鍵值表格資料型別
 */
export type DatasetKeyTableDataType = AIDatasetTableDataType<DatasetKeyInfoForListType>
