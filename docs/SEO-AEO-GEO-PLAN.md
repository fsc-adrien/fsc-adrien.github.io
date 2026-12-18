# Kế hoạch SEO · AEO · GEO — fsc-software.com

> Audit ngày 2026-12-18, dựa trên mã nguồn repo + kiểm tra site live (`curl`). Chưa sửa gì trong code: file này chỉ là hiện trạng + kế hoạch.
>
> **Thuật ngữ**
> - **SEO**: xếp hạng trên Google/Bing (kết quả truyền thống).
> - **AEO** (Answer Engine Optimization): được chọn làm *câu trả lời trực tiếp*: featured snippet, People Also Ask, AI Overviews, voice.
> - **GEO** (Generative Engine Optimization): được *nhắc tên / trích dẫn* trong ChatGPT, Perplexity, Gemini, Claude, Copilot.
>
> File [SEO-STRATEGY-2026.md](SEO-STRATEGY-2026.md) cũ được thay thế bởi file này. File cũ ghi nhiều mục là "✅ Done" nhưng thực tế không có tác dụng (HTTPS/GZIP/cache/security headers qua `.htaccess`, trong khi GitHub Pages bỏ qua `.htaccess`), "Verified GMB" chưa kiểm chứng được, và các số search volume / thứ hạng hiện tại không có nguồn.

---

## 0. Tiến độ

**2026-12-18: đã sửa (chưa commit/push):**

- Deploy: chỉ còn `static.yml`, publish bản `rsync` đã lọc (`docs/`, `CLAUDE.md`, `*.md`, `scripts/`, `templates/`, `scss/`, `process.php`, `.htaccess`, `package*.json` không còn lên site). Đã xoá `jekyll-gh-pages.yml`.
- 3 bài `*-new.html` thành redirect stub về bản gốc; link trên trang tác giả đã trỏ về bản gốc.
- `404-error.html` đổi thành `404.html` (`<base href="/">`, `noindex`); đã cập nhật link trong menu.
- Title/description/canonical riêng cho about-us, contact, career; canonical cho blog/blogs.html; xoá meta keywords template ở 26 trang; `og:url` đúng URL từng trang; `og:site_name` = "FSC Software".
- H1 cho faq, 3 trang service, about-us, contact, career, blogs (CSS `.page-header h1` giữ nguyên giao diện).
- Blog: 28 meta description riêng; og/twitter description đồng bộ ở 36 bài; sửa `&amp;amp;` và hậu tố trùng trong title; bỏ " - FSC Software Blog" khỏi H1.
- 357 ảnh `alt="Image"` → `alt="FSC Software logo"` hoặc `alt=""` (icon/ảnh trang trí).
- Homepage: `streem_web` 1.9 MB → 118 KB, `drjoy_web` 1.0 MB → 127 KB (JPEG); lazy-load 25 ảnh dưới màn hình đầu.
- Sitemap viết lại (14 trang + 37 bài, `lastmod` theo git, bỏ URL 404 và trang filler); `robots.txt` cho phép rõ AI crawler, bỏ `Crawl-delay` chung; thêm `llms.txt`.

**2026-12-18, đợt 2 (chưa commit):**

- Schema: mọi node FSC Software (Organization, ProfessionalService, author/publisher của Article, provider của Service) dùng chung `@id` `https://fsc-software.com/#organization`; thêm `WebSite` ở homepage; `BreadcrumbList` trên 50 trang.
- Homepage thiếu thẻ `</head>` (lỗi cũ), đã thêm.
- 31 bài có ngày giả "January 1, 2024" đổi thành ngày bài xuất hiện lần đầu trong git (April 9, 2026), cả trên trang lẫn `datePublished`; `dateModified` lấy theo lần sửa nội dung gần nhất.
- Internal link: cuối 37 bài blog có khối "How FSC Software can help", trỏ tới trang dịch vụ/ngành phù hợp và bài pillar Vietnam outsourcing; bỏ hàng tag bị lặp ở 29 bài.
- AEO: FAQ hiển thị sẵn (không accordion) + `FAQPage` schema trên 3 trang service và 3 trang solutions (25 câu), chỉ dùng thông tin đã có trên site.
- Sửa breadcrumb "Corpration" thành "Company" ở 27 trang.

