# EFILYM: Market Data, Global and South Asia (focus: Pakistan)

**Prepared:** 6 December 2026. Desk research only; nothing was built.
**Scope:** Global e-commerce; Pakistan in depth; Bangladesh, Sri Lanka, Nepal, India, UAE and Saudi Arabia in brief; payments; logistics; regulation and tax; consumer behaviour.

**How to read this document**
- Every number has a source URL and the year the data refers to.
- ⚠️ marks data that is old (before 2023), comes from a vendor or blog, conflicts with another source, or could not be checked against the primary document.
- Market-size figures from Statista, ECDB, Mordor and similar firms are **modelled estimates**. They often disagree by 2x. Use them for direction, not precision.
- **Research gap:** the web-search budget for this session ran out before the GCC payment-mix, India COD/UPI split and courier rate-card searches were done. Those gaps are listed in Section 9.

---

## 0. Top insights for EFILYM (summary)

1. **Pakistan is large in people but small in online spend.** It has 256M people and a median age of 20.6, but only 45.6% use the internet ([DataReportal 2026](https://datareportal.com/reports/digital-2026-pakistan)). A Gallup & Gilani survey (2025) found **91% of respondents had not bought anything online in the previous 6 months** ([ProPakistani, Dec 2025](https://propakistani.pk/2025/12/12/91-pakistanis-didnt-shop-online-in-first-half-of-2025-survey/)). Estimates of retail e-commerce range from **US$5.4B to 5.8B** (2024–25). This is a long-term bet on the market growing.
2. **Digital payments are rising fast, and wallets now beat cards for online payments.** SBP data for FY26 shows **~96% of bank-processed e-commerce payments go through accounts or wallets** rather than cards. Registered e-commerce merchants rose **from 9,584 to 23,356** (+144%) in one year. Raast P2M payments went **from 4.9M to 182.5M** ([SBP Annual Payment Systems Review FY26](https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf)). Even so, **COD still settles most order value** (about 70–95% by survey).
3. **Tax rules now favour digital payment over COD.** The withholding tax under section 6A is **1% for digital payment and 2% for COD** (Finance Act 2026). Under s.153(2A) the rates are 1%/2% digital and 2%/4% COD (filer/non-filer) ([KPMG, Finance Act 2026 brief](https://assets.kpmg.com/content/dam/kpmgsites/pk/pdf/2026/07/A%20Brief%20of%20Finance%20Act%202026.pdf.coredownload.inline.pdf)). EFILYM can pass this difference to buyers as a "prepay and save" incentive.
4. **Trust is the main thing that is missing, so trust is where EFILYM can stand out.** Pakistan has no dedicated online consumer-protection law and no enacted data-protection law ([DCO 2025](https://dco.org/wp-content/uploads/2025/10/Pakistan-Report.pdf)). Fake and replica products, fake reviews and couriers taking cash before the buyer can inspect the parcel are recurring complaints. Features that answer this directly: verified sellers, open-box delivery, fast refunds to wallets, and policies written in Urdu.
5. **The competition is weakened but well funded.** Daraz (Alibaba) has made layoffs in 2023, 2024 and 2025 and has an estimated GMV of about US$308M (ECDB 2025). Temu arrived in late 2024; it now faces a ban request from the CCP, a lower customs-duty threshold and a reversal of the planned 5% foreign-platform levy. Alibaba-affiliated Koko received a BNPL licence from SECP in April 2026.
6. **Logistics cost is driven by COD returns.** About 1 in 5 COD parcels returns to origin (RTO about 18–30%, ⚠️ vendor estimates). Traditional couriers settle COD cash in 10–15 days, and PostEx-style upfront settlement exists because of this. Pakistan's courier/express/parcel market is US$2.95B, and e-commerce is about 42% of it ([Mordor 2026](https://www.mordorintelligence.com/industry-reports/pakistan-courier-express-and-parcel-cep-market)).

---

## 1. Global e-commerce

### 1.1 Market size and growth (retail B2C)

| Metric | 2023 | 2024 | 2025 | 2026 | Source |
|---|---|---|---|---|---|
| Worldwide retail e-commerce sales (eMarketer, Feb-2025 series) | ~US$5.6T ⚠️ | **US$6.007T** (+7.7%) | **US$6.419T** (+6.8%) | **US$6.880T** (+7.2%) | [eMarketer 2025](https://www.emarketer.com/content/worldwide-retail-ecommerce-forecast-2025), [Shopify table](https://www.shopify.com/blog/global-ecommerce-sales) |
| E-commerce share of total retail | — | 19.9% | 20.5% | ~21.1% (derived) | eMarketer, as above |
| Earlier eMarketer 2024 vintage (superseded) | — | US$6.334T (20.1% of retail) | — | — | [eMarketer 2024](https://www.emarketer.com/content/worldwide-retail-ecommerce-forecast-2024) ⚠️ revised down later |
| Forrester long-range forecast | — | — | — | US$6.8T by 2028 | [Forrester](https://www.forrester.com/blogs/global-retail-e-commerce-sales-will-reach-6-8-trillion-by-2028/) |

Note: eMarketer published an April-2026 forecast update, but its figures were paywalled. Check them before quoting 2026 numbers.

### 1.2 Total e-commerce including B2B (UNCTAD)

| Metric | Value | Year | Source |
|---|---|---|---|
| Business e-commerce sales, 46 economies (about 75% of world GDP) | **~US$28 trillion**, +5.5% vs 2023 | 2024 | [UNCTADstat insights](https://unctadstat.unctad.org/insights/theme/265) |
| Same measure, 43 economies | ~US$27T (up from US$17T in 2016) | 2022 | [UNCTAD technical note](https://unctad.org/publication/business-e-commerce-sales-and-role-online-platforms-advance-copy) |
| Last UNCTAD global **B2C** figure | US$4.4T | 2018 ⚠️ old | [UNCTAD news](https://unctad.org/news/global-E-commerce-hits-256-trillion-latest-unctad-estimates) |

### 1.3 Mobile, social, live and cross-border commerce

| Segment | Figure | Year | Source / note |
|---|---|---|---|
| Mobile share of global retail e-commerce | **~59%** (~US$2.51T); projected 63% by 2028 | 2025 | Statista, as cited by [SOAX](https://soax.com/research/mobile-ecommerce-stats) and [Search Engine Land](https://searchengineland.com/guide/ecommerce-stats) ⚠️ secondary |
| Mobile share of orders, Cyber Week | 70% of global online orders | 2025 | Salesforce, via the same aggregators ⚠️ peak period only |
| Social commerce, global | US$1.1T–1.63T (estimates vary); Grand View US$1.48T; Mordor US$1.63T (29% CAGR) | 2025 | [Grand View](https://www.grandviewresearch.com/industry-analysis/social-commerce-market), [Mordor](https://www.mordorintelligence.com/industry-reports/social-commerce-market/market-size) ⚠️ wide range |
| Asia-Pacific share of social commerce | 58.7–72.3% | 2025 | Grand View / MarketIntelo |
| Live commerce | China ~US$350B; 660M live-commerce users in China. A "global US$1.5T" figure circulates but does not reconcile with the China figure | 2025 | [Mordor](https://mordorintelligence.com/industry-reports/social-commerce-market) ⚠️ treat global live-commerce totals with caution |
| Cross-border | No reliable 2025 global share found. In the UAE, 58% of online purchases were from overseas vendors (2020) | 2020 ⚠️ | [trade.gov UAE](https://www.trade.gov/country-commercial-guides/united-arab-emirates-ecommerce) |

**What this means for EFILYM:** the core global market is growing only about 7% a year, so the growth is in emerging markets, mobile and social or live formats. EFILYM should be built mobile-first, with social and live selling features.

---

## 2. Pakistan in depth

### 2.1 Macro and digital base

| Metric | Value | Year | Source |
|---|---|---|---|
| Population | 256M; 38.8% urban; median age **20.6** | Oct-2025 | [DataReportal Digital 2026](https://datareportal.com/reports/digital-2026-pakistan) |
| Internet users | **117M (45.6%)**; about +2.3M by Oct-2026 | end-2025 / 2026 | DataReportal 2026; [Digital 2027](https://datareportal.com/reports/digital-2027-pakistan) |
| Social media user identities | 79.9M (31.2%), rising to **94.1M (36.1%)** in Oct-2026 | 2025–26 | DataReportal 2026/2027 |
| Ad reach: Facebook / YouTube / Instagram / TikTok (18+) | 52.9M / 54.3M / 22.4M / 79.9M | late-2025 | DataReportal 2026 (these are ad reach, not monthly active users) |
| Cellular connections | 194M (75.9% of population) | late-2025 | GSMA Intelligence via DataReportal |
| PTA broadband subscriptions | **164.2M; 65.1% penetration**; 210.6M total telecom subscribers | FY2025-26 | [PTA Annual Report](https://www.pta.gov.pk/assets/media/Annual%20Report%202025-25%20Nov%2025.pdf); [Profit Jan-2026](https://profit.pakistantoday.com.pk/2026/01/20/pakistans-mobile-subscriber-base-tops-200-million-by-end-of-2025-pta-data-shows/) (counts subscriptions, not people) |
| Broadband penetration, earlier | 60.8% (Jun-2025); 53.6% (Jun-2023) | 2023–25 | [Profit Jun-2025](https://profit.pakistantoday.com.pk/2025/06/20/pakistan-hits-200-million-telecom-subscribers-with-150-million-broadband-users/) |
| Median mobile / fixed download speed | 24.3 / 16.3 Mbps | 2025 | Ookla via DataReportal |
| Smartphone ownership | **Men 57%, women 40%**. Phone ownership: men 93%, women 68% | 2025 | [GSMA Mobile Gender Gap 2026, via Arab News](https://www.arabnews.pk/node/2649428/pakistan) |
| Mobile internet use | Women 53% (from 45%), men about 58%; gender gap narrowed from 25% to 8% | 2025 | Same source |
| Women using mobile internet only on a borrowed phone | 28% (men 4%) | 2025 | Same source |
| Local smartphone production | 67M units (71.6% of production) | to Mar-2026 | [Dawn, Economic Survey 2025-26](https://www.dawn.com/news/2007210/economic-survey-2025-26-digital-economy-grows-as-it-sector-posts-gains) |
| Banked population | about 24% | ⚠️ older figure quoted in a 2026 guide | [trade.gov Pakistan](https://www.trade.gov/country-commercial-guides/pakistan-ecommerce) |

### 2.2 Market size

| Estimate | Value | Year | Source |
|---|---|---|---|
| PCMI: total e-commerce | **US$7.7B** (of which retail US$5.4B); 17% CAGR to about **US$12B by 2027** | 2024 | [Profit, Mar-2025](https://profit.pakistantoday.com.pk/2025/03/29/pakistans-e-commerce-sector-hits-7-7bn-in-2024-smes-face-challenges-in-tapping-global-market-report/) |
| US Commerce Dept: retail e-commerce revenue | US$5.4B; Pakistan ranked **46th** largest market | 2024 | [trade.gov, published Mar-2026](https://www.trade.gov/country-commercial-guides/pakistan-ecommerce) |
| ECDB | **US$5.776B**, +10–15%; online share of retail 0–5%; electronics the top category at 23% | 2025 | [ECDB Pakistan](https://ecdb.com/resources/sample-data/market/pk/all) |
| ECDB fashion / electronics | US$1.05B / US$1.32B | 2025 | [ECDB fashion](https://ecdb.com/resources/sample-data/market/pk/fashion), [ECDB electronics](https://ecdb.com/resources/sample-data/market/pk/electronics) |
| Government target (E-Commerce Policy 2.0) | **US$20B by 2030** | target | [ProPakistani, Oct-2025](https://propakistani.pk/2025/10/29/pakistan-eyes-20-billion-e-commerce-boom-with-new-policy-2-0-nearing-approval/) |
| Ministers' figure | "sector nears US$8B" | 2025 | [The News](https://www.thenews.com.pk/print/1320589) |

#### SBP data on payment flows (official; this measures **prepaid digital payments only**, so COD is excluded)

Source: [SBP Annual Payment Systems Review FY26 (Jul-2025 to Jun-2026)](https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf), Tables A-3, A-4, A-10, A-12 and A-15.

| Metric | FY24 | FY25 | FY26 (provisional) | YoY FY26 |
|---|---|---|---|---|
| Card-not-present e-commerce payments, volume (domestic + foreign cards) | 39.9M | 51.8M | **64.8M** | +25% |
| Card e-commerce, value | PKR 194bn | PKR 250bn | **PKR 315bn** (~PKR 4,860 per transaction) | +26% |
| Branchless-banking wallet **online merchant payments**, volume | 267.5M | 683.9M | **1,558.8M** | +128% |
| Wallet online merchant payments, value | PKR 210bn | PKR 663bn | **PKR 1,667bn** (~PKR 1,100 per transaction) | +152% |
| E-commerce merchants registered with banks | 7,816 | 9,584 | **23,356** | +144% |
| Merchants registered with EMIs | 4,957 | 16,635 | 64,703 | +289% |
| QR-enabled merchants | 0.52M | 1.09M | **3.84M** | ×3.5 |
| Raast P2M payments | 0.1M | 4.9M (PKR 15bn) | **182.5M (PKR 994bn)** | ×37 |
| Raast P2P IDs / P2M aliases | — | — | **49.2M / 3.6M merchants** | — |
| Digital share of retail payments (by volume) | 85% | 88% | **92%** | — |
| Payment cards in issue | 54.6M | 59.7M | 69.9M | +17% |
| Branchless-banking app users / mobile-banking users / EMI wallet users | 58.7M / 18.7M / 3.7M | 79.2M / 24.1M / 5.8M | **99.1M / 30.4M / 7.9M** | — |

Notes:
- ⚠️ The wallet "online merchant payments" line includes **non-retail online merchant payments** (subscriptions, digital goods, gaming and so on). It is **not** a measure of marketplace GMV. Combined card and wallet "online e-commerce" value in FY26 was about **PKR 2.0 trillion (~US$7B)**.
- FY24 SBP reporting put e-commerce payments at **PKR 406bn**, with 87% made through wallets or accounts ([SBP press release, Oct-2024](https://www.sbp.org.pk/press/2024/Pr-11-Oct-2024.pdf)).

### 2.3 Players and competitive landscape

| Player | Model | Key data | Source |
|---|---|---|---|
| **Daraz** (Alibaba, also in BD/LK/NP/MM) | 3P marketplace plus DarazMall (brands) plus Daraz Express logistics | Estimated GMV **US$308M (2025)**, #1 store in Pakistan; estimated revenue US$326M (2024) ⚠️ ECDB models. Company-reported **>30M shoppers, 200k active sellers, >100k brands** (2024); "40M MAU" (2023). Layoffs: 11% in Feb-2023, more in Feb-2024 and Jun-2025. 11.11 in 2025: ">48,000 sellers beat last year", "50X brand growth", 92% CSAT, "double-digit uplift in digital payments" (no order totals published) | [ECDB](https://ecdb.com/resources/sample-data/market/pk/all); [Dawn layoffs 2024](https://www.dawn.com/news/1817510); [Arab News](https://www.arabnews.pk/node/2467336/pakistan); [ProPakistani 11.11 2025](https://propakistani.pk/2025/12/04/darazmall-brands-lead-daraz-pakistans-11-11-sale-with-record-growth-and-customer-engagement-2/) |
| **AliExpress** | Cross-border | #2 store by GMV in Pakistan (value locked) | ECDB 2025 |
| **Temu** | Cross-border, direct from China | Entered **late 2024**; 8–10 day delivery promise vs 20–40 days historically for cross-border; accepts **JazzCash/Easypaisa**; 90-day refund; "one of the most downloaded shopping apps" (Sensor Tower). The **CCP asked PTA to ban Temu** (2025) over alleged predatory pricing and under-invoicing | [Tribune Apr-2025](https://tribune.com.pk/story/2542814/Temu-gains-popularity-among-online-shoppers-in-Pakistan); [CW Pakistan](https://cwpakistan.com/temu-about-to-tame-pakistans-digital-commerce-market/); [Tribune: CCP seeks ban](https://tribune.com.pk/story/2563454/ccp-seeks-ban-on-temu-e-commerce-platform); [Profit Jul-2025](https://profit.pakistantoday.com.pk/2025/07/18/temu-under-scrutiny-by-ccp-for-unfair-practices-distorting-local-e-commerce-market/) |
| **Shopify D2C brands** (Sapphire, Khaadi, J., Outfitters and others) | D2C webstores | **38,929 live Shopify stores** in Pakistan (Jul-2025, +36% YoY); ~43.8k by Q3-2025 ⚠️ secondary. Sapphire is #3 store by GMV | [Store Leads](https://storeleads.app/reports/shopify/PK/top-stores); [GemPages](https://gempages.net/es/blogs/shopify/shopify-stores-in-pakistan); ECDB |
| **PriceOye** | Managed electronics marketplace (mobiles) | Raised **US$7.9M seed** (2022, JAM Fund, Peter Thiel). ⚠️ No 2024–26 funding news found | [TechCrunch 2022](https://techcrunch.com/2022/08/29/pakistan-priceoye-pk-7-9-million-usd-seed-funding-jd-com-managed-electronics-marketplace) |
| **Telemart** | Electronics/general e-tailer | ⚠️ No reliable data found | — |
| OLX, PakWheels, Zameen | Classifieds (C2C, autos, property) | Listed among the top sites | [trade.gov](https://www.trade.gov/country-commercial-guides/pakistan-ecommerce) |
| **Social sellers** (Facebook, Instagram, WhatsApp, TikTok) | Informal social commerce | Facebook ad reach 52.9M, TikTok 79.9M adults (2025). No sizing exists; a large share of SME commerce is believed to be informal | DataReportal 2026 |

⚠️ **No credible market-share split** (Daraz vs Temu vs others) was found in any public source.

### 2.4 Unit economics and behaviour metrics

| Metric | Value | Year | Source |
|---|---|---|---|
| **COD share of orders** | 70% / 75% / 85% / **~94% of transactions (2022)** / 95% of e-companies receive COD | 2022–26 | [Tribune Dec-2025 via search](https://tribune.com.pk/story/2537036/smes-face-e-commerce-bottlenecks); [ECDB 2022](https://ecdb.com/resources/sample-data/market/pk/all); [trade.gov 2026](https://www.trade.gov/country-commercial-guides/pakistan-ecommerce) ⚠️ wide range; working assumption **75–85% of orders** |
| Stores offering COD | 93.9% | 2023 | ECDB |
| **Return-to-origin (RTO) on COD** | ~1 in 5 COD parcels, **~18%** national average; 30–40% in some categories | 2024–26 | [DHL Pakistan](https://www.dhl.com/discover/en-pk/e-commerce-advice/e-commerce-best-practice/subscription-marketing/how-pakistani-e-commerce-sellers-can-reduce-cod-returns); [Hashnode merchant guide](https://hashnode.com/posts/how-to-reduce-cod-returns-in-pakistan-a-merchants-complete-guide/69b405a2d4f9a05cd739e12b) ⚠️ vendor estimates |
| E-commerce returns rate (all causes) | 7.9% (global ~30%) | 2023 | ECDB, cited by DHL ⚠️ different definition |
| First-attempt delivery success | 75–85% | 2020 ⚠️ old | [Profit 2020](https://profit.pakistantoday.com.pk/2020/07/11/the-true-cost-of-cash-on-delivery-cod/) |
| PostEx delivery success | ~92% | 2026 ⚠️ marketing blog | [XStak](https://xstak.com/blog/courier-services-for-ecommerce) |
| Average order value | Card e-commerce **~PKR 4,860** (FY26); wallet online payments ~PKR 1,100; survey AOV US$67 (2019 ⚠️) | 2019–26 | SBP FY26; [Picodi 2019](https://www.picodi.com/pk/bargain-hunting/online-shopping-in-pakistan) |
| Top categories | Electronics (23% of revenue, #1); fashion and apparel, footwear, beauty, home, groceries | 2025 | ECDB; Picodi 2019 ⚠️ |
| Online shopping participation | **91% made no online purchase in 6 months**. Among those who did: 52% used websites, 16% local online stores, 5% Amazon, 3% AliExpress | H1-2025 | [Gallup & Gilani via ProPakistani](https://propakistani.pk/2025/12/12/91-pakistanis-didnt-shop-online-in-first-half-of-2025-survey/) |

### 2.5 Mega-sale calendar (Pakistan)

| Event | Timing | Notes |
|---|---|---|
| **11.11** (Daraz "Gyara Gyara") | November (11 Nov peak, multi-week run-up) | Biggest sale of the year. 2025: DarazMall brands up 50x and Brand Rush Hour orders up 700%; 2021: 14M shoppers across Daraz markets ([ProPakistani 2025](https://propakistani.pk/2025/12/04/darazmall-brands-lead-daraz-pakistans-11-11-sale-with-record-growth-and-customer-engagement-2/), [ProPakistani 2021](https://propakistani.pk/2021/11/11/daraz-delivers-record-breaking-11-11-serving-14-million-ecommerce-shoppers/)) |
| **12.12** | December | Year-end sale ⚠️ no 2025 figures published |
| **Ramadan / Eid-ul-Fitr** | Moves about 11 days earlier each year (Feb–Mar in 2026–27) | Peak for apparel, unstitched lawn, groceries, gifting. Expect Eid cut-off dates for courier delivery |
| **Eid-ul-Adha** | About 70 days after Eid-ul-Fitr | Appliances (freezers), kitchen, apparel |
| Summer lawn season | Feb–May | D2C fashion brand launches |
| 9.9, 10.10, mid-year sales, Black Friday ("White Friday" locally) | Sep–Nov | Smaller sale events |
| Independence Day (14 Aug) | August | Patriotic merchandise, flash sales |

For comparison, Daraz Nepal's 11.11 in 2026: 49% of buyers from outside metros, 19% first-time buyers, **40% prepaid** ([ShareSansar Dec-2026](https://www.sharesansar.com/newsdetail/daraz-1111-campaign-sees-strong-nationwide-growth-non-metro-buyers-account-for-49-2026-12-02)).

### 2.6 Consumer trust issues (documented)
- Replicas or counterfeits sold as genuine; fake discounts (inflated "was" prices); fake reviews and suppressed negative reviews; listings not matching the product; selling items that are out of stock; weak after-sales service; couriers taking cash before the buyer can inspect the parcel ([Dawn, 2019](https://www.dawn.com/news/1455041) ⚠️ old but still frequently cited).
- Scams on Facebook and Instagram, with clothing sellers the top source of fraud complaints ([Tribune 2025](https://tribune.com.pk/story/2523625/entertainment); [Tribune](https://tribune.com.pk/story/2449383/phoney-online-platforms-exploit-buyers?amp=1)).
- The proposed Digital Bill specifically targets "COD orders where customers receive the wrong items" and misleading social ads ([Tribune Aug-2025](https://tribune.com.pk/story/2560458/govt-poised-to-unveil-digital-bill)).

---

## 3. Regional quick profiles

| Country | E-com market (2025 est.) | Growth | Internet / digital | COD / payments | Leading players | Sources |
|---|---|---|---|---|---|---|
| **India** | E-retail GMV **US$65–66B** (Bain). ECDB revenue US$138.4B ⚠️ different definition | 19–21% (2025); >20% CAGR to **US$170–180B by 2030** | **290–300M shoppers**, about 30% of internet users; Gen Z 40–45% of shoppers; Tier-2+ cities about half of new orders | Shift from COD to "UPI at delivery". Quick commerce US$10–11B (16–17% of e-retail) | Flipkart (est. US$24.8B GMV), Amazon, Myntra, Meesho; quick commerce: Blinkit, Zepto, Instamart | [Bain HISO 2026](https://www.bain.com/insights/how-india-shops-online-2026/); [ECDB India](https://ecdb.com/resources/sample-data/market/in/all) |
| **Bangladesh** | **US$3–3.5B** (Statista / e-CAB) to **US$6.0B** (ECDB) ⚠️ | 20–25% (ECDB) | 123.8M internet subscribers (BTRC, Dec-2021 ⚠️ old) | **>90% of users prefer COD** (e-CAB); COD **75% of payments by volume** (PCMI Nov-2024); bKash and Nagad wallets; card transactions routed through the national switch (NPSB); 49% foreign-equity cap removed in 2020 | Daraz (leader), Chaldal, Rokomari, foodpanda, Bikroy | [ECDB BD](https://ecdb.com/resources/sample-data/market/bd/all); [trade.gov BD](https://trade.gov/country-commercial-guides/bangladesh-ecommerce); [Dhaka Tribune](https://www.dhakatribune.com/bangladesh/409462/the-price-puzzle-in-bangladesh%E2%80%99s-booming-online); [PCMI](https://paymentscmi.com/insights/bangladesh-ecommerce-market-insights/) |
| **Sri Lanka** | **US$4.18B** (ECDB); earlier estimate US$2.6B (2024) ⚠️ | 20–25% (2025); 5–10% (2026f) | ⚠️ not collected | ⚠️ not collected (COD common) | Daraz, Wasi.lk, Kapruka, Takas, ikman (classifieds) | [ECDB LK](https://ecdb.com/resources/sample-data/market/lk/all) |
| **Nepal** | **US$0.93B** (ECDB); Statista US$0.81B | 0–5% (ECDB); 2.3% CAGR (Statista) | ⚠️ not collected | Daraz Nepal 11.11 2026: **40% prepaid**, 49% of buyers outside metros | Daraz, Sastodeal, foodmandu | [ECDB NP](https://ecdb.com/resources/sample-data/market/np/all); [ShareSansar](https://www.sharesansar.com/newsdetail/daraz-1111-campaign-sees-strong-nationwide-growth-non-metro-buyers-account-for-49-2026-12-02) |
| **UAE** | **US$8.1B** (ECDB); one guide US$17–19B GMV ⚠️ | 10–15% | About 100% internet and mobile access | COD historically **50–60%** of orders ⚠️; card schemes lead (Mastercard #1 provider); 58% of purchases from overseas vendors (2020 ⚠️) | Amazon.ae (est. US$2.3B GMV), Noon, Carrefour, Lulu, Namshi, Shein | [ECDB AE](https://ecdb.com/resources/sample-data/market/ae/all); [trade.gov UAE](https://www.trade.gov/country-commercial-guides/united-arab-emirates-ecommerce); [Middle East Insider 2026](https://themiddleeastinsider.com/2026/04/20/ecommerce-middle-east-guide/) |
| **Saudi Arabia** | **US$11.4B** (ECDB); other estimates US$15–25B ⚠️ | 10–15% | About 99% internet (⚠️ not re-verified) | Cards (Visa #1 provider; mada debit scheme); ⚠️ current COD share not found | Amazon.sa (est. US$3.25B GMV), Shein, Trendyol, Noon, Namshi | [ECDB SA](https://ecdb.com/resources/sample-data/market/sa/all); [PS Market Research](https://www.psmarketresearch.com/market-analysis/saudi-arabia-e-commerce-market-report) |

**What this means for expansion:**
- Bangladesh, Sri Lanka and Nepal are structurally similar to Pakistan (COD-heavy, Daraz-led) and smaller. The operating playbook carries over, but Daraz is already the incumbent in all three.
- The GCC (UAE plus KSA, about US$20B+) is a **different game**: card-first, Amazon and Noon dominant, high expectations for delivery speed.
- The GCC opportunity most likely to fit EFILYM is the **South Asian diaspora** (Pakistani/Indian workers; Pakistani fashion and food sold cross-border) rather than taking on Amazon and Noon head-on.

---

## 4. Payments landscape (Pakistan)

### 4.1 Methods

| Method | Scale / status | Year | Source |
|---|---|---|---|
| **Cash on delivery** | 70–95% of orders (see 2.4). Now taxed at **2%** under s.6A, vs 1% for digital | 2026 | KPMG Finance Act 2026 |
| **JazzCash** (Mobilink Bank / Jazz) | ~**21M MAU**, 15M app users (mid-2025); 48M registered, 19.7M MAU (Dec-2024). BNPL launched early 2025 ⚠️ | 2024–25 | [Dawn 2025](https://www.dawn.com/news/1931181); [Digital Pakistan](https://digitalpakistan.pk/?p=14142) |
| **Easypaisa** (now a digital bank) | ~**18M MAU**, 14M app users | mid-2025 | [Dawn 2025](https://www.dawn.com/news/1931181) |
| All branchless-banking app users | **99.1M** (FY26) | FY26 | SBP FY26 |
| **Raast** (SBP instant payments) | 49.2M P2P IDs; **3.6M merchants on P2M alias**; P2M FY26 **182.5M transactions / PKR 994bn**; free for P2P | FY26 | SBP FY26 |
| **NayaPay, SadaPay** (EMIs) | Combined EMI wallet users **7.9M** (+37%); EMI-registered merchants 64.7k. ⚠️ No per-company split published. Barq Fintech also licensed | FY26 | SBP FY26 |
| **Cards** | 69.9M cards in issue, mostly debit and PayPak; on average only about 2 e-commerce transactions per debit card per year and 8 per credit card | FY26 | SBP FY26 |
| **BNPL** | **QisstPay**: first SECP BNPL licence (Dec-2021), wound down in 2024, **re-entering in 2026**. **Koko Tech (Alibaba-affiliated)**: SECP NBFC licence for BNPL (**Apr-2026**). PostEx "PayLater, Pay in 3". Qist Bazaar (US$3.2M Series A, 2024). No BNPL-specific rulebook; licensed as NBFC under SECP. ⚠️ **Baadmay**: no data found | 2021–26 | [Profit Apr-2026](https://profit.pakistantoday.com.pk/2026/04/20/with-alibaba-entering-the-buy-now-pay-later-space-and-qisstpay-making-a-comeback-what-has-changed); [Tribune](https://tribune.com.pk/story/2602790/alibaba-backed-buy-now-pay-later-firm-gets-secp-licence); [Dawn 2021](https://www.dawn.com/news/1665552); [PostEx](https://postex.pk/faqs) |

### 4.2 Payment gateways and fees

| Gateway | What it supports | Published fee | Notes / source |
|---|---|---|---|
| **Safepay** | Cards, wallets, Raast | **2.5% all-in** (1.5% to banks and networks, 0.2% tax, 0.8% Safepay). No setup or annual fee | [Safepay help docs](https://safepay.helpscoutdocs.com/article/120-how-much-does-safepay-charge). Stripe-backed (seven-figure investment); has an SBP licence |
| **PayFast** (APPS) | Cards, wallets, Raast QR / RTP | Raast QR **0.60%**, Raast RTP **0.95%**, plus tax; card MDR varies | [Partner guide on Scribd](https://www.scribd.com/document/890936512/Partner-Guide-PayFast) ⚠️ third-party copy |
| **XPay** (XStak) | Cards, wallets | ~1.5–2.5% MDR | [IndieHackers](https://www.indiehackers.com/product/xpay-pakistan); [XStak](https://xstak.com/blog/payment-gateways-in-pakistan) ⚠️ vendor |
| PayPro, AbhiPay | Cards, wallets, bill payments | ~1.5–2.5% | [Startupik 2026](https://startupik.com/?p=34716) ⚠️ |
| Bank gateways (HBL, Bank Alfalah, MCB, Meezan) | Cards (MPGS/Cybersource) | Negotiated; ⚠️ not published (typically about 2–3% for cards) | ⚠️ unverified |
| JazzCash / Easypaisa merchant APIs | Wallet checkout | ⚠️ not published (negotiated) | — |
| **Stripe** | — | **Not available** to Pakistan-registered businesses (Dec-2026). The indirect route is Payoneer Checkout, which is powered by Stripe | [WorldFirst](https://www.worldfirst.com/sasia/blog/business-banking-insights/stripe-guide-south-asia/); [Business Recorder](https://www.brecorder.com/news/amp/40379051) |
| Regulatory | — | Payment providers, including e-commerce gateways, **need an SBP licence** (PSO/PSP/EMI) | [DCO 2025](https://dco.org/wp-content/uploads/2025/10/Pakistan-Report.pdf) |

Taxes on top of gateway fees: provincial sales tax on services is 13% (Sindh), 16% (Punjab/ICT) and 15% (KP/Balochistan), as listed by Safepay. Withholding tax of 1% (s.6A) is deducted by the payment intermediary.

---

## 5. Logistics (Pakistan)

### 5.1 Market

| Metric | Value | Year | Source |
|---|---|---|---|
| Courier/express/parcel market | **US$2.95B (2025)** to US$3.07B (2026) to US$3.74B (2031); 4.0% CAGR | 2025–31 | [Mordor Intelligence, updated Jan-2026](https://www.mordorintelligence.com/industry-reports/pakistan-courier-express-and-parcel-cep-market) |
| E-commerce share of market | **41.96%**; B2C 51.6%; domestic 63.8%; non-express 73.1% | 2025 | Same |
| Concentration | Top 5 firms ≈ 83.6% (TCS, Leopards, M&P, BlueEX, DHL) | 2024 | Same ⚠️ 2024 edition |
| Leading e-commerce shipper | TCS (by number of stores using it) | 2025 | [ECDB](https://ecdb.com/resources/sample-data/market/pk/all) |

### 5.2 Courier comparison

| Courier | Coverage | Delivery time (major cities) | COD settlement | Price tier | Notes / source |
|---|---|---|---|---|---|
| **TCS** | Nationwide (largest network) | 1–3 days | Standard (longer) | Higher | Market leader; frequent complaints about price ([XStak, Nov-2026](https://xstak.com/blog/courier-services-for-ecommerce)) |
| **Leopards** | Major and secondary cities | 1–3 days | **Weekly** disbursement | Competitive | Older rate quote: Rs 400 up to 5 kg ⚠️ outdated |
| **M&P** | Nationwide | Same-day, next-day or standard | Often quick | Moderate | XStak |
| **PostEx** | **650+ cities** | Same-day (select cities), next-day | **Upfront / early cash settlement** (it finances COD receivables) | Competitive | Claims "7 of 10 COD parcels nationwide" ⚠️ self-reported; ~92% success ⚠️. Bought a rival in 2022 to become #1 e-commerce courier ([Bloomberg](https://www.bloomberg.com/news/articles/2022-08-30/postex-buys-rival-to-become-top-e-commerce-courier-in-pakistan)); Forbes Asia 100 to Watch 2025 |
| **Trax** | 300+ cities | 1–4 days | Standard | Competitive | XStak |
| **BlueEx, Call Courier, Rider, Swyft** | — | — | — | — | ⚠️ No reliable public data collected. BlueEx is listed by Mordor as a leader |
| Traditional couriers in general | — | — | **10–15+ days** typical | — | XStak, Nov-2026 |

⚠️ **Per-parcel rates were not published in any accessible 2025–26 source.** Industry anecdote puts domestic e-commerce rates at roughly PKR 150–300 per 0.5 kg, plus a COD handling fee of about 1–4% and fuel surcharges. This is **unverified**; get rate cards directly from couriers. On top of this, couriers deduct the **2% COD withholding tax** (s.6A).

**Cost of COD failures:** at ~18% RTO, a seller pays forward **and** return freight on almost 1 in 5 parcels. This is the biggest operating cost lever. Ways to reduce it: confirm the order on WhatsApp before dispatch, take a partial prepayment or COD deposit, and use buyer risk scoring.

---

## 6. Regulation and tax (Pakistan)

### 6.1 Policy and law

| Instrument | Status | Key points | Source |
|---|---|---|---|
| **E-Commerce Policy Framework 2019** | Approved by Cabinet on 1 Oct 2019 (2019–24) | National e-Commerce Council plus single-window hub; proposed amending consumer protection laws to cover online sales; payment infrastructure; support for youth, SMEs and freelancers; data localisation tied to the cloud policy; asked SBP to set a policy to help foreign firms | [Dawn 2019](https://www.dawn.com/news/1508500); [TDAP](https://tdap.gov.pk/trade-policy-2/6-e-commerce-policy-2019-24/) |
| **E-Commerce Policy 2.0 (2025–30)** | Draft finalised in 2025; "nearing Cabinet approval" (Oct-2025). ⚠️ **Approval not confirmed** as of this research | **US$20B by 2030**; national digital one-window onboarding; National E-Commerce Council plus Secretariat; interoperable payments; logistics; **consumer-protection framework with enforceable return and refund rules, with CCP as lead** | [ProPakistani](https://propakistani.pk/2025/10/29/pakistan-eyes-20-billion-e-commerce-boom-with-new-policy-2-0-nearing-approval/); [Profit Jul-2025](https://profit.pakistantoday.com.pk/2025/07/13/commerce-ministry-moves-to-roll-out-e-commerce-policy-2025-30/); [dig.watch](https://dig.watch/resource/pakistans-e-commerce-policy-2-0-2025-30) |
| **PECA 2016, amended Jan-2025** | In force (presidential assent 29 Jan 2025) | Creates a Social Media Protection and Regulatory Authority; s.26A "fake news" offence (up to 3 years / Rs2M); a Social Media Protection Tribunal; "significant" social media companies must register. Criticised as vague. Relevant to a marketplace's content moderation and review policies | [Dawn](https://www.dawn.com/news/1888590/zardari-okays-changes-to-peca-amid-outcry); [HRW](https://www.hrw.org/news/2025/02/03/pakistan-repeal-amendment-draconian-cyber-law); [ITIF](https://itif.org/publications/2025/05/16/pakistan-content-moderation-regulation/) |
| **Consumer protection** | Provincial Acts (Islamabad 1995, Punjab 2005 and others). **No national law and no online-specific rules**; Punjab's Act does not mention online transactions; consumer courts operate in only 17 of 36 Punjab districts | Platform return policies decide outcomes in practice (typically 7-day returns). Proposed **Digital Bill** (Aug-2025): truth-in-advertising, registration of influencers and ad agencies, fraud protection, data privacy. ⚠️ Not yet enacted | [Friday Times 2025](https://www.thefridaytimes.com/02-May-2025/legal-blackhole-in-pakistani-consumer-law-digital-consumerism-and-liability-of-digital-platforms); [DCO 2025](https://dco.org/wp-content/uploads/2025/10/Pakistan-Report.pdf); [Tribune](https://tribune.com.pk/story/2560458/govt-poised-to-unveil-digital-bill) |
| **Personal Data Protection Bill** | **Not enacted.** Cabinet approved drafts in Feb-2022 and Jul-2023; delayed again in Mar-2025; Chambers (2026) says it is still a draft | Would set up a National Commission for Personal Data Protection, consent requirements and cross-border transfer rules. Today there are **only sectoral localisation rules** (telecom, banking and payment data) | [Chambers 2026](https://chambers.com/practice-guides/guides/data-protection-privacy-2026/pakistan/law-and-practice); [ARY Mar-2025](https://arynews.tv/approval-of-personal-data-protection-bill-further-delayed/); DCO 2025 |
| **Competition (CCP)** | Active | Temu investigation and request for a ban (2025): a sign the regulator is willing to act on marketplace pricing | [Tribune](https://tribune.com.pk/story/2556517/temu-faces-ccp-scrutiny-for-anti-competitive-practices?amp=1) |
| **Electronic Transactions Ordinance 2002** | In force | E-contracts and e-signatures are valid | DCO 2025 |
| **Company set-up (SECP)** | Online incorporation through SECP eServices (private limited company); NTN and STRN with FBR; provincial sales-tax registration for services. ⚠️ Timelines and fees not verified in this pass | Payment flows need a licensed PSP/EMI partner (SBP) | DCO 2025 |

### 6.2 Tax on e-commerce

| Measure | Rate | Collected by | Year | Source |
|---|---|---|---|---|
| **s.6A tax on payments for digitally ordered goods and services** (local platforms and websites) | **1%** (digital or bank payment); **2%** (COD) of gross amount | Payment intermediary / courier | FA 2025, kept in FA 2026 | [KPMG FA 2026](https://assets.kpmg.com/content/dam/kpmgsites/pk/pdf/2026/07/A%20Brief%20of%20Finance%20Act%202026.pdf.coredownload.inline.pdf) |
| Final vs adjustable | Final tax; **adjustable if turnover exceeds Rs200M**. From TY2027, persons with turnover up to Rs200M can opt out of the final-tax regime | — | FA 2026 | KPMG |
| s.153(2A) withholding on e-commerce sales | Digital **1% / 2%**; COD **2% / 4%** (filer / non-filer) | Payment intermediary / courier | FA 2026 | KPMG withholding table |
| Minimum turnover tax | E-commerce and online-marketplace turnover appears in the reduced minimum-tax rate group (vs 1.25% for all other cases) ⚠️ check exact rate | — | FA 2026 | KPMG |
| Sales tax (GST) | Standard **18%** on goods; marketplaces/couriers may not onboard sellers who are **not registered** for sales tax and income tax; Rs1M penalty | — | FA 2025 | [Dawn Jun-2025](https://www.dawn.com/news/1916435); DCO 2025 |
| Budget 2025-26 proposed digital-payment tiers (1% / 2% / 0.25% by amount) and COD by category (0.25% electronics, 2% clothing, 1% other) | ⚠️ **Proposal only.** The enacted version is the flat 1% / 2% above | — | Jun-2025 | Dawn |
| **Digital Presence Proceeds Tax** (5% on payments to foreign online vendors) | Enacted in FA 2025, then **rolled back about Aug-2025** | — | 2025 | [Arab News](https://www.arabnews.pk/node/2610341/pakistan) |
| **De minimis threshold for courier and postal imports** | Duty exemption **cut from Rs5,000 to Rs1,000** (Customs Today) or **Rs500** (Arab News) ⚠️ conflicting | Customs | FA 2025 | [Customs Today](https://customstoday.media/finance-act-2025-customs-duty-exempted-for-low-value-courier-parcels/) |
| Advance tax on cross-border card spend (s.236Y) | 0.5% / 1% | Banks | FA 2026 | KPMG |
| Offshore digital services (non-resident, no permanent establishment) | 15% | Payer | current | KPMG; DCO |

**What this means for EFILYM:** the platform will act as a tax collection point. It needs automated withholding, seller tax-ID verification (NTN/STRN) at onboarding, and quarterly statements. The 1-point tax gap between COD and digital payment can fund a prepay incentive.

---

## 7. Consumer behaviour and localisation

| Theme | Evidence | Source |
|---|---|---|
| **Young, mobile-only** | Median age 20.6; most internet access is through phones (194M connections vs 117M internet users) | DataReportal 2026 |
| **Low participation, concentrated demand** | 91% did not shop online in H1-2025; demand is concentrated in Karachi, Lahore and Islamabad/Rawalpindi plus Faisalabad, Multan and Sialkot | Gallup & Gilani 2025 |
| **Women** | 40% of women own a smartphone (men 57%); 28% of women online use a borrowed phone; family disapproval is a barrier for 23% of women. Women are central buyers in fashion and beauty. Women-only support channels and privacy features (discreet packaging, no phone number shown to riders) may matter | GSMA 2026 via [Arab News](https://www.arabnews.pk/node/2649428/pakistan) |
| **Literacy and language** | Literacy and digital skills are the #1 barrier (40%) to mobile internet use for women; adult literacy is about 58–60%. **Urdu** (national language) plus Roman-Urdu (Urdu written in Latin script) are used most in chat. Regional languages: Punjabi, Sindhi, Pashto, Saraiki, Balochi. Implications: Urdu UI, Roman-Urdu search tolerance, **voice search and voice notes**, icon-heavy flows | GSMA 2026; [DCO 2025](https://dco.org/wp-content/uploads/2025/10/Pakistan-Report.pdf) (adult literacy 58%, 2019) |
| **Trust drivers** | COD (pay only after seeing the goods), open-parcel checks, brand-authorised stores (DarazMall), clear return policies, reviews with real photos, fast wallet refunds | Dawn 2019 ⚠️; Daraz 11.11 2025 (brand-led growth) |
| **Why people abandon or avoid buying online** | Fear of fakes and replicas; product not as described; slow or difficult refunds; fake discounts; delivery delays; card distrust and low card penetration; unexpected shipping fees | [Dawn 2019](https://www.dawn.com/news/1455041) ⚠️; Tribune 2025 |
| **WhatsApp commerce** | SBP counts WhatsApp banking as a mobile payment channel. Many Pakistani sellers use WhatsApp for catalogues, COD confirmation and support; WhatsApp order confirmation is widely used to cut RTO. ⚠️ No user count for Pakistan in DataReportal 2026 (WhatsApp ad data not published) | SBP FY26; Tribune 2025 |
| **Social discovery** | TikTok reaches 79.9M adults, more than Facebook (52.9M); influencer-led discovery; Instagram drives D2C fashion | DataReportal 2026 |
| **Price sensitivity and sale events** | Brand Rush Hour on 11.11 saw orders up 700%; Temu's growth was driven by price; the response to Temu's tax-driven price rises suggests customers are willing to switch | ProPakistani 2025; [Profit Sep-2025](https://profit.pakistantoday.com.pk/2025/09/08/still-thinking-about-shopping-like-a-billionaire-maybe-not-at-these-prices) |
| **AI usage** | Study (Jun-2026): over 90% use AI while shopping, but trust in it is low ⚠️ methodology unclear | [ProPakistani Jun-2026](https://propakistani.pk/2026/06/09/over-90-pakistanis-are-using-ai-for-shopping-but-only-few-seem-to-trust-it-study/amp/) |

---

## 8. Implications for EFILYM's product and go-to-market (from the data)

1. **Encourage prepayment while still offering COD.** Make wallets and Raast QR the default at checkout; PayFast Raast fees are about 0.6–0.95% vs about 2.5% for cards. Offer a COD deposit or a discount for prepaying, funded by the 1% tax gap and lower RTO.
2. **Brand trust into the product itself.** Verified-seller tiers, an "Original or 2x money back" guarantee, open-box delivery, and refunds to wallets within 24–72 hours. Publish the policies in Urdu.
3. **WhatsApp-native operations.** Order confirmation, tracking, returns and seller onboarding through the WhatsApp Business API.
4. **Use multiple couriers.** Route parcels through TCS, Leopards, PostEx, Trax and M&P, choosing by delivery success rate per city. Pay sellers early to win them from Daraz.
5. **Taxes built in from day one.** Withholding under s.6A and s.153(2A), NTN/STRN checks at seller onboarding, and FBR statements.
6. **Localisation.** Urdu and Roman-Urdu search, voice input, a light app (pages under 1 MB, for 24 Mbps median speeds and low-end Android phones).
7. **Sale calendar.** Plan around Ramadan, Eid, 11.11, 12.12 and the lawn season, and ideally create an EFILYM-owned event as well.
8. **Expansion order.** Pakistan first, then Bangladesh, Sri Lanka and Nepal (same COD playbook, but Daraz is the incumbent), then the GCC through diaspora and cross-border selling (Pakistani fashion and food to UAE/KSA) rather than a head-on fight with Amazon and Noon.

---

## 9. Data gaps and open checks
Search budget ran out before these were closed:
- **Courier rate cards** (PKR per 0.5 kg by zone), COD fees, and RTO charges for TCS, Leopards, M&P, PostEx, Trax, BlueEx, Call Courier and Rider. Request these directly.
- **NayaPay and SadaPay** user numbers separately; **Baadmay** BNPL status; HBL, Bank Alfalah, JazzCash and Easypaisa merchant rates.
- **Saudi and UAE payment mix** (COD share, mada, Tabby/Tamara BNPL) and official 2025 market sizes (Saudi MoC, Dubai Chamber).
- **India COD vs UPI split**; internet penetration in Sri Lanka and Nepal.
- Confirmation of **E-Commerce Policy 2.0** Cabinet approval and **Digital Bill** status (2026).
- The exact **de minimis** threshold (Rs1,000 vs Rs500) from FBR SRO / Finance Act text.
- Daraz Pakistan's official order counts for 11.11 and 12.12 in 2025–26; a Daraz vs Temu market-share split.
- The exact minimum-tax rate for e-commerce turnover under FA 2026 (check against the Act).

## 10. Key primary sources
- SBP Annual Payment Systems Review FY26: https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf
- KPMG brief of Finance Act 2026: https://assets.kpmg.com/content/dam/kpmgsites/pk/pdf/2026/07/A%20Brief%20of%20Finance%20Act%202026.pdf.coredownload.inline.pdf
- DCO Pakistan Digital Trade Report (Oct-2025): https://dco.org/wp-content/uploads/2025/10/Pakistan-Report.pdf
- DataReportal Digital 2026 Pakistan: https://datareportal.com/reports/digital-2026-pakistan
- PTA Annual Report: https://www.pta.gov.pk/assets/media/Annual%20Report%202025-25%20Nov%2025.pdf
- US trade.gov Pakistan e-commerce guide (Mar-2026): https://www.trade.gov/country-commercial-guides/pakistan-ecommerce
- Bain, How India Shops Online 2026: https://www.bain.com/insights/how-india-shops-online-2026/
- Mordor, Pakistan CEP market: https://www.mordorintelligence.com/industry-reports/pakistan-courier-express-and-parcel-cep-market
- eMarketer Worldwide Retail Ecommerce Forecast 2025: https://www.emarketer.com/content/worldwide-retail-ecommerce-forecast-2025
- ECDB market pages (PK, BD, LK, NP, IN, AE, SA): https://ecdb.com/resources/sample-data/market/pk/all (and equivalent pages)
