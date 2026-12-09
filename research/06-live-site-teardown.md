# 06 — Live Site Teardown: Competitor Marketplace Homepages

*Research date: 2026-12-06. Method: headless Chromium (Playwright), public pages only, no login, no CAPTCHA solving, no stealth tooling. Each site got at most 4 page loads (homepage desktop, homepage mobile, one category page, one product page), plus a robots.txt fetch. Screenshots are 1440×900 desktop and 390×844 iPhone-13 emulation, deviceScaleFactor 1, above the fold.*

> **Vantage-point caveat:** All traffic went out through a US egress proxy (Chicago). Timings for origins in Pakistan and India (Daraz, Priceoye, Flipkart) include trans-Pacific latency, and nothing was throttled to a 4G profile. Compare the numbers to each other, not to Core Web Vitals pass/fail thresholds. **PageSpeed Insights could not be used:** the keyless API returned `429 Quota exceeded`.

---

## 0. Coverage at a glance

| Site | robots.txt stance (for us) | Homepage | Category | Product | Blocking observed |
|---|---|---|---|---|---|
| **daraz.pk** | `*` group; disallows `/checkout/ /customer/ /cart/ /catalog/ /wangpu/ /shop/*.htm /*from=` and old campaign paths | ✅ D + M | ✅ `/smartphones/` | ✅ flash-sale item | None |
| **amazon.com** | **`User-agent: Claude-User` → `Disallow: /`** (also ClaudeBot, Claude-SearchBot, Claude-Web) | ⛔ skipped | ⛔ | ⛔ | Not attempted, to respect robots |
| **aliexpress.com** | ClaudeBot `Disallow: /`; Claude-User not listed so `*` applies (disallows `/items/* /search/* /product/* /api/* /wishlist/* /shopcart/* /store/*…`) | ✅ D + M (redirected to aliexpress.us) | — no allowed category link found | ⚠️ loaded behind a login modal | **reCAPTCHA "We need to check if you are a robot"** overlay on desktop; "Welcome Gifts" spin overlay on mobile |
| **temu.com** | Claude-User group: disallows auth, profile, cart and `/*-m-*?goods_id=*` paths; homepage allowed | ⚠️ Desktop redirected to **login wall**; ✅ mobile homepage | ⚠️ login wall | — no product link captured | Login gate on desktop for anonymous automated sessions; spin-to-win gamified modal on mobile |
| **flipkart.com** | `*` disallows `/viewcart /reviews/ /ps/ /*sort=* */pp/* */product-questions*` and similar | ✅ D + M | ✅ store page | ✅ Samsung S25 FE | Login modal on desktop (dismissible), no block |
| **shopee.ph** | `*` disallows `/cart/ /checkout/ /user/ /daily_discover/ /mall/just-for-you/ /mall/*-cat.` and similar | ⛔ | ⛔ | ⛔ | **Redirected to `/verify/captcha` (desktop) and `/verify/traffic/error` "Page Unavailable – please log in" (mobile)**. Server: `SGW` |
| **noon.com** | could not fetch (connection reset) | ⛔ | ⛔ | ⛔ | HTTP/2 stream reset, then 502 "upstream request failed" after 30 s. Most likely edge bot filtering of the proxy IP |
| **etsy.com** | `*` group (1,740 disallow rules: `/api/ /your/ /cart /search*attr_* /c/*attr_*`, filter params and similar) | ⛔ | ⛔ | ⛔ | **403 "Access is temporarily restricted"**. `server: DataDome`, served via Fastly/Varnish |
| **priceoye.pk** | `*` disallows `*?`, `*&` (all query strings except `?page=` and `?source=ppc`), `/account/ /orders` | ✅ D + M | ✅ `/mobiles` | ✅ Galaxy A16 | None (Cloudflare in front, no challenge) |
| **ebay.com** | Claude-User group: ~220 rules (`/b/*?*&`, `/*_kw`, `/sch/` variants and similar); homepage allowed | ⛔ | ⛔ | ⛔ | **403 "Sorry, something went wrong"**. `server: AkamaiGHost`, `bm_s` cookies (Akamai Bot Manager) |

**Takeaway:** 4 of 10 sites gave usable content (Daraz, Priceoye, Flipkart, AliExpress), 1 was partial (Temu mobile), 4 blocked automated access at the edge (Etsy: DataDome; eBay: Akamai; Shopee: in-house captcha; Noon: edge reset), and 1 was skipped on robots.txt grounds (Amazon). Commercial bot management is standard among the top players.

---

## 1. Per-site teardowns

### 1.1 Daraz.pk (Alibaba / Lazada platform)

| Desktop | Mobile |
|---|---|
| ![Daraz desktop](screenshots/daraz-home-desktop.png) | ![Daraz mobile](screenshots/daraz-home-mobile.png) |

