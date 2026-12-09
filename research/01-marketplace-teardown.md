# EFILYM Research 01: Competitive Teardown of Major Ecommerce Marketplaces

**Prepared for:** EFILYM, a planned marketplace (web, iOS and Android) aimed mainly at South Asia
**Research date:** December 2026. Most figures are FY2025 or calendar 2025 results, which were reported in early 2026.
**Scope:** Amazon, Daraz (PK/BD/LK/NP), Alibaba.com and AliExpress, Temu, Shein, Flipkart, Shopee, Lazada, Noon, Jumia, Etsy, eBay, Meesho, Tokopedia (with TikTok Shop), Mercado Libre, Walmart.

---

## 0. How to read this document

**Confidence tags** (used throughout):

| Tag | Meaning |
|---|---|
| **[V]** | Verified from a company filing, earnings release or official company page |
| **[S]** | From a secondary source (press, analyst, seller-tool blog). Probably right, but not primary. |
| **[U]** | Uncertain: sources conflict, the source is weak, or the date is unclear. Check before using. |
| **[O]** | Observed product behaviour or common industry knowledge about the platform's UX as of 2025–26. It describes how the product works and is not a statistic. Re-check against the live app before building to spec. |

**Rules for using these numbers:**

- Fees and commissions change often and differ by country and category. Treat every fee here as indicative. Re-check it in the seller centre before using it in a financial model.
- Many marketplaces (Daraz, Noon, Tokopedia, Lazada) are private or are subsidiaries. Their user and GMV numbers are mostly third-party estimates or campaign press releases, so they are weaker than figures from listed companies.
- Every number has a source URL and a year next to it.

---

## 1. Executive summary: the top insights

