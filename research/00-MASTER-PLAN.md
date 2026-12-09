# EFILYM: Master Research Summary & Build Plan

*Compiled 6 Dec 2026 from 7 research reports (~51,000 words, every figure sourced in the detailed files).*
*Detailed reports: `01`–`07` in this folder. Screenshots: `screenshots/`.*

> **Note on numbers:** figures below are taken from the detailed reports, which cite a source URL and year for each. Items marked ⚠️ come from news or vendor estimates and should be confirmed (especially with courier and payment partners) before you rely on them for money decisions.

---

## 1. The one-paragraph version

Pakistan has 256M people (median age ~20) but online retail is still small, about **US$5.4–5.8B**, and most people have never bought online. The incumbent, **Daraz**, is cutting costs and is widely criticised for **fakes, store-credit-only refunds and poor support**. **Temu** is growing but faces regulatory pushback. **Cash on delivery (COD) still settles roughly 70–90% of orders**, and about **1 in 5 COD parcels comes back undelivered** ⚠️. So the opening for EFILYM is **trust + a COD-aware, mobile-first experience + seller-friendly fees**, not "another Daraz clone". Build it on **Medusa v2 + Next.js + shadcn/ui + Expo**, with our own multi-seller, payout and COD-reconciliation layer, because Stripe isn't available in Pakistan.

---

## 2. Top 12 findings (and what they mean for EFILYM)

| # | Finding | Source file | What EFILYM should do |
|---|---|---|---|
| 1 | Refunds, fakes and unreachable support are the #1 complaint on Daraz and most marketplaces | 01 | **"EFILYM Promise"**: authentic-or-2x-back on a Mall tier, refund in 48–72h after return scan, refund to original method, a public trust dashboard |
| 2 | COD ~70–90% of orders; ~20% COD return-to-origin ⚠️ | 02, 07 | COD risk scoring, OTP-verified orders, a small COD fee or prepaid discount, **"pay at door by cash or Raast QR"** |
| 3 | Withholding tax: **1% on prepaid vs 2% on COD** (Finance Act 2026); platforms must verify seller tax registration | 02 | Build tax withholding into seller payouts from day one; use it to justify prepaid incentives |
| 4 | Cart abandonment ~70%; top reasons: extra costs, slow delivery, distrust, forced sign-up | 03 | All fees upfront, delivery date on product page, guest/OTP checkout, one-page checkout (12–14 fields, not 23) |
| 5 | 0.1s faster mobile = +8.4% retail conversion (Deloitte/Google) | 03, 06 | Strict performance budget; Daraz desktop LCP 6.9s and Priceoye's 39 MB homepage show the bar is low |
| 6 | Phones = ~77% of traffic | 03, 06 | Mobile-first web (fast PWA) first, native Expo apps second |
| 7 | Ads are now the profit engine (Amazon $21B/quarter in ads; Walmart +46%) | 01 | Sponsored-listing console in v1, with a cap on ads per search page |
| 8 | Meesho (India) grew to ~234M buyers with **zero seller commission**, money from ads + logistics | 01 | 0% commission launch period + published fee table, monetise via ads, fulfilment, payments |
| 9 | Gamification (coins, spin wheels) works, but EU forced Temu to remove forced games; France fined Shein €40M | 01, 03 | Keep coins and vouchers, but optional and honest; no fake countdowns, no fake "was" prices |
| 10 | Live/video selling ~20% of SE Asia marketplace sales; Daraz barely does it | 01, 07 | Creator affiliate programme in v1; live selling in phase 2 (fashion, beauty) |
| 11 | No one does Urdu / Roman-Urdu search & AI assistant well | 01, 04 | Search tuned for Roman-Urdu ("lawn suit 3 piece under 5000"), later an Urdu AI shopping assistant |
| 12 | Failed players (Kaymu, Yayvo) and strugglers (Jumia, Wish) died of thin margins, too-broad focus, slow seller payouts, lost trust | 07 | Launch in **few categories, 1–2 cities**, pay sellers fast and transparently |

---

## 3. Positioning recommendation

**EFILYM = "the marketplace you can trust"** (EFILYM reversed is **MYLIFE**, a natural brand story).

