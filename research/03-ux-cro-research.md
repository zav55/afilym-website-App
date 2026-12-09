# EFILYM Marketplace: UX and Conversion Research (CRO Playbook)

**Scope:** Evidence-based UX guidance for the EFILYM multi-vendor marketplace (web, mobile web/PWA, and native apps), similar in model to Daraz and Amazon.
**Status:** Research only. Nothing has been built.
**Compiled:** December 2026. Sources are linked inline, with the year of each finding.
**How to use it:** Every section ends in a checklist. Items marked **[P0]** are launch blockers, **[P1]** belong in the first 90 days, and **[P2]** are later improvements.

> **Note on the numbers.** Baymard, Contentsquare, Klaviyo and similar firms each measure in their own way. Where sources disagree, both figures are shown. Only compare a benchmark with your own data when both use the same definition. Vendor figures (from Pushwoosh, PowerReviews, Omnisend and others) are directional only.

---

## 0. Executive summary: the 15 things that matter most

1. **Show the full cost early.** Extra costs (shipping, tax, fees) are the top reason shoppers abandon a cart that they meant to buy: 40% in Baymard's latest survey ([Baymard, 2026](https://baymard.com/lists/cart-abandonment-rate)). Show the delivery fee and an estimated delivery date on the PDP and in the cart.
2. **Use guest checkout and a short form.** 18% abandon because they are made to create an account. The ideal checkout has 12–14 form elements, against an average of 23.48 ([Baymard, 2026](https://baymard.com/lists/cart-abandonment-rate)). For a Pakistan-first market, use phone + OTP as the identity step rather than an email and password.
3. **Checkout UX is worth about +35% conversion.** Baymard estimates that design fixes alone can lift conversion by 35.26% ([Baymard](https://baymard.com/lists/cart-abandonment-rate)).
4. **Speed pays.** A 0.1s faster mobile site raised retail conversion by 8.4% and AOV by 9.2% ([Deloitte/Google "Milliseconds Make Millions", 2020](https://web.dev/case-studies/milliseconds-make-millions)). Each extra 100ms of LCP cost Farfetch about 1.3% of conversion ([web.dev](https://web.dev/case-studies/farfetch)).
5. **Design mobile first.** Mobile carried 77% of retail traffic in 2025, yet desktop converts 40–70% better ([Contentsquare 2026 benchmark](https://contentsquare.com/blog/digital-experience-benchmark-statistics-2026/)). The gap is where the opportunity lies.
6. **Search must handle typos, synonyms, Roman Urdu and Urdu script.** 56% of sites don't adequately support users' search needs ([Baymard, 2026](https://baymard.com/research/ecommerce-search)).
7. **Filters must be thorough and category-specific.** 58% of desktop and 78% of mobile product-list implementations are "mediocre" or worse ([Baymard](https://baymard.com/research-articles/current-state-product-list-and-filtering)).
8. **Reviews with photos convert.** Five reviews give a 270% higher purchase likelihood than none ([Spiegel Research Center, 2017](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)).
9. **Treat COD as a primary flow, not a fallback.** About 80% of Daraz orders are still COD ([ProPakistani, Sep 2025](https://propakistani.pk/2025/09/12/a-decade-of-daraz-pakistan-pioneering-e-commerce-and-shaping-access-trust-and-opportunity/amp/)). COD return-to-origin runs at about 1 in 5 parcels ([DHL Pakistan](https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns)).
10. **Use landmark-friendly address capture.** Couriers navigate by landmarks, and address errors cause a large share of failed COD deliveries.
11. **Avoid dark patterns.** Temu was charged by EU consumer authorities over forced "spin the wheel" games, fake discounts and false scarcity ([EC CPC, Nov 2024](https://www.lewissilkin.com/insights/2024/11/18/european-commission-and-national-authorities-call-on-temu-to-comply-with-eu-consu-102jows)). The EU's proposed Digital Fairness Act (Nov 2026) targets the same practices.
12. **Build to WCAG 2.2 AA from day one.** It is the safe basis for compliance with the EU Accessibility Act (applicable since 28 June 2025) and for future markets.
13. **Delay account creation until the confirmation page.** 54% of sites don't do this ([Baymard, 2025](https://baymard.com/research-articles/post-checkout-ux-best-practices)).
14. **Show a delivery date, not a delivery speed.** 48% of sites get this wrong ([Baymard, 2026](https://baymard.com/research-articles/current-state-of-checkout-ux)).
15. **Lifecycle messaging is where the revenue is.** Automated flows earn about 30x more revenue per recipient than campaigns ([Klaviyo 2025](https://resources.klaviyo.com/2025-benchmark-report-us/p/1)). Build abandoned-cart, browse-abandonment and price-drop flows first.

---

## 1. Baymard Institute: key quantitative findings

### 1.1 Cart abandonment

| Metric | Value | Source / year |
|---|---|---|
| Average documented cart abandonment rate | **70.22%** (unweighted average of 50 studies, 2006–2025; range 55–84%) | [Baymard list, updated Oct 2026](https://baymard.com/lists/cart-abandonment-rate) |
| Abandoned because "just browsing / not ready to buy" | 42% of US shoppers (treated as a separate group from UX-fixable causes) | same |
| Possible conversion lift from checkout design alone | **+35.26%** | same |
| Recoverable US+EU order value | about $260B (of $738B) | same |

**Reasons for abandonment (US shoppers, excluding those "just browsing"):** ([Baymard, 2026](https://baymard.com/lists/cart-abandonment-rate))

| Reason | % |
|---|---|
| Extra costs too high (shipping, tax, fees) | **40%** |
| Delivery too slow | 20% |
| Didn't trust site with card information | 19% |
| Site wanted me to create an account | 18% |
| Checkout too long or complicated | 17% |
| Website errors or crashes | 17% |
| Unsatisfactory returns policy | 13% |
| Couldn't see total cost up front | 12% |
| Credit card declined | 10% |
| Not enough payment methods | 9% |

*Note:* Baymard's older survey edition, still quoted on its [UX statistics page](https://baymard.com/learn/ux-statistics), gives 48% for extra costs and 24% for account creation. The ranking is the same in both editions.

**What this means for EFILYM:** In Pakistan, "trust with card" and "payment methods" are mostly addressed through COD, JazzCash, Easypaisa and Raast. The cost-transparency, delivery-speed and returns-policy problems still apply in full.

### 1.2 Checkout
From [Baymard "Current State of Checkout UX" (updated Nov 2026)](https://baymard.com/research-articles/current-state-of-checkout-ux) and the [abandonment list](https://baymard.com/lists/cart-abandonment-rate):

- **Form length:** The average checkout shows 23.48 form elements (14.88 fields). The ideal is **12–14 elements (7–8 fields)**. Most sites can cut 20–60%.
- **Overall ratings:** 59% of desktop sites, 59% of mobile sites and 60% of apps are "mediocre" or worse. Only 2% of desktop sites rate "good".
- **Common failures, with the share of sites that make them:**
  - 72% don't collapse completed accordion steps into summaries.
  - 48% show delivery *speed* rather than a delivery *date*.
  - 83% don't show the cutoff time as a countdown (for example, "Order within 3h 12m for delivery Thursday").
  - 95% don't use buttons (or buttons plus a text field) for cart quantity.
  - 53% don't include all fulfilment options in the shipping selector.
  - 50% don't mark both required and optional fields.
  - 47% don't explain why a phone number is needed. 68% of shoppers are reluctant to give a phone number (Baymard survey, Mar 2026).
  - 68% don't let shoppers mark gifts in the cart.
  - 64% don't use input masking. 98% don't use adaptive error messages. 82% have unnecessarily complex password rules.
- **Required/optional marking:** 32% of participants missed a required field when only optional fields were marked. Optional fields added 5–30% to completion time.
- **Guest checkout:** 47–62% of sites don't make guest checkout the most prominent option ([Baymard](https://baymard.com/research-articles/make-guest-checkout-prominent)).
- **Account creation:** 54–56% of sites don't save account creation for the confirmation step ([Baymard, Mar 2025](https://baymard.com/research-articles/post-checkout-ux-best-practices)).
- **Passwords:** Strict password rules can cause up to 19% checkout abandonment among returning account users ([Baymard](https://baymard.com/blog/cart-abandonment-rate)).

### 1.3 Product page (PDP)
- Up to 62% of sites have a "mediocre" or worse product page UX ([Baymard](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux)).
- **64% of users look for shipping cost on the PDP**, but 43% of sites don't show it there ([Baymard](https://baymard.com/research-articles/show-shipping-costs-on-product-pages)).
- 32% of sites present "Free Shipping" in a way that is easy to miss, such as only in a site-wide banner.
- 42% of test participants struggled to judge product size from images, and 28% of sites lack an "in scale" image ([Baymard UX statistics](https://baymard.com/learn/ux-statistics)).
- 44% don't make clear which accessories are included.
- 42% don't show or link to return information on the PDP.
- 80% of sites didn't respond to negative reviews.

### 1.4 Search
From [Baymard search research (2026 benchmark)](https://baymard.com/research/ecommerce-search):
- 56% of sites fail to adequately support users' search needs.
- Search UX is "mediocre" or worse on 46% of desktop sites, 58% of mobile sites and **64% of apps**.
- Autocomplete is offered on 80% of sites, but only 19% implement it well.
- On 69% of sites, poor handling of misspellings in autocomplete risks users misunderstanding the catalogue.
- 58% don't support using autocomplete as a starting point for building a query.

### 1.5 Product lists and filtering
From [Baymard](https://baymard.com/research-articles/current-state-product-list-and-filtering):
- 58% of desktop and **78% of mobile** product-list implementations are "mediocre" or worse.
- 34% of sites have poor filtering, which makes it almost impossible to narrow a generic list.
- 14% don't allow multi-select within a filter.
- 38% don't offer filters for attributes they already show in list items.
- Abandonment was 67–90% on sites with mediocre list usability, against 17–33% on sites that were only slightly optimised.

### 1.6 Mobile
From [Baymard UX statistics](https://baymard.com/learn/ux-statistics) and the [mobile benchmark](https://baymard.com/research-articles/mobile-ux-ecommerce):
- About three-quarters of mobile sites are "mediocre" overall (2026 benchmark of 150+ sites).
- 61% use the wrong keyboard type for one or more fields.
- 66% place tap targets too close together, and 32% make them too small.
- 59% of homepages use aggressive ads, pop-ups or sign-up overlays.
- 75% of sites that use carousels implement them poorly.

---

## 2. Nielsen Norman Group: ecommerce guidelines

### 2.1 Product page ([NN/g, "Ecommerce Product Pages", 2019](https://www.nngroup.com/articles/ecommerce-product-pages/))
**Core, must-have elements:**
- a descriptive product name
- recognisable images, with an enlarged view
- the full price, including product-specific charges
- clear options for variants
- availability
- an add-to-cart control that gives feedback when used
- a concise description

**Nice to have:** ratings and reviews (sortable and filterable by rating), extra images, video, zoom, related products, wishlist.
**Only if done flawlessly:** AR or virtual try-on, photo and video reviews, 360° views, customisation tools.

**Further guidance:**
- Put key information first. Shoppers skim.
- Explain jargon.
- Keep variant and category information consistent so products can be compared. Use comparison tables for spec-heavy categories.
- Separate positive and negative reviews. Shoppers often read the worst reviews first.
- Show reviewer context (size, use case) and a "verified purchase" label.
- Show availability per variant.
- Give persistent feedback after add-to-cart, with an easy way to keep shopping.

### 2.2 Homepage, categories and listings ([NN/g, 2018](https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/))
- The homepage should say what you sell and how you differ, and make it easy to start shopping. Avoid clutter.
- Show top-level categories in the main navigation rather than hiding them behind a single "Shop" link.
- Use **polyhierarchy**: an item can appear under several parent categories.
- On combined category/listing pages, show subcategories **separately from filters**, above the results.
- Each listing item needs, at minimum, a concise name, a large enough image, indicators of other colours or options, and the **price**. Ratings, badges, stock status and quick view are helpful extras.

### 2.3 Other relevant NN/g guidance ([topic index](https://www.nngroup.com/topic/e-commerce/))
- **AI review summaries** ([2025](https://www.nngroup.com/articles/ai-reviews/)) help shoppers judge a product quickly. Link each theme back to the underlying reviews.
- **Status trackers** ([2026 video](https://www.nngroup.com/videos/status-trackers/)) should be easy to find and use plain-language stages. This applies directly to order tracking.
- **Transactional notifications** ([2022](https://www.nngroup.com/articles/transactional-notifications/)) should be concise, timely and urgent-only. Pick SMS or push according to context.
- **Language switchers** ([2023](https://www.nngroup.com/videos/language-switchers/)) should be easy to find and labelled in their own language, for example "اردو" rather than "Urdu".
- **Translate user-generated content** ([2022](https://www.nngroup.com/articles/translate-user-generated-content/)) automatically, or offer a "Translate all" control. This is relevant for mixed Urdu and English reviews.
- **Livestream commerce** ([2023–24](https://www.nngroup.com/articles/successful-livestream-ecommerce-guidelines/)): keep the purchase path inside the stream short.
- **Comparison tables** ([2024](https://www.nngroup.com/articles/comparison-tables/)) work when shoppers are weighing a few items across many attributes.
- **Diverse models** ([2022](https://www.nngroup.com/articles/diverse-models-ecom/)) raise shopper confidence in fashion.

---

## 3. Performance: Core Web Vitals and conversion

### 3.1 Targets (Google "good" thresholds, measured at the 75th percentile of field data)
| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP (loading) | ≤ 2.5 s | 2.5–4.0 s | > 4.0 s |
| INP (responsiveness; replaced FID in March 2024) | ≤ 200 ms | 200–500 ms | > 500 ms |
| CLS (visual stability) | ≤ 0.1 | 0.1–0.25 | > 0.25 |

Source: [web.dev/vitals](https://web.dev/articles/vitals).

### 3.2 Case studies with numbers
| Company | Change | Business result | Source |
|---|---|---|---|
| Deloitte/Google study (37 brands) | Mobile speed 0.1s faster | Retail conversion **+8.4%**, AOV **+9.2%**; travel +10.1% | [web.dev, 2020](https://web.dev/case-studies/milliseconds-make-millions) |
| Rakuten 24 | CWV optimisation (A/B test) | Revenue per visitor **+53.37%**, conversion **+33.13%** | [web.dev](https://web.dev/case-studies/rakuten) |
| Farfetch | LCP / CLS / TTI analysis | **−1.3% conversion per +100ms LCP**; −3.1% exit rate per 0.01 CLS improvement; +2.8% conversion per 1s faster TTI | [web.dev](https://web.dev/case-studies/farfetch) |
| Vodafone | 31% better LCP (A/B test) | Sales **+8%**, lead-to-visit +15%, cart-to-visit +11% | [web.dev, 2021](https://web.dev/case-studies/vodafone) |
| redBus | INP optimisation | Sales **+7%** | [web.dev](https://web.dev/case-studies/redbus-inp) |
| Trendyol (marketplace) | INP cut by 50% (about 1,400ms to 650ms p75) | Listing-to-PDP click-through +1% | [web.dev](https://web.dev/case-studies/trendyol-inp) |
| Nuvemshop | LCP improved 68% through image prioritisation; CWV pass rate 48% to 72% | Mobile organic conversion **+8.9%** | [web.dev, 2026](https://web.dev/case-studies/nuvemshop) |
| Mainline Menswear | PWA | Conversion **+55%**, bounce −10% | [web.dev](https://web.dev/case-studies/mainline-mensware) |
| Lancôme | PWA rebuild | Conversion +17%, time to interactive −84% | [web.dev](https://web.dev/case-studies/lancome) |

**Page-speed reference statistics:**
- As mobile load time goes from 1s to 3s, bounce probability rises 32% ([Think with Google, 2017](https://thinkwithgoogle.com/data/page-load-time-statistics)).
- 53% of mobile visits are abandoned when a page takes more than 3s to load (Think with Google, 2016–17, cited by [AMP](https://www.ampproject.org/latest/blog/new-industry-benchmarks-for-mobile-page-speed/)).
- Shopify's analysis found that stores with better INP convert more even after controlling for load time, and that LCP and INP matter more than CLS ([Shopify](https://www.shopify.com/pk/enterprise/blog/store-speed-conversion)).

### 3.3 Performance checklist
- [ ] **[P0]** Performance budget: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75 on a **mid-range Android over 4G**. This is the typical Pakistani device, not a flagship.
- [ ] **[P0]** Server-render or statically generate the homepage, PLP and PDP. Edge-cache anonymous HTML.
- [ ] **[P0]** Give the LCP image `fetchpriority="high"` and preload it. Never lazy-load the above-the-fold hero or the first PDP image (this was Nuvemshop's main fix).
- [ ] **[P0]** Serve AVIF/WebP with responsive `srcset` through an image CDN, and resize seller uploads on ingest.
- [ ] **[P0]** Reserve space for images, ads and banners (set width and height or aspect-ratio) to prevent CLS.
- [ ] **[P1]** Keep tasks short: split long JS tasks (`scheduler.yield`), debounce scroll and input handlers (the redBus and Trendyol fixes), and cap third-party scripts.
- [ ] **[P1]** Measure real users (RUM) with the `web-vitals` library, broken down by page type and device class. Alert on regressions.
- [ ] **[P1]** Use Speculation Rules to prerender likely next pages (PLP to PDP).
- [ ] **[P2]** Add a "lite mode" for 2G/3G or Data Saver users: fewer images, no autoplay video.

---

## 4. Page-by-page best-practice checklists

### 4.1 Global (every page)
- [ ] **[P0]** Persistent, prominent search bar. On mobile, put it at the top of the homepage, PLP and PDP. 22% of sites don't feature search prominently ([Baymard](https://baymard.com/learn/ux-statistics)).
- [ ] **[P0]** Cart icon with an item count. Account and help entry points.
- [ ] **[P0]** Language switcher (English / اردو) and a delivery-location selector (city) that drives delivery estimates.
- [ ] **[P0]** Tap targets at least 24×24 CSS px (WCAG 2.2 minimum). Aim for 44–48 px, the Apple and Material guidance.
- [ ] **[P0]** Correct keyboard types: `inputmode="tel"` for phone, `numeric` for OTP, `email` for email. Set `autocomplete` attributes.
- [ ] **[P1]** No full-screen interstitial pop-ups on entry. Use a small, delayed bottom sheet at most.
- [ ] **[P1]** Consistent help (chat/WhatsApp, help centre) in the same place on every page. This is WCAG 3.2.6.

### 4.2 Homepage
- [ ] **[P0]** State the value proposition in a few words, for example "Genuine products · Cash on Delivery · 7-day easy returns".
- [ ] **[P0]** Category grid of icons and labels visible above the fold. Use real category names, not marketing names.
- [ ] **[P0]** Show a varied product mix. Avoid a homepage made only of promotions.
- [ ] **[P1]** Personalised rows for logged-in or returning users: "Continue shopping", "Recently viewed", "Recommended for you", "Buy again".
- [ ] **[P1]** Carousels: user-controlled, with no auto-rotation, or a visible pause control (WCAG 2.2.2). Limit to 3–5 slides. 75% of carousel implementations are poor.
- [ ] **[P1]** Flash-sale and campaign modules with **truthful** countdowns only (see section 8).
- [ ] **[P1]** Trust strip: payment logos (COD, JazzCash, Easypaisa, cards), returns policy, authenticity guarantee.
- [ ] **[P2]** Store and brand spotlights ("Mall" or official stores, as in DarazMall).

### 4.3 Category and listing page (PLP)
- [ ] **[P0]** Show subcategories as chips or tiles above results, separate from filters (NN/g).
- [ ] **[P0]** **Category-specific filters.** Every attribute shown in a list item must be filterable (38% of sites fail this). Examples: size, colour, brand, price, rating, delivery speed, "COD available", seller type (official / verified), "free delivery", location / ships from.
- [ ] **[P0]** Multi-select within a filter (OR logic), combining across filters (AND logic). Show result counts on filter values.
- [ ] **[P0]** Applied filters shown as removable chips above results, plus "Clear all".
- [ ] **[P0]** On mobile, open filters in a full-screen sheet with a sticky "Show N results" button. Keep sort separate from filter. Show the most-used filters as horizontal chips.
- [ ] **[P0]** Each list item shows: image, name with key attributes, price (with strikethrough only if the reference price is genuine), rating and count, delivery promise or "Free delivery", colour swatches, and an out-of-stock state.
- [ ] **[P0]** Hit area: the whole card is tappable, plus an explicit wishlist heart ([Baymard on mobile hit areas](https://baymard.com/research-articles/mobile-product-list-hit-areas)).
- [ ] **[P1]** Pagination: "Load more" button or hybrid infinite scroll, with a working footer and back-button scroll restoration. Returning from a PDP must restore the exact position.
- [ ] **[P1]** Sort options: Best match (default), Price low to high and high to low, Newest, Top rated, Best selling.
- [ ] **[P1]** Image toggle on hover (desktop) or swipe (mobile) to see alternate images.
- [ ] **[P2]** Compare (2–4 items) for electronics and appliances.

### 4.4 Search
- [ ] **[P0]** **Typo tolerance and fuzzy matching**, plus stemming and plurals.
- [ ] **[P0]** **Multilingual and transliteration support:** English, Urdu script, and Roman Urdu. For example, "joote", "jootay" and "جوتے" should all map to shoes. Build synonym dictionaries for local terms, such as "kurta / kurti / shalwar kameez" and "mobile / cell / phone".
- [ ] **[P0]** Support Baymard's key query types: exact product, product type, feature ("waterproof"), problem ("for dry skin"), compatibility ("iPhone 15 case"), non-product ("return policy"), slang and abbreviations, and symbols and units ("55 inch", "1.5 ton").
- [ ] **[P0]** **Autocomplete:**
  - 6–10 suggestions, with the typed text shown and the completion **highlighted** (bold).
  - Category scope suggestions, such as "headphones in Electronics".
  - Recent searches (deletable) and trending searches.
  - Spelling correction inside autocomplete.
  - Product thumbnails only as a secondary block.
  - Fully keyboard-operable, using the ARIA combobox pattern.
- [ ] **[P0]** **Zero results are not allowed to be a dead end:**
  - Show "Did you mean…" or auto-correct with an "instead search for X" link.
  - Show partial matches and relaxed queries, popular items in the inferred category, and help or contact options.
  - Log every zero-result query for weekly merchandising review.
- [ ] **[P1]** Results page shows the query, the result count, category refinements and the same filters as the PLP.
- [ ] **[P1]** Ranking blends relevance, sales velocity, conversion rate, ratings, stock and seller quality. **Clearly label sponsored placements.**
- [ ] **[P1]** Visual search (camera or photo) in the app. This is common on Daraz, Shopee and AliExpress.
- [ ] **[P2]** Voice search in Urdu.
- [ ] **[P2]** Natural-language or AI search ("gift for my father under 5000").

### 4.5 Product detail page (PDP)
**Gallery**
- [ ] **[P0]** At least 5 images: front, back, detail, **in-scale or in-use** (42% of users struggle to judge size), and what's in the box. Swipeable on mobile, with a dot or thumbnail indicator, pinch-zoom and full-screen view.
- [ ] **[P0]** Seller image standards enforced on upload: minimum resolution, white-background main image, no watermarks or text overlays on the main image.
- [ ] **[P1]** Product video, plus customer photos and videos linked from the gallery.

**Title, price and offers**
- [ ] **[P0]** Clear title. Price shown in large type. A strikethrough "was" price only if it was the genuine prior price (see EU Omnibus and DFA rules in section 8). Discount % calculated honestly.
- [ ] **[P0]** Collectable vouchers and bank / wallet offers shown as "Save Rs X with JazzCash". Show the **net price after the best eligible voucher**. Hidden voucher maths frustrates users.
- [ ] **[P1]** Instalment / BNPL display where available, as "Rs X/month".

**Variants**
- [ ] **[P0]** Variant selectors as buttons or swatches, not dropdowns, for size and colour. Unavailable combinations shown greyed out, with a "notify me" option.
- [ ] **[P0]** Changing a variant updates the image, price, stock and SKU without a page reload. Each variant has a shareable URL.
- [ ] **[P0]** Size guide inline, in local sizing (PK / UK / EU / US), with a fit summary from reviews ("Runs small").
- [ ] **[P0]** Add-to-cart fails gracefully if no variant is chosen: scroll to the selector and highlight it. Don't use a disabled button with no explanation.

**Delivery and returns (the top abandonment drivers)**
- [ ] **[P0]** **Delivery estimate as a date range for the user's city**, for example "Get it by Thu 12 – Sat 14 Dec to Lahore". Show it before the user goes to the cart.
- [ ] **[P0]** Delivery fee or a free-delivery threshold shown on the PDP (64% look for it; 43% of sites omit it).
- [ ] **[P0]** COD availability badge. Return / warranty summary ("7-day free return", "1-year brand warranty") linking to a plain-language policy.
- [ ] **[P1]** Cutoff countdown, only when real: "Order within 2h 15m for next-day delivery in Karachi".

**Seller trust (marketplace-specific)**
- [ ] **[P0]** Seller card: name, rating, % positive, ship-on-time rate, response rate or time, years on the platform, and badges (Official Store, Verified). "Visit store" and "Chat" links.
- [ ] **[P1]** "Other sellers" offer list (buy box), with clear criteria for the default offer.

**Reviews and Q&A**
- [ ] **[P0]** Rating summary: average, count, distribution histogram, and filters by star rating, "with photos", and variant.
- [ ] **[P0]** "Verified purchase" label. Reviewer context shown (size bought, city).
- [ ] **[P1]** AI review summary of pros and cons, citing the underlying reviews ([NN/g 2025](https://www.nngroup.com/articles/ai-reviews/)).
- [ ] **[P1]** Q&A: search existing questions, answers from the seller and buyers, "Ask a question" that notifies past buyers.

**Purchase controls**
- [ ] **[P0]** **Sticky bottom bar on mobile** with price, Add to Cart and Buy Now. "Buy Now" skips the cart and goes straight to checkout, which is the Daraz and Shopee pattern.
- [ ] **[P0]** After add-to-cart: a non-blocking confirmation (toast or bottom sheet) with "View cart" and "Continue shopping", and the cart count animates (NN/g).
- [ ] **[P1]** Wishlist / save and share (WhatsApp first), at the top right of the gallery.

**Content and recommendations**
- [ ] **[P0]** Key specs as a scannable bullet list or table first, then the full description. Urdu translation available.
- [ ] **[P1]** "Frequently bought together" and "Similar items" below the purchase area, not above it. Keep the number of modules focused (NN/g warns against too many).

### 4.6 Cart
- [ ] **[P0]** Group items **by seller / shop**, showing each seller's delivery fee and estimated date. Multi-seller orders show separate parcels clearly.
- [ ] **[P0]** Full cost breakdown: subtotal, delivery per seller, discounts, voucher, and **total payable**. No new fees may appear later at checkout.
- [ ] **[P0]** Quantity stepper with − and + buttons (95% of sites get this wrong). Remove with undo. "Move to wishlist".
- [ ] **[P0]** Select or deselect items for checkout (checkboxes), which is the marketplace norm.
- [ ] **[P0]** Voucher / promo field shown collapsed as a "Have a voucher?" link to avoid sending users off to hunt for codes. Auto-apply the best voucher the user already holds.
- [ ] **[P0]** Free-delivery progress bar ("Add Rs 350 more for free delivery").
- [ ] **[P1]** Stock and price-change notices for items that changed since they were added.
- [ ] **[P1]** Persistent cart across devices for logged-in users, and stored locally for guests.
- [ ] **[P1]** Gift option (68% of sites lack one). Matters around Eid and wedding season.

### 4.7 Checkout
**Structure**
- [ ] **[P0]** **A single page with collapsible sections, or a short accordion** (address → delivery → payment → review). Collapse completed steps into editable summaries (72% fail this). Either one-page or multi-step can work; what matters is the number of fields and how clear the flow is. Prioritise few fields and no surprises.
- [ ] **[P0]** **Guest checkout as the most prominent option**, or better for Pakistan, **phone number + OTP as the only identity step**. Create the account silently and offer a password or social login on the confirmation page.
- [ ] **[P0]** Order summary always visible: sticky on desktop, collapsible on mobile.

**Address**
- [ ] **[P0]** Target 7–8 fields in total. For Pakistan: Full name, Mobile, City (searchable list), Area/Locality (searchable, dependent on city), Address line (house/street/block), and Landmark (optional but strongly encouraged). Postal code optional (see section 9).
- [ ] **[P0]** Address autocomplete (Google Places or a local gazetteer) **plus a map pin drop** with "use my current location". Store GPS coordinates for the courier.
- [ ] **[P0]** Label types: Home, Office, Other. Saved address book with a default.
- [ ] **[P0]** Explain why the phone is needed: "The courier will call this number before delivery."
- [ ] **[P0]** Mark required **and** optional fields. Validate inline after a field loses focus. Give specific errors ("Enter an 11-digit mobile number starting with 03"). Auto-format the phone number as `03XX-XXXXXXX`.
- [ ] **[P1]** WCAG 3.3.7 Redundant Entry: "Billing same as delivery" ticked by default. Never ask for the same information twice.

**Delivery options**
- [ ] **[P0]** Show **dates, not speeds**: "Standard – Rs 150 – Thu 12 Dec". Include all options (standard, express, same-day in metro areas, pickup point / collection point).
- [ ] **[P1]** Pickup points or lockers, which helps reduce COD failures and address problems.

**Payment**
- [ ] **[P0]** Payment methods in order of local popularity: **Cash on Delivery**, JazzCash, Easypaisa, debit/credit card (3-D Secure), bank transfer / Raast, and BNPL where available.
- [ ] **[P0]** **COD flow:**
  - Show any COD fee up front, and the cash amount to prepare.
  - Offer a "pay online and save Rs X" nudge. It must be optional, not a guilt-trip.
  - Send an order confirmation by SMS/WhatsApp with a one-tap confirm or cancel. This cuts fake orders and RTO.
  - Use a risk-scored COD limit, with a prepaid requirement only for high-risk patterns, and explain why ("COD unavailable for orders above Rs X at this address").
  - Let the customer open the parcel before paying, if policy allows, and state the policy clearly.
- [ ] **[P0]** Wallet flows (JazzCash/Easypaisa): deep link into the wallet app, or an in-page OTP / MPIN prompt. Show a clear "waiting for approval in your app" state with a timeout and retry. **Keep the order** if payment fails and offer "Switch to COD".
- [ ] **[P0]** Card form: number field with brand detection and spacing, expiry MM/YY, CVV with a tooltip, and `autocomplete="cc-number"` and related attributes. Saved cards are tokenised.
- [ ] **[P0]** **OTP:**
  - 4–6 digit numeric input with `autocomplete="one-time-code"` (iOS autofill) and the Android SMS Retriever / WebOTP API.
  - A resend timer (30–60s) with a fallback to a voice call or WhatsApp OTP.
  - Pasting the full code works. No separate boxes that break paste.
  - This satisfies WCAG 3.3.8 Accessible Authentication: no transcription puzzles, and copy-paste is allowed.
- [ ] **[P0]** Trust signals near the pay button: secure-payment badge, returns summary, support contact. The button label names the action and amount: "Place order – Rs 4,350".
- [ ] **[P1]** Express checkout for returning users: one-tap "Buy again" with a saved address and payment.

**Confirmation page**
- [ ] **[P0]** Order number, a per-seller parcel breakdown with **delivery dates**, payment status, and what happens next ("You'll get an SMS when it ships").
- [ ] **[P0]** Account creation or password set-up offer here, with specific benefits: track orders, faster checkout, saved addresses. 57% of sites don't list compelling benefits ([Baymard 2025](https://baymard.com/research-articles/post-checkout-ux-best-practices)).
- [ ] **[P1]** App install prompt and push opt-in, explained in context: "Get live delivery updates".

### 4.8 Order tracking
- [ ] **[P0]** A status tracker with plain-language stages: Placed → Confirmed → Packed → Shipped (courier + tracking number) → Out for delivery → Delivered. It should be easy to find from the account page, the confirmation email/SMS and the home screen ([NN/g status trackers, 2026](https://www.nngroup.com/videos/status-trackers/)).
- [ ] **[P0]** Each parcel tracked separately in multi-seller orders.
- [ ] **[P0]** Proactive notifications at each stage by push, SMS or WhatsApp. "Out for delivery" includes the rider's contact and the COD amount due.
- [ ] **[P0]** Guest tracking by order number plus phone number. No login required.
- [ ] **[P1]** Delay handling: proactive apology, a new date, and compensation where applicable. Never leave the status silent.
- [ ] **[P1]** Delivery-attempt-failed flow: reschedule, change address or landmark, or switch to a pickup point.
- [ ] **[P2]** Live map tracking for same-day delivery in metro areas.

### 4.9 Returns and refunds
- [ ] **[P0]** A plain-language policy, linked from the PDP, cart, checkout and order page. Avoid legal jargon (10% of sites use it).
- [ ] **[P0]** Self-service flow from the order: pick items → reason (with photo upload for "damaged" or "not as described") → refund method → drop-off or pickup → printable or QR label.
- [ ] **[P0]** Refund options: original method, platform wallet (instant), or bank / wallet transfer for COD orders. Show the timelines.
- [ ] **[P0]** Return status tracker, mirroring order tracking.
- [ ] **[P1]** Seller dispute and escalation path with a platform guarantee ("A-to-Z" / "Daraz Guarantee" style).

### 4.10 Account
- [ ] **[P0]** Sign in with phone + OTP as the primary method. Google and Apple sign-in. Email + password optional. Simple password rules (82% of sites are too strict). Show-password toggle. Passkeys from P1.
- [ ] **[P0]** Orders (with tracking, buy again, return, review), addresses, payment methods, wallet / vouchers, wishlist, followed stores, notification preferences, language, help, and **delete account / data export**.
- [ ] **[P1]** "To review" queue for delivered items, which drives review volume.

### 4.11 Wishlist and saved items
- [ ] **[P0]** Heart icon on PLP cards and the PDP. Guests can save to a local wishlist, then merge it at login.
- [ ] **[P1]** Price-drop and back-in-stock alerts on wishlist items, with the user's opt-in. These are high-intent triggers.
- [ ] **[P1]** Multiple lists ("Eid", "Wedding", "Home"), shareable over WhatsApp.
- [ ] **[P2]** Move all items to the cart.

### 4.12 Notifications (push, SMS, WhatsApp, email)
- [ ] **[P0]** Separate **transactional** messages (order, payment, delivery) from **promotional** ones. Users can switch off promotions without losing transactional updates.
- [ ] **[P0]** Ask for push permission **in context**, after a first order or wishlist add, with a soft pre-prompt that explains the value. Don't ask on first launch.
- [ ] **[P0]** Granular preference centre: categories, channels and quiet hours. Respect local time, and Ramadan timing.
- [ ] **[P1]** Lifecycle flows by priority: abandoned cart (1h / 24h), browse abandonment, price drop, back in stock, post-delivery review request, win-back.
- [ ] **[P1]** Frequency caps per user per day across all channels.
- [ ] **[P1]** WhatsApp Business API for order updates, the dominant channel in Pakistan. Use template messages and opt-in only.

---

## 5. Mobile app UX patterns and PWA vs native

### 5.1 Navigation and layout
- [ ] **[P0]** **Bottom navigation bar with 4–5 destinations** (Material guidance is 3–5; Apple's tab bar guidance is similar). Typical marketplace set: **Home · Categories · (Feed / Live / Deals) · Cart · Account**. Use icon plus label, and always show the label.
- [ ] **[P0]** Primary actions in the thumb zone: sticky Add to Cart / Buy Now at the bottom, bottom sheets for filters and variants.
- [ ] **[P0]** Search fixed at the top of the Home and Categories tabs.
- [ ] **[P0]** Support the system Back gesture (Android) and swipe-back (iOS) predictably. Each tab keeps its own navigation stack and scroll position.
- [ ] **[P1]** Gestures stay secondary: swipe for the image gallery, pull to refresh, swipe-to-delete in the cart **with a visible alternative** (WCAG 2.5.7 Dragging Movements requires a single-pointer alternative).
- [ ] **[P1]** Skeleton screens rather than spinners. Optimistic UI for add-to-cart and wishlist.
- [ ] **[P1]** Offline and poor-network states: cached home and categories, queued actions, clear "You're offline" banners.
- [ ] **[P1]** Deep links and universal links for every PDP, PLP, campaign and order, so messages open the app at the right screen (with a web fallback).
- [ ] **[P2]** Home-screen widgets (order tracking) and app shortcuts (Search, Orders, Scan).

### 5.2 Push notifications benchmarks
- Ecommerce push CTR is about **3.05% on iOS and 3.78% on Android** (Pushwoosh 2025 study, 600+ apps, cited by [MobiLoud](https://www.mobiloud.com/blog/push-notification-statistics); see also [Pushwoosh](https://www.pushwoosh.com/blog/push-notification-benchmarks/)).
- Median retail opt-in is about **43.5% on iPhone and 50% on Android** ([Airship 2025 benchmarks](https://growth.airship.com/rs/313-QPJ-195/images/Airship-2025-Push-Notification-Benchmarks-EN.pdf?version=0), via MobiLoud). Since Android 13, Android also requires opt-in, and Airship reports that the rates have converged (2026).

### 5.3 PWA vs native: recommendation
| Factor | PWA / mobile web | Native app |
|---|---|---|
| Reach / acquisition (SEO, shared links, no install) | **Strong** | Weak |
| Device storage on low-end Android | **Light** | Heavy |
| Push notifications | Android good; iOS only after "Add to Home Screen" (iOS 16.4+) | **Full** |
| Payments / wallet deep links, camera, biometrics, widgets | Partial | **Full** |
| Retention and loyalty (games, coins, livestream) | Moderate | **Strong** |
| Evidence | Mainline +55% conversion, Lancôme +17% ([web.dev](https://web.dev/case-studies/mainline-mensware)); Flipkart Lite +70% conversion (secondary sources, [Elogic](https://elogic.co/blog/best-examples-of-progressive-web-apps-pwa-in-retail-and-ecommerce)) | Marketplaces such as Daraz, Shopee and Temu push app-only vouchers |

**Recommendation:** Build both.
- A **fast, installable PWA-grade mobile web** for acquisition, SEO and low-storage users.
- **Native apps** (or a shared-codebase approach such as React Native or Flutter) for loyalty, push and gamification.
- Share the design system and APIs between them.
- Don't force an app install on web shoppers. Don't make "app-only prices" the only path; offer them as a nudge.

**App retention benchmarks:** Ecommerce apps retain about 12% of users on Day 1, 6% on Day 7 and **2% on Day 30** ([Adjust, 2025 data](https://www.adjust.com/blog/what-makes-a-good-retention-rate/)). UXCam reports a median of 18% / 5% / 2% ([UXCam](https://uxcam.com/blog/mobile-app-retention-benchmarks/)). Plan for steep early drop-off and put effort into the first-week experience.

---

## 6. Trust, social proof and reviews

### 6.1 Evidence
- Five reviews give a **270% higher purchase likelihood** than none. Most of the uplift comes within the first 5–10 reviews ([Spiegel Research Center, 2017](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)). A perfect 5.0 average is treated with suspicion. Vendor analyses put the sweet spot at about 4.2–4.5 ([ConsumerAffairs](https://brands.consumeraffairs.com/resources/star-rating-impact)); this is a vendor framing, not Spiegel's own wording.
- 95% of 21,279 consumers regularly read reviews (PowerReviews, June 2025 survey, [PowerReviews guide](https://www.powerreviews.com/?p=31325)).
- Shoppers who interact with customer photos and videos convert about **91–104% more** ([PowerReviews](https://www.powerreviews.com/visual-ugc/)). These are vendor figures; treat them as directional.
- 19% abandon because they don't trust the site with card details ([Baymard 2026](https://baymard.com/lists/cart-abandonment-rate)).

### 6.2 Trust checklist
- [ ] **[P0]** Authenticity programme: "Official Store", "Verified Seller" and "100% Authentic" badges, each backed by verification and an explanation one tap away.
- [ ] **[P0]** Platform buyer protection ("EFILYM Guarantee"): refund if the item is not received or not as described. Show it on the PDP, cart and checkout.
- [ ] **[P0]** Visible support: help centre, chat, WhatsApp, phone hours, physical business address and NTN/company details in the footer.
- [ ] **[P0]** Seller performance metrics shown publicly.
- [ ] **[P1]** Social proof that is **true and dated**, for example "1.2k sold" (lifetime, verifiable) or "120 bought in the past week". Never invent "X people are viewing this".

### 6.3 Review collection and display
- [ ] **[P0]** Only verified buyers can rate. Ask for a review 2–3 days after delivery, by push or WhatsApp, with one-tap stars first and then optional text, photos and video.
- [ ] **[P0]** Accept photo and video uploads with automatic compression. Feature "reviews with media" in a filter and in the gallery.
- [ ] **[P1]** Rate the seller and the delivery separately from the product, so logistics problems don't hurt product ratings.
- [ ] **[P1]** Incentives (coins) for **honest** reviews only. The reward must not depend on sentiment, and incentivised reviews must be disclosed.

### 6.4 Review moderation (legal and policy)
- [ ] **[P0]** Publish all genuine reviews, **including negative ones**. Suppressing negative reviews is illegal under the FTC's consumer reviews rule (in force **21 Oct 2024**), which also bans fake, AI-generated, purchased and undisclosed insider reviews, with civil penalties for knowing violations ([FTC, Aug 2024](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials)). The EU Omnibus Directive similarly requires traders to say whether and how they check that reviews come from real buyers.
- [ ] **[P0]** Publish moderation criteria. Remove only for clear reasons: abuse, personal data, off-topic content, spam, or illegal content.
- [ ] **[P0]** Fraud detection: velocity checks, device and IP clustering, seller-linked accounts, text similarity and LLM-generated text signals, and review-for-refund schemes.
- [ ] **[P0]** Sellers can **reply publicly** but cannot delete reviews. 80% of sites ignore negative reviews ([Baymard](https://baymard.com/learn/ux-statistics)), so make seller responses an SLA.
- [ ] **[P1]** "Report review" control. Show a "Verified purchase" label and the variant purchased.
- [ ] **[P1]** Translate reviews between Urdu and English with a "See original" toggle ([NN/g](https://www.nngroup.com/articles/translate-user-generated-content/)).

---

## 7. Accessibility: WCAG 2.2 AA and the European Accessibility Act

### 7.1 Legal context
- **WCAG 2.2** became a W3C Recommendation on 5 October 2023. It added 9 success criteria and removed 4.1.1 Parsing ([W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)).
- **The European Accessibility Act (Directive 2019/882) has applied since 28 June 2025** to ecommerce services offered to EU consumers.
  - Compliance is presumed through **EN 301 549**. The current v3.2.1 maps to WCAG 2.1 AA, and a WCAG 2.2-based revision is in progress.
  - **Microenterprises** (fewer than 10 staff and at most €2M turnover or balance sheet) are exempt for services.
  - Services already provided under earlier contracts have transition periods.
  - Penalties are set by each member state.
  - Sources: [Bird & Bird 2025](https://www.twobirds.com/en/insights/2025/a-guide-to-navigating-the-european-accessibility-act-for-online-retailers-service-providers-and-plat), [Level Access](https://www.levelaccess.com/blog/eu-accessibility-requirements-and-eaa-compliance/).
- **For EFILYM:** The EAA only applies if EFILYM sells to EU consumers. Even so, **build to WCAG 2.2 AA from day one**. Retrofitting is expensive, and accessible flows (clear forms, large targets, simple OTP) also lift conversion for all users on low-end phones.

### 7.2 WCAG 2.2 AA checklist for ecommerce
**New in 2.2 (high impact for commerce):**
- [ ] **[P0]** 2.4.11 Focus Not Obscured: sticky headers, the sticky Add-to-Cart bar and cookie banners must not hide the focused element.
- [ ] **[P0]** 2.5.7 Dragging Movements: price-range sliders, carousels and swipe-to-delete need tap or typed alternatives, such as min/max price inputs and arrow buttons.
- [ ] **[P0]** 2.5.8 Target Size (Minimum): 24×24 CSS px. Watch filter checkboxes, swatches, quantity steppers and star ratings.
- [ ] **[P0]** 3.2.6 Consistent Help: help or chat in the same place on every page.
- [ ] **[P0]** 3.3.7 Redundant Entry: don't make users re-type addresses. Pre-fill billing from delivery.
- [ ] **[P0]** 3.3.8 Accessible Authentication: allow paste and password managers, support OTP autofill. No cognitive CAPTCHAs; use invisible or risk-based bot checks.

**Core criteria commonly failed in commerce:**
- [ ] **[P0]** Alt text on product images. Seller tooling should require it, with an AI suggestion that the seller edits. Decorative images get `alt=""`.
- [ ] **[P0]** Colour contrast of 4.5:1 for text and 3:1 for UI and graphics. Don't rely on colour alone for sale prices, swatches, stock status or errors. Swatches need text names.
- [ ] **[P0]** Everything works with a keyboard: mega-menus, filters, the autocomplete combobox, carousels, modals (with focus trap and restore), and the gallery.
- [ ] **[P0]** Forms have programmatic labels, `autocomplete` tokens, errors linked through `aria-describedby`, and an error summary on submit.
- [ ] **[P0]** Status messages announced through `aria-live`: "Added to cart", filter result counts, voucher applied (4.1.3).
- [ ] **[P0]** Pause controls for auto-moving carousels and countdowns (2.2.2). Session timeouts in checkout and wallet payments give a warning and can be extended (2.2.1).
- [ ] **[P0]** Reflow at 320 CSS px and text resize to 200% without loss of content.
- [ ] **[P1]** Captions on product and review videos. Transcripts for livestream replays.
- [ ] **[P1]** Native apps: support Dynamic Type and Android font scaling, VoiceOver and TalkBack labels, and the system reduce-motion setting.
- [ ] **[P1]** Accessibility statement page with a feedback contact (required under the EAA).
- [ ] **[P1]** Automated checks (axe) in CI, plus manual screen-reader testing of the core purchase flow every release.

---

## 8. Personalisation, gamification and dark patterns

### 8.1 Personalisation and recommendation UX
- [ ] **[P0]** Cold start: ask nothing up front. Infer from location, device, referral and first clicks. Offer an optional 2-tap interests picker after a few sessions.
- [ ] **[P0]** Modules with clear purpose and labels: "Because you viewed X", "Recently viewed", "Buy again", "Frequently bought together", "Trending in Lahore".
- [ ] **[P0]** Transparency and control: a "Why am I seeing this?" link, a "Not interested" option on cards, and clearable browsing history. Under the EU DSA, very large platforms must offer at least one recommender option **not based on profiling** (Art. 38). Plan the toggle now.
- [ ] **[P1]** Keep diversity and serendipity in the mix. Avoid narrowing the feed to one category after a single click.
- [ ] **[P1]** Personalised **pricing** is risky. Don't personalise prices by profile. The proposed DFA restricts personalised pricing aimed at minors, and EU law already requires disclosure of personalised pricing (Omnibus Directive).
- [ ] **[P1]** Sponsored products clearly labelled "Ad" or "Sponsored" in all placements (DSA Art. 26, FTC).

### 8.2 Gamification: what the big marketplaces do
| Pattern | Who uses it | Ethical use | Problematic version |
|---|---|---|---|
| Coins / gems for check-in and missions | Daraz (coins, Mission 11.11 with 1.5M+ participants), Shopee Coins | Clear value, no expiry pressure, optional | Points that expire quickly to force purchases; unclear conversion value |
| Collectable vouchers | Daraz, Shopee | Auto-apply the best voucher, show the net price | Vouchers that stack confusingly; "collect before it's gone" pressure |
| Mega-sale events (11.11, 12.12) | Daraz, Shopee, Alibaba | Real, published sale windows | Inflating the reference price before the sale |
| Mini-games (Shake Shake, farm, spin) | Daraz, Shopee, Temu | Optional, in their own section, with odds disclosed | **Forced** wheel to enter the store, hidden reward conditions (Temu, flagged by the EU) |
| Group buying / referrals | Temu, Pinduoduo | Transparent reward | Endless "one more friend" progress bars |
| Flash deals with countdown | All | Real end time and real stock | Fake timers that reset; false "only 2 left" |

Sources: [Daraz gamification (TechJuice)](https://www.techjuice.pk/?p=120273); [Daraz 11.11 2025 (ProPakistani)](https://propakistani.pk/2025/11/07/daraz-pakistans-11-11-returns-as-the-big-boss-of-savings-this-year/amp/); [EU CPC action on Temu, Nov 2024](https://www.lewissilkin.com/insights/2024/11/18/european-commission-and-national-authorities-call-on-temu-to-comply-with-eu-consu-102jows) (the action covers forced spin-the-wheel, fake discounts, false scarcity and false deadlines; a separate DSA case covers addictive design).

**Gamification guardrails for EFILYM:**
- [ ] **[P0]** Every game is optional and never blocks shopping.
- [ ] **[P0]** Rules, odds and reward conditions are disclosed before play.
- [ ] **[P0]** No real-money-like loot boxes or random paid rewards. This avoids gambling-law risk, which matters in Pakistan as well.
- [ ] **[P0]** Coin value shown in rupees. Expiry shown clearly, with at least 30 days' notice.
- [ ] **[P1]** Users can switch off game prompts and "persistent nudges". The proposed DFA requires this kind of control ([EC, 11 Nov 2026](https://commission.europa.eu/news-and-media/news/making-your-online-experience-fairer-2026-11-11_en)).
- [ ] **[P1]** Age gating for game mechanics. No targeted personalised offers to minors.

### 8.3 Dark patterns to avoid: regulatory list
**US FTC, "Bringing Dark Patterns to Light" ([Sept 2022](https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers)), four categories:**
1. Misleading consumers and disguising ads (fake countdown timers, ads posing as neutral content, paid rankings posing as neutral).
2. Making cancellation hard (subscription traps). The "Click-to-Cancel" rule was vacated by the 8th Circuit in July 2025, but the FTC restarted rulemaking in 2026 and still enforces through ROSCA and Section 5 ([Jones Day, May 2026](https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses)).
3. Burying key terms and **junk / drip fees** (prices that reveal mandatory charges late).
4. Tricking users into sharing data (privacy-invasive defaults).

**EU:**
- **DSA Art. 25:** online platforms must not design interfaces that deceive, manipulate or distort free choice. It applies where the UCPD and GDPR don't already cover the practice ([DSA Art. 25](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-25/)).
- **UCPD and the Omnibus Directive:** fake scarcity, fake reviews, hidden advertising, and misleading "was" prices. Under the Omnibus Directive, a price reduction must reference the lowest price of the previous 30 days.
- **Digital Fairness Act proposal (11 Nov 2026)** ([EC](https://commission.europa.eu/news-and-media/news/making-your-online-experience-fairer-2026-11-11_en)): bans fake "almost sold out" claims; requires transparent pricing; gives users the ability to switch off addictive features; makes cancellation easier; restricts personalised ads and prices for minors.

**Do-not-ship list for EFILYM [P0]:**
- [ ] Fake or resetting countdown timers.
- [ ] False low-stock or "X people viewing" claims.
- [ ] Inflated strikethrough prices. Use a 30-day lowest-price rule as policy.
- [ ] Drip pricing: fees (COD fee, "service fee", packaging) that appear only at checkout.
- [ ] Pre-ticked add-ons (insurance, donations, extended warranty) or sneaking items into the cart.
- [ ] Confirmshaming ("No thanks, I don't like saving money").
- [ ] Forced account creation or forced app install to buy.
- [ ] Forced gamification as a gate to shopping.
- [ ] Roach-motel subscriptions or memberships. Cancelling must be as easy as signing up.
- [ ] Disguised ads or unlabelled sponsored listings.
- [ ] Nagging permission prompts (push, location) after a refusal.
- [ ] Privacy-invasive defaults (pre-opted marketing consent).
- [ ] Hidden or misleading unsubscribe in email, SMS and WhatsApp.
- [ ] Fake, suppressed or gated reviews.

**Process:** Add a "dark pattern review" step to the design QA checklist. Legal sign-off is needed for any urgency or scarcity component.

---

## 9. Localisation: Pakistan first, with RTL and Urdu

### 9.1 Language and RTL
- [ ] **[P0]** Full **Urdu UI** using RTL layout. Mirror the layout: navigation, back arrows, progress steppers, carousel direction, the side of the drawer. Follow [Material bidirectionality guidance](https://m2.material.io/design/usability/bidirectionality.html).
- [ ] **[P0]** **Don't mirror** media playback controls, clocks, phone numbers, prices, product images, logos, or checkmarks. Numbers stay LTR inside RTL text. Use Unicode bidi isolation (`<bdi>`, `dir="auto"`) for mixed content such as "Samsung Galaxy A15 – سیاہ".
- [ ] **[P0]** Use CSS logical properties (`margin-inline-start`) and `dir="rtl"` on `<html>`. Test every component in both directions.
- [ ] **[P0]** Font: an Urdu **Nastaliq** face (for example Noto Nastaliq Urdu or Jameel Noori) for content, or Naskh for dense UI where Nastaliq height is a problem. Nastaliq needs **more line height** (about 1.8–2.2) and vertical padding. Allow for text expansion and contraction.
- [ ] **[P0]** Language choice remembered. Language is separate from region and currency. Product data supports bilingual titles; machine translation is acceptable for the long tail, with a "Show original" toggle.
- [ ] **[P1]** Search and input accept Urdu script, Roman Urdu and English (see 4.4). The Urdu keyboard is triggered by `lang="ur"`.
- [ ] **[P1]** Local calendar context: Ramadan, the two Eids, 11.11 / 12.12, Independence Day (14 Aug), Black Friday ("White Friday" locally). Islamic dates are optional.
- [ ] **[P2]** Regional languages (Sindhi, Pashto, Punjabi Shahmukhi) for help content and voice search.

### 9.2 Currency and number formatting
- [ ] **[P0]** PKR shown as **"Rs 4,350"** or "Rs. 4,350". Whole rupees; drop paisa in the UI.
- [ ] **[P0]** Lakh/crore grouping (1,50,000) is common locally, but most Pakistani ecommerce uses Western grouping (150,000). Pick one and apply it consistently, with Western grouping as the default. Use CLDR / `Intl.NumberFormat('ur-PK')` and `('en-PK')`, and test both.
- [ ] **[P1]** **Multi-currency** for cross-border or diaspora buyers (UAE, UK, US, KSA): show an approximate local price clearly marked "approx.", **charge in a single settlement currency** with the exact amount at payment, and state FX and duty fees up front. No drip pricing.
- [ ] **[P1]** Diaspora "send a gift to Pakistan" flow: pay abroad, deliver locally, with the recipient's phone used for OTP and COD-free delivery.

### 9.3 Local address formats
Pakistan addresses are typically informal: house / plot #, street, block / sector / phase, society or area, city. Five-digit postal codes exist but are rarely known or used ([GeoPostcodes](https://www.geopostcodes.com/country/pakistan/address-format/); [OSM wiki](https://wiki.openstreetmap.org/wiki/Addresses_in_Pakistan)). Couriers navigate by **landmarks** ([EasySell](https://easysellapp.com/blogs/wiki/cod-ecommerce-pakistan-bangladesh-cash-collection-delivery-2026)).
- [ ] **[P0]** City (searchable) → Area / Locality (searchable, dependent on city, from a gazetteer of societies, sectors and blocks, for example "DHA Phase 6", "G-11/2", "Gulshan-e-Iqbal Block 13") → House / Street line → **Landmark** ("near Imtiaz Supermarket").
- [ ] **[P0]** Postal code optional. Auto-fill it from the area where possible.
- [ ] **[P0]** Map pin and "Use current location", storing lat/long. Pass the coordinates to the courier.
- [ ] **[P0]** Mobile number format 03XX-XXXXXXX, with a +92 normalisation. Optional alternate number.
- [ ] **[P1]** Address quality score at entry. Prompt for a landmark if the address is low-confidence. Confirm high-risk COD orders by WhatsApp or IVR before dispatch.
- [ ] **[P1]** International address forms (for diaspora or cross-border) driven by country-specific templates (Google libaddressinput data).

### 9.4 COD-specific UX (failed deliveries and RTO)
- COD return-to-origin in Pakistan is about **18–20%** of COD parcels ([DHL Pakistan](https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns)). Vendors claim 40%+ for some merchants ([EasySell](https://easysellapp.com/blogs/wiki/cod-ecommerce-pakistan-bangladesh-cash-collection-delivery-2026)). About 70% of shoppers prefer COD (DHL). Daraz is about 80% COD (ProPakistani 2025).
- [ ] **[P0]** Order confirmation by WhatsApp or SMS with Confirm / Cancel buttons. Hold dispatch for orders that are unconfirmed or high-risk.
- [ ] **[P0]** Accurate delivery promises. Late deliveries drive refusals at the door.
- [ ] **[P1]** Prepaid incentives (a small discount or free delivery for wallet or card payment). Partial advance payment for high-value or high-risk COD orders.
- [ ] **[P1]** Rider call / ETA notification. Let the customer reschedule from the notification.

---

## 10. Benchmark metrics (targets for the EFILYM KPI dashboard)

### 10.1 Conversion
| Metric | Benchmark | Source |
|---|---|---|
| Session conversion, desktop vs mobile | **3.4% vs 2.0%** (6,000+ sites, 2025 data) | [Contentsquare](https://contentsquare.com/blog/digital-experience-benchmark-statistics-2026/) (via [Shopify](https://www.shopify.com/blog/mobile-vs-desktop-conversion-rates)) |
| Desktop's conversion advantage over mobile (retail) | 40–70% | Contentsquare 2026 |
| Mobile share of retail traffic | **77%** (2025) | Contentsquare 2026 |
| Global average ecommerce conversion | about 1.8–2.7%, depending on source and definition | [Smart Insights 2025](https://www.smartinsights.com/ecommerce/ecommerce-analytics/ecommerce-conversion-rates/), [Statsig](https://statsig.com/perspectives/ecommerce-conversion-rate-industry) |
| Median Shopify store | about 1.5% | Littledata, via [Shopify](https://www.shopify.com/blog/ecommerce-conversion-rate) |
| By category | Food and beverage highest (about 5.7–6.1%); luxury lowest (about 0.9%); fashion and electronics typically 1–2.5% | [Statsig](https://statsig.com/perspectives/ecommerce-conversion-rate-industry), [Smart Insights](https://www.smartinsights.com/ecommerce/ecommerce-analytics/ecommerce-conversion-rates/) |
| Cart abandonment | about 70% | [Baymard 2026](https://baymard.com/lists/cart-abandonment-rate) |
| AOV, desktop vs mobile (global, vendor data) | about $230 vs about $145 | [Red Stag compilation](https://redstagfulfillment.com/average-conversion-rate-for-ecommerce/) |

**What to expect for EFILYM:** Western benchmarks will overstate conversion and AOV for a COD-heavy, mobile-heavy, price-sensitive market. Pakistani marketplace AOVs are much lower in absolute terms. Benchmark against your own cohorts, and track **net conversion after RTO and cancellations** (delivered orders ÷ sessions), not just orders placed.

### 10.2 Retention and engagement
| Metric | Benchmark | Source |
|---|---|---|
| Ecommerce app retention, D1 / D7 / D30 | about 12% / 6% / 2% | [Adjust 2025](https://www.adjust.com/blog/what-makes-a-good-retention-rate/) |
| Strong performers, D1 / D7 / D30 | 25–30% / 8–12% / 3–6% | [UXCam](https://uxcam.com/blog/mobile-app-retention-benchmarks/) |
| Push opt-in, retail (median) | about 43.5% iOS / 50% Android | Airship 2025 |
| Push CTR, ecommerce | about 3.05% iOS / 3.78% Android | Pushwoosh 2025 |

### 10.3 Email (where used: diaspora, desktop and B2B users)
| Metric | Benchmark | Source |
|---|---|---|
| Campaign open rate | about 30–31% (inflated by Apple Mail Privacy Protection) | [Klaviyo](https://www.klaviyo.com/uk/marketing-resources/email-benchmarks-by-industry), [Omnisend](https://www.omnisend.com/blog/email-marketing-benchmarks/) |
| Campaign click rate | 0.74% (Omnisend) to 1.69% (Klaviyo) | same |
| Flow / automation click rate | 4.66% (Omnisend) to 5.58% (Klaviyo) | same |
| Placed-order rate: flows vs campaigns | **2.11% vs 0.16%** | Klaviyo 2026 |
| Abandoned-cart email | open 37.1%, CTR 4.1%, conversion 1.7%, $3.59 per email | Omnisend 2025 |
| Revenue per recipient: abandoned-cart flow vs campaign | **$3.07 vs $0.10** | [Klaviyo 2025](https://resources.klaviyo.com/2025-benchmark-report-us/p/1) |
| Share of automation orders from abandoned-cart and welcome flows | 76% | Omnisend 2026 report |

**Channel note:** In Pakistan, **WhatsApp and SMS will usually outperform email** for transactional and recovery messages. Instrument them with the same funnel metrics.

### 10.4 Suggested North-Star and guardrail metrics
- **North Star:** delivered GMV per weekly active buyer.
- **Funnel:** search → PDP rate, PDP → add-to-cart rate, cart → checkout rate, checkout → order rate, order → delivered rate (1 − RTO − cancellations).
- **Search:** zero-result rate (target under 3–5%), search exit rate, click-through on autocomplete.
- **Quality:** CWV pass rate by template, crash-free sessions (at least 99.5% in apps), payment success rate per method, OTP delivery success and latency.
- **Trust:** % of orders with a review, % of SKUs with 5 or more reviews, seller response time, dispute rate.
- **Ethics guardrails:** unsubscribe and complaint rates, refund rate after promotions, any regulator or consumer complaints. Watch these whenever an urgency or gamification feature is tested.

---

## 11. Testing and research process (to keep CRO evidence-based)
- [ ] **[P0]** Analytics event taxonomy defined before build, covering view_item_list, select_item, view_item, add_to_cart, begin_checkout, add_shipping_info, add_payment_info, purchase, and refund, with GA4-style names plus seller and COD dimensions.
- [ ] **[P0]** Moderated usability tests (5–8 users per round) on low-end Android with real local users, in Urdu and English, before launch. Cover search, PDP, checkout with COD, and wallet payment.
- [ ] **[P1]** An A/B testing platform with guardrail metrics. Calculate sample sizes ahead of time, with no early peeking. Test one major change at a time on the checkout.
- [ ] **[P1]** Session replay and heatmaps (with PII masking) on PLP, PDP and checkout.
- [ ] **[P1]** Quarterly heuristic audit against this checklist, plus a Baymard-style benchmark against Daraz, Temu, AliExpress and local vertical players.
- [ ] **[P2]** A diary study of first-time online shoppers and COD-only users to understand trust barriers.

---

## Appendix A: Source index (by topic)
**Baymard Institute**
- Cart abandonment list (2026): https://baymard.com/lists/cart-abandonment-rate
- Current state of checkout UX (2026): https://baymard.com/research-articles/current-state-of-checkout-ux
- Post-checkout UX (Mar 2025): https://baymard.com/research-articles/post-checkout-ux-best-practices
- Guest checkout prominence: https://baymard.com/research-articles/make-guest-checkout-prominent
- Product page UX: https://baymard.com/research-articles/current-state-ecommerce-product-page-ux
- Shipping costs on PDP: https://baymard.com/research-articles/show-shipping-costs-on-product-pages
- Search research: https://baymard.com/research/ecommerce-search
- Product lists and filtering: https://baymard.com/research-articles/current-state-product-list-and-filtering
- Mobile UX: https://baymard.com/research-articles/mobile-ux-ecommerce
- UX statistics: https://baymard.com/learn/ux-statistics

**Nielsen Norman Group**
- Product pages (2019): https://www.nngroup.com/articles/ecommerce-product-pages/
- Homepages and listings (2018): https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/
- AI review summaries (2025): https://www.nngroup.com/articles/ai-reviews/
- Transactional notifications (2022): https://www.nngroup.com/articles/transactional-notifications/
- Ecommerce topic index: https://www.nngroup.com/topic/e-commerce/

**Performance (web.dev / Google)**
- Milliseconds Make Millions (2020): https://web.dev/case-studies/milliseconds-make-millions
- Rakuten 24: https://web.dev/case-studies/rakuten
- Farfetch: https://web.dev/case-studies/farfetch
- Vodafone (2021): https://web.dev/case-studies/vodafone
- redBus INP: https://web.dev/case-studies/redbus-inp
- Trendyol INP: https://web.dev/case-studies/trendyol-inp
- Nuvemshop (2026): https://web.dev/case-studies/nuvemshop
- Mainline PWA: https://web.dev/case-studies/mainline-mensware
- Lancôme PWA: https://web.dev/case-studies/lancome
- Think with Google page-load stats: https://thinkwithgoogle.com/data/page-load-time-statistics

**Regulation**
- FTC dark patterns report (2022): https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers
- FTC fake reviews rule (2024): https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials
- Click-to-Cancel status (2025–26): https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses
- EU DFA proposal (Nov 2026): https://commission.europa.eu/news-and-media/news/making-your-online-experience-fairer-2026-11-11_en
- DSA Art. 25: https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-25/
- EU CPC action on Temu (2024): https://www.lewissilkin.com/insights/2024/11/18/european-commission-and-national-authorities-call-on-temu-to-comply-with-eu-consu-102jows
- EAA guide (2025): https://www.twobirds.com/en/insights/2025/a-guide-to-navigating-the-european-accessibility-act-for-online-retailers-service-providers-and-plat
- WCAG 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/

**Benchmarks**
- Contentsquare 2026 benchmark (2025 data): https://contentsquare.com/blog/digital-experience-benchmark-statistics-2026/
- Klaviyo 2025: https://resources.klaviyo.com/2025-benchmark-report-us/p/1
- Omnisend: https://www.omnisend.com/blog/email-marketing-benchmarks/
- Airship 2025: https://growth.airship.com/rs/313-QPJ-195/images/Airship-2025-Push-Notification-Benchmarks-EN.pdf?version=0
- Pushwoosh: https://www.pushwoosh.com/blog/push-notification-benchmarks/
- Adjust retention: https://www.adjust.com/blog/what-makes-a-good-retention-rate/
- UXCam retention: https://uxcam.com/blog/mobile-app-retention-benchmarks/
- Spiegel reviews (2017): https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales
- PowerReviews visual UGC: https://www.powerreviews.com/visual-ugc/

**Pakistan market**
- Daraz prepaid share (ProPakistani, 2025): https://propakistani.pk/2025/09/12/a-decade-of-daraz-pakistan-pioneering-e-commerce-and-shaping-access-trust-and-opportunity/amp/
- DHL Pakistan, COD returns: https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns
- Pakistan address format: https://www.geopostcodes.com/country/pakistan/address-format/
- Daraz gamification: https://www.techjuice.pk/?p=120273

## Appendix B: Known gaps and caveats
- Much of Baymard's detailed guideline data (for example on sticky add-to-cart and address autocomplete specifics) is behind its Premium paywall. The checklist items there follow established practice and Baymard's public summaries.
- The NN/g product and listing articles date from 2018–2019. Their principles still hold, but the screenshots are dated.
- Pakistan-specific figures for COD share, RTO and conversion come from news and vendor sources, not audited statistics. Validate them with courier partners and pilot data.
- "Flipkart Lite +70%" comes from secondary sources only. The often-quoted "+104%" AliExpress figure could not be verified and has been left out.
- The EAA penalty amounts vary by member state. The DFA is a proposal (Nov 2026), not yet law.
