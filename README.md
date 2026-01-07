# 災防資料彙整系統 frontend-ai-dataset

> 協助政府提升救災資料整合與應用效率

## Main Environment & Tool Version

![node](https://img.shields.io/badge/node-24.3.0-green)
![npm](https://img.shields.io/badge/npm-11.4.2-green)
![vue](https://img.shields.io/badge/vue-3.15.18-green)
![vite](https://img.shields.io/badge/vite-7.0.6-green)
![typescript](https://img.shields.io/badge/typescript-5.8.0-green)
![tailwindcss](https://img.shields.io/badge/tailwindcss-4.1.13-green)

## Getting Started

- 請閱讀 src/docs 內文件了解專案 Guideline
  - development-guide：coding style
  - git：git commit & branch
  - style-guide：UI 風格
  - dependencies-md-guide：依賴變更時文件撰寫規範
- `pnpm install --frozen-lockfile` 進行初始安裝
- 部署人員可參考部署文件進行部署：docs/deployment.md

## Script

- `pnpm dev`：啟動開發伺服器
- `pnpm build`：編譯並最小化生產環境程式碼（包含型別檢查）
- `pnpm preview`：啟動本地預覽伺服器，用於檢視生產版本
- `pnpm test:unit`：執行單元測試（使用 Vitest）
- `pnpm test:e2e`：執行端對端測試（啟動 preview 伺服器並用 Cypress 測試）
- `pnpm test:e2e:dev`：在開發伺服器下執行 Cypress e2e 測試（方便除錯）
- `pnpm prepare`：安裝 Cypress 依賴（git hooks 或 CI 常用）
- `pnpm type-check`：執行 TypeScript 型別檢查
- `pnpm lint`：執行 ESLint 程式碼風格檢查並自動修正
- `pnpm format`：使用 Prettier 格式化 `src/` 目錄內程式碼
- `pnpm commit`：使用 Commitizen 產生規範化 commit 訊息