**Mâu thuẫn dữ kiện cần bạn xác nhận (quan trọng cho GEO):** trang Software Development ghi "300+ developers across India, Vietnam, and Romania"; FAQ ghi đội ngũ ở Hà Nội với "200+ engineer"; schema và `llms.txt` mô tả công ty chỉ ở Hà Nội. Cần một bộ số liệu đúng để dùng thống nhất.

**Phát hiện thêm khi sửa:** `team-members`, `our-offices`, `press-releases`, `showcases`, `prices`, `services`, `clients`, `mission-vision` vẫn là **nội dung mẫu giả** (10 "Peter Abramers", 6 văn phòng NY/Ukraine với địa chỉ Wisconsin, báo chí "NEW YORK TIMES" giả…). Đã loại khỏi sitemap, nhưng các trang này vẫn được link và vẫn index được. Cần bạn quyết định: viết nội dung thật, hay `noindex`/xoá.

**Còn chờ bạn:** mục 0.1–0.4 (tài khoản), 0.6 (trang cưới), 0.7 + các trang filler ở trên, thông tin mục D. Kiểm tra GitHub → Settings → Pages → Source = **GitHub Actions**.

## 1. Hiện trạng: những gì đã làm

| Hạng mục | Trạng thái | Ghi chú |
|---|---|---|
| HTTPS + HSTS | ✅ Có | GitHub Pages tự cấp (`strict-transport-security` có trong header live) |
| `robots.txt` + 2 sitemap | ⚠️ Có nhưng lỗi | xem mục 2 |
| Canonical | ⚠️ Một phần | Có trên index, FAQ, case-studies, 3 service, 3 solutions, 40 blog. **Thiếu** trên ~20 trang còn lại, kể cả `blog/blogs.html` |
| Title/description riêng | ⚠️ Một phần | Chỉ ~10 trang chính + blog có title riêng |
| Open Graph / Twitter card | ✅ Có ở hầu hết trang | Nhưng tất cả dùng chung một ảnh `ico/preview.png` |
| JSON-LD | ✅ Khá tốt ở trang chính | Organization + ProfessionalService (index), FAQPage (faq), Service/OfferCatalog (service, solutions), Article (40 blog), Person (author) |
| Alt ảnh | ⚠️ Có thuộc tính nhưng vô nghĩa | **499 ảnh** đang để `alt="Image"` |
| Trang FAQ cho intent mua hàng | ✅ Tốt | Nội dung giá, mô hình hợp tác, timezone. Đây là tài sản AEO/GEO tốt nhất hiện có |
| Case studies có số liệu | ✅ Có | Nhưng không nêu tên khách hàng, AI và người đọc khó tin |
| Blog | ⚠️ 40 bài | Phần lớn là chủ đề công nghệ chung chung, không gắn với dịch vụ bán |
| Analytics (GA4/GTM) | ❌ Không có | 0/80 trang có `gtag`/GTM, nên không đo được traffic |
| Google Search Console | ❌ Chưa xác minh | `google-verification.html` vẫn là file placeholder |
| Bing Webmaster | ❌ Không thấy | Quan trọng cho GEO vì ChatGPT Search/Copilot dùng index của Bing |
| `llms.txt` | ❌ Không có | Live trả 404 |
| Form liên hệ | ❌ Hỏng | Mọi lead từ SEO hiện đang bị mất (xem [07-api-and-integrations.md](project-profile/07-api-and-integrations.md)) |

## 2. Các lỗi tìm được (xếp theo mức ưu tiên)

### 🔴 Nghiêm trọng: chặn hiệu quả SEO hoặc làm lộ dữ liệu

