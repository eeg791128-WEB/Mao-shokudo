很好，目前我們已經完成了：

* ✅ Brand Strategy（品牌策略）  
* ✅ Brand DNA  
* ✅ Brand Positioning  
* ✅ Persona  
* ✅ Website Brief  
* ✅ Competitor Analysis  
* ✅ Sitemap  
* ✅ Information Architecture（IA）

接下來就可以進入產品開發階段的 **Website PRD（Product Requirements Document）**。

以下是一份可直接交付給 **UI Designer、UX Designer、PM、前後端工程師** 使用的 PRD。

---

# **毛食堂品牌官網 Website PRD**

**Version：v1.0**

Project Name：  
毛食堂 Brand Official Website

Project Type：  
Brand Commerce Website（品牌形象＋電商）

產品定位：  
天然少添加 × 透明飲食 × Every Meal Matters

---

# **1\. 專案目標（Project Goals）**

## **Business Goal**

建立「毛食堂」作為天然寵物食品品牌的官方網站，透過品牌故事、透明資訊與完善的購物流程，提升品牌信任、促進首次購買並建立長期會員關係。

---

## **UX Goal**

讓使用者能在 **5 秒內理解品牌定位**，並於 **3 分鐘內完成從認識品牌到購買主力商品（山野雞肉主食）** 的決策流程。

---

## **KPI**

| 指標 | 目標 |
| ----- | ----- |
| 首頁跳出率 | \<40% |
| 商品頁停留時間 | \>2 分鐘 |
| 加入購物車率 | 10–15% |
| 首購轉換率 | 2–4% |
| LINE 加入率 | \>10% |
| 回購率 | \>30% |

---

# **2\. 需求範圍（Project Scope）**

## **In Scope（第一階段）**

### **品牌頁面**

* 首頁  
* 品牌故事  
* 食材故事  
* 毛孩知識

---

### **商品**

* 商品分類  
* 商品頁  
* 商品搜尋

---

### **電商**

* 購物車  
* Checkout  
* 會員登入  
* 訂單查詢

---

### **CRM**

* LINE  
* Email  
* 電子報

---

### **SEO**

* Blog  
* FAQ  
* Meta  
* Schema

---

## **Out of Scope（第二階段）**

* APP  
* 多國語系  
* AI 推薦商品  
* 積分商城  
* 線上獸醫諮詢  
* 會員社群

---

# **3\. 必要功能（Must Have）**

## **A. 商品系統**

* 商品分類  
* 商品搜尋  
* 商品篩選  
* 商品詳情  
* 推薦商品  
* 商品評價

---

## **B. 電商**

* 加入購物車  
* 修改數量  
* Coupon  
* Checkout  
* 金流  
* 物流  
* 訂單完成

---

## **C. 會員**

* Login  
* Register  
* Forgot Password  
* 訂單查詢  
* 收藏商品

---

## **D. 品牌**

* 品牌故事  
* 食材介紹  
* 品質檢驗  
* FAQ

---

## **E. SEO**

* Blog  
* Meta  
* Sitemap.xml  
* robots.txt  
* Open Graph

---

## **F. Analytics**

* GA4  
* GTM  
* Meta Pixel  
* Google Ads Conversion

---

# **4\. 非必要功能（Nice to Have）**

建議第二階段再導入：

### **Commerce**

* 定期配送  
* 商品比較  
* 最近瀏覽

---

### **CRM**

* 點數  
* 推播通知  
* 推薦好友

---

### **Content**

* 食譜分享  
* 毛孩日記  
* UGC Gallery

---

### **Personalization**

* AI 商品推薦  
* 個人化首頁  
* 依毛孩年齡推薦

---

# **5\. User Story**

## **Persona A**

都會養寵族

身為第一次接觸毛食堂的飼主，我希望快速了解品牌理念與山野雞肉主食的特色，以判斷是否值得購買。

---

Acceptance：

* 首頁可快速理解品牌定位  
* 能在 3 次點擊內抵達商品頁

---

## **Persona B**

敏感腸胃毛孩

