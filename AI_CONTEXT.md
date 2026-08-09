# AI_CONTEXT.md — 毛食堂 MAO SHOKUDO

> 本文檔記錄專案架構、工作進度與待辦事項，供 AI 助理快速了解專案全貌。
> 最後更新：2026-08-09

---

## 專案概述

| 項目 | 內容 |
|------|------|
| 專案名稱 | 毛食堂 MAO SHOKUDO |
| 專案類型 | 寵物食品品牌網站 |
| 品牌定位 | 天然少添加寵物食品 |
| 核心價值 | Every Meal Matters — 陪牠好好吃每一天 |

---

## 技術棧

| 類別 | 技術 |
|------|------|
| 前端 | HTML5, CSS3, Vanilla JavaScript |
| 字體 | Google Fonts (Manrope + Noto Sans TC) |
| 後端 | Supabase (PostgreSQL + REST API) |
| 前端部署 | Vercel |
| 版本控制 | GitHub |
| CI/CD | GitHub Actions |

---

## 部署資訊

| 項目 | 內容 |
|------|------|
| GitHub Repo | https://github.com/eeg791128-WEB/Mao-shokudo |
| Vercel 網站 | https://mao-shokudo.vercel.app |
| Supabase 專案 | https://rjgnvkstjojnllyxfirp.supabase.co |
| Supabase 表 | `trial_reservations` |

---

## 頁面結構

| 頁面 | 網址 | 功能 |
|------|------|------|
| 首頁 | `/` | 品牌形象、產品介紹、CTA |
| 試吃預約 | `/trial.html` | 表單提交預約試吃 |
| 管理後台登入 | `/login.html` | 帳密驗證 |
| 管理後台 | `/admin.html` | 查看/管理預約資料 |

---

## 檔案結構

```
Mao shokudo/
├── .github/
│   └── workflows/
│       └── keep-alive.yml      # Supabase 保活 GitHub Action
├── Design/                     # 設計文件
│   ├── Content_Matrix.md
│   ├── Sitemap.md
│   ├── Website-PRD.md
│   ├── visual guide.md
│   └── *.png                   # 設計稿
├── Logo/                        # Logo 資源
├── Product/                     # 產品圖片
├── Web/                         # 網站根目錄
│   ├── index.html              # 首頁
│   ├── trial.html              # 試吃預約頁
│   ├── admin.html              # 管理後台
│   ├── login.html              # 登入頁
│   ├── css/
│   │   ├── styles.css          # 主樣式
│   │   ├── trial.css           # 試吃頁樣式
│   │   └── admin.css           # 管理後台樣式
│   ├── js/
│   │   ├── config.js           # Supabase 連接配置
│   │   ├── script.js           # 首頁互動邏輯
│   │   ├── trial.js            # 試吃表單提交邏輯
│   │   ├── admin.js            # 管理後台邏輯
│   │   └── auth.js             # 登入驗證邏輯
│   └── Asset/                  # 圖片資源
│       ├── logo.png
│       ├── hero-banner.png
│       ├── chicken-meal.png
│       ├── salmon-meal.png
│       ├── beef-meal.png
│       ├── scenarios.png
│       └── moodboard.png
├── opencode.json               # OpenCode MCP 配置
└── AI_CONTEXT.md               # 本文件
```

---

## 管理後台帳密

| 項目 | 內容 |
|------|------|
| 帳號 | `maomao_admin` |
| 密碼 | `sheila` |
| Session 時效 | 24 小時 |

⚠️ **注意**：帳密储存在 `js/auth.js` 中，僅供前端驗證。如需更高安全性，應改用後端驗證。

---

## Supabase 數據表結構

### trial_reservations

| 欄位 | 類型 | 說明 |
|------|------|------|
| id | UUID | 主鍵 |
| created_at | TIMESTAMP | 建立時間 |
| pet_name | TEXT | 毛孩名字 |
| pet_type | TEXT | 寵物類型 (dog/cat/both) |
| pet_age | TEXT | 年齡 |
| pet_weight | NUMERIC | 體重 (kg) |
| allergy | TEXT | 過敏 (yes/no) |
| allergy_detail | TEXT | 過敏說明 |
| owner_name | TEXT | 飼主姓名 |
| phone | TEXT | 電話 |
| email | TEXT | 電子信箱 |
| address | TEXT | 地址 |
| flavor | TEXT | 口味 (chicken/salmon/beef) |
| status | TEXT | 狀態 (pending/contacted/shipped/completed) |

---

## GitHub Actions — Supabase 保活

| 項目 | 內容 |
|------|------|
| Workflow 文件 | `.github/workflows/keep-alive.yml` |
| 執行頻率 | 每 6 天 (cron: `0 0 */6 * *`) |
| 手動觸發 | 支援 workflow_dispatch |
| 所需 Secrets | `SUPABASE_URL`, `SUPABASE_ANON_KEY` |

---

## 工作進度

### ✅ 已完成

- [x] 前台首頁設計與開發
- [x] 試吃預約表單功能
- [x] Supabase 數據庫整合
- [x] 管理後台開發
- [x] 登入驗證系統
- [x] Vercel 部署
- [x] GitHub Actions 保活機制

### 🔄 進行中

- （目前無）

### 📋 待辦事項

- [ ] 自訂網域設置（建議：maoshokudo.com）
- [ ] SEO 優化（meta tags、Open Graph）
- [ ] 網站分析（Google Analytics）
- [ ] 表單通知（Email/SMS 通知新預約）
- [ ] 管理後台匯出 CSV 功能
- [ ] 管理後台刪除功能
- [ ] 產品頁面完善（目前為占位）
- [ ] 品牌故事頁面
- [ ] 會員系統
- [ ] 購物車功能

---

## 重要備註

1. **圖片優化**：目前圖片未壓縮，建議上線前進行優化
2. **安全性**：管理後台帳密為前端硬編碼，僅供簡單保護
3. **備份**：Supabase 免費方案有備份限制，建議定期手動備份
4. **效能**：網站為純靜態，無需 SSR/SSG

---

## 聯繫資訊

| 項目 | 內容 |
|------|------|
| 品牌信箱 | hello@maoshokudo.com |
| GitHub | eeg791128-WEB |

---

*本文件由 AI 助理自動生成，供後續開發參考。*
