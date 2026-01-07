## DEPENDENCIES.md 撰寫說明

- 專案中除了 vue create 初始建立內容外，後續新增、更新、刪除依賴，皆需記錄於 DEPENDENCIES.md

### 模板

```
### [套件名稱] vX.Y.Z
- 日期：YYYY-MM-DD
- 動作：新增 / 更新 / 移除
- 原因：
  - （為什麼需要這個套件？解決什麼問題？）
- 影響（可選）：
  - （對專案架構、效能、安全性有什麼影響？）
- 註記（可選）：
  - （是否有評估過其他套件？為什麼沒用？）
- 參考（可選）：
  - issue / PR / 官方 changelog 連結
```

### 範例

```
## tailwindcss v3.3.2
- 日期：2023-09-14
- 動作：新增
- 原因：加速開發，統一 UI 樣式，取代原本的手寫 CSS。
- 影響：需要調整 webpack 設定與 PostCSS plugin。
- 註記：考慮過使用 Bootstrap，但 Tailwind 更彈性。
- 參考：-
```
