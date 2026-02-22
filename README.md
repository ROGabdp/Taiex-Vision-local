# Taiex Vision

本專案是以 React + Express 建立的台股加權指數（TAIEX）視覺化儀表板。

## 本地執行（Local Run）

### 1) 建立「虛擬環境」
此專案為 Node.js 專案，建議用 Node 版本隔離（等效虛擬環境）：

- 已提供 `.nvmrc`，可搭配 `nvm` 使用。
- 建議 Node 版本：`22.x`。

### 2) 安裝依賴
```bash
npm install
```

### 3) 建立環境變數檔
```bash
cp .env.example .env.local
```
Windows PowerShell:
```powershell
Copy-Item .env.example .env.local
```

### 4) 啟動開發伺服器
```bash
npm run dev
```

啟動後開啟：`http://localhost:3000`

## 這次更新：多主題系統（Theme System）

已導入 5 種主題，並支援主題切換持久化（`localStorage`）：

- `default`
- `cyberpunk`
- `comic`
- `swiss`
- `ikeda`

### 主題切換
- 右上角有 Theme 切換按鈕。
- 重新整理頁面後，會保留你最後選擇的主題。

### 主要技術變更
- 新增 `src/context/ThemeContext.tsx`
  - 型別：`Theme`
  - API：`ThemeProvider`、`useTheme()`
  - 持久化 key：`taiex-theme`
- `src/main.tsx`：改由入口掛載 `ThemeProvider`
- `src/App.tsx`：依主題渲染不同版型與風格
- `src/components/StatCard.tsx`：卡片主題化
- `src/components/StockChart.tsx`：圖表主題化與穩定性修正
  - 修正參考版結構錯置
  - 加入空資料保護，避免圖表計算崩潰
- `src/index.css`：新增主題 token 與 utility classes（cyber/comic/swiss 視覺語彙）
- `tsconfig.json`：排除 `references`，避免參考檔案影響型別檢查

## 遷移指南（MVP）

若你要把這套主題系統移植到其他專案，請先看：

- `MIGRATION_CHECKLIST.md`

內容包含：
- 可攜式最小檔案清單（MVP）
- 必要依賴與設定對齊
- 僅導入 cyberpunk 的最小範圍
- 驗證清單與常見錯誤排查
- 可直接貼給 agent 的 prompt 模板

## 常用指令

- 型別檢查：
```bash
npm run lint
```

- 打包前端：
```bash
npm run build
```

- 清理打包輸出：
```bash
npm run clean
```

## 備註

- 後端 API 路徑：`/api/taiex`
- 預設標的：`^TWII`（可在 `.env.local` 改 `TAIEX_SYMBOL`）
- 若 Yahoo Finance 暫時不可用，API 會回傳 mock data 以維持畫面可用