1. **Form liên hệ không hoạt động.** Có traffic SEO mà không thu được lead thì vô ích. Sửa việc này trước mọi thứ khác.
2. **File nội bộ đang public trên domain chính.** `https://fsc-software.com/CLAUDE.md`, `/docs/*.md` (gồm cả chiến lược SEO), `/process.php` đều trả **200**. `robots.txt` chỉ chặn bot crawl, không chặn người truy cập. Nguyên nhân: `static.yml` upload cả repo (`path: '.'`).
3. **Trang cưới cá nhân bị index trên domain công ty.** `/wedding.html`, `/wedding-invitation/` trả 200 và không có `noindex`. Nội dung lạc chủ đề trên domain B2B gây nhiễu cho Google và cho các mô hình AI khi chúng "hiểu" về FSC.
4. **~16 trang template Envato chưa đổi nội dung** (`solutions01–09.html`, `news-sidebar-*.html`, `news-single-*.html`) vẫn được link từ menu chính, dùng chung title/description, không canonical. Đây là thin + duplicate content, kéo chất lượng cả site xuống.
5. **Sitemap sai.**
   - Trỏ tới `blog/blog-kubernetes.html`, nhưng file này **không tồn tại** (live 404).
   - Thiếu `blog-software-outsourcing-vietnam.html`, là bài quan trọng nhất về money keyword.
   - Thiếu các trang `services.html`, `prices.html`, `our-offices.html`, `clients.html`, `press-releases.html`.
   - Toàn bộ `lastmod` = `2026-04-09` (giả), nên Google sẽ dần bỏ qua tín hiệu này.
6. **3 cặp bài blog trùng lặp**: `*-new.html` (cloud-computing, devops, microservices) có title/description giống hệt bản gốc, và mỗi bản lại tự canonical về chính nó. Kết quả là cannibalization.

### 🟠 Cao: on-page và kỹ thuật

7. **11 trang thật dùng chung title/description mặc định** "FSC Software - Software Development | IT Consultant | E-commerce Solutions" kèm keywords template ("corps, carousel, parallax…"): about-us, career, clients, contact, mission-vision, our-offices, press-releases, prices, services, showcases, team-members.
8. **28/40 bài blog có chung một meta description**: "Read our latest blog post about technology…".
9. **31/40 bài blog có `datePublished` = `2024-01-01` và `author` là Organization.** Ngày giả + không có tác giả thật là tín hiệu E-E-A-T yếu. AI engine cũng ưu tiên nội dung có ngày rõ ràng và gần đây.
10. **Thiếu H1** trên faq, 3 trang service, blogs.html và mọi trang template. H1 ở homepage bị làm mờ (13px, opacity .72).
11. **0/40 bài blog link sang trang dịch vụ hoặc solutions**, nên link equity từ blog không chảy về trang tạo doanh thu.
12. **Hiệu năng:** homepage nạp `streem_web.png` (1.9 MB), `drjoy_web.png` (1.0 MB), 0 ảnh lazy-load, 0 ảnh WebP, ~20 file CSS/JS chặn render. Core Web Vitals trên mobile khả năng cao ở mức kém (cần Lighthouse để xác nhận).
13. **`our-offices.html`**: 6 bản đồ đều trỏ về "Hard Rock Cafe, New York", làm sai tín hiệu địa phương (NAP/geo).
14. **`404-error.html`** không tên là `404.html`, nên GitHub Pages không dùng nó làm trang 404.
15. **Redirect blog cũ dùng `meta refresh`**, không phải 301. GitHub Pages không làm được 301; Google vẫn hiểu meta refresh 0s nhưng tín hiệu yếu hơn.
16. **`hreflang` en-US/en-GB/en-AU/x-default trỏ cùng một URL** trên 6 trang. Vô hại nhưng không có tác dụng. Chỉ nên dùng khi có bản `/vi/` hoặc `/ja/` thật.

### 🟡 Trung bình: AEO / GEO

17. **Không có `llms.txt`**, không có trang "About" dạng fact sheet (năm thành lập, quy mô, địa chỉ, khách hàng tiêu biểu, chứng chỉ) cho AI trích dẫn.
18. **Chỉ có 1 trang FAQ.** Trang service/solutions không có khối hỏi–đáp. Blog không có đoạn trả lời ngắn mở đầu.
19. **Entity yếu:** `sameAs` chỉ có Facebook/LinkedIn/Instagram. Không có Clutch, GoodFirms, Crunchbase, Wikidata, Google Business Profile. Đây là các nguồn mà LLM thường dùng để xác nhận một công ty.
20. **Case studies và testimonial không có tên khách thật.** Trong khi homepage có Streem, Dr.JOY: đây là tên thật, nên tận dụng (nếu khách đồng ý).
21. **Một số bài đã lỗi thời** (React 18, Next.js 13, "2024"). AI engine và Google đều giảm ưu tiên nội dung cũ.

---

## 3. Kế hoạch triển khai