- **Who first:** urban, mobile-first shoppers in Lahore/Karachi/Islamabad aged 18–35, plus SME sellers frustrated with Daraz fees and payouts.
- **Start categories (pick 3–4):** phones & accessories, fashion (lawn/unstitched), beauty, home & kitchen. These are high-demand with clear authenticity pain.
- **Differentiators:** refund SLA, authenticity guarantee, honest pricing, Urdu/Roman-Urdu, fast mobile site, transparent seller fees and quick payouts.

---

## 4. Recommended tech stack (from report 04)

| Layer | Choice | Why |
|---|---|---|
| Commerce engine | **Medusa v2** (MIT) + custom marketplace modules | Modern TypeScript, modular; study **Mercur** (open-source Medusa marketplace) |
| Web storefront | **Next.js 16 + shadcn/ui + Tailwind v4** | Server-rendering for SEO and speed |
| Seller Center & Admin | Next.js + shadcn + **Tremor** charts (MUI Data Grid optional for internal admin only) | |
| Mobile apps | **Expo (React Native)** in a Turborepo monorepo sharing types/API client | After the PWA proves demand |
| Database / cache | **PostgreSQL** + **Redis** | |
| Search | **Meilisearch** (Typesense alternative) + Urdu/Roman-Urdu synonyms | Urdu support needs testing ⚠️ |
| Images / edge / security | **Cloudflare** (CDN, Images, WAF, bot protection, Turnstile) | |
| Auth | **Better Auth** + phone-OTP via local SMS provider | |
| Payments | COD via couriers; **Safepay or PayFast** (hosted checkout → PCI SAQ-A); JazzCash & Easypaisa; Raast | Stripe not available for PK merchants |
| Payouts | Internal **double-entry ledger** + bank bulk transfers | Split-payout APIs for PK gateways unconfirmed ⚠️ |
| Couriers | Aggregator layer over PostEx / Trax / Leopards / TCS / M&P | Compare COD remittance speed |

Full data model (ERD), architecture diagram and 45 repos to study are in `04-tech-stack-architecture.md`.

---

## 5. Product scope by phase

### MVP (months 0–4): "prove buyers and sellers will trust us"
- **Buyer (mobile-first web/PWA):** home, categories, search with filters, product page (gallery, variants, delivery date, seller score, reviews), cart, one-page checkout, phone OTP login, COD + cards + wallets, order tracking, returns request, wishlist, English + Urdu.
- **Seller Center:** onboarding + KYC (CNIC, bank, NTN), product listing + bulk CSV, inventory, orders, shipping labels, payouts statement, basic analytics.
- **Admin:** catalog moderation, seller approval, order/refund handling, vouchers, homepage CMS, fraud flags for COD.
- **Ops:** 1–2 courier integrations, COD reconciliation, customer support (WhatsApp + chat).

### v1 (months 5–9): "grow"
Sponsored listings/ads console, coins & loyalty (opt-in), flash sales + 11.11/12.12 campaign engine, AI listing writer for sellers, AI review summaries, creator affiliate programme, Expo mobile apps, Raast QR at door, more couriers.

### Later (10+ months)
Fulfilment by EFILYM (warehouses), live selling, Urdu AI shopping assistant + voice search, instalments/BNPL via licensed partners, EFILYM pickup points, used-phone resale with escrow, cross-border "Global Store", wholesale/B2B, expansion (Bangladesh, Sri Lanka, Nepal; GCC diaspora).

Full ~90-feature inventory with MVP/v1/Later tags is in `07-features-growth-operations.md`.

---

## 6. Design & UX direction

- **Homepage blueprint (from live teardown, 06):** search-first header with location chip → icon category shortcuts → hero banner → trust strip → flash deals with countdown (real only) → category grid → personalised "Just for you" feed → footer; bottom tab bar on mobile.
- **Performance budget:** LCP < 2.5s on a mid-range Android over 4G; images in AVIF/WebP, never raw PNG; minimal third-party tags (Flipkart is the model to follow).
- **Checklists:** page-by-page P0/P1/P2 checklists are in `03-ux-cro-research.md`.
- **Fonts:** Inter or Geist for Latin + **Noto Nastaliq Urdu** for Urdu; full right-to-left support.
- **Motion:** subtle, fast micro-interactions (add-to-cart, skeleton loaders); always respect reduced-motion.

