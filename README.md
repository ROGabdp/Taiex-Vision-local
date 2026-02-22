# Taiex Vision

本專案是以 React + Express 建立的台股加權指數（TAIEX）視覺化儀表板。

## 本地執行（Local Run）

### 1) 建立「虛擬環境」
此專案為 Node.js 專案，建議用 Node 版本隔離（等效虛擬環境）：

- 已提供 `.nvmrc`，可搭配 `nvm` 使用。
- 建議 Node 版本：`20.x` 以上。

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