### Giai đoạn 0: Nền móng (tuần 1) · *bắt buộc trước khi làm nội dung*

| # | Việc | Ai làm |
|---|---|---|
| 0.1 | Xác minh **Google Search Console** (DNS TXT cho domain property) + submit sitemap | **Bạn** (cần tài khoản Google, DNS) |
| 0.2 | Xác minh **Bing Webmaster Tools** (import từ GSC) + bật **IndexNow** | Bạn tạo tài khoản; mình tạo key file + script ping |
| 0.3 | Cài **GA4** (hoặc Plausible/Umami) + **Microsoft Clarity** vào mọi trang | Bạn tạo property và gửi Measurement ID; mình chèn code vào 80 trang |
| 0.4 | Sửa form liên hệ bằng Formspree / Web3Forms / Basin | Bạn tạo tài khoản và gửi endpoint; mình sửa JS + form |
| 0.5 | Ngừng deploy file nội bộ (`docs/`, `CLAUDE.md`, `scripts/`, `templates/`, `scss/`, `process.php`, `.htaccess`): `static.yml` chỉ upload thư mục build sạch; xoá workflow Jekyll trùng | Mình |
| 0.6 | Quyết định trang cưới: chuyển sang domain riêng (`phi-linh.xyz`) **hoặc** thêm `noindex` + loại khỏi sitemap | **Bạn quyết định**, mình làm |
| 0.7 | Trang template `solutions0X` / `news-*`: xoá khỏi menu + `noindex` (hoặc xoá hẳn) | Bạn duyệt, mình làm |

### Giai đoạn 1: Technical & on-page SEO (tuần 2–4)

- Viết lại sitemap: đủ URL thật, `lastmod` lấy theo git, bỏ URL 404, bỏ trang noindex.
- Gộp 3 bài `*-new.html` vào bản gốc, trang `-new` thành stub redirect + canonical về bản gốc (theo đúng pattern stub hiện có).
- Title (≤60 ký tự) + description (140–160 ký tự) riêng cho 11 trang chính + 28 bài blog; bỏ `meta keywords`.
- Mỗi trang có đúng 1 H1 hiển thị rõ; H2 dạng câu hỏi ở trang dịch vụ.
- Thay 499 `alt="Image"` bằng mô tả thật (ảnh trang trí thì dùng `alt=""`).
- Ảnh: chuyển WebP, resize, thêm `width/height` + `loading="lazy"` (trừ ảnh LCP); `defer` cho JS; gộp/bớt plugin không dùng.
- Schema: gom thành một `@graph` với `Organization` có `@id` cố định; thêm `BreadcrumbList`, `WebSite`; `Article.author` → `Person` thật; ngày thật; `Service` riêng cho từng trang dịch vụ.
- Sửa bản đồ `our-offices.html`; đổi `404-error.html` → `404.html`.
- Internal link: mỗi bài blog có ít nhất 1 link ngữ cảnh tới trang service/solution liên quan + CTA cuối bài.
- *(Tuỳ chọn, bạn quyết định)* Đặt **Cloudflare** (free) trước GitHub Pages để có 301 thật, cache header và security header. Cách khác: chuyển sang Cloudflare Pages / Netlify.

### Giai đoạn 2: AEO (tháng 2–3)

- **Answer-first:** mở đầu mỗi trang dịch vụ / bài blog bằng 1 đoạn 40–60 từ trả lời thẳng câu hỏi chính, sau đó mới đi vào chi tiết.
- **Khối FAQ (4–6 câu)** trên mỗi trang service + solutions + bài money keyword, kèm `FAQPage` schema. Lưu ý: từ 2023 Google gần như không còn hiện rich result FAQ cho site thương mại, nhưng cấu trúc Q&A vẫn được AI Overviews và LLM dùng để trích dẫn.
- **Bảng so sánh & số liệu cụ thể:** "Vietnam vs India vs Philippines outsourcing", "Dedicated team vs staff augmentation vs fixed price", bảng giá theo vai trò/seniority. Đây là định dạng snippet và AI hay lấy.
- **Định nghĩa + quy trình dạng danh sách đánh số:** "How to hire a dedicated team in Vietnam in 4 weeks".
- Nghiên cứu câu hỏi thật từ People Also Ask, GSC queries, AlsoAsked, Reddit, rồi map mỗi câu vào đúng một trang.

