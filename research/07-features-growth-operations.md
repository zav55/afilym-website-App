# 07 — Features, Growth & Operations Playbook for EFILYM

*Research date: December 2026. Scope: a multi-vendor marketplace (web, Android, iOS) like Daraz or Amazon, launching first in Pakistan / South Asia. This is research only; nothing has been built.*

**Legend.** **[S]** = backed by the cited source. **[E]** = analyst estimate or judgement; check it before using it in a plan. Priority: **MVP** = needed at launch, **v1** = within roughly 6–9 months of launch, **Later** = after 12 months or once scale justifies it.

---

## 0. Executive summary (the 12 things that matter most)

1. **Start with sellers, then buyers.** Marketplaces almost always solve the hard side first, usually supply. A typical marketplace used only about 2 main levers to grow supply ([Lenny Rachitsky, Lenny's Newsletter series](https://www.lennysnewsletter.com/p/how-to-kickstart-and-scale-a-marketplace); [Andrew Chen, *The Cold Start Problem*, 2021](https://a16z.com/books/the-cold-start-problem/)). For EFILYM, aim for a few hundred well-curated sellers in 2–3 categories and 1–2 cities before spending on buyer acquisition.
2. **Pakistan runs on cash on delivery (COD), so returns cost money.** DHL estimates that roughly 1 in 5 COD parcels comes back undelivered ([DHL Pakistan](https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns)). Phone/OTP checks, address verification, buyer risk scores and prepaid incentives must be ready at launch, not added later.
3. **Commission is not the whole take rate.** Daraz's commission is roughly 3–15% depending on category, with ads and campaign fees on top (third-party sources; [Markaz blog](https://www.markaz.app/blog-post/daraz-vs-markaz-for-resellers-fees-cod-margins)). Shopee and Lazada raised fees several times in 2024–2025, to up to 22.5% on Lazada ([The Star, Nov 2025](https://www.thestar.com.my/tech/tech-news/2025/11/03/lazada-raises-seller-commission-rate-now-charges-up-to-225)). Charge low commissions at launch and earn more from ads, logistics and value-added services later.
4. **Mega-sales are when customers are won.** Daraz 11.11 2025: 48,000+ sellers had their best 11.11 ever, and brands saw up to 7x order uplift in "Brand Rush Hour" windows ([ProPakistani, Dec 2025](https://propakistani.pk/2025/12/04/darazmall-brands-lead-daraz-pakistans-11-11-sale-with-record-growth-and-customer-engagement-2/)). EFILYM should plan for one big sale per quarter from v1, but should not try to match Daraz's discounts head to head.
5. **The competition now includes Temu.** In 2025 Temu was one of Pakistan's most downloaded apps. The Competition Commission of Pakistan (CCP) asked the telecom regulator (PTA) to ban it in August 2025, and new budget taxes pushed its prices up ([Profit, Jul 2025](https://profit.pakistantoday.com.pk/2025/07/18/temu-under-scrutiny-by-ccp-for-unfair-practices-distorting-local-e-commerce-market/); [Tribune](https://tribune.com.pk/story/2563454/ccp-seeks-ban-on-temu-e-commerce-platform)). EFILYM should compete on trust, local delivery speed and local sellers, not on the lowest price.
6. **Tax changes affect the economics.** Budget 2025-26 brought in withholding tax that couriers collect on COD orders (about 0.25–2% by category) and an 18% sales tax proposal on marketplace goods ([Daily Pakistan, Jun 2025](https://en.dailypakistan.com.pk/17-Jun-2025/cash-on-delivery-on-online-purchase-to-cost-more-in-new-push-for-digital-payments); [Business Recorder](https://www.brecorder.com/news/40367001)). These withholding duties need to be built into the payout engine at MVP.
7. **AI that pays back early:** AI listing generator for sellers (Amazon reports 900k+ sellers using it, with >90% of suggestions accepted unedited, [TechCrunch, May 2025](https://techcrunch.com/2025/05/08/amazons-newest-ai-tool-is-designed-to-enhance-product-listings)), hybrid semantic search in Urdu, Roman Urdu and English, and review summaries. An AI shopping assistant (like Amazon's Rufus, which Amazon credits with about $10–12B in incremental annualised sales, [Fortune, Nov 2025](https://fortune.com/2025/11/02/amazon-rufus-ai-shopping-assistant-chatbot-10-billion-sales-monetization/)) is a **v1/Later** item.
8. **Live and social commerce are proven in Pakistan.** Daraz Live: over 4B minutes streamed and Rs4.4B generated through live and affiliate selling by 2023 ([Alizila](https://alizila.com/?p=57433); [ProPakistani, Oct 2023](https://propakistani.pk/2023/10/06/daraz-pakistan-announces-million-dollar-creator-fund-at-its-first-influencer-convention/)). Build an affiliate/creator program at v1 and live streaming later. WhatsApp is the cheapest re-engagement channel, but Pakistan rates are about 11x India's ([ProPakistani, Sep 2026](https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/)).
9. **Local failures follow one pattern: thin margins, no edge, parent-company conflicts.** Yayvo (TCS) closed in 2022 with a Rs1.2B write-down ([Profit](https://profit.pakistantoday.com.pk/2022/09/28/tcs-shuts-down-ecommerce-business-yayvo-com-takes-impairment-loss-of-rs1-2bnn/)). Kaymu was folded into Daraz in 2017 ([ProPakistani](https://propakistani.pk/2017/07/05/daraz-kaymu-join-operations-become-one-e-commerce-platform/)). Jumia cut losses to $60.1M by leaving markets and categories ([Nairametrics, Feb 2026](https://nairametrics.com/2026/02/10/jumia-group-revenue-rises-to-188-9m-in-2025-cuts-loss/)). Wish lost buyer trust and sold for about 1% of its IPO value ([Retail Dive](https://www.retaildive.com/news/wish-acquired-singapore-marketplace/707489/)).
10. **Even Daraz struggles with costs.** It cut 11% of staff in 2023 and announced more layoffs in February 2024 because "our cost structure continues to fall short of our financial targets" ([Dawn, Feb 2024](https://www.dawn.com/news/1817510)). Keep EFILYM's team small and asset-light.
11. **Track a small, focused set of metrics.** Measure liquidity and repeat purchases, not only gross merchandise value (GMV). a16z calls liquidity "the most critical aspect" of a marketplace ([a16z 13 metrics, 2020](https://a16z.com/13-metrics-for-marketplace-companies/)).
12. **Rough MVP budget [E]:** about **US$350k–900k for the first 12 months** with a 20–35 person team in Lahore or Karachi, not counting marketing, which should be budgeted separately with tight limits (see §9).

---

## 1. Feature inventory

### 1.1 Buyer app and web

| # | Feature | Priority | Notes / reference |
|---|---|---|---|
| B1 | Sign-up/login by phone OTP, Google and Apple; guest checkout | MVP | Phone OTP is the main identity signal in Pakistan; it also cuts fake COD orders |
| B2 | Home page: banners, category tiles, flash deals, "Just for you" feed | MVP | The feed can be rule-based at first and move to machine learning (ML) at v1 |
| B3 | Category browsing with filters (price, brand, rating, location, "Mall"/verified) | MVP | |
| B4 | Search: keyword, typo-tolerant, synonyms, Roman Urdu and Urdu | MVP | Use Meilisearch or Typesense hybrid search (§3) |
| B5 | Semantic/vector search, query understanding | v1 | |
| B6 | Visual search (search by photo) | Later | Use CLIP embeddings |
| B7 | Product detail page: image gallery, variants, specs, seller card, delivery estimate by city, COD availability, return policy badge | MVP | |
| B8 | Short video on product pages | v1 | |
| B9 | Ratings and reviews with photos; verified-purchase badge | MVP | Only verified purchases may leave reviews |
| B10 | AI review summary ("Customers say…") | v1 | [Amazon review highlights](https://www.aboutamazon.com/news/amazon-ai/amazon-improves-customer-reviews-with-generative-ai) |
| B11 | Q&A on products (buyer to seller) | v1 | |
| B12 | Cart, wishlist, save for later, multi-seller cart split by shipment | MVP | |
| B13 | Checkout: COD, cards, JazzCash, Easypaisa, Raast, bank transfer; wallet | MVP (COD, cards, wallets), v1 (Raast pay, EFILYM wallet) | Raast had 45M IDs by June 2025 ([PwC via Profit](https://profit.pakistantoday.com.pk/2025/12/26/pakistans-digital-payments-lag-regional-peers-despite-rapid-growth-pwc/)) |
| B14 | Prepaid incentives (extra discount for paying online) | MVP | Cuts returns and lowers the new COD withholding tax |
| B15 | Vouchers: platform, seller, shipping, new-user | MVP | |
| B16 | Order tracking with live status; push, SMS and WhatsApp updates | MVP | |
| B17 | Cancellation, returns and refunds (to wallet or bank) | MVP | Daraz: 14-day window, free returns, COD refunds go to the wallet ([Daraz FAQ](https://www.daraz.pk/wow/i/pk/help/returns-refunds-faq)) |
| B18 | Buyer–seller chat (in-app, with moderation) | v1 | |
| B19 | Help centre, chatbot, ticketing | MVP (FAQ and tickets), v1 (AI bot) | |
| B20 | Loyalty coins, check-in games, missions | v1 | Daraz Coins became the "Daraz Club" loyalty program ([Daraz blog](https://blog.daraz.pk/?p=86579)) |
| B21 | Referral program (give X, get X) | MVP-lite / v1 | |
| B22 | Campaign pages (11.11, Ramadan, Azadi sale), countdowns, flash sales | v1 | |
| B23 | Follow a store, store pages | v1 | |
| B24 | AI shopping assistant (chat) | Later | §3 |
| B25 | Live-stream shopping | Later | §4 |
| B26 | Membership (free delivery, extra vouchers) | Later | §2.6 |
| B27 | Buy now, pay later (BNPL) / instalments | Later | Partner-led |
| B28 | Multilingual UI (English and Urdu), low-bandwidth "lite" mode | MVP (English, Urdu labels), v1 (full Urdu) | |
| B29 | Accessibility, dark mode | v1 | |
| B30 | Price-drop and back-in-stock alerts | v1 | |

### 1.2 Seller Center (web, plus seller mobile app at v1)

| # | Feature | Priority | Notes |
|---|---|---|---|
| S1 | Self-serve onboarding with KYC: CNIC (front/back and selfie), bank account with title matching CNIC, NTN for corporate sellers, address, category approvals | MVP | The same model Daraz uses ([seller guide](https://www.slideshare.net/slideshow/starting-with-daraz-detail-guide-how-to-start-daraz/264684522)) |
| S2 | Single product listing with variants, image upload, category attributes | MVP | |
| S3 | **Bulk upload** (CSV/XLSX templates per category), bulk price and stock edits | MVP | Large sellers will not join without it |
| S4 | AI listing helper: title, description, attributes from a photo or a few keywords; background removal | v1 (MVP if cheap) | Amazon "Enhance My Listing" ([TechCrunch 2025](https://techcrunch.com/2025/05/08/amazons-newest-ai-tool-is-designed-to-enhance-product-listings)) |
| S5 | Listing quality score and rejection reasons | v1 | |
| S6 | Inventory: stock by warehouse, low-stock alerts | MVP (single location), v1 (multiple locations) | |
| S7 | Orders: accept, pack, print airway bill (AWB) and invoice, ready-to-ship, handover, cancellation with reasons | MVP | |
| S8 | Shipping-label integrations with 3PL couriers (Leopards, TCS, PostEx, Trax, M&P, BlueEx) | MVP | |
| S9 | Returns: approve or dispute, quality-control (QC) result, return-to-origin (RTO) tracking | MVP | |
| S10 | Finance: statements, commission breakdown, withholding-tax certificates, payout schedule (T+7 or T+14), COD reconciliation | MVP | Budget 2025-26 withholding tax must show on statements |
| S11 | Sponsored products (cost-per-click (CPC) ads), sponsored brands | v1 | Usually the 2nd-largest revenue line [E] |
| S12 | Campaign registration (sign up SKUs for mega-sales, flash sales, vouchers) | v1 | |
| S13 | Seller vouchers and bundles; free-shipping co-funding | v1 | |
| S14 | Analytics: traffic, conversion, top SKUs, search terms, benchmark against peers | MVP-lite (sales and orders) / v1 (full) | |
| S15 | Chat with buyers; quick replies; AI suggested replies | v1 | |
| S16 | Seller performance scorecard: cancellation, late dispatch, return rate, response time; penalties | MVP (rules), v1 (dashboard) | |
| S17 | Seller university / help (videos in Urdu) | MVP | Cheap, and helps sellers get started |
| S18 | Sub-accounts and staff roles | v1 | |
| S19 | Open API for ERP and Shopify sync | v1–Later | |
| S20 | Brand store / "Mall" decoration | v1 | |
| S21 | Fulfilment by EFILYM (send stock in, outbound) | Later | §1.4 |
| S22 | Working-capital loans with partner banks | Later | |
| S23 | Live-stream console | Later | |
| S24 | Affiliate commission setting (seller-funded creator commissions) | v1 | |

### 1.3 Admin and operations back office

| # | Module | Priority | Key capabilities |
|---|---|---|---|
| A1 | Role-based access control (RBAC) admin with audit log | MVP | Every change to money or listings is logged |
| A2 | Catalog moderation | MVP | Manual queue, banned-keyword and prohibited-item rules, image checks, duplicate detection (v1), AI auto-moderation (v1) |
| A3 | Category tree and attribute manager | MVP | |
| A4 | Seller KYC review | MVP | Check documents against the CNIC, match bank title, NADRA Verisys API (v1) [E], blacklist |
| A5 | Brand authorisation / IP complaints portal | v1 | Rights owner submits a complaint, takedown, counter-notice |
| A6 | Orders and order-exceptions console | MVP | |
| A7 | Disputes and A-to-Z style claims | MVP (basic) | Ticket linked to the order, with an evidence locker |
| A8 | Refund engine (to wallet, bank or original payment method) | MVP | |
| A9 | Fraud and risk console | MVP (rules), v1 (ML scores) | Buyer COD risk, voucher abuse, fake reviews, seller collusion |
| A10 | CMS: banners, landing pages, app home layout, push notifications | MVP | |
| A11 | Campaign engine (mega-sale setup, SKU nomination, price-check rules, flash-sale slots) | v1 | |
| A12 | Voucher and promotion engine (budget caps, stacking rules, who funds it) | MVP | Budget caps are essential to stop runaway costs |
| A13 | Commission and fee configuration by category and seller tier | MVP | |
| A14 | Payout and settlement engine; withholding-tax computation | MVP | |
| A15 | Customer-service (CS) desk integration | MVP | |
| A16 | Reporting / business intelligence (BI) | MVP-lite | Metabase or Superset on a read replica |
| A17 | Feature flags, A/B tests | v1 | |
| A18 | Content and policy pages, seller announcements | MVP | |
| A19 | Ads manager (bidding, budgets, ad-quality rules) | v1 | |
| A20 | Logistics control tower (SLA breaches, courier performance) | v1 | |

### 1.4 Logistics

| # | Capability | Priority | Notes |
|---|---|---|---|
| L1 | Multi-courier aggregation (booking, AWB, tracking webhooks) | MVP | Leopards, TCS, PostEx, Trax, M&P. PostEx offers next-day delivery nationwide and same-day in some cities ([PostEx FAQ](https://postex.pk/faqs)) |
| L2 | Rate shopping and courier allocation by pincode and performance | v1 | |
| L3 | Seller drop-off points / first-mile pickup | MVP (pickup through 3PL) | |
| L4 | COD reconciliation: courier remittance compared with delivered orders; ageing; disputes | MVP | Critical. Yayvo/TCS lost vendors partly by holding COD cash ([TechJuice](https://techjuice.pk/another-e-commerce-startup-yayvo-com-closes-after-8-years/)) |
| L5 | Address normalisation, geocoding, pin-drop at checkout | MVP-lite / v1 | GPS address verification cut refusals from 30% to 7% in one stakeholder report ([EasySell](https://easysellapp.com/es/blogs/wiki/cod-ecommerce-pakistan-bangladesh-cash-collection-delivery-2026), vendor source) |
| L6 | Pre-dispatch order confirmation (IVR, WhatsApp, OTP) for COD | MVP | |
| L7 | Returns logistics (reverse pickup, QC grading, restock or return to seller) | MVP (manual), v1 (system) | |
| L8 | Cross-dock hub (Lahore or Karachi) for consolidating orders | v1 | |
| L9 | Fulfilment-by-EFILYM (warehousing like Amazon FBA) | Later | Daraz's FBD requires a ≥70% seller rating, ≤2% return rate and at least 2 months' tenure ([Daraz seller guide](https://img-ovs.alicdn.com/other/common/07dcdf76b5ac46bd8e2f2f1020d8d9f4)) |
| L10 | Own last-mile fleet | Later / maybe never | Uses a lot of capital; only justified with dense volume in 1–2 cities |
| L11 | Cross-border (China/UAE) import program | Later | |
| L12 | Same-day / quick commerce in 1 city | Later | |

---

## 2. Growth strategy

### 2.1 Cold-start frameworks (summary)

| Source | Core idea | How EFILYM can apply it |
|---|---|---|
| **Andrew Chen, *The Cold Start Problem* (a16z, 2021)** — [a16z](https://a16z.com/books/the-cold-start-problem/), [Lenny excerpt "The Atomic Network"](https://www.lennysnewsletter.com/p/atomic-network) | Build the smallest network that sustains itself (an "atomic network"); win the "hard side" (sellers) first; a single-player tool can attract that side | Atomic network = 1 city × 2–3 categories (for example Lahore × women's fashion and home/kitchen). The single-player tool = a free seller toolkit (AI catalog builder, a WhatsApp storefront link, COD-protection score) |
| **NFX, "19 Tactics to Solve the Chicken-or-Egg Problem" (James Currier, 2019)** — [NFX](https://www.nfx.com/post/19-marketplace-tactics-for-overcoming-the-chicken-or-egg-problem) | Win the hardest side first (#1); limit geography and time; build a SaaS tool (#7); fulfil orders manually; start one-sided | Seed supply by listing curated wholesale stock (Shah Alam / Hall Road / Saddar) as a semi-managed first-party catalogue, then open to third-party sellers |
| **Lenny Rachitsky marketplace series (2020)** — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/how-to-kickstart-and-scale-a-marketplace) | Most marketplaces constrained supply first. The median used 2 supply levers. Word of mouth (WoM) and SEO drove early demand (SEO for over 40%), and supply brought in demand for over 40% | Get sellers to share their EFILYM store links (supply brings demand); SEO with programmatic category × city pages |
| **a16z "13 metrics" (2020)** — [a16z](https://a16z.com/13-metrics-for-marketplace-companies/) | Liquidity is the most critical aspect; track take rate, GMV and cohorts | See §7 |

### 2.2 Seller acquisition playbook (checklist)

- [ ] **Recruit 300–500 founding sellers [E]** through field sales in wholesale markets (Lahore: Shah Alam, Hall Road, Anarkali; Karachi: Saddar, Tariq Road; Faisalabad textiles; Sialkot sports/leather).
- [ ] **Founding-seller offer:** 0% commission for 90–120 days. Lazada uses the same tactic and waives commission for new sellers' first 120 days ([Lowyat, Jul 2025](https://www.lowyat.net/2025/357866/lazada-marketplace-commission-fees-18-july-2025)). Add free placement, a free photoshoot day, and a dedicated account manager for the top 50.
- [ ] **Recruit existing Instagram, Facebook and WhatsApp sellers** (Pakistan's large "social seller" base): import their catalog from a link or images with the AI listing helper.
- [ ] **Shopify, WooCommerce and Markaz integration** so D2C brands can sync stock.
- [ ] **Faster payouts as a competitive edge:** T+3 to T+7 for good sellers, versus the longer cycles sellers complain about elsewhere. This must be paid for from working capital [E].
- [ ] **Seller education:** Urdu video academy, weekly webinars, WhatsApp community groups.
- [ ] **Trade bodies:** chambers of commerce, TDAP, SMEDA, women-entrepreneur networks.
- [ ] **Brand partnerships** for an "EFILYM Mall" (official brand stores): target 30–50 brands that lack a strong presence on Daraz.
- [ ] **Avoid** paying sellers to list junk catalogue; enforce quality from day 1. Wish shows what happens when trust is lost.

### 2.3 Buyer acquisition channels

| Channel | Priority | Tactics | Notes |
|---|---|---|---|
| Meta (Facebook/Instagram) paid | MVP | Catalog ads (Advantage+), retargeting, click-to-WhatsApp ads | Main paid channel in Pakistan [E] |
| TikTok (organic and ads) | MVP | Creator seeding, Spark ads, hashtag challenges | |
| Google Search and Shopping, SEO | MVP | Programmatic SEO on category and city pages, merchant feed | SEO was vital early for over 40% of marketplaces ([Lenny](https://www.lennysnewsletter.com/p/how-to-kickstart-and-scale-a-marketplace)) |
| Influencers / affiliates | v1 | Open affiliate program with a link per product and commissions of 3–10% [E] | Daraz runs "the country's only open affiliate program" ([ProPakistani, Sep 2025](https://propakistani.pk/2025/09/12/a-decade-of-daraz-pakistan-pioneering-e-commerce-and-shaping-access-trust-and-opportunity/)), so there is room for a competitor |
| Referral (give-get) | MVP-lite | Rs200/Rs200 wallet credit after the first delivered **prepaid** order [E] | Pay only after delivery to stop fraud |
| WhatsApp | MVP | Order updates, abandoned-cart nudges, broadcast deals (opt-in), catalog | Per-message pricing since July 1, 2025 ([Meta docs](https://developers.facebook.com/docs/whatsapp/pricing)). About $0.015 per utility message in Pakistan ([ProPakistani 2026](https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/)). Marketing messages cost more, so ration them |
| SMS and push | MVP | Transactional messages plus segmented push | |
| Offline / out-of-home | Later | University ambassadors, mall pop-ups, cricket tie-ins (PSL) | |
| Corporate / B2B gifting | v1 | Eid hampers, employee stores | |

### 2.4 Mega-sale campaign playbook (11.11, 12.12, Ramadan/Eid, Azadi 14 Aug, Black Friday "White Friday")

| Phase | Timing | Activities |
|---|---|---|
| Plan | T-60 days | Set GMV and order targets; voucher budget with hard caps; choose hero categories; brand co-funding agreements |
| Seller recruitment | T-45 to T-21 | Sellers nominate SKUs; enforce price checks (the campaign price must be below the 30-day lowest price to stop fake discounts); stock commitments |
| Capacity | T-30 | Courier capacity booked; extra CS agents; load testing (aim for 10–20x normal peak traffic [E]); war room |
| Warm-up | T-14 to T-1 | Add-to-cart / "collect vouchers" pre-campaign, teaser games, coin missions, influencer content, wishlist reminders |
| Peak | D-day (0–24h) | Midnight "first hour" flash deals, hourly flash slots, brand rush hours. Daraz reported up to 7x brand order uplift ([ProPakistani 2025](https://propakistani.pk/2025/12/04/darazmall-brands-lead-daraz-pakistans-11-11-sale-with-record-growth-and-customer-engagement-2/)) |
| Tail | D+1 to D+3 | "Last chance" offers, reminders to complete payment |
| Ops | D+0 to D+10 | Dispatch SLA monitoring, cancellations, courier backlogs, COD refusal follow-up calls |
| Review | D+14 | Measure incremental GMV, new buyers, cost per new buyer, retention of campaign-acquired buyers at 30/60/90 days, and campaign profit and loss |

Rules: (1) prepaid-only extra vouchers during the sale; (2) one voucher per CNIC/phone/device; (3) brand co-funding of 50% or more of discounts; (4) no below-cost platform discounts on electronics.

### 2.5 Retention

| Lever | Priority | Design notes |
|---|---|---|
| Coins / loyalty points | v1 | Daraz's earlier design: 50 coins = Rs1, a checkout cap, 7-day check-in streak ([Brandsynario](https://www.brandsynario.com/media-advertising/daraz-coins-the-new-way-to-shop-without-spending/)). Record coins as a liability in the books |
| Tiered loyalty club | v1 | Tiers by spend in the past 12 months, with free-shipping vouchers |
| Paid membership (like Prime) | Later | Free delivery plus member prices; launch once repeat rate exceeds 30% [E]. Price at about Rs199–299/month [E] |
| Personalised recommendations | v1 | §3 |
| Lifecycle CRM (push, WhatsApp, email) | MVP | Welcome series, 2nd-order nudge within 14 days, win-back at 45/90 days |
| Service quality | MVP | On-time delivery and easy refunds drive repeat purchases more than coins [E] |

### 2.6 Unit economics (illustrative; all **[E]** unless cited)

Assume an average order value (AOV) of Rs3,000 (about US$10.7), a mixed-category marketplace, and 3PL delivery.

| Line (per delivered order) | Low-case | Base-case | Notes |
|---|---|---|---|
| Commission (take rate on GMV) | 6% = Rs180 | 9% = Rs270 | Daraz 3–15% by category (third-party) |
| Ads revenue (as % of GMV) | 0.5% = Rs15 | 2% = Rs60 | Grows with scale |
| Shipping fee charged / collected (net) | Rs0 | Rs30 | |
| **Net revenue** | **Rs195** | **Rs360** | |
| Last-mile + first-mile cost borne by platform | -Rs180 | -Rs120 | Seller pays part [E] |
| Payment / COD collection fees | -Rs60 (2%) | -Rs45 | Gateway fees 1.5–3.5% (third-party) |
| RTO / failed-delivery cost (spread across delivered orders) | -Rs70 (20% RTO) | -Rs35 (10%) | DHL: about 1 in 5 COD parcels returned |
| CS cost | -Rs25 | -Rs15 | |
| Vouchers / subsidies | -Rs150 | -Rs60 | The biggest variable |
| **Contribution margin per order (CM2)** | **-Rs290** | **+Rs85** | Profitable only once subsidies and RTO are under control |
| Buyer CAC (blended) | Rs600–1,200 | Rs400–800 | Paid social in Pakistan [E] |
| Payback | Never | ~5–9 orders | Needs a 12-month repeat rate of 40% or more |

Takeaways: (a) **RTO and vouchers decide profitability**; (b) keep platform-funded discounts under about 2% of GMV outside mega-sales; (c) ads income is what turns a thin commission margin into a healthy one.

### 2.7 Typical take rates by category

| Category | Daraz PK (third-party range) | Amazon referral fee (US, typical) | SEA (Shopee/Lazada 2025) | EFILYM launch suggestion [E] |
|---|---|---|---|---|
| Mobiles & tablets | ~3–5% (some sources say higher) | 8% | 3–9% | 3–4% |
| Consumer electronics / appliances | ~3–12% (sources conflict) | 8–15% | 5–12% | 5–7% |
| Fashion / apparel | ~8–12% (another source says 4–6%) | 17% | 10–17% | 8–10% |
| Beauty & personal care | ~7–10% | 8–15% | 10–15% | 8–10% |
| Home & living | ~8–12% [E] | 15% | 10–15% | 8–10% |
| Groceries / FMCG | low single digits [E] | 8–15% | 5–8% | 3–5% |
| Plus: payment fee | 1.5–3.5% (third-party) | included | ~2–5% | 0–2% at launch |
| Plus: ads / campaigns | +3–5% for active sellers (third-party) | 5–10%+ of sales for many sellers | Up to ~48% total platform fees per seller anecdotes (unverified) | Optional |

Sources: [Markaz](https://www.markaz.app/blog-post/daraz-vs-markaz-for-resellers-fees-cod-margins), [Earning Ideas Hub 2026](https://earning-ideas-hub.pages.dev/subcategories/e-commerce/daraz-selling.html) (third-party, conflicting); [Amazon referral fees](https://sell.amazon.com/pricing); [VCCI 2025](https://en.vcci.com.vn/economic-news/e-commerce-giants-raise-commission-fees-3551); [The Star 2025](https://www.thestar.com.my/tech/tech-news/2025/11/03/lazada-raises-seller-commission-rate-now-charges-up-to-225); [Bloomberg 2024](https://www.bloomberg.com/news/articles/2024-08-12/sea-raises-sellers-fees-to-above-tiktok-temu-to-fatten-margins). **Check Daraz's current Seller Center fee table before using these numbers.**

---

## 3. AI features (2025–2026)

| Feature | What the leaders do | Evidence | Open-source / tools | EFILYM priority |
|---|---|---|---|---|
| **Hybrid / semantic search** | Combine keyword (BM25) and vector search; query rewriting; multilingual | Meilisearch and Typesense both offer hybrid search ([Meilisearch blog](https://www.meilisearch.com/blog/Agora)); Qdrant's ecommerce reference design combines MiniLM, BM25 and CLIP vectors ([Qdrant](https://qdrant.tech/blog/ecommerce-search-qdrant/)) | Meilisearch (MIT), Typesense (GPL), OpenSearch k-NN, Vespa, Qdrant, pgvector; embeddings: multilingual-e5, BGE-M3 (handles Urdu) | MVP (keyword + typo tolerance + synonyms), v1 (hybrid) |
| **Roman Urdu / transliteration** | Map Roman Urdu spellings like "joote" and "jootay" to shoes | Not covered by global vendors; this is a local advantage [E] | Synonym dictionaries plus an LLM-generated synonym list | MVP |
| **Visual search** | Photo → similar products (Taobao Pailitao, Amazon Lens) | CLIP-based setups at Agora and Qdrant | OpenCLIP, SigLIP, Marqo ecommerce embeddings ([Marqo](https://marqo.ai/blog/best-algolia-alternatives-ecommerce)), FAISS | Later |
| **AI shopping assistant** | Amazon Rufus: 250–300M users, 60% higher purchase likelihood (correlation), about $10–12B annualised incremental sales (company estimate) | [Fortune Nov 2025](https://fortune.com/2025/11/02/amazon-rufus-ai-shopping-assistant-chatbot-10-billion-sales-monetization/); [TechCrunch Dec 2025](https://techcrunch.com/2025/12/01/amazons-ai-chatbot-rufus-drove-sales-on-black-friday); [Sensor Tower](https://sensortower.com/blog/amazon-rufus-black-friday-sales) | LLM API (Claude, GPT, Gemini) plus retrieval (RAG) over catalog and reviews; LangGraph / LlamaIndex | Later (pilot at v1 as an "Ask about this product" button on product pages) |
| **Seller auto-listing** | Amazon Enhance My Listing: 900k+ sellers; >90% accepted unedited | [TechCrunch May 2025](https://techcrunch.com/2025/05/08/amazons-newest-ai-tool-is-designed-to-enhance-product-listings) | LLM (vision) for titles and attributes; rembg / BRIA for background removal; Real-ESRGAN for upscaling | v1 (high return, cheap) |
| **Review summarisation** | Amazon review highlights (verified reviews only); audio "Hear the highlights" test in 2025 | [About Amazon](https://www.aboutamazon.com/news/amazon-ai/amazon-improves-customer-reviews-with-generative-ai); [DC360 May 2025](https://www.digitalcommerce360.com/2025/05/23/amazon-tests-ai-created-audio-summaries-on-product-listings/amp/) | LLM batch job | v1 |
| **Recommendations** | "Just for you", similar items, frequently bought together | Industry standard | Gorse (open-source recommender engine), RecBole, Merlin, LightFM, implicit (ALS); start with co-occurrence rules | MVP (rules), v1 (ML) |
| **Dynamic pricing / price suggestions** | Price suggestions for sellers; campaign price checks | [E] | Rule engine plus elasticity models (statsmodels, PyMC); competitor scraping (check legal and ToS) | Later (suggestions only) |
| **Fraud detection** | Order, voucher and account risk scores; device fingerprinting | Amazon: AI stops over 99% of suspected infringements before brands report them ([PYMNTS 2025](https://www.pymnts.com/amazon/2025/amazon-seized-more-than-15-million-counterfeit-products-in-2024/)) | Rules plus XGBoost/LightGBM; FingerprintJS (open-source edition) for devices; graph checks (Neo4j / networkx) for linked accounts | MVP (rules), v1 (ML) |
| **Catalog moderation** | Image and text classifiers for prohibited items and counterfeit logos | Amazon Brand Registry / Project Zero | CLIP zero-shot, NSFW detectors, LLM policy classifier | v1 |
| **CS automation** | LLM bot for "Where is my order?" (WISMO), returns and FAQs | [E] | Chatwoot + LLM; Rasa | v1 |
| **Creative generation** | Ad creatives, banners and short videos for sellers | [E] | Image and video generation APIs | Later |

**AI guardrails checklist:** [ ] keep personal data out of LLM prompts; [ ] a human reviews prohibited-item decisions; [ ] label AI-generated content; [ ] watch costs per 1k requests; [ ] test quality in Urdu and Roman Urdu.

---

## 4. Live commerce and social commerce

| Topic | Data point | Source | EFILYM implication |
|---|---|---|---|
| TikTok Shop global GMV 2025 | $64.3B (Momentum Works; +94% YoY) vs about $100B (sources quoted by Jiemian) | [ContentGrip](https://www.contentgrip.com/tiktok-shop-data-analysis/), [Jiemian](https://en.jiemian.com/article/13852848.html) | Social and video commerce is mainstream |
| TikTok Shop SEA 2025 | $45.6B, doubled year on year | [DealStreetAsia](https://cdn.dealstreetasia.com/stories/tiktok-shop-gmv-2025-472662) | Asia-style live selling works in markets similar to Pakistan |
| TikTok Shop US GMV mix 2025 | Video 50%, Shop tab 36%, **Live 14%** (up from 10%) | [Momentum Works](https://thelowdown.momentum.asia/new-report-tiktok-shop-u-s-gmv-grew-68-to-reach-us15-1b-in-2025/) | Short video on product pages matters more than live in most markets |
| Daraz Live (Pakistan) | 4B+ minutes since 2021; Rs4.4B through live and affiliate; $1M Creator Fund (Oct 2023) | [Alizila](https://alizila.com/?p=57433); [ProPakistani 2023](https://propakistani.pk/2023/10/06/daraz-pakistan-announces-million-dollar-creator-fund-at-its-first-influencer-convention/) | Proven locally; the creator network is the advantage, not the technology |
| Taobao Live | The pioneer of live commerce in China (no reliable 2025 GMV figure found) | — | Copy its formats: host-led flash deals, live-only vouchers |
| TikTok Shop in Pakistan | Not launched as of research date [E] | — | EFILYM can host Pakistani creators' shoppable content before TikTok Shop arrives |

**Phased plan:**
- **MVP:** shareable product links with Open Graph previews, WhatsApp share, product videos uploaded by sellers.
- **v1:** short-video feed (seller and creator clips tagged to SKUs), open affiliate program (creator dashboard, link generator, commissions paid after the return window), click-to-WhatsApp ads.
- **Later:** live streaming (use a managed provider such as Agora, Mux, AWS IVS or ZEGOCLOUD rather than building it), live-only vouchers, co-hosted brand lives, a creator fund.

**WhatsApp Business commerce:**
- Use the Cloud API through a business solution provider (BSP) such as 360dialog, Twilio, WATI or Gupshup.
- **Utility messages** (order confirmation, dispatch, COD confirm) are cheap and cut fake orders. **Marketing messages** cost more: limit them to opted-in users and cap frequency.
- Per-message pricing since July 1, 2025 ([Meta](https://developers.facebook.com/docs/whatsapp/pricing)).
- Pakistan's rate of about $0.015 per utility message is about 11x India's ([ProPakistani 2026](https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/)). Budget for it.
- Features to add: WhatsApp catalog sync, cart-to-checkout links, COD confirmation buttons ("Confirm / Cancel") before dispatch.

---

## 5. Trust and safety

### 5.1 How the leaders handle it

| Risk | Amazon | Daraz | EFILYM approach |
|---|---|---|---|
| Counterfeits / IP | Brand Registry, Project Zero (brands can remove listings themselves; 25k–35k+ brands enrolled), Transparency codes, Counterfeit Crimes Unit; AI blocks >99% of suspected infringements proactively; 15M counterfeits seized (2024) | DarazMall = authorised brands only; IP complaint process [partly E] | MVP: prohibited and restricted list, brand-authorisation letters for "Mall" listings, an IP takedown form. v1: brand registry, logo-detection AI, test buys. Later: serialised codes |
| Seller KYC | Identity, bank and tax verification, video verification in some markets | CNIC plus a bank account whose title matches; NTN for corporate sellers; common rejections are mismatched titles and unclear scans ([guide](https://www.slideshare.net/slideshow/starting-with-daraz-detail-guide-how-to-start-daraz/264684522)) | MVP: CNIC with selfie liveness check, bank title match, phone, address; corporate: NTN/SECP. v1: NADRA Verisys [E], penny-drop bank check |
| Review fraud | Verified-purchase emphasis; ML detection; lawsuits against fake-review brokers | Reviews only from buyers [E] | Reviews only after a delivered order; detect review rings (same device/IP, newly created accounts); remove reviews paid for with incentives |
| Return abuse | Return-abuse scoring, restocking fees, "returnless" refunds for low-value items | 14-day window, free returns, QC before refund; COD refunds go to the wallet ([Daraz policy](https://www.daraz.pk/wow/i/pk/help/return-policy)) | QC at the hub; per-buyer return-rate limits; refund COD orders to the wallet; seller dispute window. Benchmarks: NRF says 9% of returns are fraudulent; Appriss says 14.2% are fraud or abuse ([NRF 2025](https://www.nrf.com/research/2025-retail-returns-landscape); [Chain Store Age](https://chainstoreage.com/study-returns-shrink-totaled-nearly-800b-2025)) |
| COD fake orders | (Mostly prepaid market) | Daraz warns of fake delivery fraud ([Daraz blog](https://blog.daraz.pk/how-to-deal-with-daraz-delivery-fraud)); seller fraud complaints ([Profit 2020](https://profit.pakistantoday.com.pk/2020/08/13/customers-report-increasing-incidents-with-fraudulent-sellers-on-daraz-pk/)) | OTP at checkout; WhatsApp/IVR confirmation; buyer risk score (past refusals, address quality, order value, new device); COD limits for new users; partial advance payment on high-risk orders; shared refusal blacklist |
| Seller scams (empty boxes, swapped items) | A-to-z Guarantee | Purchase protection ([Daraz](https://www.daraz.pk/wow/i/pk/help/purchase-protection)); branded flyers | Hold payouts until delivery plus the return window; photo/video of packing for high-value orders; seller penalties and clawbacks |
| Voucher / referral abuse | — | — | Device fingerprinting; one-per-CNIC/phone; referral rewards only on delivered prepaid orders |
| Payment / account takeover | 3-D Secure, risk scoring | — | 3DS2 required; OTP for login on new devices |

### 5.2 Trust and safety MVP checklist
- [ ] Prohibited and restricted items policy (PTA, DRAP for medicines and cosmetics claims, arms, tobacco, adult content, counterfeit)
- [ ] Seller KYC flow and manual review queue (target: decision within 48h)
- [ ] Catalog moderation queue: pre-approval for new sellers, post-moderation for trusted sellers
- [ ] COD risk rules v0 plus a WhatsApp confirmation flow
- [ ] Return QC standard operating procedure (SOP) with photo evidence
- [ ] Payout hold rules (delivered + 7–14 days) and reserves for risky sellers
- [ ] IP complaint form and a 72h takedown SLA
- [ ] Reviews limited to verified purchases
- [ ] Audit log and controls so no single person can both approve and pay out
- [ ] Consumer-protection compliance (provincial consumer laws, E-Commerce Policy of Pakistan 2019), plus FBR withholding-tax compliance

---

## 6. Customer support stack and SLAs

### 6.1 Stack options

| Layer | Budget option | Scale option |
|---|---|---|
| Helpdesk / ticketing | Chatwoot (open source), Freshdesk, Zoho Desk | Zendesk, Salesforce Service Cloud |
| Chat (in-app, WhatsApp, Facebook/Instagram DMs) | Chatwoot + WhatsApp Cloud API | Zendesk Messaging / Sprinklr |
| Voice / IVR | Local cloud PBX (for example a 3CX deployment) [E] | Genesys / Amazon Connect |
| AI bot | LLM + order API (WISMO, returns, cancellation) | Same, plus agent-assist |
| Knowledge base | Help centre in English and Urdu | |
| Quality and analytics | Customer satisfaction (CSAT) surveys, tags, Metabase | Workforce management (WFM) and QA tools |

### 6.2 Suggested SLAs [E]

| Item | MVP target | Scale target |
|---|---|---|
| Chat first response | < 2 min (business hours 9am–11pm) | < 30 s, 24/7 bot plus agents 9am–1am |
| Email / ticket first response | < 12 h | < 4 h |
| Ticket resolution | 80% within 48 h | 90% within 24 h |
| Refund after QC approval | Wallet: < 24 h; bank/card: < 7 working days | Wallet: instant |
| Seller response to buyer chat | < 12 h (part of the seller score) | < 4 h |
| Seller dispatch SLA | Within 48 h of order (72 h for remote areas) | Within 24 h |
| IP / counterfeit takedown | < 72 h | < 24 h |
| Contacts per order | < 15% | < 8% |
| CSAT | ≥ 80% | ≥ 88% |

Staffing rule of thumb [E]: roughly 1 agent per 400–700 orders/day once a bot handles 40%+ of WISMO questions. Split into separate buyer and seller support teams.

---

## 7. KPIs and dashboard

### 7.1 North-star and core metrics

| Group | Metric | Definition | Early target [E] |
|---|---|---|---|
| Scale | **GMV** | Total value of orders placed, before cancellations and returns. Also track **net GMV** (delivered minus returns) | Track weekly |
| Scale | Orders/day, active buyers (30/90 days), active sellers (sold ≥1 in 30 days) | | |
| Monetisation | **Take rate** | (Commission + ads + fees) ÷ GMV ([a16z glossary](https://a16z.com/the-marketplace-glossary/)) | 7–10% at launch, rising to 12–15% over time |
| Monetisation | Ads revenue as % of GMV | | 1% at v1, rising to 3% |
| Liquidity | **Search-to-purchase / listing sell-through** | % of active listings that sell within 30 days; % of searches with ≥1 click | Sell-through > 20% |
| Liquidity | Zero-result search rate | | < 5% |
| Liquidity | Seller concentration | Share of GMV from the top 10% of sellers | Watch if > 70% |
| Conversion | Visit-to-order conversion; add-to-cart rate; checkout completion | | 1.5–3% visit-to-order |
| Quality | **Cancellation rate** (by buyer, seller, system) | | Seller-caused < 2% |
| Quality | **RTO / failed-delivery rate** (COD vs prepaid) | | < 12% overall |
| Quality | Return rate; on-time dispatch; on-time delivery | | OTD > 90% |
| Retention | **Repeat purchase rate** (M1, M3, M12 cohorts) | | M3 repeat > 25%, M12 > 40% |
| Retention | Buyer and seller **NPS**; CSAT | | NPS > 30 |
| Economics | CAC (paid and blended), LTV/CAC, CM1/CM2 per order, payback months | | LTV/CAC > 3 within 18 months |
| Payments | Prepaid share; COD remittance ageing (days) | | Prepaid > 25% by v1 (Pakistan has a COD-heavy baseline; [Karandaaz](https://www.karandaaz.com.pk/research/publications/digitizing-ecommerce-using-raast)) |
| Trust | Counterfeit/IP complaints per 10k orders; fraud loss as % of GMV; review-removal rate | | Fraud loss < 0.3% of GMV |
| Supply | New sellers activated (first sale within 14 days), seller churn, SKUs live | | Activation > 50% |

Framework reference: [a16z, "13 Metrics for Marketplace Companies" (2020)](https://a16z.com/13-metrics-for-marketplace-companies/), which ranks liquidity first and lists fill/match rate, market depth and time to match.

### 7.2 Dashboard layout
1. **Executive (daily):** GMV, net GMV, orders, AOV, take rate, active buyers, new buyers, CAC, CM2, prepaid %.
2. **Marketplace health (weekly):** sell-through, zero-result searches, seller concentration, category mix, price competitiveness index.
3. **Ops (hourly during campaigns):** orders pending dispatch, SLA breaches, courier backlog, RTO %, CS queue.
4. **Cohorts (monthly):** buyer repeat by acquisition channel and month; seller GMV retention.
5. **Trust (weekly):** fraud flags, KYC queue, IP takedowns, review removals.

---

## 8. Lessons from failed and struggling marketplaces

| Company | What happened | Why (from the sources) | Lesson for EFILYM |
|---|---|---|---|
| **Kaymu Pakistan** (Rocket Internet) | Merger with Daraz announced in 2016; Kaymu stopped operating 5 Jul 2017 | Rocket consolidated its own overlapping C2C/B2C marketplaces; customer overlap was under 10%; the stated aim was to "own" the market ([ProPakistani 2016](https://propakistani.pk/2016/06/24/kaymu-is-merging-into-daraz/); [ProPakistani 2017](https://propakistani.pk/2017/07/05/daraz-kaymu-join-operations-become-one-e-commerce-platform/)) | Two thin marketplaces lose to one with more liquidity. Don't split focus across C2C and B2C |
| **Yayvo.com** (TCS) | Shut Sept 2022 after about 8 years; Rs1.2B impairment | Thin margins; no growth for 3 years; repeated parent bailouts; conflict of interest with TCS's courier clients; reports of COD cash used for TCS's working capital; equity structure put off investors; crushed by Daraz and Alibaba ([Profit](https://profit.pakistantoday.com.pk/2022/09/28/tcs-shuts-down-ecommerce-business-yayvo-com-takes-impairment-loss-of-rs1-2bnn/); [ProPakistani](https://propakistani.pk/2022/09/28/tcs-shuts-down-its-struggling-ecommerce-business-yayvo-com/); [TechJuice](https://techjuice.pk/another-e-commerce-startup-yayvo-com-closes-after-8-years/)) | Remit sellers' COD cash quickly and transparently. Avoid conflicts with your logistics partners. Hire experienced tech-product management and keep a cap table investors will accept |
| **Shophive / older Pakistani e-tailers** | Shophive (founded 2005) is still listed as a leading site ([trade.gov](https://www.trade.gov/country-commercial-guides/pakistan-ecommerce)); no reliable report of a 2024 restructuring was found | Insufficient evidence; electronics retailers were hit by DIRBS/PTA phone-import rules ([TechJuice 2018](https://techjuice.pk/pakistani-shopping-sites-remove-iphones-and-pixels-from-their-online-stores/amp)) | Regulation (PTA, taxes) can wipe out a category overnight; diversify across categories. **Flag: the claim about "Shophive changes" was not verified** |
| **Daraz itself** | Cut 11% of staff (2023), more layoffs in Feb 2024 | "Cost structure continues to fall short of our financial targets" ([Dawn 2024](https://www.dawn.com/news/1817510)) | Even the market leader isn't comfortably profitable. Keep fixed costs low |
| **Jumia** (Africa) | 2025 loss of $60.1M (down from $97.6M); left South Africa and Tunisia (2024) and Algeria (2026); dropped groceries and food delivery | Too many markets; low-margin categories; Temu/Shein pressure ([Nairametrics](https://nairametrics.com/2026/02/10/jumia-group-revenue-rises-to-188-9m-in-2025-cuts-loss/); [Semafor](https://www.semafor.com/article/02/11/2026/african-e-commerce-site-jumia-maintains-growth-as-it-shutters-in-algeria?.tsrc=rss)) | Focus on markets and categories with good unit economics; logistics-heavy expansion burns cash |
| **Wish** (ContextLogic) | Sold to Qoo10 for about $173M (Feb 2024), about 1% of its IPO value | Loss of trust (unreliable products, misleading listings), Temu/Shein competition, CEO turnover, revenue down 52–66% year on year ([Retail Dive](https://www.retaildive.com/news/wish-acquired-singapore-marketplace/707489/); [Vulcan Post](https://vulcanpost.com/852122/former-ecommerce-giant-wish-sold-to-singapores-qoo10-for-less-than-1-of-its-peak-value)) | Buyer trust is hard to rebuild once lost. Moderate catalogue quality and delivery promises from day 1 |
| **Temu in Pakistan** (a fast-rising competitor, not a failure) | Top download in 2025; CCP sought a ban (Aug 2025); budget taxes raised its prices | Cross-border subsidies; regulatory backlash ([Tribune](https://tribune.com.pk/story/2563454/ccp-seeks-ban-on-temu-e-commerce-platform); [Profit Sep 2025](https://profit.pakistantoday.com.pk/2025/09/08/still-thinking-about-shopping-like-a-billionaire-maybe-not-at-these-prices)) | Don't compete on the lowest price; compete on local speed, returns and trust |

**Failure-pattern checklist (avoid these):**
- [ ] Subsidised GMV with negative CM2 and no path to profit
- [ ] Too many categories or cities too early
- [ ] Slow or opaque seller payouts
- [ ] Weak quality control leading to a reputation crash
- [ ] Owning heavy logistics before having order density
- [ ] Strategic conflicts with partners or the parent company
- [ ] Underestimating regulatory and tax shocks (PTA, FBR, CCP)

---

## 9. Team and budget (Pakistan MVP)

### 9.1 Market context
- Pakistan e-commerce: about US$5.4B (2024, [trade.gov](https://www.trade.gov/country-commercial-guides/pakistan-ecommerce)) to US$7.7B (2024, [Profit](https://profit.pakistantoday.com.pk/2025/03/29/pakistans-e-commerce-sector-hits-7-7bn-in-2024-smes-face-challenges-in-tapping-global-market-report/)). Estimates vary by method.
- Online retail is still under 3% of retail ([ECDB](https://ecommercedb.com/insights/the-top-categories-for-online-shopping-in-pakistan-fashion-most-popular/4395)), so there is plenty of room to grow.

### 9.2 Team structure (MVP to launch, about months 0–9) [E]

| Function | Roles | Headcount |
|---|---|---|
| Leadership | CEO/GM, CTO, Head of Marketplace (Category + Seller), Head of Ops | 4 |
| Product and design | 1–2 PMs, 1–2 UX/UI | 3 |
| Engineering | Backend (4–6), mobile (2–3: React Native or Flutter), web frontend (2), QA (2), DevOps/SRE (1), data engineer/analyst (1–2) | 12–16 |
| Seller acquisition and category | Category managers (2–3), field sales / onboarding (3–5), seller support (2) | 7–10 |
| Marketing / growth | Growth lead, performance marketer, content/social, CRM | 3–4 |
| Ops and trust and safety | Logistics/courier manager, catalog moderators (2–3), KYC/fraud analyst, finance/reconciliation (2) | 6–8 |
| CS | Agents (4–8, can be outsourced) | 4–8 |
| G&A | HR/admin, legal/tax (part-time or retainer) | 1–2 |
| **Total** | | **~40–55** at launch, or **20–35** for a lean build that buys more SaaS and uses an agency for some engineering |

### 9.3 Salary bands (Pakistan, monthly gross, PKR) [E]

The figures are triangulated and vary widely. Levels.fyi reports Pakistan PM median total compensation of about PKR 4.0M/yr ([Levels.fyi](https://www.levels.fyi/t/product-manager/locations/pakistan.md)). Senior SWE median in Lahore is about PKR 7.1M/yr ([Levels.fyi](https://www.levels.fyi/t/software-engineer/levels/senior/locations/lahore-pak)), skewed by remote and export-firm salaries. Indeed's software engineer average is about Rs89k–112k/month ([Indeed PK](https://pk.indeed.com/career/software-engineer/salaries)), mostly junior.

| Role | PKR / month [E] |
|---|---|
| CTO / Head of Engineering | 1.0M – 2.5M |
| Senior backend / mobile engineer | 450k – 900k |
| Mid engineer | 220k – 450k |
| Junior engineer / QA | 100k – 200k |
| Product manager (mid–senior) | 350k – 800k |
| UX/UI designer | 150k – 400k |
| Category manager | 200k – 450k |
| Performance marketer | 150k – 400k |
| Ops / KYC / moderation executive | 70k – 150k |
| CS agent | 50k – 90k |

### 9.4 12-month budget bands (USD) [E]

| Bucket | Lean (outsourced-heavy) | Standard |
|---|---|---|
| Payroll (12 months, ~25 to ~45 FTE averaged) | $250k – $400k | $500k – $900k |
| Cloud (AWS/GCP, CDN, search, media) | $24k – $60k | $60k – $150k |
| SaaS (helpdesk, analytics, CRM, Firebase, monitoring, KYC APIs) | $15k – $40k | $40k – $100k |
| AI / LLM APIs (listing, search, review summaries) | $5k – $20k | $20k – $60k |
| Messaging (SMS, OTP, WhatsApp) | $10k – $40k | $40k – $120k |
| Legal, tax, company setup, trademarks, payment-gateway onboarding | $10k – $30k | $30k – $60k |
| Office and equipment | $20k – $50k | $50k – $120k |
| **Subtotal (operating, excluding marketing)** | **~$350k – $650k** | **~$750k – $1.5M** |
| Marketing, vouchers and seller incentives (separate, with gates) | $150k – $500k | $500k – $3M+ |
| Working capital (fast payouts, COD float) | $50k – $200k | $200k – $1M |

Build-versus-buy note [E]: a custom headless platform (for example Medusa, Saleor or Spree as the base, plus a custom multi-vendor layer) or commercial multi-vendor software (Mirakl, CS-Cart Multi-Vendor, Sharetribe for simpler models) changes the engineering budget a lot. See the platform/tech research files in this folder for that decision.

### 9.5 Launch timeline (indicative) [E]
- **Months 0–3:** core platform, Seller Center (listing, bulk upload, orders, finance), courier integrations, COD risk v0, KYC. Sign 150 sellers.
- **Months 4–6:** closed beta in 1 city; 300–500 sellers; 5–10k SKUs; CS and returns standard operating procedures; tune COD rules.
- **Months 6–9:** public launch; referral and affiliate programs; first themed sale (Ramadan, Azadi or 11.11).
- **Months 9–18 (v1):** ads platform, campaign engine, loyalty coins, hybrid search, AI listing helper, review summaries, short video, second city.

---

## 10. Gaps, caveats and checks still needed
- The Daraz category commission table could not be confirmed from an official page; check the Seller Center fee table.
- There are no audited COD/RTO figures specific to Daraz. The 18–20% national figure is DHL's estimate; 30–40%+ figures come from vendors' marketing.
- No reliable 2025 Taobao Live GMV figure was found.
- No verified evidence of "Shophive changes" in 2024–25 was found.
- E-commerce tax rates under Budget 2025-26 were revised after the proposal and are still under review ([Arab News](https://www.arabnews.com/node/2604294/amp)); check the Finance Act and FBR notifications.
- WhatsApp rates change regularly; use Meta's current rate card.
- All salary and budget numbers are estimates and should be checked with local recruiters before committing.

---

## Sources (selected, by section)

- **Growth:** [NFX 19 tactics (2019)](https://www.nfx.com/post/19-marketplace-tactics-for-overcoming-the-chicken-or-egg-problem) · [Lenny's marketplace series](https://www.lennysnewsletter.com/p/how-to-kickstart-and-scale-a-marketplace) · [Lenny: Atomic Network](https://www.lennysnewsletter.com/p/atomic-network) · [a16z Cold Start Problem](https://a16z.com/books/the-cold-start-problem/) · [a16z 13 metrics (2020)](https://a16z.com/13-metrics-for-marketplace-companies/) · [a16z glossary](https://a16z.com/the-marketplace-glossary/)
- **Daraz / Pakistan:** [11.11 2025](https://propakistani.pk/2025/12/04/darazmall-brands-lead-daraz-pakistans-11-11-sale-with-record-growth-and-customer-engagement-2/) · [Decade of Daraz 2025](https://propakistani.pk/2025/09/12/a-decade-of-daraz-pakistan-pioneering-e-commerce-and-shaping-access-trust-and-opportunity/) · [Daraz returns](https://www.daraz.pk/wow/i/pk/help/return-policy) · [Daraz layoffs 2024](https://www.dawn.com/news/1817510) · [Daraz Live/Alizila](https://alizila.com/?p=57433) · [Creator fund 2023](https://propakistani.pk/2023/10/06/daraz-pakistan-announces-million-dollar-creator-fund-at-its-first-influencer-convention/) · [DHL COD returns](https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns) · [Karandaaz Raast](https://www.karandaaz.com.pk/research/publications/digitizing-ecommerce-using-raast) · [Budget COD tax](https://en.dailypakistan.com.pk/17-Jun-2025/cash-on-delivery-on-online-purchase-to-cost-more-in-new-push-for-digital-payments) · [Temu/CCP](https://tribune.com.pk/story/2563454/ccp-seeks-ban-on-temu-e-commerce-platform)
- **Fees:** [Lazada 22.5% (2025)](https://www.thestar.com.my/tech/tech-news/2025/11/03/lazada-raises-seller-commission-rate-now-charges-up-to-225) · [Shopee/Lazada 2025 VCCI](https://en.vcci.com.vn/economic-news/e-commerce-giants-raise-commission-fees-3551) · [Bloomberg 2024](https://www.bloomberg.com/news/articles/2024-08-12/sea-raises-sellers-fees-to-above-tiktok-temu-to-fatten-margins)
- **AI:** [Rufus/Fortune 2025](https://fortune.com/2025/11/02/amazon-rufus-ai-shopping-assistant-chatbot-10-billion-sales-monetization/) · [Rufus Black Friday/TechCrunch](https://techcrunch.com/2025/12/01/amazons-ai-chatbot-rufus-drove-sales-on-black-friday) · [Enhance My Listing 2025](https://techcrunch.com/2025/05/08/amazons-newest-ai-tool-is-designed-to-enhance-product-listings) · [Review highlights](https://www.aboutamazon.com/news/amazon-ai/amazon-improves-customer-reviews-with-generative-ai) · [Qdrant ecommerce](https://qdrant.tech/blog/ecommerce-search-qdrant/) · [Meilisearch hybrid](https://www.meilisearch.com/blog/Agora)
- **Social:** [TikTok Shop US 2025](https://thelowdown.momentum.asia/new-report-tiktok-shop-u-s-gmv-grew-68-to-reach-us15-1b-in-2025/) · [TikTok SEA 2025](https://cdn.dealstreetasia.com/stories/tiktok-shop-gmv-2025-472662) · [WhatsApp pricing](https://developers.facebook.com/docs/whatsapp/pricing) · [WhatsApp PK rates 2026](https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/)
- **Trust:** [Amazon Project Zero](https://sell.amazon.com/brand-registry/project-zero) · [Amazon Brand Protection 2024 report](https://www.aboutamazon.com/news/policy-new-views/amazon-brand-protection-report-2024-counterfeit-products?linkId=783348574) · [NRF returns 2025](https://www.nrf.com/research/2025-retail-returns-landscape) · [Appriss 2026 report](https://apprissretail.com/2026-total-retail-loss-benchmark-report/)
- **Failures:** [Yayvo/Profit 2022](https://profit.pakistantoday.com.pk/2022/09/28/tcs-shuts-down-ecommerce-business-yayvo-com-takes-impairment-loss-of-rs1-2bnn/) · [Kaymu merger](https://propakistani.pk/2017/07/05/daraz-kaymu-join-operations-become-one-e-commerce-platform/) · [Jumia FY2025](https://nairametrics.com/2026/02/10/jumia-group-revenue-rises-to-188-9m-in-2025-cuts-loss/) · [Wish/Qoo10](https://www.retaildive.com/news/wish-acquired-singapore-marketplace/707489/)
- **Team:** [Levels.fyi PM Pakistan](https://www.levels.fyi/t/product-manager/locations/pakistan.md) · [Levels.fyi Sr SWE Lahore](https://www.levels.fyi/t/software-engineer/levels/senior/locations/lahore-pak) · [Indeed PK SWE](https://pk.indeed.com/career/software-engineer/salaries)
