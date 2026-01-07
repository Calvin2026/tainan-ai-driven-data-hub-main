# Git 規範

## 分支規範

### 分支類型

本專案採用簡化的 Git 分支管理策略，包含以下三種分支類型：

- **`main`** - 正式環境分支，代表生產就緒的穩定程式碼
- **`develop`** - 開發整合分支，用於整合各項功能並進行測試
- **`feature-*`** - 功能開發分支，以 `feature-` 為前綴，用於開發具體功能

### 分支流程

1. **功能開發**：從 `develop` 分支切出 `feature-` 分支進行功能開發
2. **整合測試**：功能完成後向 `develop` 開啟 Pull Request
3. **發布上線**：`develop` 測試穩定後合併至 `main` 分支

### 命名規範

功能分支必須以 `feature-` 為前綴，後接具體功能描述：

```bash
# 正確範例
feature/user-authentication
feature/update-git-doc
feature/add-data-table-component

# 錯誤範例
fix-bug
new-feature
user-auth
```

### 工作流程

```bash
# 1. 切換到 develop 分支並更新
git checkout develop
git pull origin develop

# 2. 從 develop 切出功能分支
git checkout -b feature/your-feature-name

# 3. 開發完成後推送分支
git push -u origin feature/your-feature-name

# 4. 在 GitHub/GitLab 開啟 Pull Request 到 develop
# 5. Code Review 通過後合併到 develop
# 6. develop 測試穩定後合併到 main
```

## Git commit

### 規範

- Git commit 遵守 [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) 規範

### Commit 工具

- 使用 `commitizen` 協助，於 terminal 輸入 `pnpm commit` 即可進入工具，利用工具完成 commit
