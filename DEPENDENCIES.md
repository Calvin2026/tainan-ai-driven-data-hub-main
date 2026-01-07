# DEPENDENCIES.md

> 專案中除了 vue create 初始建立內容外，後續新增、更新、刪除依賴，皆需記錄於此檔案
> 撰寫方式請見 src/docs/dependencies-md-guide.md

"@testing-library/user-event": "^14.6.1",

## @testing-library/user-event v14.6.1

- 日期：2025/10/29
- 動作：新增
- 原因：為了使測試中的使用者互動更語意化好閱讀以及事件追蹤上更詳細
- 影響：-
- 註記：-
- 參考：-

## @testing-library/jest-dom v6.9.1

- 日期：2025/10/29
- 動作：新增
- 原因：為了使測試斷言的語意化更好，例如 toBeInTheDocument
- 影響：-
- 註記：-
- 參考：根據 https://github.com/testing-library/jest-dom#usage 進行設定

## @testing-library/vue v8.1.0

- 日期：2025/10/29
- 動作：新增
- 原因：供撰寫測試，採用此套因核心概念是以使用者為核心進行測試，而不是測試實作細節，能夠提高測試維護性
- 影響：-
- 註記：-
- 參考：-

## @vitest/coverage-v8 v3.2.4

- 日期：2025/10/14
- 動作：新增
- 原因：
  - 實施測試金字塔策略 Phase 0 環境準備階段，生成測試覆蓋率報告
  - 確保專案達成 Utils 90%+、Functions 70%+、Branches 60%+ 覆蓋率目標
  - 使用 V8 引擎原生覆蓋率收集，效能優於其他方案
- 影響：
  - 可視化顯示測試覆蓋率，提升程式碼品質
  - CI/CD 可自動檢查覆蓋率閾值
- 註記：Vitest 官方推薦的覆蓋率工具
- 參考：-

## msw v2.11.5

- 日期：2025/10/14
- 動作：新增
- 原因：
  - 實施測試金字塔策略 Phase 0 環境準備階段，模擬 API 請求
  - 為 Phase 2 authStore 測試、Phase 6 整合測試做準備
  - 提供 Service Worker 層級的網路請求攔截，比傳統 mock 更接近真實環境
- 影響：
  - 可在測試中模擬各種 API 回應場景(成功、失敗、超時等)
  - 不需修改應用程式碼即可進行 API 測試
- 註記：
  - 目前 Phase 1 測試 dateUtils.ts 尚不需要，但為後續階段提前安裝
  - 支援 REST API 和 GraphQL
- 參考：-

## axios v1.12.2

- 日期：2025/9/23
- 動作：新增
- 原因：建立統一的 API 管理系統，提供一致的 HTTP 請求功能和錯誤處理
- 影響：專案將具備統一的 API 呼叫方式，提升開發效率和程式碼一致性
- 註記：將於 src/apiService/apiManager 建立封裝層，統一管理所有 API 操作
- 參考：-

## vee-validate v4.15.1

- 日期：2025/9/9
- 動作：新增
- 原因：供驗證使用，使用工具能提升專案處理驗證的一致性與複用
- 影響：-
- 註記：-
- 參考：-

## commitizen v4.3.1 & cz-conventional-changelog v3.3.0

- 日期：2025/9/9
- 動作：新增
- 原因：提升專案 commit 一致性與可讀性，並且增添人員 commit 時的 UX
- 影響：-
- 註記：-
- 參考：-

## @tailwindcss v4.1.13 & @tailwindcss/vite v4.1.13

- 日期：2025/9/9
- 動作：新增
- 原因：專案 UI 使用 tailwind 撰寫
- 影響：-
- 註記：-
- 參考：-