### Skills/tools to install before building (all verified in `05`)

| Purpose | Skill / tool |
|---|---|
| Design quality | `pbakaus/impeccable`, `Leonxlnx/taste-skill`, `nutlope/hallmark`, `nextlevelbuilder/ui-ux-pro-max-skill`, Vercel `web-design-guidelines` |
| Frontend & performance | `addyosmani/agent-skills` |
| Motion | `emilkowalski/skills` (animate, apple-design, gestures), `greensock/gsap-skills`, Motion AI Kit (`npx motion-ai`), `nateherkai/scroll-craft`; `heygen-com/hyperframes` for promo videos |
| Planning & TypeScript | `bmad-code-org/BMAD-METHOD`, `mattpocock/skills`, `affaan-m/everything-claude-code` (ECC; confirm this is the one you meant) |
| Understanding / testing | `Lum1104/Understand-Anything`, `vercel-labs/agent-browser`, `ChromeDevTools/chrome-devtools-mcp` |
| Security | `usestrix/strix`, `cloudflare/security-audit-skill` |
| Not found exactly | "REA_Skill" → closest is `morluto/rea`; "material-ui" → MUI only has an MCP server (`@mui/mcp`) |

Install commands and links are in `05-design-motion-skills-resources.md`.

---

## 7. Money & team (rough estimates, see 07)

- **Year-1 budget (excluding marketing):** ~**US$350k–650k** lean / $750k–1.5M standard ⚠️ estimate.
- **Lean team:** product lead, 1 designer, 4–6 engineers (web, backend, mobile), seller-ops, customer support, marketing/growth, finance/compliance part-time.
- **Unit economics to watch:** take rate, COD return rate, voucher cost per order, refund cost, courier cost per parcel, CAC vs repeat rate.

---

## 8. Risks & open questions to resolve before building

1. **Legal:** holding seller money (escrow/marketplace collections), withholding tax mechanics, company registration (SECP), consumer-protection and data rules. Talk to a Pakistani lawyer/tax adviser.
2. **Payments:** confirm Safepay/PayFast split-payment or payout APIs, fees, and JazzCash/Easypaisa merchant onboarding.
3. **Couriers:** get real rate cards, COD remittance times and return-to-origin rates from 3–4 couriers.
4. **Urdu search quality:** prototype Meilisearch/Typesense with real Roman-Urdu queries.
5. **Brand:** check trademark (IPO Pakistan), domains (efilym.com / .pk), social handles.
6. **Category focus:** pick launch categories and recruit 50–200 quality sellers before launch.

---

## 9. Suggested next steps

1. Decide launch city, 3–4 categories and the "EFILYM Promise" terms.
2. Run the open-question checks in section 8 (legal, payments, couriers).
3. Install the skills listed in section 6.
4. Produce a PRD + user flows (BMAD method), then brand identity + design system.
5. Scaffold the monorepo (Medusa v2 + Next.js storefront + seller center), build the MVP.

---

## File index

| File | Contents |
|---|---|
| `01-marketplace-teardown.md` | 16 marketplaces profiled, 30-row feature matrix, patterns to copy/avoid, 12 opportunities |
| `02-market-data-south-asia.md` | Global + Pakistan/South Asia market data, payments, couriers, tax & regulation |
| `03-ux-cro-research.md` | Baymard/NN/g evidence, page checklists, accessibility, dark patterns, Urdu/RTL, benchmarks |
| `04-tech-stack-architecture.md` | Backend comparison, stack, ERD, architecture, roadmap, 45 repos, security |
| `05-design-motion-skills-resources.md` | Every named skill verified with install links, UI kits, fonts, motion, branding |
| `06-live-site-teardown.md` + `screenshots/` | Real-browser review of Daraz, Flipkart, Priceoye, AliExpress, Temu (others blocked), with speed and layout data |
| `07-features-growth-operations.md` | ~90-feature inventory, growth playbook, AI, live commerce, trust & safety, KPIs, budget |