身為毛孩主人，我希望確認成分來源、營養分析及第三方檢驗，以安心選購。

Acceptance：

* 商品頁提供完整成分、來源、檢驗與 FAQ

---

## **Persona C**

回購會員

身為會員，我希望快速找到之前購買的商品並再次下單。

Acceptance：

* 登入後可查看訂單  
* 一鍵再次購買

---

# **6\. Acceptance Criteria**

## **首頁**

* Hero 清楚傳達品牌定位  
* CTA 明確  
* 首頁載入 ≤ 3 秒  
* RWD 正常

---

## **商品頁**

必須包含：

* 商品圖  
* 商品名稱  
* 規格  
* 價格  
* CTA  
* 食材介紹  
* 營養資訊  
* FAQ  
* 評價

---

## **Checkout**

流程：

購物車

↓

填資料

↓

付款

↓

完成訂單

不得超過 4 Steps。

---

## **Blog**

每篇文章：

* SEO Title  
* Meta  
* Related Products  
* Related Articles

---

# **7\. 技術限制（Technical Constraints）**

## **Frontend**

建議：

* Next.js  
* Nuxt  
* Astro

支援：

* SSR  
* SEO  
* Lazy Load

---

## **Backend**

可串接：

* Shopify  
* EasyStore  
* Shopline  
* WooCommerce

---

## **Browser**

支援：

* Chrome  
* Safari  
* Edge  
* Firefox

近兩個版本。

---

## **Performance**

Lighthouse：

Performance

90

Accessibility

90

SEO

95

Best Practice

90

---

## **Image**

WebP

AVIF

Lazy Loading

Responsive Images

---

# **8\. 內容需求（Content Requirements）**

## **品牌內容**

* 品牌故事  
* 品牌理念  
* 品牌使命  
* 品牌承諾

---

## **商品內容**

每個商品：

* 商品介紹  
* 食材來源  
* 營養分析  
* 保存方式  
* FAQ  
* 規格  
* 評價

---

## **食材**

例如：

山野雞肉

南瓜

燕麥

地瓜

建立獨立頁。

---

## **SEO**

第一年建議：

至少

50 篇文章。

例如：

* 如何換食？  
* 幼犬怎麼吃？  
* 老犬飲食  
* 低敏飲食  
* 天然飼料差異

---

# **9\. 視覺需求（Visual Requirements）**

依照目前 Brand Guideline。

---

## **Design Keywords**

* Natural  
* Warm  
* Honest  
* Minimal  
* Scandinavian  
* Japanese Café

---

## **Color**

主色：

Earth Brown

輔色：

Oat Beige

Sage Green

Harvest Gold

避免高飽和促銷色彩，維持自然、大地色系的一致品牌印象。

---

## **Typography**

中文

* Source Han Sans TC（標題）  
* Noto Sans TC（內文）

英文

* Manrope

---

## **Photography**

品牌攝影原則：

* 自然光  
* 木質餐桌  
* 真實食材  
* 毛孩與主人互動  
* 大量留白  
* 避免過度商業修圖

---

## **Illustration**

採用 **2px 圓角線條 Icon**，風格統一，以食堂世界觀為核心（碗、叉子、葉子、食材、毛孩等元素），呼應品牌「Every Meal Matters」的理念。

---

# **MVP（第一階段交付範圍）**

為了兼顧品牌建立與開發成本，建議第一階段聚焦在最能支撐品牌與營收的核心內容：

* 首頁（Home）  
* 品牌故事（About）  
* 商品列表（Products）  
* 山野雞肉主食商品頁（Product Detail）  
* 食材故事（Ingredients）  
* 毛孩知識（Journal）  
* FAQ  
* 聯絡我們  
* 會員系統  
* 購物車與結帳

這套 PRD 可直接作為 UI/UX 設計、前後端開發與測試驗收的基礎文件，同時完整呼應毛食堂「**品牌優先，電商第二（Brand First \+ Commerce Second）**」的網站策略，讓網站既能建立品牌資產，也能有效支援商業轉換。