Category: ![Daraz category](screenshots/daraz-category-desktop.png)
Product: ![Daraz product](screenshots/daraz-product-desktop.png)

**Tech stack**
- React SPA modules (Lazada "multimod" micro-frontends), Webpack, Alibaba **mtop** API gateway, **Aplus/goldlog** analytics (85 beacons to `sg.mmstat.com` on desktop), GTM dataLayer, and GA4 on the product page.
- Server is `Tengine/Aserver` (Alibaba). Assets come from `g.lazcdn.com`, `img.drz.lazcdn.com` and `g.alicdn.com`. Security scripts are `epssw.js` and `AWSC/fireyejs` (Alibaba anti-bot fingerprinting).
- HTML is served over HTTP/1.1 as seen by the client, gzip (not brotli), `cache-control: max-age=60, s-maxage=120`.
- Desktop and mobile are **separate builds**. The mobile build has a different header, `user-scalable=no`, and half the bytes.
- JSON-LD: none on the homepage; `Product` + `BreadcrumbList` (+ `ItemList` on the category page) on the inner pages.

**Performance**

| | Requests | Weight | Load event | LCP | CLS |
|---|---|---|---|---|---|
| Home desktop | 282 | 3.7 MB (Script 2.1 MB) | 14.7 s | 6.9 s | 0.00 |
| Home mobile | 175 | 1.7 MB | 10.4 s | 3.1 s | 0.09 |
| Category `/smartphones/` | 148 | 3.0 MB | 16.1 s | 11.5 s | **0.79** |
| Product | 242 | **10.4 MB** (5.8 MB images, 4.1 MB JS) | 12.2 s | 2.8 s | 0.19 |

The heaviest JS on the category page is the **chat/IM widget (543 KB)**, followed by the search front-end (245 KB) and the signup pop-up (243 KB).

**Homepage section order (desktop):**
1. Orange utility bar: Save more on App, Sell on Daraz, Help, Login, Sign up, Urdu language toggle.
2. Logo, wide search bar with search button, cart.
3. Hero carousel (about 9 slides) with a **"Try Daraz App" QR/app-store panel** on the right.
4. **Flash Sale** row (6 items, strikethrough price, % off, "Shop all products").
5. **Categories** grid (2 × 8 icon tiles).
6. **Just For You** infinite feed (6-column product cards with rating and sold count), then a "Load more" button.
7. Footer: customer care, payment methods, verified-by, app badges, and a long **SEO text block** ("Top categories & brands").

**Mobile order:** app banner with "Open" → search bar with suggested query and an orange "Search" pill → 2-row × 5 **icon shortcuts** (Coins 20% off, Free Delivery, Official Mobiles, Pharmacy, Beauty, Choice, Freebie, Buy more save more, DarazMall, Fashion) → Flash Sale with **"x sold" progress bars** → Popular categories (horizontal scroll) → Just For You → **bottom tab bar** (Home, Categories, Cart, Account).

**Nav and search**
- Desktop has no mega-menu on the homepage; a "Categories ▾" dropdown appears on inner pages.
- Search: 688 × 45 px with a placeholder, trending-query chips under the bar on inner pages, no visual search.