### Giai đoạn 3: GEO (tháng 2–6, chạy song song)

- **`llms.txt`** + trang `/company-facts` (hoặc mở rộng about-us): tên pháp lý, năm thành lập, số kỹ sư, văn phòng, dịch vụ, ngành, khách hàng tiêu biểu, chứng chỉ, giá khởi điểm, liên hệ. Mọi con số phải **đúng và nhất quán** ở mọi nơi.
- **Entity & citation ngoài site** (quan trọng nhất cho GEO, vì LLM tin nguồn thứ ba hơn site của chính bạn):
  - Google Business Profile, **Clutch** (xin 5–10 review thật), GoodFirms, Crunchbase, LinkedIn company page đầy đủ, Wikidata item.
  - Thêm tất cả vào `sameAs`.
  - Bài guest/PR trên các trang về outsourcing hoặc công nghệ Việt Nam; trả lời có giá trị trên Reddit/Quora (không spam).
- **E-E-A-T:** trang tác giả cho người thật (CTO, Tech Lead), có LinkedIn, bio, chuyên môn; mỗi bài ký tên người viết.
- **Dữ liệu gốc dễ trích dẫn:** ví dụ "Vietnam Software Developer Salary & Rate Report 2027". LLM rất hay trích nội dung có số liệu độc quyền kèm phương pháp.
- **Freshness:** cập nhật hoặc gộp các bài lỗi thời; hiển thị "Last updated" thật trên trang + `dateModified`.
- **robots.txt cho AI bot:** cho phép rõ `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, `Bingbot` (bạn quyết định có cho bot *training* như `GPTBot`, `CCBot` hay không; mặc định nên cho phép để tăng hiện diện). Bỏ `Crawl-delay` (Google bỏ qua, Bing bị chậm lại).
- **Theo dõi AI visibility:** bộ 20–30 prompt cố định (ví dụ "best software outsourcing company in Vietnam", "hire dedicated developers Vietnam fintech"), chạy hàng tháng trên ChatGPT/Perplexity/Gemini/Claude, ghi lại FSC có được nhắc hay trích không, và đối thủ nào được nhắc.

### Giai đoạn 4: Chiến lược nội dung (tháng 2–12)

**Topic cluster gắn với dịch vụ bán.** Mỗi pillar có 4–8 bài con link về pillar:

1. *Software outsourcing to Vietnam* (pillar hiện có: `blog-software-outsourcing-vietnam.html`), gồm cost, rates, time zone, legal/IP, so sánh quốc gia.
2. *Dedicated development team / ODC* → `service-software-development.html`
3. *E-commerce development (Shopify Plus, headless)* → `service-ecommerce-solutions.html`
4. *FinTech / Healthcare / Retail* → 3 trang `solutions/`
5. *Thị trường Nhật Bản* (có Dr.JOY làm bằng chứng): cân nhắc bản `/ja/` nếu Nhật là thị trường mục tiêu.

**Bài blog chung chung** (quantum, 5G, AR/VR…) không mang lead: hoặc định vị lại theo góc "khi nào doanh nghiệp nên outsource X", hoặc gộp/để yên. Không viết thêm chủ đề loại này.

Nhịp xuất bản: 4–6 bài chất lượng/tháng thay vì 2–3 bài/tuần.

### KPI đo hàng tháng

| Nhóm | Chỉ số | Nguồn |
|---|---|---|
| SEO | Impressions, clicks, CTR, số query top 10, số trang được index | GSC, Bing WMT |
| Kỹ thuật | LCP < 2.5s, INP < 200ms, CLS < 0.1 (mobile) | PageSpeed / CrUX trong GSC |
| AEO | Số featured snippet / PAA / AI Overview có FSC | GSC (Search appearance), kiểm tra tay |
| GEO | % prompt có nhắc FSC, số lần được trích link, referral từ chatgpt.com / perplexity.ai | Bảng theo dõi prompt, GA4 |
| Kinh doanh | Số form gửi thành công, lead đủ chuẩn từ organic | Form backend, GA4 conversion |

---

## 4. Công cụ & tài nguyên cần cài / cung cấp

### A. Bạn cần tạo tài khoản (mình không tự đăng ký hay đăng nhập thay bạn được)

| Công cụ | Chi phí | Dùng để | Bạn gửi lại cho mình |
|---|---|---|---|
| **Google Search Console** | Free | Index, query, Core Web Vitals | Xác nhận đã verify (DNS TXT) |
| **Bing Webmaster Tools** | Free | Index Bing (nguồn của ChatGPT Search/Copilot), IndexNow | Xác nhận đã verify |
| **Google Analytics 4** (hoặc Plausible ~$9/th / Umami tự host) | Free | Traffic, conversion, referral từ AI | Measurement ID `G-XXXX` |
| **Microsoft Clarity** | Free | Heatmap, session recording (thay Hotjar) | Project ID |
| **Formspree / Web3Forms / Basin** | Free tier | Sửa form liên hệ trên static hosting | Endpoint URL / access key (key public cho form) |
| **Ahrefs Webmaster Tools** | Free (site đã verify) | Site audit, backlink, keyword đang có | Export CSV nếu muốn mình phân tích |
| **Google Business Profile, Clutch, GoodFirms, Crunchbase, LinkedIn Page** | Free | Entity / citation cho GEO | Link profile để thêm vào `sameAs` |
| *(Tuỳ chọn)* **Cloudflare** | Free | 301 redirect, cache, security headers | Bạn trỏ nameserver, mình viết rules |
| *(Tuỳ chọn, trả phí)* Semrush hoặc Ahrefs đầy đủ | ~$130–200/th | Keyword volume thật, đối thủ | Export keyword/đối thủ |
| *(Tuỳ chọn, trả phí)* Otterly.ai / Peec AI / Profound | ~$29–$500/th | Theo dõi AI visibility tự động | Không bắt buộc: có thể theo dõi tay bằng Google Sheets |

### B. Công cụ CLI cài trên máy để mình chạy kiểm tra

```bash
brew install webp
```
```bash
brew install lychee
```
```bash
npm install -g lighthouse
```

- `webp` (`cwebp`): chuyển và nén ảnh sang WebP.
- `lychee`: kiểm tra broken link toàn site, nhanh, chạy offline trên thư mục.
- `lighthouse`: đo Core Web Vitals / SEO score từng trang (cần Chrome đã cài).

*(Tuỳ chọn)* **Screaming Frog SEO Spider** (desktop app, free ≤500 URL): crawl như Googlebot; bạn chạy rồi export CSV cho mình.

### C. Những thứ đã có sẵn trong phiên này (không cần cài)

- Plugin **searchfit-seo** (schema markup, on-page, internal linking, AI visibility, content brief).
- Kết nối **HubSpot**: có công cụ AEO (theo dõi prompt và đề xuất), dùng được nếu gói HubSpot của bạn có tính năng này.
- Kết nối **Google Sheets**: dùng làm bảng theo dõi prompt GEO và keyword map.

### D. Thông tin chỉ bạn cung cấp được (quan trọng nhất cho E-E-A-T/GEO)

1. Thị trường ưu tiên: US / EU / Nhật / Úc? Có làm bản tiếng Việt hoặc tiếng Nhật không?
2. Số liệu công ty **thật**: năm thành lập, số kỹ sư, địa chỉ văn phòng thật (cho trang Offices), chứng chỉ (ISO…).
3. Tên khách hàng / testimonial / logo được phép công khai; case study nào là thật.
4. 2–3 người thật đứng tên tác giả blog (tên, chức danh, LinkedIn, ảnh).
5. Quyết định về trang cưới và các trang template.
6. 5–10 đối thủ trực tiếp (công ty outsourcing Việt Nam cùng phân khúc) để benchmark. Infosys/TCS trong plan cũ không phải đối thủ thực tế.

---

## 5. Thứ tự đề xuất bắt đầu

1. **Ngay (mình làm được không cần tài khoản):** 0.5 (chặn lộ file nội bộ), sửa sitemap, gộp bài trùng, title/description/H1, alt ảnh, `404.html`, `llms.txt`, robots.txt cho AI bot, tối ưu ảnh (sau khi cài `webp`).
2. **Khi bạn có tài khoản:** GSC + Bing + GA4 + Clarity + form backend (0.1–0.4).
3. **Khi bạn cung cấp thông tin mục D:** schema tác giả thật, company facts, case study có tên, nội dung pillar.