1. **Advertising is now the profit engine of marketplaces, not commission.**
   - Amazon's ad revenue was $21.3B in Q4 2025, up 22% YoY [V] ([Amazon Q4 2025](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx), 2026).
   - Walmart's global advertising grew 46% to about $6.4B in FY26 [V] ([Walmart CEO letter 2026](https://corporate.walmart.com/investors/2026-ceo-letter-to-shareholders)).
   - Flipkart's ad revenue was ₹6,317 crore in FY25, up 27% [S] ([Outlook Business, 2025](https://www.outlookbusiness.com/start-up/news/flipkart-indias-loss-widens-to-5189-crore-in-fy25-revenue-up-over-17)).
   - Shopee's ad-paying sellers grew more than 20% in Q4 2025, and their average ad spend grew more than 45% [V] ([Sea 4Q25](https://www.businesswire.com/news/home/20260302039769/en/sea-limited-reports-fourth-quarter-and-full-year-2025-results/)).
   - Lazada is described as having pivoted from GMV to profit, with ads as its top profit driver [S] ([Digital In Asia](https://digitalinasia.com/lazada-market-position/)).
   - EFILYM should design an ads stack (sponsored products, sponsored brands, off-site) from day one. It must also cap ad density in search so search does not degrade the way Amazon's has.
2. **South Asia still runs on cash on delivery (COD), but that is starting to change.**
   - Pakistan: COD is estimated at about 75–90%+ of online orders [U] ([Dawn 2025](https://www.dawn.com/news/1962597); [Karandaaz](https://www.karandaaz.com.pk/research/publications/digitizing-ecommerce-using-raast)).
   - Bangladesh: estimates run from 75% to 90%+ [U] ([trade.gov](https://trade.gov/country-commercial-guides/bangladesh-ecommerce)).
   - New doorstep options are appearing:
     - Pakistan: Raast QR code on the parcel ("Rah e Raast", PayFast, December 2025) [S] ([Dawn](https://www.dawn.com/news/1962818)).
     - Bangladesh: bKash and Nagad wallets.
     - Sri Lanka: Koko buy-now-pay-later (BNPL) [S] ([Daily Mirror 2025](https://www.dailymirror.lk/business-news/Koko-LankaPay-partnership-simplifies-digital-lending-in-Sri-Lanka/273-302654)).
   - **Opportunity:** make digital prepayment cheaper and more trusted than COD at the door. Examples: a "pay by QR on delivery" option, plus instant refunds to the customer's wallet.
3. **Refunds and returns are the biggest source of user complaints in every emerging market.**
   - Daraz Trustpilot reviews show recurring refund rejections, store-credit-only refunds and counterfeit goods [S] ([Trustpilot Daraz LK](https://www.trustpilot.com/review/daraz.lk?page=5)).
   - Flipkart topped India's National Consumer Helpline in 2025 with about 1.3 lakh (130,000) complaints. Amazon had 91,248 and Meesho 29,284 [S] ([Inc42](https://inc42.com/buzz/5-1-lakh-complaints-filed-against-ecommerce-platforms-in-2025-govt/); [Business Today](https://www.businesstoday.in/latest/trends/story/think-your-online-order-is-safe-flipkart-tops-consumer-complaints-list-amazon-meesho-follow-548918-2026-08-13)).
   - A transparent, time-bound refund SLA would set EFILYM apart. It should include automated small-ticket refunds, refunds to the original payment method by default, and a public refund-time metric.
4. **Gamification works, but regulators are now policing it.**
   - Daraz (coins, games, collectible vouchers), Shopee (coins, games) and Temu (spin-the-wheel) all drive engagement.
   - The EU forced Temu to remove forced gamification and fake "almost sold out" urgency [V] ([BEUC "Taming Temu"](https://www.beuc.eu/enforcement/taming-temu)).
   - France fined Shein €40M for fake discounts; 57% of the items checked had no real discount [S] ([Yahoo/AFP 2025](https://www.yahoo.com/news/france-fines-chinese-retailer-shein-153232791.html)).
   - EFILYM should copy the engagement loops and avoid the deception. Rewards should be optional, with clear odds and honest reference prices.
5. **Fast delivery has become standard, and quick commerce is merging into general marketplaces.**
   - Flipkart Minutes handles about 1.1–1.2M orders a day from 1,000+ micro-fulfilment centres [S] ([TechCrunch 2026](https://techcrunch.com/2026/08/22/two-years-after-launch-walmarts-flipkart-is-closing-in-on-indias-quick-commerce-leaders/); [Flipkart Stories](https://stories.flipkart.com/announcement/flipkart-minutes-crosses-1-000-micro-fulfilment-centers-in-under-two-years)).
   - Noon has Minutes; Amazon delivered more than 8B same-day or next-day items to US Prime members in 2025 [V].
   - Mercado Libre's own fulfilment network handled 57% of shipments in Q2 2025 [V] ([MELI Q3 letter](https://investor.mercadolibre.com/sites/mercadolibre/files/2025-10/MELI-Shareholder-Letter-Q3-25.pdf)).
   - Owning or tightly controlling logistics is what separates the winners. Daraz has DEX, Meesho has Valmo, Jumia has its pickup stations and JForce agents.
6. **The value segment and Tier-2+ cities are where growth is.**
   - Meesho reached about 234M annual transacting users in the 12 months to September 2025 [S] ([HDFC Sec IPO note](https://www.hdfcsec.com/hsl.docs/Meesho%20Ltd%20IPO%20Note-202512021622101142058.pdf)).
   - About 80% of Meesho's shoppers are in Tier-2+ cities [S] ([Inc42](https://inc42.com/?p=286716)).
   - 49% of Daraz Nepal's 11.11 2026 buyers were non-metro [S] ([ShareSansar 2026](https://www.sharesansar.com/newsdetail/daraz-1111-campaign-sees-strong-nationwide-growth-non-metro-buyers-account-for-49-2026-12-02)).
   - Jumia: 60–61% of orders come from secondary cities and rural areas [S] ([Jumia rural report 2025](https://group.jumia.com/download/files/community/articles/jumia-kenyas-2nd-rural-e-commerce-report-expanding-access-driving-inclusion-connection-border-to-border-1771847915.pdf)).
   - EFILYM needs local-language UX, voice search, assisted commerce (agents or resellers) and features that work on low-end Android phones.
7. **Live and video commerce is now a mainstream share of sales.**
   - In Southeast Asia, live and video commerce were about 20% of platform GMV in 2025 [S] ([Momentum Works](https://thelowdown.momentum.asia/press-release-southeast-asias-platform-ecommerce-gmv-reaches-us128-4b-top-3-platforms-increase-market-share-to-84-momentum-works/)).
   - Shopee's live and short-video orders were more than 25% of physical-goods orders (Q1 2026) [V] ([Sea Q1 2026 call](https://www.fool.com/earnings/call-transcripts/2026/05/15/sea-se-q1-2026-earnings-call-transcript/)).
   - In South Asia, Daraz has little live commerce. That leaves a gap EFILYM could fill.
8. **AI shopping assistants have moved from demo to revenue.**
   - Amazon's Rufus had more than 300M users in 2025, with about $12B in incremental annualised sales [S] ([PPC Land](https://ppc.land/amazons-ai-shopping-assistant-drove-12-billion-in-sales-for-2025/)).
   - Rufus users are about 60% more likely to buy. This is Amazon's own figure, and the effect may come from self-selection.
   - Meesho launched the Vaani voice assistant in Hindi and English [S] ([YourStory 2026](https://yourstory.com/2026/03/meesho-launches-ai-shopping-assistant-vaani)).
   - A conversational assistant in Urdu, Bangla, Sinhala and Nepali would be an advantage for an early mover in South Asia.

---

## 2. Platform-by-platform teardown

### 2.1 Amazon (global; amazon.com, .in, .ae, .sa and others)

**Business model: hybrid.** Amazon sells first-party (1P) as a retailer and runs a large third-party (3P) marketplace. In Q4 2025, 3P sellers made up 61% of worldwide paid units [V] ([Amazon Q4 2025](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx)).

**Scale (2025):**
- Net sales $716.9B, up 12%. Net income $77.7B [V] ([Amazon IR, 2026](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx)).
- More than 200M paid Prime members worldwide [V] ([Amazon Prime Day 2025 release](https://press.aboutamazon.com/2025/7/amazon-prime-day-2025-delivers-record-sales-and-savings-in-expanded-four-day-shopping-event)). Search Engine Land estimates about 250M [U] ([SEL](https://searchengineland.com/guide/amazon-prime-users)).
- US Prime members received more than 8B same-day or next-day items in 2025. Sources give growth of 30%+ or 40% [U] ([Amazon Q4 2025 report](https://aboutamazon.com/news/company-news/amazon-earnings-q4-2025-report)).
- Prime Day 2025 ran for 4 days and was Amazon's "biggest ever". Adobe estimates US online spend during the event at $24.1B, up 30.3% (this covers all retailers) [S] ([Amazon recap](https://aboutamazon.com/news/retail/prime-day-2025-recap)).

**Revenue streams:**
- **Referral fee:** about 15% in most categories (range about 8–20%). Referral fees were frozen for 2026 [S] ([Amazon 2026 fee update](https://sellingpartners.aboutamazon.com/update-to-u-s-referral-and-fulfillment-by-amazon-fees-for-2026); [Red Stag](https://redstagfulfillment.com/amazon-seller-fees/)).
- **Fulfilment (FBA):** fees rose an average of $0.08 per unit for 2026 [V]. A 3.5% fuel and logistics surcharge took effect on 17 April 2026 [U] ([AMZ Prep](https://amzprep.com/fulfillment-by-amazon/)).
- **Advertising:** $21.3B in Q4 2025, up 22% [V].
- **Subscriptions:** Prime.
- **Other:** AWS and seller lending.
- **Total effective take rate:** can approach 50% for some sellers once ads and storage are included (Marketplace Pulse, as cited by others) [U]. That figure is a worst case, not an average.

**Signature features [O]:**
- Prime: free fast delivery plus video and music.
- 1-Click ordering. The patent expired in 2017.
- **Buy Box:** many sellers offer the same catalogue item (ASIN). An algorithm awards the default "Add to Cart" to one offer based on price, fulfilment method, seller metrics and stock.
- A+ Content: rich brand modules on the product detail page (PDP).
- Subscribe & Save, Amazon's Choice badge, Lightning Deals, Vine reviews, Brand Registry and Transparency codes for anti-counterfeiting.
- **Rufus AI assistant:** more than 300M users; about $12B incremental annualised sales in 2025; users about 60% more likely to buy (Amazon claim) [S] ([Fortune 2025](https://fortune.com/2025/11/02/amazon-rufus-ai-shopping-assistant-chatbot-10-billion-sales-monetization/); [PPC Land](https://ppc.land/amazons-ai-shopping-assistant-drove-12-billion-in-sales-for-2025/)).
- **Amazon Haul / Bazaar:** an ultra-low-price store built to answer Temu. Most items are under $10, and more than 1M are under $5. It is live in about 25 locations and is being folded into main search [S] ([About Amazon](https://www.aboutamazon.com/news/retail/amazon-haul-ultra-low-prices-under-10); [eMarketer](https://www.emarketer.com/content/amazon-haul-main-search-low-price-tier-sellers-temu)).

**Homepage and information architecture [O]:**
- Persistent search bar with a category scope dropdown.
- "Deliver to [pincode]" location selector at the top.
- Personalised carousels: "Keep shopping for", "Buy again", deals.
- Hamburger menu with all departments.
- The app has bottom tabs: Home, You, Cart, Menu, plus Rufus. The design is dense and utilitarian.

**PDP structure [O]:**
- Title, then star rating with count, then "#1 Best Seller" or Amazon's Choice badges.
- Image gallery with video.
- Price, with "List Price" struck through and the unit price.
- Variation swatches.
- **Buy Box panel:** delivery date promise, stock status, quantity, Add to Cart, Buy Now, "Ships from / Sold by", returns policy and protection plan upsell.
- "About this item" bullets, then "Frequently bought together", then sponsored carousels, then A+ content, then technical details.
- Q&A (now partly answered by Rufus), then reviews with an AI review summary ("Customers say") and photo reviews.

**Search and filters [O]:**
- Facets on the left (mobile: filter sheet): brand, price, rating, Prime, delivery date, deals and category attributes.
- Sponsored listings are heavily mixed in. Checkbook found 15 of the first 25 results were "Sponsored". A Profitero study found Amazon shows sponsored products on page one at twice Walmart's rate [S] ([Checkbook](https://www.checkbook.org/national/amazon-ads-in-search-results)).

**Checkout [O]:**
- With 1-Click or Buy Now: one screen (address, payment and delivery speed are pre-filled).
- Standard flow: Cart, then Proceed to Checkout, then a single-page review with address, payment and items, then Place Order.
- Gift options and Amazon Pay balance are applied inline.

**Payment methods [O]:**
- Cards, Amazon Pay balance and gift cards.
- In India: UPI, net banking and COD. In some markets: Affirm or other BNPL. EMI (instalment plans) in India and the Middle East.

**Delivery and logistics:**
- FBA warehouses, Amazon Logistics last mile, Amazon Lockers and Counter pickup points.
- Same-day sites in the US.
- Seller Fulfilled Prime.

**Seller centre (Seller Central) [O]:**
- Listing tools: catalogue matching to an existing ASIN or a new ASIN, flat-file bulk upload.
- Brand Registry, Seller Central dashboards, Account Health score, Buy Box eligibility, inventory planning, FBA inbound.
- Amazon Ads console, Vine, Brand Analytics, Manage Your Experiments (A/B testing of listings) and AI listing generation.

**Trust signals:**
- A-to-z Guarantee, verified purchase labels, Vine reviews, Transparency codes, "Ships from Amazon", and clear return windows (typically 30 days).

**Loyalty:**
- Prime, which is paid.
- Amazon has no points system in the US. Amazon India has Amazon Pay cashback.

**App vs web:** Amazon does not disclose the split [U].

**User complaints:**
- Ad clutter and search quality. The FTC complaint describes search results "cluttered with advertisements" [S] ([404 Media](https://www.404media.co/amazon-has-turned-into-an-unusable-shithole-littered-with-pay-to-play-ads/)).
- Counterfeits and commingled inventory.
- Fake reviews.
- Prime cancellation friction: the FTC case over "Iliad" dark patterns [U]. The settlement amount was not verified in this research.
- Seller side: rising fees and account suspensions.

---

### 2.2 Daraz (Pakistan, Bangladesh, Sri Lanka, Nepal; also Myanmar historically). Alibaba-owned since 2018.

**Business model: mostly a 3P marketplace with some 1P.**
- **DarazMall:** curated brand stores. Over 300 brands were reported in Nepal (older figure) [S] ([Nepali Telecom 2021](https://www.nepalitelecom.com/2021/08/daraz-launches-darazmall-festival.html)).
- **dMart / DMart:** grocery, launched March 2020 in Pakistan. It offers 24-hour grocery delivery in 19 cities; the page is undated [S] ([Dawn 2020](https://www.dawn.com/news/1551043); [daraz.pk one-day delivery](https://www.daraz.pk/one-day-delivery/)).
- **Naming note:** "DarazMart" as a brand name was not found in sources. The grocery vertical is branded dMart / DMart [U].

**Scale:**
- Daraz is private and has no audited user count.
- More than 7M monthly active users in Pakistan (DataSparkle, July 2024) [S] ([ECDB](https://ecdb.com/resources/sample-data/market/pk/all)).
- 35M cumulative users across 5 countries (October 2025 article) [U] ([The Financial Express BD](https://thefinancialexpress.com.bd/trade/what-keeps-shoppers-sellers-and-affiliates-connected-to-daraz)).
- 14M shoppers served across markets during 11.11 2021 [S] ([ProPakistani 2021](https://propakistani.pk/2021/11/11/daraz-delivers-record-breaking-11-11-serving-14-million-ecommerce-shoppers/)).
- 20M consumers served during 11.11 2023 (Bangladesh-reported) [S] ([FE BD](https://today.thefinancialexpress.com.bd/print/daraz-serves-20m-consumers-during-1111-sale-campaign-1701016926)).
- ECDB estimates Daraz Pakistan's 2025 online revenue at about US$308M, but another ECDB page says US$856M [U] ([ECDB](https://ecdb.com/resources/sample-data/market/pk/all)).
- Pakistan's total ecommerce market was about US$5.78B in 2025 [S] (ECDB).
- **11.11 2025 results:**
  - Pakistan: more than 48,000 sellers beat their prior-year 11.11 sales, with 92% customer satisfaction. DarazMall brands were reported at "50X" growth [S] ([ProPakistani Dec 2025](https://propakistani.pk/2025/12/04/darazmall-brands-lead-daraz-pakistans-11-11-sale-with-record-growth-and-customer-engagement-2/)).
  - Bangladesh: "tenfold growth". More than 25% of sales came from first-time buyers, and customers saved over Tk 6.6 crore [S] ([Digibangla](https://digibanglatech.news/160206)).
  - Nepal: 450% DarazMall brand surge [S] ([ShareSansar 2025](https://www.sharesansar.com/newsdetail/daraz-nepal-records-historic-growth-in-1111-sale-450-brand-surge-on-darazmall-2025-12-05)).
- **11.11 2026 (Nepal):** 49% of buyers were non-metro and 19% were first-time buyers [S] ([ShareSansar 2026](https://www.sharesansar.com/newsdetail/daraz-1111-campaign-sees-strong-nationwide-growth-non-metro-buyers-account-for-49-2026-12-02)).
- **Health signals:**
  - Layoffs of 11% in February 2023 and another round in 2024 [V/S] ([Dawn](https://www.dawn.com/news/1817510); [SCMP](https://www.scmp.com/tech/big-tech/article/3253514/alibabas-south-asian-e-commerce-unit-daraz-conduct-new-round-lay-offs)).
  - Reported restructuring cut about a quarter of local staff in Pakistan, and Daraz denied rumours of a Bangladesh shutdown [U] ([Dhaka Tribune](https://www.dhakatribune.com/amp/business/412839/daraz-refutes-shutdown-rumors-amid-internal)).
  - **Read:** Daraz is in profit-optimisation mode and is under-investing in innovation. That leaves room for a challenger.

**Revenue streams:**
- **Commission:** category-based. Daraz publishes the rates only inside Seller Center (Daraz University) [V] ([daraz.pk/sell](https://www.daraz.pk/sell/)). Third-party guides give conflicting ranges: "3–15%", or "fashion 4–6%, electronics 10–12%" [U] ([Graana](https://www.graana.com/blog/daraz-seller-centre-a-comprehensive-guide/)).
- **Payment fee:** about 1.75% on all orders including COD, plus provincial taxes (2023 data) [U].
- **Shipping fee:** charged to sellers.
- **VAT/GST:** charged on fees.
- **Ads:** Sponsored Discovery / Sponsored Solutions [O].
- **Fulfilled by Daraz (FBD):** warehousing plus pick, pack and ship [S] ([WorldFirst](https://www.worldfirst.com/sasia/blog/online-sellers/best-online-marketplaces-south-asia/)).
- **DEX logistics as a service:** offered to non-Daraz businesses since November 2025. It reports 6X growth and more than 200 brands (July 2026) [S] ([ProPakistani 2026](https://propakistani.pk/2026/07/21/daraz-accelerates-dexs-expansion-across-pakistans-logistics-sector/)).
- **Fintech:** Koko BNPL in Sri Lanka [S] ([FT.lk](https://www.ft.lk/News/Alibaba-s-Daraz-ventures-into-fintech-with-Koko-buy-now-pay-later-platform/56-722888)).

**Signature features:**
- **Mega campaigns:** 11.11, 12.12, Payday sales, a Ramadan/Eid campaign and an anniversary sale (inherited from Alibaba/Lazada) [O].
- **Daraz Coins:** daily check-in, earned by in-app actions.
  - Older rate: 50 coins = PKR 1, with a maximum discount of 7,500 coins = PKR 150 [U, dated] ([Brandsynario](https://www.brandsynario.com/media-advertising/daraz-coins-the-new-way-to-shop-without-spending/)).
  - The App Store listing promotes coins plus the "Daraz Candy" game [S] ([App Store](https://apps.apple.com/app/id978058048)).
  - A Daraz blog says coins were rebranded as the "Daraz Club" loyalty programme [U] ([Daraz blog](https://blog.daraz.pk/?p=86579)).
- **Gamified vouchers:**
  - Collectible vouchers sit in the Daraz Wallet. They are non-transferable and cannot be returned once collected [V] ([Daraz BD 12.12 T&C](https://www.daraz.com.bd/wow/i/bd/12-12/1212-terms-and-conditions?hybrid=1)).
  - Games include "Follow & Win", "Image Review & Win" and "Brand Popping" [S] ([Nepali Telecom](https://www.nepalitelecom.com/?p=9377)).
- **Flash Sale** and "Free Shipping" tags.
- **E-store:** digital vouchers, game top-ups and tickets [S].
- **Instalments:**
  - Sri Lanka: KOKO 3 or 6 instalments; bank plans up to 60 months [S] ([LinkedIn/press 2026](https://lk.linkedin.com/in/sahana-fariz-776560233)).
  - Bangladesh: easy monthly instalments [V] (site footer).
- **Pickup points** in Pakistan [S] ([Pak Observer](https://pakobserver.net/daraz-launches-daraz-pick-up-points-to-facilitate-customers/)).
- **Affiliate programme** [S].

**Homepage and IA [O]:**
- Lazada-style template: search bar, then a banner carousel, then a row of icons (Flash Sale, DarazMall, Vouchers, Coins, Top-up, Free Delivery, Beauty, and so on).
- Then the Flash Sale countdown strip, Categories grid and "Just For You" infinite personalised feed.
- App bottom bar: Home, Messages, Cart, Account (with a campaign tab during mega sales).

**PDP [O]:**
- Images, then price with a strike-through discount %, then a voucher row ("Collect"), then variants.
- Delivery block: location, delivery fee, estimated days, COD availability.
- Service block: return policy (for example 7/14 days), warranty.
- Seller card: positive seller ratings %, ship-on-time %, chat response rate, link to the store.
- Then ratings and reviews (with photos), Q&A, and "From the same store" / "People also viewed".
- Sticky bottom bar: Store, Chat, Buy Now, Add to Cart.

**Search [O]:**
- Keyword search with suggestions, plus image search in some app versions.
- Filters: category, brand, price, location, rating, service (DarazMall, Free shipping, COD, Fulfilled by Daraz).
- Sort: best match, price.

**Checkout [O]:**
- Cart (with seller-grouped items and voucher collection), then Proceed.
- Shipping address (map/area hierarchy: province, city, area), then voucher and coins application, then payment selection, then Place Order.
- Typically 2–3 screens.

**Payment methods:**
- Pakistan: COD, cards, Easypaisa, JazzCash, bank transfer, installments on some cards [O].
- Nepal: COD, Visa/Mastercard, eSewa, IME Pay [V] (daraz.com.np footer).
- Bangladesh: COD, bKash, Nagad, cards, EMI [O/V].
- Sri Lanka: COD, cards, KOKO, bank instalments [S].

**Delivery:**
- In-house DEX (Daraz Express) plus 3PL partners.
- Fulfilled-by-Daraz warehouses, Daraz pickup points, and next-day delivery in major cities [S/O].

**Seller onboarding:**
- Pakistan: individuals need a CNIC (national ID). Businesses need registration documents and an NTN (tax number). A bank account with a cheque image is required, and the account title must match the CNIC or NTN [S] ([Graana](https://www.graana.com/blog/daraz-seller-centre-a-comprehensive-guide/); [Business Recorder](https://www.brecorder.com/news/40084744)).
- Seller Center: listings, orders, finance statements, promotions (vouchers, flexi-combo, free shipping), Sponsored Solutions, Daraz University (training and commission lookup), chat [S/O].

**Trust signals:**
- DarazMall "100% authentic" positioning, 14-day returns on DarazMall (Bangladesh) [S], seller rating % and the "Daraz Verified" style badge [O].

**Loyalty:** Coins / Daraz Club, and voucher wallets.

**App vs web:**
- Daraz is strongly app-first. It promotes "Save More on App" (site footer) [V] ([daraz.com.bd/about](https://daraz.com.bd/about)).
- No official split is available [U].

**User complaints:**
- Counterfeit or not-as-described products. Daraz did not physically check products, per a seller quoted in Profit [S] ([Profit](https://profit.pakistantoday.com.pk/?p=97679)).
- Refunds rejected after weeks of assessment, refunds issued as store-credit vouchers instead of to the bank, and no phone support [S] ([Trustpilot LK](https://www.trustpilot.com/review/daraz.lk?page=5); [Trustpilot NP](https://uk.trustpilot.com/review/daraz.com.np)).
- Return policy wording: refunds are "based on Daraz's assessment" [V] ([Daraz NP returns](https://www.daraz.com.np/wow/i/np/help-pages/return-policy)).
- Fake sellers.

---

### 2.3 Alibaba.com (B2B) and AliExpress (cross-border B2C)

**Business model:** both are pure 3P marketplaces.
- **Alibaba.com:** B2B lead-generation and transaction platform. Its revenue comes from supplier memberships (Gold Supplier), keyword ads (P4P) and Trade Assurance fees.
- **AliExpress:** cross-border retail marketplace.
  - **"Choice"** is a semi-managed or consolidated model: AliExpress controls logistics and pricing guidance and bundles free shipping and returns.
  - **Brand+** brings brands onto the platform [V] ([Alibaba results](https://www.alibabagroup.com/en-US/document-1898208128135069696)).

**Scale:**
- **Alibaba International Digital Commerce (AIDC):**
  - Revenue RMB34.7B in the June 2025 quarter, up 19% [V].
  - Revenue RMB34.8B in the September 2025 quarter, up 10% [V].
  - First adjusted EBITA profit of RMB162M in the September 2025 quarter, from logistics optimisation and investment efficiency [V] ([Alibaba Sep-Q 2025](https://www.barchart.com/story/news/36300243/alibaba-group-announces-september-quarter-2025-results-and-interim-results-for-the-six-months-ended-september-30-2025)).
- **Alibaba.com:**
  - "50M+ active buyers" (undated seller page) [U] ([seller.alibaba.com](https://seller.alibaba.com/?locale=en)).
  - 57% YoY growth in EU orders and 50% growth in active suppliers (November 2025) [S] ([Alibaba.com blog](https://seller.alibaba.com/businessblogs/alibabacom-unveils-ai-mode----while-fueling-57-surge-in-european-orders-and-a-50-increase-in-worldwide-supplier-growth-px002dhxt)).

**Revenue streams:**
- **AliExpress commission:** about 5–8% by category [U] ([Wise](https://wise.com/us/blog/sell-on-aliexpress)). There is 0% commission for 90 days for new sellers [S] ([Asia Economy](https://view.asiae.co.kr/en/article/2024123115503029414)).
- Ads and affiliate fees.
- Alibaba.com membership fees. Gold Supplier pricing was not verified [U].

**Signature features:**
- **Accio:** an AI sourcing agent trained on 1B listings and 50M supplier profiles. "Accio Work" has more than 10M monthly active users (2026) [S] ([Digital Commerce 360](https://www.digitalcommerce360.com/2026/07/24/alibaba-accio-work-agentic-ai-b2b-sourcing/amp/)).
- Request for Quotation (RFQ) [O].
- Trade Assurance escrow [O].
- Verified Supplier audits by third parties [O].
- Minimum order quantity (MOQ) and tiered pricing on PDPs [O].
- AliExpress: Choice Day, 11.11, coins, "Bundle deals", "SuperDeals" and Dispute Center [O].

**PDP:**
- Alibaba.com [O]: price tiers by quantity, MOQ, customisation options, supplier profile (years on the platform, response rate, on-time delivery %), "Contact supplier" and "Start order", and Trade Assurance badge.
- AliExpress [O]: price, coins discount, store coupons, shipping estimate by country, buyer protection (refund if not received or not as described), reviews with photos and country flags.

**Checkout and payments:**
- AliExpress [O]: single-page checkout; cards, PayPal (some markets), local wallets, Klarna in some markets.

**Delivery:**
- Cainiao network.
- Choice uses consolidated shipping, typically 7–15 days to major markets [O/U].

**Trust:**
- AliExpress Buyer Protection.
- Alibaba.com Trade Assurance and Verified Supplier.

**Complaints [S/O]:** slow shipping, quality variance, dispute outcomes, scam suppliers on B2B, and language barriers.

**Lesson for EFILYM:** B2B wholesale (a "Daraz for retailers" or RFQ capability) is a separate product. It is only worth building if EFILYM targets kiryana and small retailers.

---

### 2.4 Temu (PDD Holdings)

**Business model: consignment that is moving toward a marketplace.**
- **Fully managed:** the supplier sells to Temu at a supply price. Temu sets the retail price and handles marketing and logistics.
- **Semi-managed / local-to-local:** sellers hold stock in the destination country, set their own price within Temu's rules and ship themselves. Temu takes a commission instead of a wholesale margin. In the US, some business sellers pay a $39/month subscription [U] ([Shopappy](https://shopappy.com/ecommerce/temu/temu-local-vs-fully-managed); [Tech Buzz China](https://techbuzzchina.substack.com/p/temu-watch-4-challenges-for-the-semi)).
- Temu shifted toward semi-managed from the second half of 2024 because of tariffs and the end of the US de minimis exemption (29 August 2025) [S] ([eMarketer](https://www.emarketer.com/content/amazon-haul-main-search-low-price-tier-sellers-temu)).

**Scale:**
- 416.5M global monthly active users (MAU) in Q2 2025, up 68%; 70.5M daily active users [S] ([Investing.com](https://ng.investing.com/news/company-news/temu-global-monthly-active-users-grow-68-in-second-quarter-93CH-1994412)).
- The EU is 34% of MAU. US MAU fell 28% YoY to 11% of the total [S] ([Yahoo Finance](https://finance.yahoo.com/news/temu-q2-boom-driven-eu-153735919.html)).
- GMV estimates conflict: $70.8B (2024) vs. $40.9B (2025 projection) [U].
- PDD group revenue was US$14.53B in Q2 2025, up 7% [V] ([SCMP](https://www.scmp.com/tech/tech-trends/article/3323096/temu-owner-pdd-tops-quarterly-revenue-estimates-margin-squeeze-continues)).

**Revenue:** retail margin on consigned goods, commission on semi-managed sales, ads (limited) and an aggressive user-acquisition spend.

**Signature features [O]:**
- **Low-price psychology:** prices ending in .99 at very low anchors, "X% off" against high reference prices, "Lightning deals", "Almost sold out" stock counters.
- **Pricing gimmicks:** "Free gifts", "credit for late delivery", and price-adjustment refunds within 30 days.
- **Gamification:** spin-the-wheel on first open, "Fishland", "Farmland" and "Coin" games, and invite-a-friend referral loops for credits or free items.
- **Cart tactics:** countdowns in the cart and "X people have this in cart".
- **Discovery:** an infinite-scroll discovery feed that resembles TikTok more than a search engine.

**Regulatory response:**
- BEUC filed a complaint in May 2024, alongside complaints in 17 member states. It alleged dark patterns including forced spin-the-wheel gamification.
- Temu committed to remove forced gamification and fake urgency ("almost sold out") across the EU/EEA [V] ([BEUC](https://www.beuc.eu/enforcement/taming-temu); [Irish Times](https://www.irishtimes.com/your-money/2024/05/16/temu-accused-of-manipulative-sales-techniques-and-lack-of-transparency)).

**Homepage and IA [O]:**
- Category chips at the top.
- Huge free shipping and free returns banners, the lightning deals strip, then an infinite product grid with "sold count" badges ("10K+ sold") and star ratings.
- Bottom tabs: Home, Categories, You, Cart.

**PDP [O]:** price with a big strike-through, "Sold 50K+", a trust strip (Free shipping, Free returns, Price adjustment, Delivery guarantee with credit), variants, a reviews summary, and "Customers also bought".

**Checkout [O]:**
- One page. It pushes a minimum spend for free shipping and offers "Add $X for free gift".
- Payments: Apple Pay, Google Pay, PayPal, Klarna/Afterpay, cards.

**Delivery:** cross-border air shipping (7–15 days), plus local warehouses for semi-managed orders.

**Trust signals:** Purchase Protection, free returns within 90 days (market dependent), and delivery guarantee credits [O].

**Complaints:**
- Trustpilot score about 2/5 (UK, 51K reviews) [S] ([Trustpilot UK](https://uk.trustpilot.com/review/www.temu.com)).
- Main issues: delays, low quality and counterfeits, unexpected customs charges [S].
- BBB grade: C- to B- depending on date [U] ([CBS](https://www.cbsnews.com/news/is-temu-legit-safe-bad-reviews-fears-over-online-scams)).

**Market note:** Temu and Shein were in Pakistan's top 15 shopping apps by mid-2024 [S] ([ECDB](https://ecdb.com/resources/sample-data/market/pk/all)). They are a credible low-price threat in South Asia.

---

### 2.5 Shein

**Business model:** 1P ultra-fast fashion (on-demand manufacturing) plus a growing 3P marketplace in the US, EU and Brazil. The marketplace share of GMV was not verified [U].

**Scale:**
- 2025 revenue US$41.8B and net profit US$2.064B, per the Hong Kong IPO prospectus [S] ([Modaes](https://www.modaes.com/global/companies/europe-the-us-and-the-marketplace-how-shein-has-surpassed-40-billion)).
- Growth is reported as about 8% (prospectus-based) or 5.5% (Sacra) [U] ([Sacra](https://sacra.com/research/shein)).
- 273M active customers and 2M+ apparel styles [S].

**Model mechanics:**
- **LATR ("large-scale automated test and reorder"):** first runs of 100–200 pieces, then reorder winners. Shein claims restock in about 5 days [S] ([Modaes](https://www.modaes.com/global/companies/shein-7500-suppliers-and-four-letters-to-create-ultra-fast-fashion)).
- **Speed:** 3–7 days from design to market vs. 3–4 weeks for traditional fast fashion (Sacra). Another source says 10 days [U].
- About 7,500 suppliers in a Guangzhou cluster [S].

**Signature features [O]:**
- Real-time trend detection and thousands of new styles daily.
- "Shein Points", daily check-in and games (for example "Shein Gals"), Flash Sale and coupon packs.
- Review photos with **size/fit data** (height, weight, size bought, "fits true to size %"). This is a best-in-class fashion PDP pattern.
- "Similar items" and outfit or "Complete the look".
- Live and influencer affiliate programme.

**PDP [O]:** model photos and videos, price with discount, colour and size, a size guide with a fit predictor ("Fit: true to size 92%"), reviews filtered by size or with photos, and a shipping and returns accordion.

**Checkout [O]:** one page with coupon stacking, free shipping thresholds and the "Shein Club" upsell. Payments: cards, PayPal, Klarna/Afterpay, local methods.

**Loyalty:** Shein Points and the paid **Shein Club** (extra discounts and free shipping) [O].

**Regulatory and complaints:**
- France fined Shein €40M for fake discounts; 57% of checked items had no real discount [S] ([Yahoo/AFP](https://www.yahoo.com/news/france-fines-chinese-retailer-shein-153232791.html)).
- EU Consumer Protection Cooperation (CPC) action in May 2025 over fake discounts, pressure selling and hidden contacts [S] ([Euronews](https://www.euronews.com/next/2025/05/26/shein-accused-of-breaking-eu-law-with-manipulative-sales-tactics)).
- BEUC dark-pattern complaint (June 2025): countdown clocks and "you'll lose your discount" pop-ups [S] ([BNN Bloomberg](https://www.bnnbloomberg.ca/business/company-news/2025/06/05/shein-hit-with-complaint-from-eu-consumer-group-over-dark-patterns/)).
- Formal EU Digital Services Act (DSA) proceedings opened on 17 February 2026 [S] ([Lewis Silkin](https://www.lewissilkin.com/en/insights/2026/02/27/digital-services-act-shein-becomes-the-latest-vlop-to-face-formal-proceedings-102mkps)).
- Other criticism: quality, sustainability and labour practices.

**Lesson:** EFILYM should copy the fit-data reviews and the small-batch "test and reorder" tooling for local fashion sellers. It should avoid fake reference prices.

---

### 2.6 Flipkart (India; Walmart-owned)

**Business model:**
- An Indian FDI rule bars 1P inventory for foreign-owned marketplaces, so Flipkart is a 3P marketplace (Flipkart Internet) plus a wholesale arm.
- Group businesses: Shopsy (value, social), Flipkart Minutes (quick commerce), Cleartrip and PhonePe (now separate).

**Scale and financials (FY25, year to March 2025):**
- Flipkart India (wholesale/consolidated): revenue ₹82,787 crore, up 17%; loss ₹5,189 crore [S] ([YourStory](https://yourstory.com/2025/09/flipkart-loss-widens-revenue-up-fy25)).
- Flipkart Internet (the marketplace): operating revenue ₹20,493 crore, up 14%; loss narrowed to about ₹1,494–1,569 crore [S] ([Entrackr](https://entrackr.com/fintrackr/flipkart-internet-reports-rs-20493-cr-revenue-in-fy25-losses-down-37-10453435)).
- Advertising ₹6,317 crore, up 27% [S].
- Big Billion Days (BBD) 2025: user visits up 21% YoY in the opening days. Peak was 7.3M shipments in a day and 5,000 shipments a minute [S] ([Business Standard](https://www.business-standard.com/companies/news/flipkart-festival-sale-2025-premium-demand-growth-125092401282_1.html)).
- More than 70% of festive installs and orders came from Tier-3 and Tier-4+ towns [S].
- Flipkart Minutes: 1.1–1.2M orders a day (2026), 1,000+ dark stores (micro-fulfilment centres), 130+ cities [S].

**Revenue streams:**
- Commission by category and price band. Flipkart has run "zero commission" offers for low-price items [U]; this was not verified this session.
- Fixed and closing fees, shipping fees, ads, Flipkart Plus, and Supercoins partner funding.

**Signature features:**
- **The Big Billion Days** festive sale [V].
- **Flipkart Plus** (tiered loyalty) and **SuperCoins**. Example: Silver members earn 1% (max 25). SuperCoins buy an extra 5% discount, up to ₹100 (Minutes is excluded) [V] ([Flipkart Plus T&C](https://www.flipkart.com/pages/plus-program-tnc)).
- **Flipkart Assured** badge (quality-checked, fast delivery) [O].
- **Open Box Delivery:** the courier opens the box in front of the customer before the OTP handover [O].
- Pay Later and EMI, Pay at Store, exchange offers (trade-in of old phones), and a vernacular UI.
- Video commerce and Flipkart Live [O].
- Coresight reports a "Trust Shield" for BBD 2025 [S] ([Coresight](https://coresight.com/research/flipkart-big-billion-days-2025-wrap-up-sales-tax-reforms-quick-commerce-and-trust-shield-shape-growth/)).

**Homepage [O]:** a toggle between Flipkart, Minutes and Travel at the top, a location pin, a category icon row, bank-offer banners, a "Suggested for you" grid and a SuperCoins balance chip.

**PDP [O]:**
- Images, then rating and Assured badge, then price with "% off".
- Bank offers list (critical in India), exchange offer, delivery by pincode with date, then seller name plus "x days return / replacement".
- Highlights, specifications, ratings with photos, and Q&A.

**Search [O]:** vernacular and voice search, typo tolerance; filters for brand, price, Assured, customer ratings, discount and category attributes.

**Checkout [O]:**
- Cart, then Place Order, then Order Summary (address plus EMI and bank offers), then Payment (UPI, cards, EMI, Pay Later, COD with an extra fee on some orders, gift card), then Confirm.
- 3 steps in total.

**Delivery:** Ekart (in-house) plus Minutes dark stores [O].

**Seller Hub [O]:**
- GSTIN (tax registration) is required.
- Seller dashboard, Flipkart Ads, Smart fulfilment, account management for top sellers, and festive readiness programmes.

**App vs web:**
- About 75% of orders came from the app in 2016. The trend since then has been even more app-heavy [S, dated] ([YourStory 2016](https://yourstory.com/2016/03/indian-e_commerce-future-apps)).

**Complaints:**
- Flipkart topped India's NCH in 2025 with about 1.3 lakh complaints [S].
- Themes: returns rejected because of Open-Box rules, return pickups cancelled, demands for a brand "job sheet", and refund delays [S] ([ConsumerComplaints.in](https://www.consumercomplaints.in/flipkart-flipkart-acer-refusing-return-on-monitor-with-internal-display-damage-return-window-expiring-c3537175)).

---

### 2.7 Shopee (Sea Ltd; Southeast Asia, Taiwan, Brazil)

**Business model:** 3P marketplace with ShopeeMall brands, a small 1P element, and SPX Express logistics. The fintech arm (Monee / SeaMoney) runs ShopeePay and SPayLater.

**Scale (FY2025) [V]:**
- GMV US$127.4B, up 26.8%; 13.9B gross orders, up 27.2%.
- Revenue US$16.6B, up 33.4%; adjusted EBITDA US$880.6M.
- 2026 guidance: about 25% GMV growth.
- Source: [Sea FY2025](https://www.businesswire.com/news/home/20260302039769/en/sea-limited-reports-fourth-quarter-and-full-year-2025-results/).
- Regional market share is about 52–53% [U].

**Revenue streams:**
- **Commission:** rising in 2025.
  - Vietnam: up to about 10%.
  - Singapore: cross-border 14%.
  - Philippines: commission increase effective June 2025.
  - Malaysia: revision on 1 November 2025.
  - [S] ([TechNave](https://technave.com/gadget/Shopee-to-increase-commission-fee-charges-on-sellers-effective-March-6-2025-41598.html); [BigSeller](https://www.bigseller.pro/blog/articleDetails/3391/shopee-marketplace-commission-fee.htm)).
- **Transaction fee.**
- **Opt-in programmes:** Free Shipping Programme and Coins Cashback Programme fees.
- **SPayLater seller fee:** 4.5% in Malaysia from 8 May 2025 [S] ([The Star](https://www.thestar.com.my/tech/tech-news/2025/05/07/shopee-to-raise-spaylater-seller-fee-to-45-starting-may-8)).
- **Ads:** growing fast [V].
- **Affiliate service fee.**

**Signature features [O]:**
- Shopee Coins, Shopee Games (Shopee Farm / Candy / Shake), daily check-in, Shopee Prizes.
- Double-day sales (9.9, 10.10, 11.11, 12.12).
- "Free Shipping" vouchers.
- ShopeeMall "100% authentic or 2x money back" plus 15 or 30-day returns.
- **Shopee Guarantee:** escrow, so the seller is paid only after the buyer confirms receipt.
- **Shopee Live and Shopee Video:** together more than 25% of physical-goods orders (Q1 2026) [V] ([Sea Q1 2026](https://www.fool.com/earnings/call-transcripts/2026/05/15/sea-se-q1-2026-earnings-call-transcript/)).
- Affiliate creators: sellers working with them saw 7X more orders via Shopee Video (Malaysia, a vendor claim) [S] ([Malay Mail](https://www.malaymail.com/news/money/mediaoutreach/2025/11/13/local-sellers-unlock-14x-more-orders-using-shopees-content-tools/427191)).

**Homepage [O]:** search with camera icon, banner, an icon grid (Coins, Vouchers, Live, Video, Mall, Games, Food), Flash Deals, Mall, "Daily Discover" infinite feed. The bottom bar includes Live and Video tabs.

**PDP [O]:** price with "Shop Vouchers", "Shipping vouchers", Shopee Guarantee, variations, shop info (rating, response rate, time to ship), reviews with media, and "Buy with vouchers" price preview.

**Checkout [O]:** cart grouped by shop with per-shop vouchers, then a single checkout page with platform voucher, shipping option, coins toggle and payment selection.

**Payments:** ShopeePay, SPayLater, cards, online banking, COD.

**Complaints:** sellers object to repeated fee increases [S] ([Philstar](https://interaksyon.philstar.com/trends-spotlights/2025/08/27/301154/pinoy-sellers-buyers-new-fees-online-shopping-apps/)). Buyers report counterfeits outside Mall and delivery delays [O].

---

### 2.8 Lazada (Alibaba; Southeast Asia, six countries). Sister to Daraz: shared tech stack.

**Business model:** 3P marketplace. About 99% of GMV comes from 3P sellers (ECDB estimate) [U]. LazMall was about 60% of GMV during the early-2026 Birthday Sale [S].

**Scale:**
- GMV about US$31.6B in 2025, roughly flat (ECDB estimate) [U] ([ECDB](https://ecdb.com/resources/sample-data/retailer/lazada)).
- Regional share about 13–16% [S].
- Monthly profitability claimed in Thailand [S] ([Digital In Asia](https://digitalinasia.com/lazada-market-position/)).

**Revenue:**
- Commission: Philippines Marketplace about 1–5%. LazMall Philippines rose to about 11.08% in January 2025 (from 3–7%) [S] ([BigSeller PH](https://www.bigseller.pro/blog/articleDetails/3365/fees-for-selling-lazada-ph-2025.htm)).
- Malaysia: revised on 1 November 2025, with no platform support fee for LazMall [S].
- Payment fee, ads (Sponsored Discovery) and logistics (LEX).

**Signature features:**
- LazMall: 100% authenticity guarantee with 2x money back if counterfeit, 30-day returns and "Guaranteed Delivery" [S] ([lazada.com.my/llms.txt](https://www.lazada.com.my/llms.txt)).
- LazLive, Lazada Wallet, LazCoins, Lazada Bonus vouchers, Choice (low-price programme) and PayLater [S/O].

**IA, PDP and checkout:** almost identical to Daraz (same Alibaba "Voyager" platform) [O]. Studying Lazada is effectively a look at where Daraz's roadmap could go.

**Payments:** cards, e-wallets (GCash, Maya, TnG, FPX, and others), COD, PayLater, wallet.

---

### 2.9 Noon (UAE, Saudi Arabia, Egypt)

**Business model: hybrid.** Noon has a substantial 1P business plus a 3P marketplace. It also runs an ecosystem: noon Minutes (quick commerce), noon Food, Supermall/grocery and Namshi (fashion) [S] ([Gulf Business](https://gulfbusiness.com/en/2026/lists/meet-the-30-companies-shaping-the-gulfs-future/noon)).

**Scale:**
- GMV was about US$5–6B in 2024 (Khaleej Times estimate) [U] ([Khaleej Times](https://www.khaleejtimes.com/uae/noon-ipo-dual-listing-saudi-plans)).
- Raised US$500M in December 2025 (PIF and Alabbar) [S] ([Semafor](https://www.semafor.com/article/12/12/2025/mideast-amazon-rival-noon-raises-500-million)).
- Valuation about US$10B [U].
- Close to profitability; dual listing in UAE and KSA planned within about 2 years [S].

**Revenue:** 1P margin, 3P commission (category based; not verified), ads, Fulfilled by noon (FBN), and the **noon One** membership (benefits across services) [S].

**Signature features:**
- **Yellow Friday** (Noon's brand for Black Friday; up to 80% off) [S] ([Gulf News](https://gulfnews.com/gn-focus/noons-biggest-yellow-friday-sale-offers-with-up-to-80-off-1.500762322)).
- noon Minutes (15-minute delivery during Yellow Friday 2024) [S] ([Wego](https://blog.wego.com/yellow-friday-noon-uae/)).
- noon Express badge [O]; Arabic/English RTL UI [O]; Tabby and Tamara BNPL [O]; noon credits/cashback [O].

**Checkout and payments [O]:** cards, Apple Pay, Tabby/Tamara, COD (with a fee), noon credits.

**Lesson:** Noon shows a regional player beating Amazon locally through local-language UX, BNPL partnerships and a "super-app" ecosystem (food, grocery, Minutes) tied together by one membership.

---

### 2.10 Jumia (Africa: Nigeria, Kenya, Egypt, Morocco, Ivory Coast, Ghana, Uganda, Senegal)

**Business model:** mostly 3P marketplace plus some 1P. Also Jumia Delivery logistics-as-a-service and JumiaPay. Jumia exited Algeria in February 2026 [V].

**Scale (FY2025) [V]:**
- GMV US$818.6M, up 14%; revenue US$188.9M, up 13%.
- Q4 GMV US$279.5M, up 36%. Quarterly active customers up 26%.
- 46% of new Q3 2025 customers repurchased within 90 days.
- 2026 guidance: GMV up 27–32%; adjusted EBITDA breakeven in Q4 2026.
- Source: [Jumia FY2025](https://www.accessnewswire.com/newsroom/en/computers-technology-and-internet/jumia-reports-fourth-quarter-and-full-year-2025-results-1135244).
- About 6.0M annual active customers and 23.3M orders in 2025 [U] ([Yespress](https://yespress.io/jumia-group)).

**Signature features (directly relevant to South Asia):**
- **Pickup stations:**
  - 300–350+ (2025, rural report) [S].
  - 494 in Nigeria alone (May 2025) [S] ([TechCabal](https://techcabal.com/2025/05/13/jumia-enters-logistics/)).
- **JForce:** about 26,000–32,000 commission-based agents who place orders for customers who don't shop online themselves [S] ([Jumia rural report](https://group.jumia.com/download/files/community/articles/jumia-kenyas-2nd-rural-e-commerce-report-expanding-access-driving-inclusion-connection-border-to-border-1771847915.pdf)).
- **Rural reach:** about 60–61% of orders come from secondary cities and rural areas [S].
- **Digital-pay retreat:** JumiaPay app transactions are now a "residual" share as Jumia focuses on economics [V]. COD and pay-on-delivery dominate.

**Complaints [O]:** late delivery, counterfeits, refund delays. Similar to Daraz.

**Lesson:** A JForce-style assisted-commerce agent network, plus pickup points in kiryana or general stores, is a proven model for low-trust, low-card markets.

---

### 2.11 Etsy

**Business model:** pure 3P marketplace for handmade, vintage and craft supplies.

**Scale (FY2025) [V]:**
- Consolidated GMS (gross merchandise sales) US$11.92B, down 5.3%. The Etsy marketplace alone was US$10.46B.
- 86.5M active buyers (down 3.4%); 5.6M active sellers (down 1.5%).
- Revenue US$2.89B, up 2.7%, driven by Etsy Ads.
- Reverb was sold in June 2025 and Depop is being sold to eBay.
- Sources: [Etsy 10-K FY2025](https://www.sec.gov/Archives/edgar/data/1370637/000137063726000019/etsy-20251231.htm); [Barchart](https://www.barchart.com/story/news/300269/etsy-inc-reports-fourth-quarter-and-full-year-2025-results).

**Revenue (take rate about 22%+ when ads are included) [S]:**
- US$0.20 listing fee per 4 months.
- 6.5% transaction fee, including shipping.
- Payment processing: 3% + $0.25 in the US.
- Offsite Ads at 15%, or 12% for sellers with over $10K in sales; mandatory for them; capped at $100 per order.
- Etsy Ads (on-site CPC).
- Etsy Plus subscription.
- Sources: [Etsy Help](https://help.etsy.com/hc/en-us/articles/115014483627-); [Marmalead](https://blog.marmalead.com/etsy-fees-explained-2025/).

**Signature features [O]:**
- Star Seller badge (responsiveness, shipping on time, reviews).
- Personalisation fields on the PDP.
- "Gift mode" and gift receipts.
- Etsy Purchase Protection.
- Shop pages with storytelling, favourites (hearts), and the "Etsy's Pick" curation.

**Complaints:**
- Sellers: forced offsite ads fees and drop-shipped or mass-produced goods diluting "handmade" [O/S].
- Buyers: quality variability [O].

**Lesson:** Personalisation fields and maker storytelling fit Pakistani, Nepali and Bangladeshi artisans (handicrafts, truck-art, pashmina, jamdani). An "EFILYM Crafts" vertical could work, but it needs strict maker verification.

---

### 2.12 eBay

**Business model:** pure 3P marketplace. C2C and B2C, auctions and fixed-price listings, with a strong refurbished and collectibles focus.

**Scale (FY2025) [V]:**
- GMV US$79.6B, up 7%; revenue US$11.1B, up 8%.
- 135M active buyers; 2.5B live listings.
- Agreed to acquire Depop for about US$1.2B.
- Sources: [eBay FY2025](https://www.ebayinc.com/stories/news/ebay-inc-reports-fourth-quarter-and-full-year-2025-results/); [eBay 10-K](https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm).

**Revenue:**
- Final value fee: most US categories at 13.6% + $0.40 per order since February 2025 (range 2.5–15.3%) [V] ([eBay Seller Center](https://www.ebay.com/sellercenter/resources/seller-updates/2025-january/final-value-fee)).
- **UK private sellers pay no final value fee (from October 2024)** [V] ([eBay UK](https://www.ebay.co.uk/sellercentre/selling/fees/?targetgroup=C2C)).
- Promoted Listings (ads), store subscriptions, payments.

**Signature features [O]:**
- Auctions and Best Offer, Authenticity Guarantee (sneakers, watches, handbags, trading cards), eBay Money Back Guarantee.
- eBay Refurbished (graded), eBay Live (live auctions for collectibles), seller feedback score, Top Rated Seller, Global Shipping Programme.

**Complaints [O]:** fee creep, buyer-favoured disputes (from sellers' view), scams in C2C.

**Lesson:** A **re-commerce / used-goods** (C2C) track with zero fees for private sellers is a growth lever. In Pakistan, OLX holds this space but has no checkout or escrow. An eBay-style "Authenticity Guarantee" for phones and sneakers would build trust.

---

### 2.13 Meesho (India)

**Business model:**
- Pure 3P marketplace for value and unbranded goods. Started as reseller social commerce; became a marketplace in 2022 [S].
- **Zero commission** to sellers. Meesho earns from ads, logistics (Valmo) and seller services.
- Listed through an IPO in December 2025 [S] ([Entrepreneur](https://india.entrepreneur.com/news-and-trends/meesho-ipo-to-open-on-december-3-key-things-to-know/500210)).

**Scale:**
- 187M annual transacting users (12 months to December 2024) [V] ([Meesho IR](https://investor.meesho.com/announcements/meesho-reports-strong-growth-in-indian-e-commerce-187-million-annual-transacting-users-place-1-3-billion-orders-in-9-months-ended-dec-24)).
- About 199M (FY25) and about 234M (12 months to September 2025) [S] ([HDFC Sec](https://www.hdfcsec.com/hsl.docs/Meesho%20Ltd%20IPO%20Note-202512021622101142058.pdf)).
- About 1.59B orders in FY25, of which 763.5M went through Valmo [S].
- 240M customer visits during the opening weekend of the 2025 festive sale [S] ([Business Standard](https://www.business-standard.com/companies/news/meesho-shopsy-smaller-cities-festive-sales-surge-125092401093_1.html)).
- **NCH complaints:** 29,284 in 2025, far fewer than Flipkart despite similar order volume [S].

**Signature features:**
- **Zero commission and zero penalty** for sellers [S].
- **Valmo:** an asset-light logistics orchestration layer that aggregates small local courier partners [S].
- **Vernacular:** 8+ languages. About 50% of users are new to ecommerce [S] ([Business Standard 2022](https://business-standard.com/article/companies/softbank-backed-meesho-adds-8-indian-languages-to-tap-more-users-122081000942_1.html)).
- **Voice search:** 5x growth in voice-search users in 2021–22 [S].
- **AI voice bot** for post-order queries, and the **Vaani** voice shopping assistant (2026) [S].
- **Lowest-price promise and minimal UI.** Few fees are shown; COD is default-friendly.
- **Reseller "share to WhatsApp"** with margin added (legacy, still present) [O].

**Homepage [O]:** a simple feed. Category circles (sarees, kurtis, kids), price-point tiles ("Under ₹99 / ₹199"), and a "Sort / Category / Gender / Filters" bar. Very image-led for low-literacy users.

**PDP [O]:** large images, price (often with "₹X off on first order"), "Free Delivery", size chips, "Product details", "Sold by" (minimal), ratings, plus a big Share (WhatsApp) button and Buy Now.

**Checkout [O]:** address, then payment (COD or prepaid with a small discount to push prepaid), then summary. Mobile-number OTP login.

**Seller onboarding [O]:**
- GSTIN, or an enrolment ID for non-GST sellers (enabled after a 2023 GST reform), a bank account and a pickup address.
- Supplier Panel: catalogue upload, ads (CPC), Valmo shipping and price recommendations.

**Lesson for EFILYM:** Meesho is the closest analogue for South Asian Tier-2+ audiences. Zero commission plus ad monetisation, together with vernacular and voice UX, is the most transferable model.

---

### 2.14 Tokopedia (Indonesia), merged with TikTok Shop Indonesia

**Business model:** 3P marketplace. Since January 2024, TikTok holds a controlling stake (75%) in Tokopedia after the GoTo deal, and TikTok Shop Indonesia was folded into Tokopedia [S] ([Yahoo/Reuters](https://sg.finance.yahoo.com/news/tiktok-completes-tiktok-shop-indonesias-053753812.html)). Shopping happens inside TikTok (ShopTokopedia) and in the Tokopedia app.

**Scale:**
- 2023 pre-merger GMV share: Shopee 40% (US$21.5B), Tokopedia 30% (US$16.1B), TikTok Shop 9% (US$4.8B) [S] ([Jakarta Post 2025](https://www.thejakartapost.com/opinion/2025/06/10/analysis-kppu-flags-monopoly-risk-in-tiktok-tokopedia-merger)).
- The competition authority (KPPU) has flagged monopoly risk [S].
- Combined users "over 200M" [U].
- More than 8M creators earning income (Fortune IDN claim) [U].

**Signature features:**
- **Shoppertainment:** live and short-video commerce inside TikTok, with the affiliate creator marketplace.
- **Tokopedia Plus subscription:** about Rp25,000/month for unlimited free shipping [S] ([Gizmologi](https://gizmologi.id/news/paket-berlangganan-tokopedia-plus-by-goto/?noamp=mobile)).
- **GoPayLater / Cicil instalments** (1/3/6/12 months; fees about 2–2.75%) [V] ([Tokopedia Help](https://www.tokopedia.com/help/article/gopaylater-cicil-by-pt-multifinance-anak-bangsa)).
- Official Store, Power Merchant tiers, and digital goods (bills, top-ups) [O].

**Lesson:** Social and creator commerce can capture very large share quickly. Indonesia briefly banned in-app social-commerce transactions in 2023, which forced the merger. South Asian regulators may react the same way, so build a compliant setup with separate apps and transactions on the marketplace.

---

### 2.15 Mercado Libre (Latin America)

**Business model:** hybrid. Mainly 3P marketplace plus growing 1P. Mercado Pago (fintech), Mercado Envíos (logistics) and Mercado Ads.

**Scale (FY2025) [V]:**
- Net revenue US$28.9B, up 39%.
- Commerce GMV about US$65B, up 26%.
- More than 120M annual unique buyers; 2.4B items sold.
- Mercado Pago: about 78M MAU and revenue US$12.6B, up 46%. Credit portfolio US$12.5B, up 90%.
- Sources: [MELI FY2025](https://www.businesswire.com/news/home/20260224265595/en/Mercado-Libre-Caps-Stellar-2025-Performance-with-45-YoY-Revenue-Growth-in-Q4-as-Strategic-Investments-Accelerate-Market-Share-Gains).

**Logistics:**
- Fulfilment ("Full") handled 57% of shipments region-wide, and more than 75% in Mexico (Q2 2025) [V] ([MELI Q3 letter](https://investor.mercadolibre.com/sites/mercadolibre/files/2025-10/MELI-Shareholder-Letter-Q3-25.pdf)).
- 16 new fulfilment centres in 2025 [S].
- Lowered the free-shipping threshold in Brazil and Argentina to push consumables [S] ([Forbes AR](https://www.forbesargentina.com/negocios/mercado-libre-reduce-menos-mitad-piso-envios-gratis-acelera-su-apuesta-consumo-masivo-n97635/amp)).

**Signature features:**
- **Meli+:** a tiered subscription. "MELI+ Mega" bundles Disney+, Netflix, HBO Max and Apple TV+ with free shipping and cashback in Meli Dólar [S].
- **Mercado Puntos / loyalty levels** [O].
- **Instalments without interest ("cuotas sin interés")** are a core PDP element [O].
- **Seller reputation thermometer:** a colour bar from red to green [O].
- **Mercado Pago credit** offered to buyers and sellers, using the platform's own data for underwriting [V].

**Lesson:** The flywheel of marketplace, wallet, credit and logistics creates a moat. A credit and BNPL layer for underbanked buyers (instalments are culturally strong in Pakistan and Bangladesh through bank EMI) is a major opportunity. It needs a licensed partner.

---

### 2.16 Walmart (US, plus Flipkart, Walmex and others)

**Business model:** omnichannel 1P retailer plus a fast-growing 3P marketplace (Walmart Marketplace) and Walmart Fulfillment Services (WFS).

**Scale (FY26, year ending January 2026) [V]:**
- Global ecommerce sales US$150.4B, up 24%. US ecommerce is now profitable.
- Global advertising about US$6.4B, up 46%. Walmart Connect US was up 41% in Q4.
- Membership fee income about US$4.3–4.4B, up 15.5% (Walmart+ and Sam's Club).
- Ads plus membership were nearly a third of Q4 operating income.
- Marketplace categories (home, fashion and others) grew more than 40% in Q4.
- Sources: [Walmart Q4 FY26](https://corporate.walmart.com/news/2026/02/19/walmart-releases-q4-fy26-earnings); [CEO letter](https://corporate.walmart.com/investors/2026-ceo-letter-to-shareholders); [Digital Commerce 360](https://www.digitalcommerce360.com/2026/02/23/walmart-online-sales-ecommerce-ai-q4-fy26/).

**Revenue (seller side):**
- No setup or monthly fees. Referral fee about 6–15% by category [V/S] ([Walmart pricing](https://marketplace.walmart.com/pricing)).
- New-Seller Savings referral-fee discounts [V].
- Pro Seller badge, which Walmart says brings 1.7x conversion (Walmart's claim) and referral-fee discounts of 5–10% on Pro Listings [V] ([Walmart Pro Seller](https://marketplace.walmart.com/pro-seller)).

**Signature features [O]:**
- **Walmart+:** free delivery from stores, fuel discounts, Paramount+.
- **Store as fulfilment node:** same-day delivery from 4,600+ stores, plus pickup.
- **Search and assistants:** "Sparky" AI assistant, Pro Seller badges, Walmart Connect self-serve ads.
- **Price-leadership positioning.**

**Lesson:** Omnichannel matters. Using physical retail partners (pharmacies, kiryanas, electronics shops) as pickup, returns and same-day nodes is cheaper than building warehouses. Walmart's "no monthly fee" removes a barrier for sellers.

---

## 3. Cross-platform feature matrix

Legend: ● = strong or flagship; ◐ = present or partial; ○ = absent or weak; ? = not verified.
Mostly [O] (observed product features) and cross-checked against the sources above where possible.

| Feature | Amazon | Daraz | AliExpress / Alibaba.com | Temu | Shein | Flipkart | Shopee | Lazada | Noon | Jumia | Etsy | eBay | Meesho | Tokopedia / TikTok | Mercado Libre | Walmart |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Model** | Hybrid | 3P (+some 1P) | 3P | Consignment → 3P | 1P (+3P mkt) | 3P (FDI) | 3P | 3P | Hybrid | 3P (+1P) | 3P | 3P | 3P | 3P | Hybrid | Hybrid |
| Seller commission (typical) | ~15% | ~3–15% [U] | ~5–8% [U] | Supply price / commission | n/a (1P) | Category-based | ~6–14% (rising) | 1–11% | ? | ? | 6.5% + ads | 13.6% (US) | **0%** | ? | ? | 6–15% |
| Paid membership | ● Prime | ○ | ○ | ○ | ◐ Shein Club | ◐ Plus (tiered, earned) / Black | ○ | ○ | ● noon One | ○ | ○ | ○ | ○ | ◐ Tokopedia Plus | ● Meli+ | ● Walmart+ |
| Points / coins | ○ (US) | ● Coins / Club | ● | ◐ credits | ● points | ● SuperCoins | ● Coins | ● LazCoins | ◐ credits | ○ | ○ | ○ | ○ | ◐ GoPay Coins | ● Puntos / Meli Dólar | ○ |
| In-app games / gamification | ○ | ● | ● | ●● (EU-restricted) | ● | ◐ | ●● | ● | ○ | ○ | ○ | ○ | ◐ | ● | ○ | ○ |
| Collectible vouchers | ◐ coupons | ● | ● | ● | ● | ◐ bank offers | ● | ● | ◐ | ◐ | ○ | ◐ | ◐ | ● | ◐ | ◐ |
| Mega-sale days | ● Prime Day | ● 11.11, 12.12 | ● 11.11 | ● | ● | ● BBD | ● 9.9–12.12 | ● | ● Yellow Fri | ● Black Fri | ◐ | ◐ | ● | ● | ● | ● Deals |
| Live commerce | ◐ | ○/◐ | ◐ | ○ | ◐ | ◐ | ●● | ● | ○ | ○ | ○ | ● eBay Live | ○ | ●● | ◐ | ◐ |
| Short video feed | ◐ | ○ | ◐ | ◐ | ◐ | ◐ | ● | ◐ | ○ | ○ | ○ | ○ | ◐ | ●● | ◐ | ◐ |
| Affiliate / creator programme | ● | ◐ | ● | ● referral | ● | ◐ | ● | ● | ◐ | ● JForce | ○ | ◐ | ● (reseller) | ●● | ● | ● |
| AI shopping assistant | ●● Rufus | ○ | ● Accio (B2B) | ○ | ○ | ◐ | ◐ | ◐ | ? | ○ | ◐ | ◐ | ● Vaani | ◐ | ◐ | ● Sparky |
| Image / visual search | ● | ◐ | ● | ● | ● | ● | ● | ● | ◐ | ○ | ◐ | ● | ◐ | ● | ◐ | ◐ |
| Vernacular / voice search | ◐ (IN Hindi) | ○ (English-first; Bangla/Nepali partial) | ● multilingual | ● | ● | ● | ● local | ● local | ● Arabic | ◐ French/Arabic | ● | ● | ●● 8+ langs + voice | ● | ● | ○ |
| Buy Box / offer competition | ●● | ○ | ○ | n/a | n/a | ● | ○ | ○ | ● | ◐ | ○ | ○ | ○ | ○ | ◐ | ● |
| Rich brand content (A+) | ●● | ◐ DarazMall | ◐ | ○ | n/a | ◐ | ◐ | ◐ | ◐ | ○ | ○ | ○ | ○ | ◐ | ◐ | ● |
| Authentic "Mall" tier | ◐ Brand Registry | ● DarazMall | ◐ Brand+ | ○ | n/a | ◐ Assured | ● ShopeeMall | ● LazMall (2x refund) | ◐ | ◐ Official stores | ○ | ● Authenticity Guarantee | ○ | ● Official Store | ● Tiendas oficiales | ◐ |
| Escrow / buyer guarantee | ● A-to-z | ◐ | ● Buyer Protection, Trade Assurance | ● | ● | ◐ | ●● Shopee Guarantee | ● | ◐ | ◐ | ● | ● MBG | ◐ | ● | ● Compra Protegida | ● |
| Cash on delivery | ● (IN, ME) | ●● | ○ | ○ | ◐ | ● | ● | ● | ● | ●● | ○ | ○ | ●● | ● | ◐ | ○ |
| BNPL / instalments | ● | ◐ (LK Koko, BD EMI) | ● | ● | ● | ● Pay Later + EMI | ● SPayLater | ● | ● Tabby/Tamara | ○ | ◐ Klarna | ● | ◐ | ● GoPayLater | ●● cuotas | ● Affirm |
| Own wallet / fintech | ● Amazon Pay | ◐ Wallet | ● Alipay+ | ○ | ○ | ◐ (PhonePe spun out) | ●● ShopeePay | ● | ◐ | ◐ JumiaPay | ○ | ◐ | ○ | ● GoPay | ●● Mercado Pago | ◐ OnePay |
| Own logistics | ●● | ● DEX | ● Cainiao | ◐ | ◐ | ● Ekart | ● SPX | ● LEX | ● | ● Jumia Delivery | ○ | ○ | ● Valmo (orchestrator) | ◐ | ●● Envíos / Full | ●● stores |
| Seller fulfilment service | ●● FBA | ● FBD | ● | ● (full-managed) | n/a | ● | ● | ● | ● FBN | ● | ○ | ◐ | ◐ | ◐ | ●● Full | ● WFS |
| Pickup points / lockers | ● Lockers / Counter | ◐ | ◐ | ○ | ◐ | ◐ | ● | ● | ◐ | ●● 300+ stations | ○ | ○ | ○ | ◐ | ● Agencias | ●● stores |
| Quick commerce (<30 min) | ◐ (Now, IN) | ○ | ○ | ○ | ○ | ●● Minutes | ○ | ○ | ●● Minutes | ○ | ○ | ○ | ○ | ○ | ○ | ● (store) |
| Size / fit data in reviews | ◐ | ○ | ◐ | ◐ | ●● | ◐ | ◐ | ◐ | ◐ | ○ | ○ | ○ | ◐ | ◐ | ◐ | ◐ |
| Open-box delivery | ○ | ○ | ○ | ○ | ○ | ● | ○ | ○ | ○ | ◐ | ○ | ○ | ○ | ○ | ○ | ○ |
| Assisted commerce agents | ◐ (IN Easy stores) | ○ | ○ | ○ | ○ | ◐ | ○ | ○ | ○ | ●● JForce | ○ | ○ | ● resellers | ○ | ○ | ○ |
| C2C / used goods | ◐ Renewed | ○ | ○ | ○ | ◐ Exchange | ◐ refurb | ◐ | ○ | ○ | ○ | ● vintage | ●● | ○ | ◐ | ● | ◐ |
| Zero/low-fee entry for sellers | ○ | ◐ | ● 0% 90 days | ● | n/a | ◐ | ○ | ◐ (120-day) | ? | ? | ○ | ● UK private | ●● | ? | ○ | ● no monthly fee |

---

## 4. Patterns to copy

**Trust and conversion**
1. **Tiered trust shelves.** Use a "Mall" tier with an authenticity guarantee and 2x refund if counterfeit (LazMall, ShopeeMall, DarazMall), a verified seller tier, and an open marketplace. Show the tier as a badge everywhere: search tile, PDP and cart.
2. **Escrow-style buyer guarantee.** Release seller funds only after delivery confirmation or a short auto-confirm window (Shopee Guarantee, A-to-z). This is essential where COD fraud and seller fraud are both common.
3. **Delivery-date promise by location on the PDP.** Show a specific date, such as "Get it by Thu, 12 Dec", rather than "3–7 days" (Amazon, Flipkart). Collect the pincode or area early.
4. **Fit data in fashion reviews.** Show height, weight, size bought and "% true to size" (Shein). This reduces returns in the largest category in South Asia: fashion is Pakistan's top online category ([ECDB](https://ecommercedb.com/insights/the-top-categories-for-online-shopping-in-pakistan-fashion-most-popular/4395)).
5. **Review AI summaries** ("Customers say…") and photo and video reviews ranked first (Amazon, Shopee).
6. **Seller scorecards visible to buyers.** Show ship-on-time %, chat response rate and cancellation rate (Daraz, Shopee, Mercado Libre's colour thermometer).
7. **Open-box delivery for high-value items** (Flipkart). Pair it with a clear, fair rule so that a successful open-box check does not void the warranty or a "defect found later" return. Complaints show Flipkart got this wrong.

**Checkout and payment**
8. **Make prepaid cheaper than COD, but never remove COD.**
   - Give a small prepaid discount (Meesho) or charge a COD fee (Noon, Flipkart).
   - Offer **QR-at-door** (Raast QR on the parcel) to convert COD to digital at the doorstep.
9. **Low-friction checkout.**
   - Phone-number OTP login, saved addresses with map pins, and a one-screen checkout.
   - Baymard: the average checkout shows 23.48 form elements but 12–14 is achievable, and checkout fixes can lift conversion by about 35% ([Baymard](https://baymard.com/research-articles/ecommerce-checkout-usability-report-and-benchmark)).
   - The average cart abandonment rate is about 70.2% ([Baymard](https://baymard.com/research/cart-abandonment-rate)).
10. **Show the full price early.** Put delivery fees and taxes on the PDP to avoid the main abandonment cause (unexpected extra costs; about 40–48% of abandoners cite it [S]).
11. **Instalments as a PDP price line.** Examples: "or Rs 2,500 x 6 months" (Mercado Libre cuotas, Flipkart EMI, Koko).

**Engagement and retention**
12. **Mega-sale calendar.** Use 11.11 and 12.12 plus local moments: Ramadan and Eid, Pohela Boishakh, Dashain/Tihar, Sinhala-Tamil New Year, Independence Days and payday. Every platform shows these drive step-changes in new buyers. More than 25% of Daraz BD's 11.11 2025 sales came from first-time buyers.
13. **Honest gamification.** Daily check-in coins and voucher collection are fine. Make them opt-in, show clear value (1 coin = Rs X), and never require them to access the app.
14. **Loyalty layered by spend tier** (Flipkart Plus: earned and free) before a paid membership. Paid membership only works once there is fast, reliable delivery: Prime, Walmart+, noon One and Meli+ all depend on owned logistics.
15. **Live and video commerce with affiliate creators** (Shopee, TikTok/Tokopedia). Start with a video-on-PDP and a creator affiliate link, then add live sales.

**Seller side**
16. **Zero or low commission at launch, then ad monetisation** (Meesho; AliExpress 0% for 90 days; Lazada Malaysia charges commission only after 120 days). This bootstraps supply.
17. **Seller university, a fee calculator and transparent fees.** Daraz hides commission inside Seller Center. EFILYM should publish a public fee table.
18. **Fulfilment-by-platform plus logistics orchestration.**
    - Start like Valmo: aggregate local couriers, such as TCS, Leopards, M&P, PostEx and Trax in Pakistan, and Pathao and RedX in Bangladesh.
    - Add FBE (Fulfilled by EFILYM) hubs in Karachi, Lahore and Dhaka later.
19. **Pro Seller / Star Seller badges** with fee discounts and ranking boosts tied to service metrics (Walmart claims 1.7x conversion).

**Access and inclusion**
20. **Vernacular UI plus voice search** (Meesho: 8+ languages, voice search users up 5x). Priority languages: Urdu (RTL), Bangla, Sinhala, Tamil, Nepali. Make the UI image-led for low-literacy users.
21. **Assisted-commerce agents and pickup points** in local shops (Jumia JForce with 26K–32K agents; 300+ pickup stations).
22. **Lightweight app plus PWA** for low-end Android phones and patchy 3G.

---

## 5. Patterns to avoid (dark patterns and anti-patterns)

| # | Pattern | Who does or did it | Why to avoid it |
|---|---|---|---|
| 1 | Forced gamification gate (spin-the-wheel before access) | Temu | EU forced removal [V] ([BEUC](https://www.beuc.eu/enforcement/taming-temu)). It frustrates users and creates legal risk. |
| 2 | Fake scarcity / urgency ("almost sold out", fake countdowns that reset) | Temu, Shein | Part of EU commitments and the CPC action. It erodes trust once users notice. |
| 3 | Fake reference prices / inflated "was" prices | Shein (€40M French fine; 57% of items had no real discount) | Illegal under the EU Omnibus Directive, and an equivalent rule likely applies in Pakistan's consumer laws. |
| 4 | Confirmshaming / exit pop-ups ("you'll lose your discount") | Shein (BEUC 2025 complaint) | Manipulative and creates regulatory exposure. |
| 5 | Ads crowding out organic results (more than 50% of results sponsored, weak labelling) | Amazon | The FTC criticised it and it causes search fatigue. Set a hard cap on ad density, for example 1 in 6 slots, with clear "Ad" labels. |
| 6 | Hard-to-cancel subscription ("roach motel") | Amazon Prime (FTC "Iliad" case) | Make cancellation one click, the same effort as signup. |
| 7 | Refunds only as store credit or vouchers by default | Daraz (per Trustpilot) | A top complaint. Refund to the original method by default, and make the wallet optional. |
| 8 | Opaque refund "assessment" with no SLA | Daraz, Flipkart | Publish SLAs and use automated refunds for low-value claims. |
| 9 | Open-box OTP used to void later returns | Flipkart complaints | Open-box should add protection, not remove it. |
| 10 | Hidden seller fees and repeated mid-year fee hikes | Shopee (multiple 2025 hikes), Daraz (fees hidden in Seller Center) | Damages seller trust. Publish fees with 60–90 days' notice of any change. |
| 11 | Mandatory offsite-ads fee on sellers | Etsy (15%/12%, mandatory above $10K) | Sellers resent it. Keep offsite ads opt-in. |
| 12 | Unexpected customs or duties charged on delivery | Temu (complaints) | Use DDP or show all duties at checkout. |
| 13 | Non-transferable, non-returnable collectible vouchers that expire quickly | Daraz T&Cs | Acceptable if disclosed clearly. Fine print that leaves vouchers effectively unusable is a dark pattern. |
| 14 | Pre-ticked add-ons (protection plans, donation, express shipping) | Common | Illegal in the EU and creates bad sentiment. |
| 15 | Hidden COD fees added at the last step | Some regional players [O] | Show the COD fee on the PDP. |
| 16 | Infinite notification spam / push for games | Shopee, Temu [O] | Drives uninstalls. Use frequency caps. |

---

## 6. Gaps and opportunities a new entrant could exploit

**1. The trust gap in South Asia is the main opening.**
- Daraz's public reviews centre on counterfeits, refund denials and unreachable support.
- Daraz is in a cost-cutting phase: layoffs in 2023, 2024 and 2025.
- **Opportunity:** an "EFILYM Promise" with:
  - 100% authentic or 2x back on the Mall tier.
  - Refund within 48–72h of the return scan.
  - Refund to the original method.
  - Live chat and phone or WhatsApp support in local languages.
  - A public trust dashboard showing refund times and complaint resolution.

**2. Digitising COD at the doorstep.**
- About 75–90% of orders are COD in Pakistan and Bangladesh. Raast QR and bKash/Nagad QR at the door are new and under-used.
- **Opportunity:** default to "Pay on delivery: cash or QR", with an instant small reward for QR.
- This cuts cash-handling cost and rider fraud, and provides data for credit underwriting later.

**3. Instalments and BNPL for the underbanked.**
- Mercado Pago's credit book grew 90% to US$12.5B. Daraz offers Koko only in Sri Lanka.
- **Opportunity:** partner with licensed microfinance, EMI or digital banks (for example in Pakistan: digital retail banks; in Bangladesh: bKash-linked credit) to offer 3–6 instalment plans on phones and appliances. Do not lend on EFILYM's own balance sheet at the start.

**4. Live and creator commerce in South Asia is under-built.**
- Live and video are about 20% of Southeast Asian GMV and more than 25% of Shopee orders. Daraz has little of it.
- TikTok is huge in Pakistan and Bangladesh, but TikTok Shop is not launched there [U].
- **Opportunity:** a creator affiliate programme plus live selling. Fashion (lawn suits, sarees) and beauty are natural fits.

**5. Vernacular, voice and AI assistants.**
- Daraz is English-first in its UX.
- **Opportunity:** an Urdu and Roman-Urdu, Bangla, Sinhala and Nepali conversational assistant, in the style of Rufus or Vaani. Include voice search and support for code-mixed queries ("lawn suit 3 piece under 5000").
- This is a real technical advantage: Roman-Urdu and Banglish query understanding is hard, and incumbents have not done it.

**6. Assisted commerce and pickup points for Tier-2+ and rural areas.**
- Jumia's evidence: about 60% of orders are non-urban, with JForce agents and 300+ stations.
- 49% of Daraz Nepal buyers are non-metro.
- **Opportunity:** an "EFILYM Point" network in pharmacies, mobile shops and kiryanas, offering pickup, returns, COD-to-QR and assisted ordering by commission-earning agents.

**7. A seller-friendly fee model.**
- Shopee, Lazada, Etsy and Amazon sellers complain about fee creep. Meesho's zero-commission model reached about 234M transacting users.
- **Opportunity:** zero or low commission for a launch period with published fees, then monetise through ads, fulfilment, payments and seller financing. The aim is to win SME sellers from Daraz.

**8. Re-commerce and C2C with escrow.**
- OLX in Pakistan has no checkout or escrow. eBay shows that C2C plus authenticity checks works, and eBay UK made private selling free.
- **Opportunity:** a "Sell your used phone" C2C feature with escrow, inspection at an EFILYM Point and an authenticity grade. Phones are a large, high-trust-deficit category.

**9. Cross-border inbound with honest landed cost.**
- Temu and Shein already reach Pakistani users through app-store top-15 rankings, but duties and delivery times are opaque.
- **Opportunity:** a curated "Global Store" with DDP pricing, which shows all duties upfront and has local returns.

**10. B2B and wholesale for small retailers.**
- Alibaba.com and Accio show that AI-assisted sourcing works. South Asian kiryana and small retailers still buy through informal distributors.
- **Opportunity (phase 2):** an EFILYM Wholesale tier with MOQ pricing, RFQ and credit for retailers.

**11. Quick commerce combined with a marketplace.**
- Flipkart Minutes (about 1.1M orders a day) and noon Minutes show the convergence.
- In Pakistan and Bangladesh, quick commerce is fragmented: foodpanda pandamart, Chaldal and Krave Mart, among others [O].
- **Opportunity (phase 2–3):** a "Minutes" tab for essentials in 2–3 metro cities, sharing the account, wallet and loyalty.

**12. Regulatory-first design as a competitive advantage.**
- Pakistan, Bangladesh, Sri Lanka and Nepal are drafting or updating ecommerce and consumer protection rules. The EU's actions against Temu and Shein and India's NCH data show where enforcement is heading.
- **Opportunity:** build compliance into the product from the start: honest pricing logs, clear seller identity, grievance officer and data protection. This avoids expensive retrofits and becomes a selling point.

---

## 7. Recommended "EFILYM v1" baseline (derived from the teardown)

| Area | Recommended v1 feature set | Reference platforms |
|---|---|---|
| IA / homepage | Search with camera and voice; location chip; icon row (Mall, Deals, Coins, Vouchers, Live, Categories); flash-deal strip; personalised infinite feed; local-language toggle | Daraz, Shopee, Meesho |
| PDP | Gallery with video; honest price with verified "was" price; instalment line; voucher chips; delivery date by area; COD and QR availability; return policy chip; seller scorecard; AI review summary; fit data (fashion); sticky Buy Now / Add to Cart / Chat | Amazon, Shein, Daraz, Mercado Libre |
| Search | Typo- and Roman-Urdu-tolerant search; facets (price, brand, rating, Mall, free delivery, COD, delivery speed, location); ads capped and labelled | Amazon (minus ad clutter), Flipkart |
| Checkout | OTP login; one-page checkout; map-pin address; vouchers and coins auto-applied (best combo); COD / QR-on-delivery / wallets / cards / instalments; all fees shown upfront | Baymard, Shopee, Meesho |
| Trust | Mall tier with authenticity and 2x back; escrow release; 7–14 day returns; refund SLA; open-box for electronics with fair rules | LazMall, Shopee Guarantee, Flipkart |
| Loyalty | Free tiered loyalty with opt-in coins; paid membership only after logistics is reliable | Flipkart Plus, then Prime / noon One |
| Seller | Public fee table; 0% commission for 90 days; Seller University; ads console; fulfilment by EFILYM (phase 2); Pro Seller badge with fee discount | Meesho, AliExpress, Walmart |
| Logistics | Courier orchestration layer (Valmo-style); EFILYM Points for pickup and returns | Meesho Valmo, Jumia |
| Growth | 11.11 and 12.12 plus local festival calendar; creator affiliate programme; live selling (phase 2) | Daraz, Shopee, TikTok/Tokopedia |

---

## 8. Known gaps and uncertainties in this research

- **Daraz:** there is no audited MAU, GMV or commission table. Numbers come from campaign press releases and third-party estimates. Collect commission rates directly from Daraz Seller Center (Daraz University) through seller interviews.
- **Noon, Lazada and Tokopedia:** private or consolidated. GMV is estimated.
- **App vs web share:** almost no platform discloses this. The Flipkart "75% app" figure dates from 2016. Recommend primary research such as Sensor Tower, data.ai or Similarweb panels; no data from those was available here.
- **Temu GMV:** estimates conflict ($40.9B vs $70.8B).
- **Shein:** marketplace share of GMV was not found.
- **Amazon Prime FTC settlement:** the amount was not verified.
- **Flipkart "zero commission":** reported in the trade press in past years but not verified for 2025.
- **Fees:** all fees are indicative and vary by country and category. Recheck before financial modelling.
- **UX descriptions tagged [O]:** these reflect publicly visible product designs. Validate them with a screenshot audit of each live app; there is a `screenshots/` folder in this research directory for that.

---

## 9. Source index (primary sources first)

- Amazon Q4/FY2025: https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx
- Amazon 2026 fee update: https://sellingpartners.aboutamazon.com/update-to-u-s-referral-and-fulfillment-by-amazon-fees-for-2026
- Amazon Prime Day 2025: https://press.aboutamazon.com/2025/7/amazon-prime-day-2025-delivers-record-sales-and-savings-in-expanded-four-day-shopping-event
- Amazon Haul: https://www.aboutamazon.com/news/retail/amazon-haul-ultra-low-prices-under-10
- Sea Ltd FY2025: https://www.businesswire.com/news/home/20260302039769/en/sea-limited-reports-fourth-quarter-and-full-year-2025-results/
- Sea Q1 2026 call: https://www.fool.com/earnings/call-transcripts/2026/05/15/sea-se-q1-2026-earnings-call-transcript/
- Alibaba Sept-Q 2025: https://www.barchart.com/story/news/36300243/alibaba-group-announces-september-quarter-2025-results-and-interim-results-for-the-six-months-ended-september-30-2025
- Jumia FY2025: https://www.accessnewswire.com/newsroom/en/computers-technology-and-internet/jumia-reports-fourth-quarter-and-full-year-2025-results-1135244
- Etsy 10-K FY2025: https://www.sec.gov/Archives/edgar/data/1370637/000137063726000019/etsy-20251231.htm
- eBay FY2025: https://www.ebayinc.com/stories/news/ebay-inc-reports-fourth-quarter-and-full-year-2025-results/
- eBay fees: https://www.ebay.com/sellercenter/resources/seller-updates/2025-january/final-value-fee
- Mercado Libre FY2025: https://www.businesswire.com/news/home/20260224265595/en/
- MELI Q3 2025 letter: https://investor.mercadolibre.com/sites/mercadolibre/files/2025-10/MELI-Shareholder-Letter-Q3-25.pdf
- Walmart Q4 FY26: https://corporate.walmart.com/news/2026/02/19/walmart-releases-q4-fy26-earnings
- Walmart CEO letter 2026: https://corporate.walmart.com/investors/2026-ceo-letter-to-shareholders
- Walmart Marketplace pricing / Pro Seller: https://marketplace.walmart.com/pricing ; https://marketplace.walmart.com/pro-seller
- Meesho IR: https://investor.meesho.com/announcements/meesho-reports-strong-growth-in-indian-e-commerce-187-million-annual-transacting-users-place-1-3-billion-orders-in-9-months-ended-dec-24
- Flipkart Plus T&C: https://www.flipkart.com/pages/plus-program-tnc
- Flipkart Minutes: https://stories.flipkart.com/announcement/flipkart-minutes-crosses-1-000-micro-fulfilment-centers-in-under-two-years
- Daraz sell page: https://www.daraz.pk/sell/
- Daraz returns (NP): https://www.daraz.com.np/wow/i/np/help-pages/return-policy
- Tokopedia GoPayLater: https://www.tokopedia.com/help/article/gopaylater-cicil-by-pt-multifinance-anak-bangsa
- Etsy fees: https://help.etsy.com/hc/en-us/articles/115014483627-
- BEUC Taming Temu: https://www.beuc.eu/enforcement/taming-temu
- Baymard checkout and cart abandonment: https://baymard.com/research-articles/ecommerce-checkout-usability-report-and-benchmark ; https://baymard.com/research/cart-abandonment-rate
- SBP Payment Systems Review FY25: https://www.sbp.org.pk/PS/PDF/Annual-Payment-Systems-Review-FY25.pdf
- India NCH ecommerce complaints 2025: https://inc42.com/buzz/5-1-lakh-complaints-filed-against-ecommerce-platforms-in-2025-govt/
- Secondary sources are linked inline throughout sections 1–6.