**CTAs:**
- Light-peach square search button.
- Outline orange "SHOP ALL PRODUCTS".
- On the product page, **Buy Now is cyan (#2ABBE8-ish)** and **Add to Cart is orange**, both flat with 0–2 px radius.

**Palette:**
- Primary orange `#F85606`, accent `#F57224`.
- Page background `#EFF0F5`.
- Mobile price red/pink `#FE4960`, link blue `#4763EE`.

**Fonts:** Noto Sans (self-hosted, 400/500/600/700) and Roboto, plus a custom `lazada` icon font.

**Product page anatomy:**
- Breadcrumb.
- Left gallery: video thumbnail first, then image thumbnails.
- Centre column:
  - **Flash-sale countdown strip** ("Ends in 5 days 00:00:35 · 85 sold" plus a progress bar)
  - Title, ratings count, answered questions, brand link
  - Big orange price with strikethrough and −74%
  - Quantity stepper, Buy Now / Add to Cart
- Right rail:
  - **Delivery options by location** (Standard Rs.145, Collection Point Rs.35, **Cash on Delivery available**)
  - Return & warranty
  - App QR
  - **Seller card** (positive rating 92%, ship on time 100%, chat response rate, Chat Now)
- Below: product details, ratings & reviews.

### 1.2 Priceoye.pk (vertical electronics marketplace)

| Desktop | Mobile |
|---|---|
| ![Priceoye desktop](screenshots/priceoye-home-desktop.png) | ![Priceoye mobile](screenshots/priceoye-home-mobile.png) |

Category: ![Priceoye category](screenshots/priceoye-category-desktop.png)
Product: ![Priceoye product](screenshots/priceoye-product-desktop.png)

**Tech stack**
- **Vue** (server-rendered Laravel-style app: `XSRF-TOKEN` and `po_session` cookies), Webpack bundle `app-client.min.js` (169 KB).
- Cloudflare in front, then AWS CloudFront, then an AWS ALB (`AWSALB` cookie). Brotli.
- GTM + GA4, Meta Pixel, **TikTok Pixel** (8 calls), DoubleClick.
- Web app manifest, `theme-color #5aa6dc`, JSON-LD `WebSite`, and `Product` + `BreadcrumbList` on the PDP.
- Only 12–13 scripts in total: the leanest JS of the sample.

**Performance**

| | Requests | Weight | Load | LCP | CLS |
|---|---|---|---|---|---|
| Home desktop | 307 | **39.5 MB** (images 38.3 MB) | 5.2 s | **1.1 s** | 0.24 |
| Home mobile | 310 | **39.8 MB** | 4.1 s | **0.9 s** | 0.00 |
| Category `/mobiles` | 132 | 1.8 MB | 2.0 s | 0.7 s | 0.20 |
| Product | 103 | 1.3 MB | 1.6 s | 0.7 s | 0.00 |

**Root cause of the 39 MB homepage:** product thumbnails are uploaded as raw PNGs and served unresized. Examples:
- `kemei-km-471…png` **3.8 MB**
- `eyebrow…trimmer…png` 3.0 MB
- `hair-dryer…png` 2.1 MB

There are 846 `<img>` tags and only 256 are `loading=lazy`. Banners are fine (22–90 KB WebP/JPG). LCP is fast because the hero is light and the HTML is server-rendered; total weight is very bad on Pakistani mobile data. **This is a lesson for EFILYM: enforce seller-image processing.**

**Homepage section order:**
1. Sky-blue header: hamburger, logo, search ("Search for Macbook" rotating placeholder), Login/Register, Track Orders, notifications bell, cart.
2. Icon category carousel (Mobiles, Earbuds, Watches, Trimmers, Power banks, Chargers, Speakers…).
3. Full-bleed hero carousel (bank **0% markup installments**).
4. Trust banner ("**Asli Warranty Challenge** – double paisay wapis" = authenticity guarantee).
5. About 25 product rails, each "Latest <category>" with View All, interleaved with:
   - **Best Seller**, **Shop By Price**, **Shop By Brand**
   - **Customer Reviews**, Craziest Deals, Top Deals in Samsung/Xiaomi, Lowest Prices of the Year
   - **Reason To Buy** (trust), New Arrivals, Recommended Products
6. Footer.

**CTAs:**
- White-on-blue Login, sky-blue filled "Compare".
- 8 px radius everywhere.
- Green `#0B7B3C` "% OFF" pills.

**Palette:** primary `#48AFFF` / `#5AA6DC`, text `#0F1111`, cream highlight `#FBF7EB`, mint `#F0FAF7`, green discount.

**Fonts:** **"Amazon Ember"** (400/600) as the sole UI font. This is notable: it is Amazon's proprietary typeface.

**Product page anatomy:**
- Gallery (1/3 counter) with an "Official Online Retailer" badge and a "Discontinued" ribbon.
- Title, rating (4.8, 254 reviews).
- Price, strikethrough, % off pill, share button.
- **Colour and storage selectors with "Sold out" micro-badges.**
- **Compare** CTA.
- **Trust strip:** 1-year brand warranty, **PTA Approved**, **Packaging video**, fast delivery all over Pakistan.
- "Similar mobiles", "Products that go together".

The PDP has no add-to-cart because the item is discontinued.

### 1.3 Flipkart.com

| Desktop | Mobile |
|---|---|
| ![Flipkart desktop](screenshots/flipkart-home-desktop.png) | ![Flipkart mobile](screenshots/flipkart-home-mobile.png) |

Category/store: ![Flipkart category](screenshots/flipkart-category-desktop.png)
Product: ![Flipkart product](screenshots/flipkart-product-desktop.png)

**Tech stack**
- **React** SSR (about 190 KB brotli HTML with inline state), Webpack + loadable-components code splitting, **service worker** + manifest (PWA "Flipkart Lite" heritage).
- **New Relic** browser agent. No third-party marketing pixels at all: first-party only.
- Akamai at the edge (`x-akamai-transformed`, `bm_s` cookies). Strict CSP (`default-src 'self' *.flipkart.com *.flixcart.com`).
- Assets on `static-assets-web.flixcart.com`, images on `rukminim2.flixcart.com` (an on-the-fly resizing service).
- Fonts: **Inter** (regular/semi-bold/bold), self-hosted with a 29 KB total font payload.
- JSON-LD `Organization` on the homepage, `Product` on the PDP.

**Performance (the leader of the sample)**

| | Requests | Weight | Load | LCP |
|---|---|---|---|---|
| Home desktop | 185 | 7.3 MB (JS 3.4 MB, JSON fetch 2.4 MB) | **2.6 s** | **1.7 s** |
| Home mobile | 155 | 7.2 MB | **2.2 s** | **1.3 s** |
| Store page | 219 | 6.4 MB | 2.3 s | 1.9 s |
| Product | 137 | 9.9 MB (5.7 MB JSON) | 2.2 s | 1.4 s |

CLS was not reported; the layout-shift observer returned no value under their CSP.

Pages are fast despite their weight because the SSR HTML paints immediately and 127 of 131 images are lazy. The weight is mostly **post-load JSON prefetch** of page widgets.

**Homepage section order:**
1. **Dual-app switcher pills** (Flipkart | Travel).
2. "Location not set – Select delivery location" (pincode first).
3. Search ("Search for Products, Brands and More") with Login ▾, More ▾ and Cart.
4. **Icon category tab strip** (For You, Fashion, Mobiles, Electronics, Beauty, Home, Appliances, Toys, Food, Auto, Sports, Furniture, Books, 2-Wheelers): a horizontal tab bar that re-themes the feed.
5. 3-up banner carousel (bank offers: HDFC 10% instant discount).
6. Personalised modules: "People also viewed", "Interesting finds".
7. "Sale is live" banner, "Top deals on tech", "Top deals on everyday living", "Winter essentials", "In the Spotlight" ads.
8. "**New deals every hour**" (time-boxed locked tiles: 9 PM–10 PM…).
9. Service icons (Credit, Pay Later, Loans, Gift cards, SuperCoin…).
10. Footer.

The whole page is wrapped in a seasonal campaign skin ("Buy Buy 2026", orange `#E83F01` background).

**Mobile:** the same structure plus a **bottom tab bar** (Home, Categories, Account, Cart).

**CTAs:**
- **Yellow `#FFE11F` "Buy now"** next to a white "Buy with EMI" and an icon-only add-to-cart.
- Blue `#2874F0` / `#1254E7` "Login".
- Rounded-12 px cards.

**Palette:** Flipkart blue `#2874F0`, logo yellow `#FFE11F`, background `#F1F3F6`, campaign orange `#E83F01`, deal green.

**Product page anatomy:**
- Breadcrumb.
- 2 × 2 image grid with wishlist and share.
- Sponsored "AD" alternative product at the top of the buy box.
- **Colour swatches as images**.
- **Variant tiles showing the price per variant** ("128 GB + 8 GB ↓51% ₹44,499").
- Brand-store link, title, rating chip (4.5★ | 20,046).
- "Top Discount of the Sale" badge, big price with ↓% and MRP.
- Protect-promise fee disclosure.
- **"Apply offers for maximum savings" panel** (lowest price for you ₹41,324, or ₹14,912 × 3m EMI).
- Exchange offer by pincode.
- Sticky Buy-with-EMI / **Buy now** bar.

### 1.4 AliExpress.com (redirected to aliexpress.us for a US IP)

| Desktop | Mobile |
|---|---|
| ![AliExpress desktop](screenshots/aliexpress-home-desktop.png) | ![AliExpress mobile](screenshots/aliexpress-home-mobile.png) |

Product: ![AliExpress product](screenshots/aliexpress-product-desktop.png)

**Bot protection:**
- Desktop: an **Alibaba "We need to check if you are a robot" reCAPTCHA modal** appeared over the homepage. We did not interact with it.
- Product page: a login modal over skeleton loaders.
- Data below comes from what rendered behind the overlays.

**Tech stack**
- **React** + loadable-components, Alibaba **mtop** + **Aplus** analytics (62–71 beacons).
- `Tengine` servers behind **Akamai** (`x-akamai-fwd-auth-*`).
- Heavy ad tech: GTM, **Meta, Pinterest, Snap pixels, Snowplow, Taboola, zMaticoo DSP, AppNexus, ymmobi bidder**.
- Font **TT Norms Pro** (+ Open Sans). JSON-LD `WebSite`.

**Performance (the laggard of the sample)**

| | Requests | Weight | Load | LCP | CLS |
|---|---|---|---|---|---|
| Home desktop | 476 | 4.9 MB (JS 3.5 MB) | 18.2 s | **12.7 s** | 0.01 |
| Home mobile | 408 | 5.0 MB | 11.7 s | 9.3 s | 0.17 |
| Product | 224 | 3.8 MB | 13.2 s | 4.0 s | 0.00 |

TTFB was about 3.7 s. Six to eleven document requests (iframes) load per page.

**Homepage section order:**
- Desktop: header (logo, search with **camera/image-search icon** and black search button, Download app QR, currency/language "USD", Sign in, Cart) → category tab row → USP ticker ("Free returns within 90 days", "New lower prices") → twin modules **Dollar Express** ("3 from $0.99") and **SuperDeals** ("Up to 80% off"), each with 2–3 products → AliExpress **Business** promo → **Bulk Saver Hub** / **Buy again** → **Local Shipping** (2–8 days) promo → "**More to love**" infinite feed → SEO "What is AliExpress?" block → multi-column footer with payment logos (incl. Klarna and Pay after delivery).
- Mobile: app banner → logo + "Deliver to United States" → search → **icon shortcuts** (Coins, Welcome deal, Prize Land, SuperDeals, Best Sellers) → Dollar Express → SuperDeals with countdown → Viva → **2-column "More to love" feed** (about 7,000 px) → bottom tab bar. A "Welcome Gifts – Press to get" gamified overlay appears on first visit.

**CTAs:**
- Black pill search button.
- White "Shop now" on dark.
- Red price text `#FD384F` / `#D3031C`.
- "New shoppers only" yellow tags, `-52%` red pills.

**Palette:** white, near-black `#191919`/`#222`, AliExpress red `#EA0934`, green `#009966` for "free shipping", soft blue `#E5EFFF`.

### 1.5 Temu.com (partial)

| Desktop (login wall) | Mobile |
|---|---|
| ![Temu desktop login wall](screenshots/temu-home-desktop.png) | ![Temu mobile](screenshots/temu-home-mobile.png) |

**Blocking:**
- On desktop, the anonymous homepage request was 302-redirected to `/login.html?from=…`. The category page was also redirected, so we stopped there.
- The login page itself repeats the value prop: price adjustment within 30 days, free shipping, free returns within 90 days, delivery guarantee.

**Tech stack**
- **React** SSR with a large inline state blob (227 KB brotli HTML), Webpack, loadable-components, **service worker**.
- All assets come from first-party CDNs `static.kwcdn.com` / `aimg.kwcdn.com`. Only Meta Pixel was seen as a third party.
- Strict CSP; font `miui` (Xiaomi system font stack).
- JSON-LD `Organization`, `WebSite`, **`FAQPage`** on the mobile homepage (an SEO play).

**Performance (mobile):**
- 243 requests, 3.5 MB (JS 1.8 MB), load event 0.4 s (app shell), LCP 2.6 s, CLS 0.
- TTFB about 110 ms, the fastest origin tested.

**Mobile section order:**
1. "Shop like a Billionaire – GET" app banner.
2. Logo, pill search, category-list icon, account, cart.
3. Horizontal **department tabs** (All, Women, Home, Men, Sports, Crafts, Toys…).
4. Green trust strip: Free shipping · Free returns up to 90 days.
5. "**Why choose Temu? · Secure privacy**" banner.
6. "Recommended" **2-column infinite feed** with a quick add-to-cart icon on every card.

A **spin-the-wheel discount modal** auto-opens on first visit (gamification).

**Palette:** Temu orange `#FB7701`, trust green `#0B8000`, greys `#555`/`#222`. Radius 15–26 px: very rounded, pill CTAs.

### 1.6 Blocked or skipped sites

| Site | Evidence | What we could still learn |
|---|---|---|
| **Etsy** | ![Etsy block](screenshots/etsy-home-desktop.png) 403, `server: DataDome`, `via: varnish`, `x-served-by: cache-chi-…` (Fastly) | Uses DataDome bot management on the Fastly CDN. The block page keeps the brand (orange Etsy serif logo `#F1641E`-ish). |
| **eBay** | ![eBay block](screenshots/ebay-home-desktop.png) 403, `server: AkamaiGHost`, `x-cdn: Akamai`, `bm_s/bm_so` cookies | Akamai Bot Manager. robots.txt has a dedicated `Claude-User` group: the homepage is allowed, but search keyword and filter URLs are disallowed. |
| **Shopee PH** | ![Shopee captcha](screenshots/shopee-home-desktop.png) ![Shopee mobile](screenshots/shopee-home-mobile.png) | In-house anti-bot (`/verify/captcha`, `anti_bot_tracking_id`), `server: SGW`. React + Webpack + Sentry + service worker. Desktop `viewport width=1240` (fixed-width desktop site). Brand `#EE4D2D`, Roboto. Anonymous browsing is gated: "Please log in and try again". |
| **Noon** | ![Noon error](screenshots/noon-home-desktop.png) | Edge reset the HTTP/2 stream; robots.txt was also unreachable. No data. |
| **Amazon** | not loaded | robots.txt: `User-agent: Claude-User` / `ClaudeBot` / `Claude-SearchBot` / `Claude-Web` → `Disallow: /`. We **respected it and made no page loads**. |

---

## 2. Comparative tables

### 2.1 Homepage performance (measured)

| Site | View | Requests | Weight | TTFB | FCP | LCP | Load evt | CLS |
|---|---|---|---|---|---|---|---|---|
| Flipkart | D | 185 | 7.3 MB | 0.9 s | 1.4 s | **1.7 s** | **2.6 s** | n/r |
| Flipkart | M | 155 | 7.2 MB | 1.0 s | 1.2 s | **1.3 s** | **2.2 s** | n/r |
| Priceoye | D | 307 | **39.5 MB** | 0.6 s | 1.0 s | 1.1 s | 5.2 s | 0.24 |
| Priceoye | M | 310 | **39.8 MB** | 0.4 s | 0.7 s | 0.9 s | 4.1 s | 0.00 |
| Temu | M | 243 | 3.5 MB | **0.1 s** | 0.2 s | 2.6 s | 0.4 s | 0.00 |
| Daraz | D | 282 | 3.8 MB | 3.2 s | 5.8 s | 6.9 s | 14.7 s | 0.00 |
| Daraz | M | 175 | **1.7 MB** | 1.1 s | 1.5 s | 3.1 s | 10.4 s | 0.09 |
| AliExpress | D | 476 | 4.9 MB | 3.7 s | 3.8 s | **12.7 s** | 18.2 s | 0.01 |
| AliExpress | M | 408 | 5.0 MB | 3.8 s | 3.9 s | 9.3 s | 11.7 s | 0.17 |

**Leaders:**
- Flipkart: SSR, first-party only, aggressive lazy-loading, an image-resizing CDN.
- Temu: edge TTFB about 0.1 s, app-shell.

**Laggards:**
- AliExpress: 400+ requests and a dozen ad-tech vendors.
- Daraz desktop: slow origin TTFB from the US, a chat widget and a signup pop-up on every page.
- Priceoye: fast paint but catastrophic image weight.

### 2.2 Tech stack summary

| Site | UI framework | Rendering | Edge / CDN | Analytics & tags | Bot mgmt |
|---|---|---|---|---|---|
| Daraz | React (Lazada multimod) | SSR shell + client modules; separate mobile build | Alibaba Tengine, lazcdn/alicdn | Aplus/mmstat, GTM, GA4 | Alibaba AWSC/fireyejs, epssw |
| Priceoye | Vue | Server-rendered (Laravel-style) | Cloudflare → CloudFront → ALB | GTM, GA4, Meta, TikTok, DoubleClick | Cloudflare (no challenge) |
| Flipkart | React + loadable | SSR + hydration, PWA/SW | Akamai, flixcart CDN, `rukminim` image resizer | New Relic only (first-party analytics) | Akamai Bot Manager cookies |
| AliExpress | React + loadable | SSR + client | Akamai → Tengine | Aplus, GTM, Meta, Pinterest, Snap, Snowplow, Taboola, DSPs | Alibaba captcha (reCAPTCHA) |
| Temu | React | SSR + large state blob, SW | Own CDN (kwcdn) | First-party + Meta | Login wall for automated desktop |
| Shopee | React | CSR SPA, SW | own (`SGW`) | GTM, Meta, Sentry | In-house captcha |
| Etsy | (not observed) | — | Fastly | — | DataDome |
| eBay | (not observed; publicly known to use Marko) | — | Akamai | — | Akamai Bot Manager |

**None used Next.js or Nuxt.** All the big players run custom React SSR platforms (or Vue for the smaller local player).

### 2.3 Visual language

| Site | Primary | Secondary / accent | Background | Font | CTA shape |
|---|---|---|---|---|---|
| Daraz | `#F85606` orange | `#FE4960` pink-red price, cyan Buy Now | `#EFF0F5` | Noto Sans, Roboto | Square, 0–2 px; mobile pill |
| Priceoye | `#48AFFF` sky blue | `#0B7B3C` discount green | white / `#FBF7EB` | Amazon Ember | 8 px radius |
| Flipkart | `#2874F0` blue | `#FFE11F` yellow Buy, campaign orange | `#F1F3F6` | Inter | 4–12 px |
| AliExpress | `#EA0934` red | `#191919` black, `#009966` green | white | TT Norms Pro | Pills (black) |
| Temu | `#FB7701` orange | `#0B8000` trust green | white / `#F6F6F6` | system (miui) | Fully rounded pills, 26 px |
| Shopee | `#EE4D2D` orange-red | — | white | Roboto | 2 px |
| Etsy | `#F1641E` orange | — | — | (Graphik/Guardian, not verified) | — |

Warm orange/red dominates (Daraz, Temu, Shopee, AliExpress, Etsy); blue is the counter-position (Flipkart, Priceoye). Prices are almost always rendered in the brand's warm accent with a grey strikethrough and a % pill.

---

## 3. Synthesis

### 3.1 The common marketplace homepage blueprint

Observed across Daraz, Flipkart, AliExpress, Temu and Priceoye, in order:

1. **App-install nudge.** A dismissible top banner on mobile ("Open" / "GET"), and a QR/app-store panel on desktop (Daraz, AliExpress). Every single site pushes the app.
2. **Utility bar** (desktop only): sell on X, help, language/currency, login/sign-up.
3. **Header:**
   - Logo + **dominant search bar**: about 50–60% of desktop width; full-width on mobile, directly under the logo.
   - Rotating placeholder suggestions ("Search for Macbook", "bags for girls", "Phone Case").
   - Cart with badge.
   - AliExpress adds image search (camera icon).
4. **Location / delivery context**: Flipkart pincode, AliExpress "Deliver to", Daraz delivery block on the PDP.
5. **Category access:**
   - Desktop: a horizontal **icon category strip/tab bar** (Flipkart, Priceoye, Temu), which has replaced the old left mega-menu sidebar.
   - Mobile: 2 rows of round/square **icon shortcuts** that mix categories with programs (Coins, Free delivery, Mall, Vouchers).
6. **Hero carousel**: about 8–10 slides, dominated by **bank / installment / payment offers** in South Asia (HDFC 10% off, MCB 0% markup).
7. **Trust strip**: free shipping, free returns 90 days, authenticity guarantee ("Asli Warranty"), COD, PTA-approved.
8. **Flash sale / deals** module with a **countdown + "x sold" progress bar** + strikethrough price + % off pill.
9. **Category grid** ("Categories", "Popular categories for you").
10. Curated **deal rails** (Dollar Express, SuperDeals, Top deals on tech, Shop by price, Shop by brand, New deals every hour).
11. **Personalised infinite feed** ("Just For You", "More to love", "Recommended"): 2 columns on mobile, 5–6 on desktop. Each card shows image, 2-line title, price, strikethrough, % off, rating, sold count, and sometimes a quick-add button.
12. **Footer** with payment-method logos, app badges, and a long **SEO text block** of top categories and brands.
13. **Mobile bottom tab bar**: Home / Categories / Cart / Account (Daraz, Flipkart, AliExpress).

Engagement layers on top: notification-permission prompts (AliExpress), signup/login modals on first visit (Flipkart, AliExpress), **gamified welcome modals** (Temu spin wheel, AliExpress "Press to get"), and floating chat ("Messages" on Daraz).

### 3.2 Product page blueprint

Observed on Daraz, Flipkart, Priceoye and AliExpress:

1. Breadcrumb.
2. Gallery with thumbnails; video first where available.
3. Title, rating + count, Q&A count, brand link.
4. Price block: big price, MRP strikethrough, % off, "Top discount of the sale" or flash-sale countdown.
5. Variant selectors, ideally **showing the price per variant** (Flipkart) and **sold-out states** (Priceoye).
6. Offers/EMI panel: bank offers, "lowest price for you", installments.
7. **Delivery by location**: fee, ETA, COD availability, collection-point option.
8. Return and warranty policy.
9. **Seller card**: rating %, ship-on-time %, chat response rate, **Chat Now**.
10. Dual CTAs: **Buy Now** (high contrast) + **Add to Cart**, sticky on scroll.
11. Specs/details, reviews with media, "Similar products", "Frequently bought together".

### 3.3 Tech trends

- **Custom React SSR + code splitting** is the norm for the big players (Flipkart, Temu, AliExpress, Daraz, Shopee). Vue for smaller players (Priceoye). Nobody exposed Next.js/Nuxt markers; at this scale they run in-house frameworks. For a new entrant, Next.js (App Router, RSC) gives the same SSR + streaming + image pipeline without building a platform team.
- **Separate mobile experiences.** Daraz serves different mobile and desktop builds; Shopee desktop is fixed at 1240 px. Mobile web is treated as an app funnel.
- **Image CDNs with on-the-fly resizing** (Flipkart `rukminim`, Alibaba `lazcdn`) are what separate fast sites from Priceoye's 39 MB page.
- **Service workers + manifests** (Flipkart, Temu, Shopee) for PWA caching.
- **Bot management everywhere:** DataDome (Etsy), Akamai Bot Manager (eBay, Flipkart, AliExpress edge), in-house (Shopee, Alibaba AWSC, Temu login gating). Anonymous browsing is increasingly gated behind login (Temu desktop, Shopee).
- **Tagging philosophy splits.** Flipkart and Temu stay almost entirely first-party (fast); AliExpress and Priceoye load many ad pixels (Meta, TikTok, Snap, Pinterest, Taboola, DSPs), which costs requests and main-thread time.
- **Structured data is inconsistent.** Product/Breadcrumb JSON-LD is on most PDPs (Daraz, Flipkart, Priceoye), but homepages often have none (Daraz). Temu uses `FAQPage` on the homepage for SEO.
- **robots.txt is now AI-aware.** Amazon blocks all Claude agents, eBay and Temu have dedicated Claude-User groups, and AliExpress blocks ClaudeBot. Every site disallows cart, checkout, account and faceted/sort/filter parameters.

### 3.4 Concrete takeaways for EFILYM

**Performance budget** (beat Daraz and AliExpress, match Flipkart):
- Mobile homepage: ≤ 120 requests, ≤ 1.5 MB transferred, LCP < 2.0 s on mid-range Android over 4G from Pakistan, CLS < 0.05.
- PDP: ≤ 1.2 MB, LCP < 1.8 s.

**Rendering and code:**
- Server-render (Next.js App Router / RSC or similar).
- Stream the above-the-fold area: header, search, category shortcuts, first hero.
- Lazy-load everything below. Defer chat, signup and pop-up bundles until interaction: Daraz ships a 543 KB IM widget on every page.

**Images:**
- **Never serve seller uploads raw.** Use an image pipeline (Cloudflare Images / imgproxy / Next Image) with AVIF/WebP, width-based `srcset`, `loading=lazy` and explicit dimensions.
- Priceoye's 3.8 MB PNG thumbnails are the cautionary tale. Explicit dimensions also fix the CLS seen on Daraz category (0.79) and Priceoye (0.24).

**Third-party tags:**
- Start first-party: server-side GTM or a single analytics SDK.
- Add the Meta and TikTok pixels via a consent-gated tag manager, loaded after the `load` event.
- Keep total third-party hosts under 5.

**Homepage information architecture**, following the blueprint in §3.1, tuned for Pakistan:
1. App nudge (mobile, dismissible).
2. Search-first header with rotating, trending placeholders and recent searches. Plan Urdu/Roman-Urdu tolerant search and an Urdu toggle (as Daraz does).
3. Icon shortcuts mixing categories and programs (COD, Free delivery, Official brands, Installments).
4. Hero carousel, max 5 slides, payment/installment partners first.
5. **Trust strip**: COD, easy returns, authenticity/warranty guarantee, PTA-approved phones, packaging video (Priceoye's strongest differentiators).
6. Flash sale with countdown and sold-progress bar.
7. Category grid.
8. Shop by price / Shop by brand.
9. Personalised 2-column feed.
10. SEO footer.

**Navigation:**
- Mobile bottom tab bar (Home, Categories, Cart, Account; optionally Messages).
- Desktop horizontal icon category strip plus a full Categories drawer. Avoid a left mega-sidebar.

**PDP must-haves:**
- Location-based delivery fee/ETA + COD flag.
- Price per variant on variant tiles.
- Seller trust card with **chat**.
- Installment/EMI panel.
- Sticky Buy Now + Add to Cart with clearly differentiated colours.
- Packaging-video / authenticity badges.

**Visual identity:**
- Most local competitors own orange (Daraz, Temu, Shopee); Priceoye owns sky-blue. Pick a distinct primary (e.g. a deep teal or violet) and keep a separate high-contrast "price/deal" accent and a green "trust/discount" accent.
- One variable font (e.g. Inter, Noto Sans with Urdu Nastaliq fallback), self-hosted and subset. Do **not** copy Priceoye's use of Amazon Ember (licensing risk).
- CTA radius 8–12 px, minimum 44 px tap targets.

**SEO:**
- `Organization` + `WebSite` (with `SearchAction`) JSON-LD on the homepage.
- `Product` + `Offer` + `AggregateRating` + `BreadcrumbList` on PDPs.
- `ItemList` on category pages.
- Clean, parameter-free category URLs, so robots can disallow `*?sort=`, `*?filter=` and similar as every competitor does.

**Bot defence:**
- Plan Cloudflare Bot Management / Turnstile from day one, but keep **public catalogue pages crawlable** and avoid login walls for browsing. Temu's and Shopee's gating hurts SEO and first-visit conversion.

**Engagement:**
- Gamified welcome offers (Temu wheel, AliExpress gift) and app-only coupons are standard. If EFILYM uses them, trigger after a first meaningful interaction, not on load, to protect LCP and INP.

---

### Appendix: method and artefacts

- **Scripts:** `/tmp/claude-0/s/774926767513/scratchpad/teardown/teardown.js` (Playwright plus CDP network accounting, PerformanceObserver LCP/CLS, DOM heuristics for colours, fonts, CTAs, search and sections) and `robots2.py`. Raw per-site JSON is in `…/teardown/results/`.
- **Page weight:** CDP `encodedDataLength` summed over all requests, until about 6 s after `load` plus a gentle 5–8-step scroll.
- **Colours:** weighted by rendered area (backgrounds) or text length (text colours), over the first 3 viewports.
- **robots.txt:** evaluated against the `Claude-User` group where one exists, otherwise `*`. Category and product links were only visited if allowed.
