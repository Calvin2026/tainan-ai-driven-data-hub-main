# 開發規範

## General Rules

- 同一個檔案中，若有不同概念的事物邏輯，希望用空行隔開
- 安裝、更新、刪除套件時，需記錄至 DEPENDENCIES.md，詳請參考 dependenciesMDGuide.md

### 路由跳轉規則

- 使用 `router.push({ name: 'routeName' })` ✅
- 避免 `router.push('/path')` ❌

**範例：**

```typescript
// ✅ 正確
router.push({ name: 'uploadHistory' })

// ❌ 錯誤
router.push('/upload-history')
```

**優勢：** 類型安全、重構友善、參數清晰

### 命名

- composables 和 pinia store 的 function 命名用 useXXXX
- 所有 type 的命名結尾都要是 xxxType
- Global Component 都需要 AIDataset 前綴，例如：AIDatasetButton、AIDatasetInput
- View 都需要 View 後綴，例如：LoginView 、UploadView

### 檔案引用規則

- 皆使用 `@`

## Structure

> 主要原則：保持每一份主檔案乾淨容易閱讀

- constants、composables、utils、types 都盡量抽出管理
- 如果只有 Component/View 需要使用，將內容放置於該 Component/View 資料夾內
- 如果有跨 Component/View 需要使用，則抽出至 global folder

## Component Rules

### General Rules

- 都需要撰寫 JSDoc 說明，詳細說明用法
  - JSDoc 格式範例：
    ```typescript
    /**
     * @description 組件描述
     *
     * 功能包含：
     * - 功能點1
     * - 功能點2
     * - 功能點3
     *
     * @props propName1 - 屬性描述，預設值說明
     *   - option1: 選項描述
     *   - option2: 選項描述
     *
     * @props propName2 - 屬性描述，預設值說明
     *
     * @emits eventName - 事件描述，參數說明
     */
    ```
- 名稱要用 defineOptions 定義

### Order

- 大架構順序：script -> template -> style

#### script order

- order 已配置 ESLint 與 Prettier 工具協助，詳細可參考相關配置
- 以下內容皆需放在 `<script>` 裡面

1. JSDoc
2. Import：import 規則參考 prettier @trivago/prettier-plugin-sort-imports 設定
3. defineOptions：定義名稱
4. defineProps
5. defineEmits
6. ref / reactive
7. computed
8. composables：第三方套件 -> Global -> Local
9. lifecycle：按照 Vue 生命週期執行順序

### props & emit type

- props & emit type 皆需定義於 types 檔案中，再引用回 index.vue 主檔案
- 當 component 需要傳子組件的 props 時，使用 ParentComponentProps['propName'] 語法直接引用

```
import { AIDatasetButtonProps } from './AIDatasetButton'

interface MyComponentProps {
  buttonSize?: AIDatasetButtonProps['size']
  buttonVariant?: AIDatasetButtonProps['variant']
  otherProp?: string
}
```

- props default 值預設為 null，required 時，不需提供

## Storage Management

### 基本使用

**正確做法：**

```typescript
import {
  STORAGE_KEYS,
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from '@/utils/storageUtils'

// 儲存與讀取（含錯誤處理和類型安全）
const success = setStorageItem(STORAGE_KEYS.AUTH_TOKEN, tokenData)
const token = getStorageItem<TokenType>(STORAGE_KEYS.AUTH_TOKEN)

// 檢查、移除、清空
removeStorageItem(STORAGE_KEYS.AUTH_TOKEN)
```

**避免：**

```typescript
localStorage.setItem('auth_token', JSON.stringify(data)) // ❌ 直接使用字串
```

### 新增 Key 流程

1. 在 `src/utils/storageUtils/constants.ts` 中定義：

```typescript
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PREFERENCES: 'user_preferences', // 新增
} as const
```

2. 使用 snake_case 格式，名稱要描述性強

### 特點

- **類型安全：** TypeScript 泛型支援
- **錯誤處理：** 自動處理序列化錯誤
- **集中管理：** 統一 key 管理，避免衝突

## 表單驗證

### 驗證時機

整體專案的驗證風格：

- **onblur 時驗證**：當使用者離開輸入區 (input, textarea 等) 時進行驗證
- **提交時驗證**：按下送出按鈕時（確認、儲存等按鈕）進行完整表單驗證

### 實作指引

- 使用 vee-validate 進行表單驗證
- 驗證規則統一定義在 constants 或 `src/utils/validation/validationRules.ts` 中
