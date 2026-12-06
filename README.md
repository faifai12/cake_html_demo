# 慢烘小築 Mellow Crumb — 靜態網站部署與更新指南

## 檔案結構
```
mellow-crumb-website/
├── index.html          # 首頁
├── products.html       # 產品與價目頁
├── about.html          # 自我介紹頁
├── css/
│   └── style.css       # 共用樣式表
├── js/
│   └── main.js         # 共用互動腳本及 GTM whatsapp_click 事件
├── images/             # 網站圖片
├── sitemap.xml         # SEO 網站地圖
├── robots.txt          # 搜尋引擎爬蟲規則
└── vercel.json         # Vercel 靜態網站設定
```

## 上線前必改項目
1. **WhatsApp 真實電話號碼**：
   - 搜尋並將 `8526542xxxx`（`js/main.js` 內的 `WHATSAPP_NUMBER` 及各 HTML 頁面連結）及顯示文字 `852-6542xxxx` 換成真實電話。
2. **專屬網址（Custom Domain）**：
   - 搜尋並將 `https://www.mellowcrumb.hk`（在 `index.html`、`products.html`、`about.html` 的 `canonical`、`og:url`、`og:image`、`JSON-LD` 以及 `sitemap.xml`、`robots.txt`）換成你綁定到 Vercel 的真實網域。
3. **Google Tag Manager (GTM) 容器 ID**：
   - 搜尋並將 3 個 HTML 檔案內的 `GTM-XXXXXXX` 換成你的 GTM ID。
   - 在 GTM 後台建立「自訂事件觸發條件」：事件名稱填 `whatsapp_click`，再連接至你的 GA4 事件代碼即可追蹤 `button_location`、`product_name`、`product_size`、`product_price` 參數。

## 部署到 Vercel
1. 將整個資料夾上載至 GitHub / GitLab，或直接在終端機執行 `npx vercel --prod`。
2. 於 Vercel 專案設定 **Domains** 綁定你的自訂網域。
