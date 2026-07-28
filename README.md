# Prime Stage —「關於我們」頁

與星共舞 Prime Stage 的品牌介紹頁，交付給網站承包廠商，預計掛載於：

> **https://primestage.live/aboutus**

單一靜態頁面，無後端、無資料庫、無環境變數、無需任何 API 金鑰。

---

## 技術規格

| 項目 | 內容 |
| --- | --- |
| 框架 | Next.js 16（App Router） |
| 語言 | TypeScript / React 19 |
| 樣式 | Tailwind CSS v4 |
| 圖示 | lucide-react |
| Node | 20 LTS 以上 |
| 動態內容 | 無（純靜態，可完全靜態匯出） |

`next.config.ts` 已設定 `basePath = "/aboutus"`，所有頁面路由、`next/image` 圖片、字型與靜態資源都會自動加上該前綴。

---

## 本機開發

```bash
npm install
npm run dev
```

開啟 **http://localhost:3000/aboutus** （因 `basePath` 之故，根路徑 `/` 會顯示 404，屬正常）。

---

## 部署到 AWS

以下兩種方式擇一，**推薦方式 A**。

### A. 純靜態託管（S3 + CloudFront）—— 推薦

本頁沒有伺服器端邏輯，靜態匯出即可，最省成本也最好維運。

```bash
npm ci
npm run export      # 產出 out/ 目錄
```

**重要：`out/` 的內容要放進 bucket 的 `aboutus/` 前綴底下，而不是 bucket 根目錄。**

`out/` 本身不含 `aboutus/` 這層目錄，但它產出的 HTML 裡所有資源都已寫死 `/aboutus/...` 絕對路徑
（這是 Next.js `basePath` + `output: "export"` 的既定行為）。對應關係：

```
out/index.html            →  https://primestage.live/aboutus/
out/404.html              →  https://primestage.live/aboutus/404.html
out/_next/static/**       →  https://primestage.live/aboutus/_next/static/**
```

上傳方式：

```bash
aws s3 sync out/ s3://<your-bucket>/aboutus/ --delete
```

CloudFront 設定重點：

- Origin 指向該 S3 bucket。
- `/aboutus` 與 `/aboutus/` 都需解析到 `/aboutus/index.html`
  （用 CloudFront Function 補 `index.html`，或啟用 S3 靜態網站託管的 index document）。
- `/aboutus/_next/static/**` 為含 hash 的不可變檔案，建議 `Cache-Control: public, max-age=31536000, immutable`。
- `*.html` 建議短快取或 `no-cache`，方便日後改版即時生效。

> 已驗證：`npm run export` 產出的 `index.html` 中，JS/CSS/圖片/字型引用全部帶 `/aboutus/` 前綴，
> 無任何裸絕對路徑。只要放對前綴即可正常運作。

### B. 伺服器渲染（Amplify Hosting / ECS / Lambda）

```bash
npm ci
npm run build
npm start           # 預設 port 3000
```

此模式下 `next/image` 會做即時最佳化，需要 `sharp`（Next.js 已內建）。除非有動態需求，否則不建議為這一頁付出伺服器成本。

### 掛在別的路徑？

改 `next.config.ts` 第 5 行的 `BASE_PATH` 即可，其餘程式碼不必動：

```ts
const BASE_PATH = "/aboutus";   // 掛在網域根目錄請改為 ""
```

同時請一併更新 `app/layout.tsx` 的 `PAGE_PATH`（供 SEO canonical 與 Open Graph 網址使用）。

---

## 交接事項

1. **CTA 連結為佔位。** 頁面上「開始探索 / 探索直播內容 / 加入對話」三處目前都指向官網首頁
   （`app/page.tsx` 的 `PLATFORM_URL`）。待直播內容頁網址確認後，改該常數一處即可。
   目前非死連結，可安全上線。
2. **文案集中管理。** `app/page.tsx` 最上方的 `content` 物件收攏了全頁文字，
   校對或改字只需改這個物件，不必碰 JSX。
3. **Open Graph 預覽圖已預先產製**（`app/opengraph-image.png`、`twitter-image.png`）。
   若更動主標題文案需要重製社群預覽圖，請與 Prime Stage 窗口聯繫。
   LINE 對 OG 圖的快取較久，改版後預覽更新可能有延遲。
4. **CSS 內的資源路徑不吃 `basePath`。** `app/globals.css` 的 `@font-face` 因此使用相對路徑
   `url("../public/motto-iansui.woff2")`。若日後新增 CSS 內的 `url()` 資源請比照辦理，
   寫成 `/xxx.png` 這類絕對路徑會在 `/aboutus` 底下 404。

---

## 授權與素材

- **程式碼與品牌素材**：© 2026 與星共舞 Prime Stage，版權所有。本倉庫僅供本專案之網站建置與維運使用，
  不授予再散布、再利用或衍生其他用途之權利。
- **標誌、照片、文案**（`public/logo-*.png`、`public/*-visual.jpg`、頁面文案）為 Prime Stage 品牌資產。
- **芫荽 Iansui 字型**：採 SIL Open Font License 1.1，可商用。已 subset 為僅含金句 9 字（約 5 KB）。
  授權全文見 [`public/fonts/Iansui-OFL.txt`](public/fonts/Iansui-OFL.txt)，散布時請保留該檔案。
