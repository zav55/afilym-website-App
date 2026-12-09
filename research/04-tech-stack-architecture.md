# EFILYM: Tech Stack and Reference Architecture

**Document:** 04, Tech Stack and Architecture
**Prepared:** 6 December 2026
**Scope:** A multi-vendor marketplace (website plus iOS and Android apps) in the style of Daraz or Amazon, launching in South Asia with Pakistan first.
**Founder constraints:** Next.js, shadcn/ui, possibly MUI, TypeScript.
**Status:** Research only. Nothing has been built.

> **How to read the numbers.** GitHub star counts and release tags were pulled live on 2026-12-06 from the public GitHub mirror API at `ungh.cc`. License text was read from each repo's `LICENSE` file on `raw.githubusercontent.com`. Treat star counts as a rough signal of community size, not quality. Where a fact could not be checked against a primary source, the text says so.

---

## 0. TL;DR: the recommended stack

| Layer | Pick | Why (one line) |
|---|---|---|
| Commerce core | **Medusa v2 (2.23.x, MIT)**, with marketplace logic in custom modules. Use **Mercur 2.x (MIT)** as a reference or a starting fork. | Same TypeScript stack front to back, a modular "commerce primitives" design, workflows with compensation (saga-style rollback), and the largest open-source headless commerce community. |
| Web | **Next.js 16.5 App Router** with Cache Components (`"use cache"` and partial prerendering), React 19.2, TypeScript 5.x in strict mode | Static shells with streamed dynamic parts give fast PDP/PLP pages on slow 3G/4G networks in Pakistan. |
| UI | **shadcn/ui (Base UI or Radix base) + Tailwind CSS v4.3**. Do **not** mix in MUI for the storefront. MUI X (DataGrid) is optional, and only for the admin and seller back-office. | One design system, small bundles, and full ownership of component code. |
| Data fetching | Server Components for reads, Server Actions for mutations, **TanStack Query v5** for client-side interactive state (cart drawer, infinite lists) | Use each tool for the job it is best at. |
| Mobile | **Expo (SDK 57+, React Native 0.86, New Architecture) + Expo Router**, in a Turborepo monorepo that shares TypeScript types, API client, Zod schemas, design tokens and business logic | One language and one team. Push notifications and native payment SDK hand-offs work. Over-the-air updates through EAS Update. |
| DB | **PostgreSQL 16/17**. Use **Neon** or **Supabase** in the early stage, then AWS RDS/Aurora in ap-south-1 (Mumbai) or me-central-1 at scale | Medusa requires Postgres. |
| Cache / queues | **Redis** (Upstash early, ElastiCache later) for Medusa's event bus, workflow engine, cache and locking. **BullMQ** for app jobs. | Medusa's production modules are Redis-based. |
| Search | **Meilisearch** (v1.59, MIT core) to launch, with hybrid search (keyword plus multilingual embeddings) for Urdu and Roman Urdu. Graduate to **OpenSearch** if you need custom analyzers or analytics at scale. | Typo-tolerant, fast, cheap. Arabic-script normalization is built in. |
| Images | **Cloudflare Images** or Cloudflare R2 plus Image Transformations. Cloudinary is the premium alternative. | Cheapest egress and a POP in Karachi. |
| Hosting | Web on **Vercel** (or OpenNext on Cloudflare/AWS). Medusa server and worker containers on **AWS ECS Fargate** or Railway/Render early. Cloudflare in front for WAF, bot management and Turnstile. | Keep latency to Pakistan low and egress costs down. |
| Auth | **Better Auth (v1.7, MIT)** with the phone-number OTP plugin and the organization plugin for seller teams. Or reuse Medusa's own auth module for customers. | Self-hosted, no per-MAU fees, and phone-first. |
| OTP | Local aggregator with PTA-registered sender ID (e.g., Eocean, Veevo Tech, or Jazz/Telenor enterprise SMS) as primary, **WhatsApp Business OTP** as a cheap fallback, Twilio Verify as last-resort failover | Delivery rates on Pakistani networks vary. |
| Payments (PK) | **Safepay** or **PayFast (APPS)** as the card/Raast aggregator, direct **JazzCash** and **Easypaisa** wallet APIs, and **COD** through courier partners (PostEx, Trax, Leopards, TCS, M&P) | COD is still about 60% of online buyers' payments. Wallets are about 94% of digital e-commerce transactions. |
| Payments (global) | Stripe only through a non-Pakistani entity (UAE/UK/US/SG) for cross-border buyers. Stripe does not onboard Pakistan-registered merchants. | |
| Payouts | Build an **internal double-entry seller ledger**. Pay out in batches through bank IBFT/Raast bulk disbursement (bank or EMI partner). There is no Stripe Connect equivalent in Pakistan. | |
| Observability | **Sentry** (errors and replays), **OpenTelemetry** to Grafana Cloud (or Datadog), **PostHog** (product analytics, feature flags, A/B testing) | |
| Workflow / async | Medusa Workflows (built in) plus BullMQ. Consider **Inngest** or **Trigger.dev** for long-running jobs such as payouts and reconciliation. | |
| Tooling | pnpm, Turborepo, Biome or ESLint+Prettier, Vitest, Playwright, Zod, Drizzle (for non-Medusa services) | |

**Build vs. buy, in one sentence:** Buy the commerce primitives (Medusa, open source and free). Build the marketplace layer: sellers, sub-orders, commissions, ledger, payouts, COD reconciliation, disputes. That layer is where EFILYM's competitive advantage lives, and none of the off-the-shelf options handles Pakistan's payment and COD realities. Mercur speeds up the first 60% of the work.

---

## 1. Commerce backends

### 1.1 Comparison table (data as of 2026-12-06)

| Platform | Latest release | GitHub stars | License | Language | Native multi-vendor? | Marketplace path |
|---|---|---|---|---|---|---|
| **Medusa** ([repo](https://github.com/medusajs/medusa)) | v2.23.2 (2026-12-03) | 37.7k | MIT, except for Enterprise Edition materials under a separate ENTERPRISE-LICENSE.md | TypeScript / Node | No. Build it with modules. | [Official marketplace recipe](https://docs.medusajs.com/resources/recipes/marketplace) and [vendors example](https://docs.medusajs.com/resources/recipes/marketplace/examples/vendors). [Mercur](https://github.com/mercurjs/mercur) (MIT, 1.9k stars, v2.4.1, 2026-11-04) is a full marketplace built on Medusa v2. |
| **Saleor** ([repo](https://github.com/saleor/saleor)) | 3.23.50 (2026-11-17) | 23.6k | BSD-3-Clause | Python / Django, GraphQL | No | Uses channels and per-vendor warehouses, with a vendor portal and commissions built as "Apps" ([marketplace recipe](https://docs.saleor.io/recipes/marketplace), [solution page](https://saleor.io/solutions/marketplace)). |
| **Vendure** ([repo](https://github.com/vendure-ecommerce/vendure)) | v3.8.2 (2026-11-12) | 8.6k | **GPLv3 or commercial VCL** (dual license) | TypeScript / NestJS, GraphQL | Partial. Channel-per-seller model, and core can split one order into seller orders. | [Multi-vendor guide](https://docs.vendure.io/current/core/how-to/multi-vendor-marketplaces.md) and an example multivendor plugin (a teaching example, not production-ready). |
| **Sylius** ([repo](https://github.com/Sylius/Sylius)) | v2.3.3 (2026-11-18) | 8.6k | MIT | PHP / Symfony | No | Commercial "Marketplace Suite" by Sylius/BitBag. |
| **Bagisto** ([repo](https://github.com/bagisto/bagisto)) | v2.5.1 (2026-11-06) | 28.5k | MIT | PHP / Laravel | Paid extension | Webkul's paid multi-vendor extension. Popular in South Asia. |
| **Spree** ([repo](https://github.com/spree/spree)) | v6.0.7 (2026-11-27) | 15.9k | BSD-3-Clause (core went back to BSD after a brief AGPL period, 4.10 to early 2026; [licensing page](https://spreecommerce.org/spree-commerce-developer-covenant)). `spree_multi_store` is AGPL-3.0. | Ruby on Rails | Enterprise edition | Spree Enterprise includes marketplace features (commercial). |
| **Shopify (Hydrogen / Storefront API)** ([Hydrogen](https://github.com/Shopify/hydrogen)) | Hydrogen packages on a rolling release cycle (e.g., mini-oxygen 4.4.0, 2026-12-01) | 2.2k | Hydrogen is MIT. The platform is SaaS. | Remix / React Router | No. Marketplace apps are bolt-ons. | Shopify Payments is not available in Pakistan, and the model fits poorly with a marketplace that has seller payouts. |
| **commercetools** ([site](https://commercetools.com)) | SaaS, composable | n/a | Proprietary | API-first | Not natively. There are Associates/Business Units for B2B. | Enterprise pricing, typically six figures USD per year. Overkill for a launch. |

Other platforms noted: [EverShop](https://github.com/evershopcommerce/evershop) (10.6k stars, TypeScript), [Shopware](https://github.com/shopware/shopware), [WooCommerce](https://github.com/woocommerce/woocommerce) plus Dokan/WCFM (common in Pakistan, but it does not scale to Daraz-level), [Magento 2](https://github.com/magento/magento2) plus Webkul (heavy).

### 1.2 Multi-vendor depth

- **Medusa v2.** There is no built-in "seller" concept. Medusa's recipe has you create a `marketplace` module with `Vendor` and `VendorAdmin` data models, then use **module links** to connect vendors to products and orders. Workflows split a cart into per-vendor child orders. You also extend the admin and build a vendor dashboard ([recipe](https://docs.medusajs.com/resources/recipes/marketplace)). Because of the module system, this is clean rather than a fork. The full example code is in `medusajs/examples`.
- **Mercur (Rigby).** Built on Medusa v2. Gives you a vendor panel, admin panel, B2C storefront (Next.js), seller onboarding, offers, commissions, **OrderSet** (one checkout grouping several seller orders), split orders, and payouts through Stripe Connect ([repo](https://github.com/mercurjs/mercur), [docs](https://docs.mercurjs.com/developer-guide/overview), [Mercur 2.0 announcement on the Medusa blog](https://medusajs.com/blog/get-started-with-mercur-2-0-on-cloud), [B2C storefront](https://github.com/mercurjs/b2c-marketplace-storefront)). The Stripe Connect payout path **does not work for Pakistan**, so EFILYM will replace the payout and payment providers. The OrderSet / sub-order / commission design is still exactly the right pattern.
- **Vendure.** The cleanest *core* support. Each Channel has one Seller. `OrderSellerStrategy` splits orders into per-seller orders. There is a platform-fee setting. The [docs say](https://docs.vendure.io/current/core/how-to/multi-vendor-marketplaces.md) the example plugin leaves out email verification and real payments. The **GPLv3 license** is a real consideration: a closed-source SaaS deployment is generally fine under GPL (it is not AGPL), but distributing modified code triggers copyleft. Get legal review, or buy the VCL.
- **Saleor.** Strong for multi-channel and multi-warehouse. Marketplace features are something you build as external Apps through webhooks, and a competitor ([Swell](https://www.swell.is/content/saleor-limitations)) argues Saleor "was never designed as a marketplace". That quote is unverified. Python is a second language for a TypeScript team.

### 1.3 Build-vs-buy recommendation

| Option | Time to MVP | Fit with Next.js/TS team | Pakistan fit | Long-term control | Verdict |
|---|---|---|---|---|---|
| Fully custom (Next.js + Postgres + Drizzle) | 6–9 months | High | You build everything | Total | Not worth it. Cart, pricing, promotions, tax and fulfillment are solved problems. |
| **Medusa v2 + custom marketplace module (Mercur as reference)** | **3–4 months** | **High** | **Good. Payment and fulfillment providers are pluggable.** | **High (MIT)** | **Recommended** |
| Fork Mercur wholesale | 2–3 months | High | Need to rip out Stripe Connect | Medium. You follow upstream changes. | Good fallback if speed matters most. |
| Vendure + multivendor plugin | 3–5 months | High | Good | GPL constraints | Strong runner-up |
| Saleor + Apps | 4–6 months | Medium (Python) | OK | High (BSD) | Only with Python talent |
| Bagisto + Webkul marketplace | 1–2 months | Low (PHP) | OK. Webkul has PK gateway add-ons. | Medium | Fast and cheap, but a dead end for a Daraz-scale ambition and an app strategy |
| Shopify / commercetools | 1–2 / 6+ months | Medium | Poor (payments) / Expensive | Low | No |

---

## 2. Frontend

### 2.1 Next.js (v16.5.0, released 2026-12-02; [repo](https://github.com/vercel/next.js), 144k stars, MIT)

- **App Router + React Server Components.** Product listing and product detail pages render on the server with zero client JavaScript for static content. Only interactive islands ship JS: add-to-cart, variant picker, image gallery.
- **Cache Components** (`cacheComponents: true`) is the opt-in caching model introduced in 16.0. It brings `"use cache"`, `cacheLife()` and `cacheTag()`, and it implements **Partial Prerendering (PPR) as the default App Router behavior**. You get a static shell plus dynamic holes inside `<Suspense>` that stream in ([docs](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents), [Vercel Academy](https://vercel.com/academy/nextjs-foundations/cache-components)). InfoQ reports Cache Components are now the recommended default and will become the framework default in Next.js 17 ([InfoQ, Nov 2026](https://infoq.com/news/2026/11/nextjs-16-4-cache-components)). `unstable_cache` is replaced by `"use cache"`.
- **Pattern for EFILYM:**
  - The PDP shell (title, images, description, specs) uses `"use cache"` with `cacheTag('product:'+id)` and `cacheLife('hours')`.
  - Price, stock, delivery ETA for the user's city, and the "seller offers" box stream in dynamically inside `<Suspense>`.
  - When Medusa fires `product.updated` / `inventory.updated`, a webhook calls `revalidateTag()`.
  - The cart, account and checkout pages are fully dynamic.
- **[Vercel Next.js Commerce](https://github.com/vercel/commerce)** (14.3k stars). A reference for RSC commerce patterns: Server Actions for the cart, `revalidateTag` webhooks. It targets Shopify by default, with community providers for other backends. Use it to learn from, not to build on.

### 2.2 UI layer

| Library | Version / stars | License | Notes |
|---|---|---|---|
| [shadcn/ui](https://github.com/shadcn-ui/ui) | 130k stars. CLI v4 (Mar 2026). **Base UI became the default base in Jul 2026**, with Radix still supported and React Aria added as a third option ([changelog](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default)). | MIT | Copy-in components you own. Registry system for a private EFILYM design system. |
| [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | v4.3.5 (2026-11-06), 99k stars | MIT | CSS-first config (`@theme`), Oxide engine. Logical properties (`ms-*`, `pe-*`) and the `rtl:` variant are needed for **Urdu RTL**. |
| [Radix Primitives](https://github.com/radix-ui/primitives) | 19.8k stars | MIT | Accessible primitives, still supported by shadcn. |
| [MUI](https://github.com/mui/material-ui) | v9.6.0 (2026-11-23), 99.5k stars | MIT core. MUI X Pro/Premium is commercial. | Emotion runtime CSS-in-JS conflicts with RSC and Tailwind, and the Material look doesn't fit a marketplace brand. **Recommendation:** no MUI on the storefront. If the founder wants MUI, limit it to **MUI X DataGrid** in the internal ops admin. Otherwise use TanStack Table with shadcn's data-table. |
| [TanStack Query](https://github.com/TanStack/query) | v5, 50.8k stars | MIT | Client cache for the cart, wishlist, infinite scroll and seller-center dashboards. Shared with React Native. |

**RTL / Urdu.** Set `dir="rtl"` per locale. Use `next-intl` for routing (`/ur`, `/en`). Load a Nastaliq web font (Noto Nastaliq Urdu) **only on `/ur` routes**, because it is heavy. Use Tailwind logical utilities throughout.

### 2.3 Storefront starters to study

| Starter | Stars | Note |
|---|---|---|
| [medusajs/nextjs-starter-medusa](https://github.com/medusajs/nextjs-starter-medusa) | 2.8k | Official Next.js 15+/RSC storefront for Medusa v2 |
| [medusajs/b2b-starter-medusa](https://github.com/medusajs/b2b-starter-medusa) | 421 | Companies, quotes, approvals |
| [mercurjs/b2c-marketplace-storefront](https://github.com/mercurjs/b2c-marketplace-storefront) | 200 | Multi-vendor cart UX |
| [mercurjs/vendor-panel](https://github.com/mercurjs/vendor-panel) | 90 | Seller center |
| [saleor/storefront](https://github.com/saleor/storefront) | 1.7k | Next.js App Router + GraphQL codegen |
| [vercel/commerce](https://github.com/vercel/commerce) | 14.3k | RSC reference |
| [yournextstore/yournextstore](https://github.com/yournextstore/yournextstore) | 5.6k | Minimal, fast Next.js commerce |
| [vendure-ecommerce/storefront-remix-starter](https://github.com/vendure-ecommerce/storefront-remix-starter) | 228 | Vendure reference |

---

## 3. Mobile

| Option | Status (Dec 2026) | Pros | Cons |
|---|---|---|---|
| **React Native + Expo** | [Expo](https://github.com/expo/expo) 54k stars. **SDK 55** (Feb 2026, RN 0.83, New Architecture only), **SDK 56** (May 2026, RN 0.85, Expo UI production-ready), **SDK 57** (Jun 2026, RN 0.86) ([changelog](https://expo.dev/changelog/sdk-57)). [React Native](https://github.com/facebook/react-native) v0.88.1, 127k stars. | Same TypeScript as web. Shares packages for the API client, Zod schemas, cart logic, i18n and tokens. EAS Build, Submit and Update (over-the-air). Expo Router gives file-based routing and deep links/universal links that mirror the Next.js URLs. | Some native wallet SDKs (JazzCash/Easypaisa) may need a config plugin, or use their web hosted checkout in an in-app browser. |
| Flutter | [Flutter](https://github.com/flutter/flutter) 182k stars. Stable **3.50** (Nov 2026) per the [docs "what's new" page](https://docs.flutter.dev/release/whats-new). | Excellent performance and pixel-perfect UI. Daraz itself and many South Asian apps use native/Flutter. | Dart is a second language. Zero code sharing with Next.js. A separate team. |
| PWA | n/a | Cheapest. One codebase. Good for Android low-end devices and the Android-heavy Pakistani market. | iOS push is limited (works since 16.4 only for installed PWAs). No Play Store or App Store discovery. Weaker trust. |

**Code-sharing options**
- [Solito](https://github.com/nandorojo/solito) v5 (4.1k stars): shares navigation and screens between Next.js and Expo.
- [Tamagui](https://github.com/tamagui/tamagui) v3.3 (14.3k stars, MIT): a universal UI kit with a compiler.
- [NativeWind](https://github.com/nativewind/nativewind) (8.1k stars): Tailwind classes in React Native, so it reuses Tailwind tokens.

**Recommendation.** Use **Expo + Expo Router + NativeWind** for mobile, and **shadcn/Tailwind** for web. Share **logic, not UI components**: `packages/api-client`, `packages/schemas` (Zod), `packages/core` (pricing display, cart rules, formatters), `packages/i18n`, `packages/tokens`.

Trying to share UI components between web and mobile through Tamagui/Solito tends to compromise web Core Web Vitals and SEO for a storefront. Build a **fast mobile web storefront first** (MVP). Ship native apps in v1, because app installs drive retention and flash-sale push notifications in this market.

Mobile performance libraries: [FlashList](https://github.com/Shopify/flash-list) (7.3k stars), [Reanimated](https://github.com/software-mansion/react-native-reanimated) (11.1k stars), [gorhom bottom-sheet](https://github.com/gorhom/react-native-bottom-sheet) (9.1k stars). Example monorepo: [byCedric/expo-monorepo-example](https://github.com/byCedric/expo-monorepo-example).

---

## 4. Data and infrastructure

### 4.1 Database
- **PostgreSQL** is required by Medusa.
- **[Neon](https://github.com/neondatabase/neon)** (23.5k stars): serverless, branching per pull request, scale-to-zero. Good for development and preview environments.
- **[Supabase](https://github.com/supabase/supabase)** (116k stars): Postgres plus Auth, Storage, Realtime and Edge Functions. Useful if you want Realtime for seller-center order notifications. Don't let its Auth/RLS model compete with Medusa's auth.
- **At scale:** AWS RDS/Aurora Postgres with read replicas. Region choice: **ap-south-1 (Mumbai)** has the lowest latency to Pakistan, but check political and data-residency risk. **me-central-1 (UAE)** or **me-south-1 (Bahrain)** are common choices for Pakistani companies. Pakistan's draft Personal Data Protection Bill and SBP rules for payment data may impose localization requirements. Get legal review.
- **ORM** for non-Medusa services: [Drizzle](https://github.com/drizzle-team/drizzle-orm) (36.6k stars) or [Prisma](https://github.com/prisma/prisma) (47.8k stars). Medusa v2 itself uses MikroORM internally.

### 4.2 Redis, events and queues
- Medusa v2 production setup: the **Redis Event Bus**, **Redis Workflow Engine**, **Redis Cache** and **Redis Locking** modules. Use Upstash early and ElastiCache/Valkey later.
- Use **[BullMQ](https://github.com/taskforcesh/bullmq)** (9.7k stars) for app jobs: image processing, feed imports, emails.
- Use **[Inngest](https://github.com/inngest/inngest)** (6.1k stars) or **[Trigger.dev](https://github.com/triggerdotdev/trigger.dev)** (16.9k stars) for durable, long-running flows: payout batches, COD reconciliation, seller KYC.
- Consider **[Temporal](https://github.com/temporalio/temporal)** (24.9k stars) at scale.
- Use the **transactional outbox pattern** for events that leave Postgres (to search, analytics, notifications).
- At scale, move high-volume events (clickstream) to Kafka/Redpanda or Kinesis.

### 4.3 Search

| Engine | Version / stars | License | Urdu / multilingual | Fit |
|---|---|---|---|---|
| [Meilisearch](https://github.com/meilisearch/meilisearch) | v1.59.0, 60k stars | MIT core plus BUSL-1.1 Enterprise Edition parts | The Charabia tokenizer has a dedicated **Arabic** pipeline (article segmentation and normalization of Alef/Yeh/Taa Marbuta/Tatweel). No Urdu-specific pipeline is documented, but Urdu (Arabic script, space-delimited) "still works". **Hybrid search with a multilingual embedder** is the recommended fix ([language docs](https://www.meilisearch.com/docs/learn/what_is_meilisearch/language)). | **MVP / v1 pick.** Typo tolerance, facets, instant search. |
| [Typesense](https://github.com/typesense/typesense) | v30.2, 27.2k stars | GPL-3.0 | `locale` takes any ISO 639-1 code via ICU, but special tokenization is listed only for ja/zh/ko/th/el/ru/sr/uk/be. Space-delimited Urdu works out of the box. `pre_segmented_query` lets you bring your own tokenizer ([locale guide](https://typesense.org/docs/guide/locale.html)). | Equivalent alternative. Built-in vector and conversational search. |
| [Algolia](https://www.algolia.com) | SaaS | Proprietary | Supports Urdu as a language. Neural search. | Best developer experience, but the cost grows fast with a catalog of millions of SKUs. |
| [OpenSearch](https://github.com/opensearch-project/OpenSearch) | 3.10.1, 14.1k stars | Apache-2.0 | The ICU plugin plus a custom analyzer for Urdu stemming and stopwords. Kibana-class analytics. | **Scale pick** (catalogs over 10M SKUs, LTR ranking, sponsored-product auctions). |
| [Elasticsearch](https://github.com/elastic/elasticsearch) | 79k stars | AGPL / SSPL / ELv2 | Same as OpenSearch | Use Elastic Cloud if you prefer it. |

**Roman Urdu matters as much as Nastaliq.** Pakistani users type "joote", "jootay", "shoes" and "جوتے" for the same thing. Do three things:
1. Maintain a curated **synonym dictionary** (Roman Urdu ↔ Urdu ↔ English).
2. Use **hybrid semantic search** with a multilingual embedding model (e.g., multilingual-e5 / bge-m3).
3. Log queries that return zero results and use them to grow the synonym list.

### 4.4 Image CDN
- **Cloudflare Images** or R2 with Image Transformations: cheap storage, zero egress fees from R2, AVIF/WebP, a Karachi/Lahore POP. **Recommended.**
- **Cloudinary**: the richest transformations, including AI background removal for seller photos, which helps lower-quality seller imagery. Pricier. Good for v1 seller tooling.
- **imgix**: good, but US-centric pricing.
- **Self-hosted [imgproxy](https://github.com/imgproxy/imgproxy)** (11.2k stars) in front of S3/R2 is the cheapest option at scale.
- In Next.js, use `next/image` with a custom loader that points at the CDN, so Vercel's per-image optimization fees don't apply.

### 4.5 Hosting

| Component | Early (MVP) | Scale |
|---|---|---|
| Next.js web | Vercel Pro (fast preview environments) | Vercel Enterprise, or [OpenNext](https://opennext.js.org) on AWS / Cloudflare Workers if cost or region matters |
| Medusa API + worker | Railway / Render / Medusa Cloud | AWS ECS Fargate (separate server and worker mode tasks), autoscaling |
| Postgres | Neon / Supabase | RDS/Aurora with read replicas |
| Edge | Cloudflare (DNS, WAF, Bot Management, Turnstile, R2, Images) | Same |
| Object storage | R2 | R2 / S3 |

**Latency.** Vercel's nearest regions to Pakistan are bom1 (Mumbai) and dxb1 (Dubai). Pin serverless functions to the same region as the DB.

### 4.6 Observability
- **[Sentry](https://github.com/getsentry/sentry)** (45.9k stars): errors, performance and session replay for web and React Native.
- **OpenTelemetry** ([otel-js](https://github.com/open-telemetry/opentelemetry-js)): traces from Next.js, then Medusa, then Postgres, sent to Grafana Cloud (Tempo/Loki/Prometheus) or Datadog. Medusa v2 has built-in OTel instrumentation hooks.
- **[PostHog](https://github.com/PostHog/posthog)** (41.4k stars): product analytics, funnels, feature flags and experiments. Can be self-hosted.
- Real-user Core Web Vitals through [web-vitals](https://github.com/GoogleChrome/web-vitals), plus Vercel Speed Insights.
- Uptime and synthetic checks: Checkly or Better Stack.

---

## 5. Payments

### 5.1 Pakistan landscape (facts)

- **COD is still dominant.** A Gallup & Gilani survey (Dec 2025) found **60%** of recent online shoppers paid by cash on delivery ([Dawn](https://www.dawn.com/news/1962597)). About 20% of Daraz orders are prepaid ([ProPakistani](https://propakistani.pk/2025/09/12/a-decade-of-daraz-pakistan-pioneering-e-commerce-and-shaping-access-trust-and-opportunity/amp/)).
- **Wallets dominate digital payments.** In Q1 FY26, digital wallets and account-based methods were **94%** (235M) of digital e-commerce transactions ([INP-WealthPK](https://www.inp.net.pk/news-detail/inp-wealthpk/e-commerce-payments-reach-250-million-transactions-as-digital-shopping-accelerates-in-pakistan)). Cards were about 5% of e-commerce volume ([Karandaaz](https://www.karandaaz.com.pk/research/publications/digitizing-ecommerce-using-raast)).
- **Raast QR.** SBP circular PSP&OD No. 02 of 2025 required Raast QR / digital acceptance for merchant accounts by 31 Oct 2025 ([SBP](https://www.sbp.org.pk/circulars/pspod-circular-no-02-of-2025)).
- **Stripe** does not onboard Pakistan-registered merchants ([WorldFirst guide](https://www.worldfirst.com/sasia/blog/business-banking-insights/stripe-guide-south-asia/)). One source claims otherwise. Verify directly with Stripe.

### 5.2 Gateways

| Provider | What it gives you | Integration pattern | Links |
|---|---|---|---|
| **Safepay** | Cards, Raast, wallets. Hosted and embedded checkout. Official Node SDK. Sandbox/production key pairs. Webhooks with a signing secret. Shopify apps. | Redirect or embedded (iframe/JS SDK) checkout, then a signed webhook, then capture. **Keeps EFILYM in SAQ-A.** | [Help docs](https://safepay.helpscoutdocs.com/article/50-starting-with-safepay-step-by-step-guide), [Node SDK](https://www.npmjs.com/package/@sfpy/node-sdk) |
| **PayFast (APPS)** | SBP-licensed. Cards (Visa through Cybersource), wallets, bank accounts, **first Raast P2M gateway** (May 2024), payment-links API, **Rah-e-Raast doorstep QR** for delivery (Dec 2025) | Token, then redirect to hosted page, then IPN callback | [Raast P2M](https://profit.pakistantoday.com.pk/2024/05/17/payfast-becomes-the-first-payment-gateway-to-enable-raast-p2m-payments-in-pakistan), [8-year / doorstep QR](https://www.dawn.com/news/1962818) |
| **JazzCash** | Mobile wallet (MWALLET), voucher, card. Hosted checkout and REST "direct" API. Signs requests with a **HMAC-SHA256 secure hash** using the integrity salt. | Direct-API wallet debit: the user approves a USSD/app prompt on their phone, then you poll status or receive an IPN. Official docs come after merchant onboarding. | Community SDK reference: [zfhassaan/jazzcash](https://github.com/zfhassaan/jazzcash) |
| **Easypaisa** | Wallet (MA), OTC, hosted checkout, REST API | Similar to JazzCash: hosted redirect, or direct API with an in-app push for approval | [zfhassaan/easypaisa](https://github.com/zfhassaan/easypaisa), [Paymob guide](https://paymob.readme.io/docs/easypaisa-payments) |
| **Paymob PK** | An aggregator for Easypaisa and JazzCash plus cards, with mobile SDKs | One integration covers several methods | [Paymob PK docs](https://developers.paymob.com/pak/mobile-sdks) |
| **Stripe** | Global cards, Connect | Only through a foreign entity, for cross-border buyers. Stripe Global Payouts can send to Pakistan recipients only when the platform is US/UK/EEA/CA/CH-based. | [stripe.com/global](https://stripe.com/global) |

**Architecture rule.** Implement each one as a **Medusa Payment Module Provider**: `initiatePayment`, `authorizePayment`, `capturePayment`, `refundPayment`, `getWebhookActionAndData`. Then:
- Accept webhooks only after verifying the signature or hash and the source IP.
- Make every webhook handler **idempotent**, keyed on the provider transaction ID.
- Run a **reconciliation job** every 15 minutes that polls the status of anything pending more than 10 minutes. Pakistani wallet callbacks are unreliable.

### 5.3 COD and reconciliation

1. At checkout, run a **COD risk score**: phone OTP verified, prior RTO (return-to-origin) rate, address quality, order value, city, device fingerprint. Use the score to cap COD order value or require a partial prepayment ("COD fee waived if you pay by wallet").
2. A booking with the courier API (PostEx / Trax / Leopards / TCS / M&P / BlueEx) creates a `shipment` with a `cod_amount`. Multi-courier aggregators exist (Courierify, Universal Courier Pakistan on Shopify; TrackKaro on WooCommerce). PostEx markets "upfront" COD settlement ([XStak guide](https://xstak.com/blog/courier-services-for-ecommerce)). These are vendor claims; verify with each courier.
3. Courier status webhooks update shipment state: `delivered`, then `cod_collected`.
4. Ingest the courier's **remittance file or API** (daily/weekly CPR: Cash Payment Receipt). Match by tracking number, then post a `cod_remittance` ledger entry, then clear the receivable. Flag mismatches (short-paid, missing, charged-back RTO fees) for an ops queue.
5. Offer doorstep Raast QR (PayFast Rah-e-Raast) to turn COD into digital payment at delivery.

### 5.4 Escrow and split payouts (no Stripe Connect)

- **Hold funds in the platform's collection account.** Run a **double-entry ledger** (tables `ledger_account`, `ledger_entry`, `ledger_transaction`) with accounts per seller: `seller_pending`, `seller_available`, `seller_reserve`, plus `platform_commission`, `courier_receivable`, `gateway_receivable`, `tax_withholding`.
- **Release rule:** funds move from pending to available after delivery plus the return window (e.g., 7–14 days) plus the COD remittance being received.
- **Deductions per sub-order:** commission by category, payment fee, shipping fee, and **withholding tax**. Pakistan's Income Tax Ordinance requires e-commerce platforms/couriers to withhold tax for online sellers. Confirm current rates with a tax advisor.
- **Payout batch** (weekly or biweekly): IBFT/Raast bulk disbursement through a bank's corporate API (e.g., HBL, Meezan, Bank Alfalah, UBL) or a licensed EMI.
- **Regulation.** SBP's revised EMI regulations list **escrow services for domestic e-commerce** as a permitted EMI activity ([Dawn](https://www.dawn.com/news/1761078)). Partner with a licensed bank or EMI so customer funds are not held in a way that counts as an unlicensed payment business. **Legal review is required** ([SBP list of EMIs](https://www.sbp.org.pk/PS/PDF/List-of-EMIs.pdf)).

---

## 6. Authentication

| Option | Version / stars | License | Phone OTP | Multi-tenant (seller teams) | Cost | Verdict |
|---|---|---|---|---|---|---|
| **[Better Auth](https://github.com/better-auth/better-auth)** | v1.7.29, 31k stars | MIT | [Phone-number plugin](https://better-auth.com/docs/plugins/phone-number): 6-digit OTP, 300 s expiry, 3 attempts by default, bring your own SMS sender | Organization plugin (orgs, members, roles) | Free, self-hosted | **Pick** for the seller center and admin. Can also cover customers. |
| Medusa Auth Module | built in | MIT | Via custom auth provider | Actor types (customer, user, vendor) | Free | Use for customer sessions on the Medusa API. Bridge it with Better Auth, or write a custom phone-OTP auth provider. |
| [Clerk](https://clerk.com) | SaaS | Proprietary | Yes (SMS to PK supported, priced per message) | Organizations | Per-MAU pricing. Gets expensive at marketplace scale. | Fastest to ship, but cost and data residency are concerns. |
| [Auth.js / NextAuth](https://github.com/nextauthjs/next-auth) | 4.24.15 stable. v5 long in beta. 28.4k stars. | ISC | DIY | DIY | Free | Its maintainers joined Better Auth in 2025. Prefer Better Auth. |
| [Supabase Auth](https://supabase.com/docs/guides/auth) | part of Supabase | Apache-2.0 | Phone OTP via Twilio, MessageBird, Vonage, or a custom hook | RLS-based | Bundled | Good only if Supabase is the whole backend. |

**Phone OTP in Pakistan**
- **PTA and each carrier** (Jazz, Zong, Telenor, Ufone) require **sender-ID registration**. Approval takes about 3–5 business days. Some carriers overwrite alphanumeric sender IDs ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta), [Twilio PK guidelines](https://www.twilio.com/en-us/guidelines/pk/sms)).
- Infobip states that **only companies headquartered in Pakistan may send OTP over local connections** ([Infobip LOA](https://support.infobip.com/docs/essentials/mena-registration/pakistan-letter-of-authorization-loa-guidelines)). International routes cost more and deliver less reliably. Twilio had a Jazz delivery incident in April 2026.
- **Recommended setup:** a **local aggregator as primary** (shortlist: Eocean, Veevo Tech, SendPK, or carrier enterprise APIs), **WhatsApp Business authentication templates** as the second channel (high penetration, cheaper), and Twilio Verify or Infobip as failover. Abstract them behind a `sendOtp(channel, phone)` interface with per-carrier routing and delivery-rate monitoring.
- Defend against **SMS pumping** (toll fraud): Turnstile before OTP, per-IP/phone/ASN rate limits, and geo restrictions to +92 for consumer sign-up.

---

## 7. Core marketplace data model

### 7.1 Design principles
1. **Order vs. sub-order.** A customer checkout creates one `order` (the payment unit) with N `seller_order`s (the fulfillment and settlement unit, one per seller). This matches Mercur's OrderSet and Vendure's seller orders.
2. **Product vs. offer.** For v1 (Amazon-style shared catalog) a `product`/`variant` can have **multiple seller `offer`s**, and a buy-box chooses the winner. For the MVP (Daraz-style), each seller owns its listings: one offer per variant.
3. **Money** is stored as integer minor units (paisa) with `currency_code`. The ledger is append-only.
4. **Immutable snapshots.** Order lines copy title, price, commission rate and tax at purchase time.
5. **Soft deletes plus audit log** on all seller-facing entities.

### 7.2 ERD (mermaid)

```mermaid
erDiagram
    USER ||--o{ ADDRESS : has
    USER ||--o| CUSTOMER_PROFILE : is
    USER ||--o{ STORE_MEMBER : "belongs to"
    SELLER ||--|{ STORE : operates
    SELLER ||--o{ SELLER_KYC_DOC : submits
    SELLER ||--o{ SELLER_BANK_ACCOUNT : "paid to"
    STORE ||--o{ STORE_MEMBER : has
    STORE ||--o{ WAREHOUSE : "ships from"
    STORE ||--o{ OFFER : lists

    CATEGORY ||--o{ CATEGORY : parent
    CATEGORY ||--o{ PRODUCT : classifies
    CATEGORY ||--o{ COMMISSION_RULE : "priced by"
    BRAND ||--o{ PRODUCT : makes
    PRODUCT ||--|{ VARIANT : has
    PRODUCT ||--o{ PRODUCT_MEDIA : has
    PRODUCT ||--o{ PRODUCT_ATTRIBUTE_VALUE : has
    VARIANT ||--o{ OFFER : "sold as"
    OFFER ||--|| SKU : "identified by"
    SKU ||--o{ INVENTORY_LEVEL : stocked
    WAREHOUSE ||--o{ INVENTORY_LEVEL : holds
    OFFER ||--o{ PRICE : has
    PRICE_LIST ||--o{ PRICE : contains

    PROMOTION ||--o{ PROMOTION_RULE : has
    PROMOTION ||--o{ VOUCHER_CODE : issues
    STORE ||--o{ PROMOTION : "funds (seller voucher)"

    CART ||--|{ CART_LINE : contains
    CART_LINE }o--|| OFFER : references
    USER ||--o{ CART : owns

    ORDER ||--|{ SELLER_ORDER : "split into"
    USER ||--o{ ORDER : places
    ORDER ||--o{ PAYMENT : "paid by"
    ORDER ||--o{ ORDER_PROMOTION : applies
    SELLER_ORDER }o--|| STORE : "fulfilled by"
    SELLER_ORDER ||--|{ ORDER_LINE : contains
    ORDER_LINE }o--|| OFFER : snapshots
    SELLER_ORDER ||--o{ SHIPMENT : "shipped via"
    SHIPMENT ||--o{ SHIPMENT_EVENT : tracks
    SHIPMENT }o--|| COURIER : uses
    COURIER ||--o{ COD_REMITTANCE : remits
    COD_REMITTANCE ||--o{ COD_REMITTANCE_LINE : itemizes
    COD_REMITTANCE_LINE }o--|| SHIPMENT : settles

    PAYMENT ||--o{ PAYMENT_ATTEMPT : tries
    PAYMENT ||--o{ REFUND : "refunded by"

    SELLER_ORDER ||--o{ COMMISSION : charges
    COMMISSION_RULE ||--o{ COMMISSION : computes
    LEDGER_ACCOUNT ||--o{ LEDGER_ENTRY : posts
    LEDGER_TRANSACTION ||--|{ LEDGER_ENTRY : groups
    SELLER ||--o{ LEDGER_ACCOUNT : owns
    SELLER ||--o{ PAYOUT : receives
    PAYOUT ||--|{ PAYOUT_ITEM : includes
    PAYOUT_ITEM }o--|| SELLER_ORDER : settles
    PAYOUT }o--|| SELLER_BANK_ACCOUNT : "sent to"

    ORDER_LINE ||--o{ REVIEW : reviewed
    USER ||--o{ REVIEW : writes
    REVIEW ||--o{ REVIEW_MEDIA : has
    STORE ||--o{ SELLER_RATING : rated
    PRODUCT ||--o{ QUESTION : asked
    QUESTION ||--o{ ANSWER : answered

    ORDER_LINE ||--o{ RETURN_REQUEST : returned
    RETURN_REQUEST ||--o| DISPUTE : escalates
    DISPUTE ||--o{ DISPUTE_MESSAGE : thread
    RETURN_REQUEST ||--o| REFUND : triggers

    USER {
        uuid id PK
        string phone_e164 UK
        bool phone_verified
        string email
        string locale
        timestamptz created_at
    }
    SELLER {
        uuid id PK
        string legal_name
        string cnic_or_ntn
        enum type "individual|company"
        enum status "pending|active|suspended"
        enum tier
    }
    STORE {
        uuid id PK
        uuid seller_id FK
        string handle UK
        string name
        float rating
        enum status
    }
    PRODUCT {
        uuid id PK
        uuid category_id FK
        uuid brand_id FK
        jsonb title_i18n
        jsonb description_i18n
        enum status "draft|review|live|blocked"
    }
    VARIANT {
        uuid id PK
        uuid product_id FK
        jsonb options
        string gtin
    }
    OFFER {
        uuid id PK
        uuid variant_id FK
        uuid store_id FK
        enum condition
        int handling_days
        bool cod_allowed
        enum status
    }
    SKU {
        uuid id PK
        uuid offer_id FK
        string seller_sku
    }
    INVENTORY_LEVEL {
        uuid sku_id FK
        uuid warehouse_id FK
        int on_hand
        int reserved
    }
    PRICE {
        uuid id PK
        uuid offer_id FK
        bigint amount_minor
        bigint compare_at_minor
        string currency
        timestamptz starts_at
        timestamptz ends_at
    }
    PROMOTION {
        uuid id PK
        enum funded_by "platform|seller|co"
        enum type "pct|fixed|bxgy|free_ship|flash"
        jsonb budget
        timestamptz starts_at
        timestamptz ends_at
    }
    ORDER {
        uuid id PK
        string display_id UK
        uuid user_id FK
        bigint total_minor
        enum payment_method "cod|wallet|card|raast"
        enum status
        jsonb shipping_address
    }
    SELLER_ORDER {
        uuid id PK
        uuid order_id FK
        uuid store_id FK
        bigint subtotal_minor
        bigint shipping_minor
        bigint discount_minor
        enum status "pending|packed|shipped|delivered|cancelled|returned"
    }
    ORDER_LINE {
        uuid id PK
        uuid seller_order_id FK
        uuid offer_id FK
        int qty
        bigint unit_price_minor
        jsonb snapshot
        numeric commission_rate
    }
    SHIPMENT {
        uuid id PK
        uuid seller_order_id FK
        uuid courier_id FK
        string tracking_no UK
        bigint cod_amount_minor
        enum status
    }
    PAYMENT {
        uuid id PK
        uuid order_id FK
        string provider
        string provider_ref UK
        bigint amount_minor
        enum status
    }
    COMMISSION {
        uuid id PK
        uuid seller_order_id FK
        bigint amount_minor
        numeric rate
    }
    LEDGER_ENTRY {
        uuid id PK
        uuid transaction_id FK
        uuid account_id FK
        bigint debit_minor
        bigint credit_minor
    }
    PAYOUT {
        uuid id PK
        uuid seller_id FK
        bigint net_minor
        enum status "scheduled|processing|paid|failed"
        string bank_ref
    }
    RETURN_REQUEST {
        uuid id PK
        uuid order_line_id FK
        enum reason
        enum status
    }
    DISPUTE {
        uuid id PK
        uuid return_request_id FK
        enum status
        enum resolution
    }
```

### 7.3 Key tables not in the diagram
`idempotency_key`, `outbox_event`, `audit_log`, `webhook_inbox` (raw provider payloads), `fraud_signal`, `device_fingerprint`, `notification`, `search_query_log`, `banner/campaign` (CMS), `seller_performance_daily` (cancellation rate, late-dispatch rate, RTO rate for seller scoring), `city/zone` (delivery-zone rates and COD eligibility).

### 7.4 How this maps to Medusa v2
Medusa already provides `product`, `variant`, `inventory`, `stock_location` (warehouse), `pricing`/`price_list`, `promotion`, `cart`, `order`, `payment`, `fulfillment`, `customer` and `auth`. EFILYM adds a **`marketplace` module** (seller, store, store_member, offer, seller_order or order-set, commission_rule, commission), a **`ledger` module**, a **`payout` module**, a **`cod` module** (remittance), a **`reviews` module** and a **`disputes` module**, all connected with **module links**. This is the approach in Medusa's recipe and in Mercur.

---

## 8. Reference architecture

```mermaid
flowchart LR
    subgraph Clients
        W[Next.js 16 Web<br/>RSC + PPR, shadcn/Tailwind]
        M[Expo RN App<br/>iOS / Android]
        SC[Seller Center<br/>Next.js + shadcn]
        OA[Ops Admin<br/>Medusa Admin ext + DataGrid]
    end

    subgraph Edge["Cloudflare Edge"]
        WAF[WAF + Bot Mgmt + Rate Limit]
        TS[Turnstile]
        IMG[Images / R2]
    end

    subgraph App["Application tier (AWS ECS / Vercel)"]
        BFF[Next.js Server<br/>Server Actions / Route Handlers]
        AUTH[Better Auth<br/>phone OTP, orgs]
        MED[Medusa v2 API<br/>Store / Admin / Vendor routes]
        WRK[Medusa Worker<br/>workflows, subscribers, jobs]
        PAYSVC[Payments + Ledger + Payout modules]
        NOTIF[Notification svc<br/>SMS / WhatsApp / Push / Email]
    end

    subgraph Data
        PG[(Postgres<br/>primary + replicas)]
        RD[(Redis<br/>event bus, workflow, cache, locks)]
        SRCH[(Meilisearch → OpenSearch)]
        OBJ[(R2 / S3)]
        DWH[(ClickHouse / BigQuery<br/>analytics)]
    end

    subgraph External
        PGW[Safepay / PayFast<br/>JazzCash / Easypaisa / Stripe]
        CR[Couriers<br/>PostEx, Trax, Leopards, TCS, M&P]
        SMS[SMS aggregator + WhatsApp BSP]
        BANK[Bank / EMI bulk payout API]
        OBS[Sentry / OTel→Grafana / PostHog]
    end

    W & M & SC & OA --> WAF
    WAF --> BFF
    M --> MED
    BFF --> AUTH
    BFF --> MED
    MED --> PG
    MED --> RD
    WRK --> RD
    WRK --> PG
    WRK -- outbox --> SRCH
    WRK --> DWH
    MED --> PAYSVC
    PAYSVC <--> PGW
    WRK <--> CR
    NOTIF --> SMS
    PAYSVC --> BANK
    W --> IMG
    M --> IMG
    IMG --> OBJ
    BFF -.-> OBS
    MED -.-> OBS
    M -.-> OBS
    W -- search --> SRCH
```

### 8.1 Monorepo layout (Turborepo + pnpm)

```
apps/
  web/            Next.js storefront (customer)
  seller/         Next.js seller center
  mobile/         Expo app
  backend/        Medusa v2 (api + worker modes)
packages/
  api-client/     typed Medusa JS SDK wrappers + TanStack Query hooks
  schemas/        Zod schemas (shared validation)
  core/           money, pricing display, cart rules, phone/CNIC validators
  ui/             shadcn registry (web)  |  ui-native/ NativeWind components
  i18n/           en, ur (+ Roman Urdu search synonyms)
  config/         tsconfig, eslint/biome, tailwind preset
```

### 8.2 Phased roadmap

| Phase | Duration | Scope | Infra |
|---|---|---|---|
| **0. Foundations** | 3–4 wks | Monorepo, CI/CD, environments, BMAD PRD and architecture docs, design system (shadcn registry, tokens, RTL), Medusa scaffold, marketplace module skeleton | Vercel + Railway/Render + Neon + Upstash + Cloudflare |
| **1. MVP (closed beta, 50–200 curated sellers)** | 12–16 wks | Mobile-first responsive web (no native apps yet). Phone OTP sign-in. Catalog with seller-owned listings. Meilisearch with Urdu/Roman-Urdu synonyms. Multi-seller cart, then one order with N seller orders. **COD + JazzCash + Easypaisa + one card/Raast aggregator (Safepay or PayFast)**. Two or three courier integrations. Seller center (listings, orders, packing slips, payouts view). Ops admin (seller KYC approval, product moderation). Ledger and manual weekly payouts (CSV to bank). Basic vouchers. Reviews. | Same, plus Sentry and PostHog |
| **2. v1 (public launch)** | +12–16 wks | **Expo iOS/Android apps** (push, deep links, OTA). Flash sales and campaign engine. Seller-funded vouchers. Q&A. Returns and disputes workflow. COD risk scoring. Automated COD remittance reconciliation. Bank-API bulk payouts. Seller performance scoring. Cloudinary background removal for seller images. Hybrid semantic search. Urdu UI. Sponsored-listing MVP. | Migrate backend to AWS ECS, RDS, ElastiCache. Cloudflare Bot Management. OTel to Grafana. |
| **3. Scale (1M+ MAU, 10k+ sellers)** | ongoing | Shared catalog with offers and buy-box. OpenSearch with learning-to-rank. Recommendations. Ads auction. Fulfillment-by-EFILYM (warehouse WMS). BNPL. Loyalty coins. Live/video commerce. Multi-country (Bangladesh, Sri Lanka, Nepal, Gulf diaspora). Split read services. Event streaming (Kafka/Redpanda). Data warehouse (ClickHouse/BigQuery). Fraud ML. | Multi-AZ, read replicas, CDN cache tuning, chaos/load testing (k6) ahead of 11.11-style events |

---

## 9. Open-source repos to study (36)

| # | Repo | Stars | Why study it |
|---|---|---|---|
| 1 | [medusajs/medusa](https://github.com/medusajs/medusa) | 37.7k | Core commerce engine. Modules, workflows, module links. |
| 2 | [mercurjs/mercur](https://github.com/mercurjs/mercur) | 1.9k | Production-grade Medusa marketplace: sellers, OrderSet, commissions, payouts |
| 3 | [mercurjs/b2c-marketplace-storefront](https://github.com/mercurjs/b2c-marketplace-storefront) | 200 | Multi-vendor cart and checkout UX in Next.js |
| 4 | [mercurjs/vendor-panel](https://github.com/mercurjs/vendor-panel) | 90 | Seller-center reference |
| 5 | [medusajs/nextjs-starter-medusa](https://github.com/medusajs/nextjs-starter-medusa) | 2.8k | RSC storefront for Medusa v2 |
| 6 | [medusajs/b2b-starter-medusa](https://github.com/medusajs/b2b-starter-medusa) | 421 | Custom modules and links done right |
| 7 | [saleor/saleor](https://github.com/saleor/saleor) | 23.6k | Channels, warehouses, GraphQL API design, apps/webhooks |
| 8 | [saleor/storefront](https://github.com/saleor/storefront) | 1.7k | Next.js App Router + GraphQL codegen |
| 9 | [vendure-ecommerce/vendure](https://github.com/vendure-ecommerce/vendure) | 8.6k | Seller/channel model, `OrderSellerStrategy`, multivendor example plugin |
| 10 | [spree/spree](https://github.com/spree/spree) | 15.9k | Mature order state machine, promotions engine |
| 11 | [bagisto/bagisto](https://github.com/bagisto/bagisto) | 28.5k | Popular in South Asia. Marketplace extension ecosystem. |
| 12 | [Sylius/Sylius](https://github.com/Sylius/Sylius) | 8.6k | Promotions and pricing domain modeling |
| 13 | [evershopcommerce/evershop](https://github.com/evershopcommerce/evershop) | 10.6k | TypeScript/React modular commerce |
| 14 | [vercel/commerce](https://github.com/vercel/commerce) | 14.3k | Canonical RSC + Server Actions commerce patterns |
| 15 | [yournextstore/yournextstore](https://github.com/yournextstore/yournextstore) | 5.6k | Fast, minimal Next.js store with good Core Web Vitals |
| 16 | [Shopify/hydrogen](https://github.com/Shopify/hydrogen) | 2.2k | Streaming/caching strategies for commerce |
| 17 | [vercel/next.js](https://github.com/vercel/next.js) | 144k | The `examples/` folder, Cache Components |
| 18 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 130k | Component and registry architecture |
| 19 | [shadcn-ui/taxonomy](https://github.com/shadcn-ui/taxonomy) | 19.3k | App Router SaaS structure |
| 20 | [TanStack/query](https://github.com/TanStack/query) | 50.8k | Client cache, optimistic cart updates |
| 21 | [expo/expo](https://github.com/expo/expo) | 54k | Expo Router, EAS, config plugins |
| 22 | [byCedric/expo-monorepo-example](https://github.com/byCedric/expo-monorepo-example) | 996 | Expo inside a pnpm/Turbo monorepo |
| 23 | [nandorojo/solito](https://github.com/nandorojo/solito) | 4.1k | Web/native navigation sharing |
| 24 | [tamagui/tamagui](https://github.com/tamagui/tamagui) | 14.3k | Universal UI compiler (to evaluate) |
| 25 | [Shopify/flash-list](https://github.com/Shopify/flash-list) | 7.3k | Fast product grids on low-end Android |
| 26 | [better-auth/better-auth](https://github.com/better-auth/better-auth) | 31k | Phone OTP and organizations |
| 27 | [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) | 60.1k | Search engine, Charabia tokenizer |
| 28 | [typesense/typesense](https://github.com/typesense/typesense) | 27.2k | Alternative search, InstantSearch adapter |
| 29 | [algolia/instantsearch](https://github.com/algolia/instantsearch) | 4.1k | Search UI widgets (works with Meili/Typesense adapters) |
| 30 | [taskforcesh/bullmq](https://github.com/taskforcesh/bullmq) | 9.7k | Job queues |
| 31 | [triggerdotdev/trigger.dev](https://github.com/triggerdotdev/trigger.dev) | 16.9k | Durable background jobs (payouts, reconciliation) |
| 32 | [inngest/inngest](https://github.com/inngest/inngest) | 6.1k | Event-driven durable functions |
| 33 | [PostHog/posthog](https://github.com/PostHog/posthog) | 41.4k | Analytics, flags, experiments |
| 34 | [getsentry/sentry](https://github.com/getsentry/sentry) | 45.9k | Error and performance monitoring |
| 35 | [payloadcms/payload](https://github.com/payloadcms/payload) | 46.1k | Next.js-native CMS for campaigns, banners, landing pages |
| 36 | [novuhq/novu](https://github.com/novuhq/novu) | 40.5k | Notification orchestration (SMS, WhatsApp, push, in-app) |
| 37 | [resend/react-email](https://github.com/resend/react-email) | 20k | Transactional email templates |
| 38 | [imgproxy/imgproxy](https://github.com/imgproxy/imgproxy) | 11.2k | Self-hosted image transforms at scale |
| 39 | [unopim/unopim](https://github.com/unopim/unopim) | 11.2k | Open-source PIM, for catalog ingestion from big sellers |
| 40 | [drizzle-team/drizzle-orm](https://github.com/drizzle-team/drizzle-orm) | 36.6k | Typed SQL for side services and the ledger |
| 41 | [vercel/turborepo](https://github.com/vercel/turborepo) | 31.4k | Monorepo build caching |
| 42 | [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | 34.3k | Security implementation checklists |
| 43 | [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) / [web-vitals](https://github.com/GoogleChrome/web-vitals) | 31.3k / 8.7k | Performance budgets in CI, RUM |
| 44 | [zfhassaan/jazzcash](https://github.com/zfhassaan/jazzcash) / [zfhassaan/easypaisa](https://github.com/zfhassaan/easypaisa) | small | Reference for PK wallet hash/signing flows (PHP; port to TypeScript) |
| 45 | [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 56.2k | Agentic planning workflow (see §10) |

---

## 10. Engineering practices

### Addy Osmani: performance and web.dev
- **What he contributes.** Core Web Vitals discipline: LCP, INP and CLS budgets. Image optimization (AVIF/WebP, `fetchpriority`, responsive `srcset`). Code-splitting and the "cost of JavaScript". The PRPL pattern. Critical CSS (his [critical](https://github.com/addyosmani/critical) tool has 10.3k stars). Most recently, essays on AI-assisted engineering workflows.
- **Links.**
  - [addyosmani.com](https://addyosmani.com)
  - [web.dev/learn/performance](https://web.dev/learn/performance)
  - [web.dev/articles/vitals](https://web.dev/articles/vitals)
  - Book: *Image Optimization* ([addyosmani.com/books](https://addyosmani.com/books/))
  - [patterns.dev](https://www.patterns.dev) (with Lydia Hallie)
- **How EFILYM applies it.**
  - Performance budget: **LCP < 2.5 s at p75 on a Moto G-class device over 4G**, **INP < 200 ms**, **JS < 170 KB gzipped on PDP**.
  - Lighthouse CI on every pull request.
  - Preload the LCP image with `fetchpriority="high"` and AVIF from the CDN.
  - Keep third-party scripts (chat widgets, marketing pixels) off checkout. This also supports PCI SAQ-A eligibility.

### Matt Pocock: TypeScript
- **What he contributes.** Advanced, idiomatic TypeScript:
  - Strict config: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`
  - Discriminated unions for state machines (order and payment status)
  - Branded types (`type Paisa = number & {__brand:'Paisa'}`, `OrderId`)
  - Zod-at-the-boundary validation
  - `satisfies`
  - Library-grade generics
  - [ts-reset](https://github.com/total-typescript/ts-reset) (8.7k stars)
- **Links.**
  - [totaltypescript.com](https://www.totaltypescript.com) (free *Total TypeScript* book and tutorials)
  - [beginners-typescript-tutorial](https://github.com/total-typescript/beginners-typescript-tutorial)
  - [type-transformations-workshop](https://github.com/total-typescript/type-transformations-workshop)
  - [mattpocock/skills](https://github.com/mattpocock/skills) (very high star count reported via ungh.cc; verify), agent skills for AI coding workflows
- **How EFILYM applies it.**
  - Branded IDs and money types in `packages/core`.
  - Exhaustive `switch` with a `never` check on every status enum.
  - Zod schemas shared across web, mobile and backend.
  - No `any` (enforced by lint).

### BMAD Method: agentic planning
- **What it is.** "Breakthrough Method of Agile AI-Driven Development" ([repo](https://github.com/bmad-code-org/BMAD-METHOD), 56.2k stars, latest **v7.2.0**, released 2026-12-04).
  - It uses specialized agent personas: Analyst, PM, Architect, UX, Scrum Master, Dev, QA.
  - Planning produces a **PRD** and an **Architecture doc**. These are **sharded into self-contained story files** that carry full context to dev agents.
  - Planning depth is scale-adaptive: Quick Flow, the BMad Method track, or the Enterprise track.
  - Install with `npx bmad-method install`.
  - ([docs index](https://docsearch.algolia.com/mcp/docs/repo/bmad-code-org/bmad-method))
- **How EFILYM applies it.**
  1. Use the **Enterprise track**, because payments, PCI and KYC are compliance concerns.
  2. Turn this research pack into the Analyst brief, then produce the PM PRD (MVP scope from §8.2), then the Architect doc (this file).
  3. Shard the work into epics: Seller Onboarding, Catalog, Cart/Checkout, Payments, COD, Ledger/Payouts, Search, Seller Center, Mobile.
  4. Run the Scrum Master and Dev story loop with Claude Code or Cursor, with QA-agent review gates.
  5. Keep the docs in `/docs` in the monorepo as the source of truth.

---

## 11. Security, compliance and fraud

### 11.1 OWASP Top 10:2025 ([owasp.org/Top10/2025](https://owasp.org/Top10/2025/0x00_2025-Introduction/))

| # | Category | EFILYM-specific control |
|---|---|---|
| A01 | Broken Access Control (SSRF now folded in) | **Tenant isolation:** every seller query is scoped by `store_id` from the session, never from the request body. IDOR tests on `/seller/orders/:id`. Consider Postgres RLS for seller tables. Allowlist outbound fetches (image URL imports from sellers are an SSRF vector). |
| A02 | Security Misconfiguration | IaC (Terraform), secrets in a secrets manager, CSP, HSTS, no default admin credentials |
| A03 | Software Supply Chain Failures (new) | Lockfiles, `pnpm audit`/Socket/Snyk, Renovate, SBOM, pinned GitHub Actions, npm provenance |
| A04 | Cryptographic Failures | TLS everywhere. Encrypt CNIC/bank details at the column level (KMS envelope). Never store PANs. |
| A05 | Injection | ORM / parameterized queries. Sanitize seller-authored HTML descriptions (DOMPurify allowlist). |
| A06 | Insecure Design | Threat-model checkout, vouchers (stacking abuse), refunds, payouts |
| A07 | Authentication Failures | OTP attempt limits, device binding, step-up OTP for payout bank-account changes |
| A08 | Software or Data Integrity Failures | Verify webhook signatures (Safepay/PayFast/JazzCash hash). Signed EAS updates. |
| A09 | Security Logging and Alerting Failures | Audit log for admin and seller actions. Alerts on payout-account changes and refund spikes. |
| A10 | Mishandling of Exceptional Conditions (new) | Fail closed on payment status ambiguity. Idempotency keys. Reconciliation jobs. |

### 11.2 PCI DSS v4.0.1: keep EFILYM in SAQ-A scope
- **Rule:** card data never touches EFILYM servers or EFILYM-controlled JavaScript on the payment form. Use **hosted redirect or a PSP-served iframe** (Safepay/PayFast hosted checkout). Do not build a custom card form posting to the PSP API, because that is SAQ A-EP or D.
- **SAQ A r1 (effective 1 Apr 2025)** removed requirements 6.4.3 (payment-page script inventory) and 11.6.1 (tamper detection) from SAQ A. It replaced them with an **eligibility criterion**: the merchant must confirm its site is *"not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s)"* ([PCI SSC blog](https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants), [Akamai](https://www.akamai.com/blog/security/2025/feb/pci-dss-v4-0-1-changes-qualify-saq-a)). In practice, do all of the following:
  - Strict **CSP** with nonces (Next.js middleware).
  - **SRI** on third-party scripts.
  - Minimal third-party tags on checkout pages.
  - A script-monitoring tool (Cloudflare Page Shield, or c/side / Report URI) to show you meet the criterion.
- Card-on-file and saved wallets use **PSP tokenization** only.

### 11.3 Rate limiting and bot protection
- **Cloudflare WAF and Bot Management** at the edge, with rate-limiting rules on `/auth/otp`, `/cart`, `/checkout`, `/search`, and **Turnstile** (free CAPTCHA alternative) on sign-up, OTP request, and voucher redemption.
- App-level limits with [@upstash/ratelimit](https://github.com/upstash/ratelimit) (sliding window per IP, phone, user and device), or [Arcjet](https://github.com/arcjet/arcjet-js).
- **Flash-sale protection.** Use a virtual waiting room (Cloudflare Waiting Room). Cap purchases per user/device/address. Use Redis atomic stock decrements (Lua) for flash SKUs, and never `SELECT ... UPDATE` hot rows in Postgres.

### 11.4 Fraud (marketplace-specific)

| Threat | Control |
|---|---|
| Fake COD orders / high RTO | OTP-verified phone. COD risk score. COD caps for new accounts. Confirmation call or WhatsApp confirmation for high-value COD. Block-list phones/addresses with repeated RTO. |
| Voucher abuse (multi-accounting) | Device fingerprint, one voucher per phone/CNIC/device/address, velocity rules |
| Seller fraud (fake listings, brushing, self-purchase for reviews) | KYC (CNIC/NTN, bank-account name match), product moderation queue, graph analysis of buyer–seller links, reviews only from verified purchases |
| Payout account takeover | Step-up OTP, 48-hour cooling period for bank-account changes, name-match verification |
| Refund/return fraud | Photo evidence, courier proof of pickup, seller dispute window, return-rate flags |
| SMS pumping | Turnstile, +92-only, per-ASN limits, OTP cost alerts |
| Account takeover | Rate-limited OTP, new-device notifications, session revocation |

---

## 12. Final recommended stack (opinionated)

```
Language        TypeScript 5.x everywhere (strict + noUncheckedIndexedAccess), Zod at boundaries
Monorepo        pnpm + Turborepo; Biome (or ESLint+Prettier); Vitest; Playwright; Lighthouse CI
Commerce        Medusa v2 (MIT) + custom modules: marketplace, ledger, payout, cod, reviews, disputes
                (fork/borrow from Mercur 2.x for vendor panel + OrderSet + commissions)
Web             Next.js 16.5 App Router, Cache Components ("use cache", PPR), React 19.2,
                next-intl (en/ur, RTL), shadcn/ui (Base UI) + Tailwind v4.3, TanStack Query v5
Seller center   Next.js + shadcn data-table (TanStack Table); MUI X DataGrid optional for ops only
CMS             Payload CMS (campaigns, banners, landing pages)
Mobile          Expo SDK 57+ (RN 0.86, New Arch), Expo Router, NativeWind, FlashList, EAS Update
Auth            Better Auth (phone OTP + organization plugins) ↔ Medusa auth providers
OTP             Local PK SMS aggregator (PTA-registered sender ID) → WhatsApp OTP → Twilio/Infobip failover
DB              Postgres (Neon → RDS/Aurora), Redis (Upstash → ElastiCache/Valkey)
Search          Meilisearch (hybrid, Urdu/Roman-Urdu synonyms) → OpenSearch at scale
Jobs            Medusa Workflows + BullMQ; Trigger.dev/Inngest for payouts & reconciliation
Media           Cloudflare R2 + Images (Cloudinary for seller-image AI tools)
Edge/Sec        Cloudflare (WAF, Bot Mgmt, Turnstile, Waiting Room, Page Shield)
Hosting         Vercel (web) + AWS ECS Fargate (Medusa api/worker) in Mumbai/UAE region
Payments PK     Safepay or PayFast (cards + Raast, hosted = SAQ-A), JazzCash + Easypaisa direct, COD
Payments Intl   Stripe via foreign entity (later)
Payouts         Internal double-entry ledger + bank/EMI bulk IBFT/Raast disbursement
Logistics       PostEx, Trax, Leopards, TCS, M&P APIs + COD remittance reconciliation
Notifications   Novu → SMS / WhatsApp BSP / Expo Push / React Email via Resend or SES
Observability   Sentry, OpenTelemetry → Grafana Cloud, PostHog, web-vitals RUM
Process         BMAD Method (Enterprise track) for PRD/architecture/story sharding with AI agents
```

**The five decisions that matter most**
1. **Medusa over Vendure/Saleor.** Same language as the founder's stack, MIT license, and the largest ecosystem. Mercur proves the marketplace pattern works on it.
2. **No MUI on the storefront.** shadcn + Tailwind v4 gives one design system, RSC-friendly components and smaller bundles.
3. **Build the money layer yourself.** Ledger, payouts and COD reconciliation are EFILYM's real product and risk surface in Pakistan. Nothing off the shelf does this for JazzCash/Easypaisa/COD.
4. **Web first, native second.** Ship a fast mobile web MVP, then add Expo apps in v1 that reuse the same TypeScript packages.
5. **Hosted payment pages only.** This keeps PCI scope at SAQ-A. Pair it with a strict CSP and script monitoring to meet the new eligibility criterion.

### Open items to validate before committing
- Get Safepay vs. PayFast commercial terms, including settlement time (T+1/T+2) and whether either offers **split settlement or disbursement APIs** for marketplaces. Public docs did not confirm payouts.
- Get JazzCash/Easypaisa merchant onboarding and current official API docs. Public docs are thin, and only community SDKs exist.
- Get a legal opinion on holding seller funds (EMI or bank escrow partner), withholding-tax obligations, and data-localization requirements.
- Get courier API access and COD remittance SLAs from PostEx/Trax/Leopards/TCS.
- Run an Urdu/Roman-Urdu relevance test on Meilisearch vs. Typesense with a real catalog sample.
- Get Stripe availability for the chosen foreign entity, if cross-border is in scope.

---

## Sources (selected)
- Medusa marketplace recipe: https://docs.medusajs.com/resources/recipes/marketplace · Vendors example: https://docs.medusajs.com/resources/recipes/marketplace/examples/vendors
- Mercur: https://github.com/mercurjs/mercur · https://docs.mercurjs.com/developer-guide/overview · https://medusajs.com/blog/get-started-with-mercur-2-0-on-cloud
- Vendure multi-vendor: https://docs.vendure.io/current/core/how-to/multi-vendor-marketplaces.md · License: https://github.com/vendure-ecommerce/vendure/blob/master/LICENSE.md
- Saleor marketplace: https://saleor.io/solutions/marketplace · https://docs.saleor.io/recipes/marketplace
- Spree licensing: https://spreecommerce.org/spree-commerce-developer-covenant
- Next.js Cache Components: https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents · https://infoq.com/news/2026/11/nextjs-16-4-cache-components
- shadcn changelog (Base UI default): https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default · CLI v4: https://ui.shadcn.com/docs/changelog/2026-03-cli-v4
- Expo SDKs: https://expo.dev/changelog/sdk-55 · https://expo.dev/changelog/sdk-56 · https://expo.dev/changelog/sdk-57
- Flutter: https://docs.flutter.dev/release/whats-new
- Meilisearch languages: https://www.meilisearch.com/docs/learn/what_is_meilisearch/language · Typesense locale: https://typesense.org/docs/guide/locale.html
- Better Auth phone number: https://better-auth.com/docs/plugins/phone-number
- Pakistan SMS: https://www.twilio.com/en-us/guidelines/pk/sms · https://www.telerivet.com/blog/pakistan-sms-compliance-pta · https://support.infobip.com/docs/essentials/mena-registration/pakistan-letter-of-authorization-loa-guidelines
- Safepay: https://safepay.helpscoutdocs.com/article/50-starting-with-safepay-step-by-step-guide · https://www.npmjs.com/package/@sfpy/node-sdk
- PayFast/Raast: https://profit.pakistantoday.com.pk/2024/05/17/payfast-becomes-the-first-payment-gateway-to-enable-raast-p2m-payments-in-pakistan · https://www.dawn.com/news/1962818
- JazzCash/Easypaisa community SDKs: https://github.com/zfhassaan/jazzcash · https://github.com/zfhassaan/easypaisa · Paymob: https://paymob.readme.io/docs/easypaisa-payments
- Stripe & Pakistan: https://www.worldfirst.com/sasia/blog/business-banking-insights/stripe-guide-south-asia/
- COD/payments data: https://www.dawn.com/news/1962597 · https://www.karandaaz.com.pk/research/publications/digitizing-ecommerce-using-raast · https://www.inp.net.pk/news-detail/inp-wealthpk/e-commerce-payments-reach-250-million-transactions-as-digital-shopping-accelerates-in-pakistan
- SBP: https://www.sbp.org.pk/circulars/pspod-circular-no-02-of-2025 · EMI escrow: https://www.dawn.com/news/1761078 · EMI list: https://www.sbp.org.pk/PS/PDF/List-of-EMIs.pdf
- Couriers: https://xstak.com/blog/courier-services-for-ecommerce · https://apps.shopify.com/courierify
- OWASP Top 10:2025: https://owasp.org/Top10/2025/0x00_2025-Introduction/
- PCI SAQ A: https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants · https://www.akamai.com/blog/security/2025/feb/pci-dss-v4-0-1-changes-qualify-saq-a
- BMAD: https://github.com/bmad-code-org/BMAD-METHOD
- Addy Osmani / web.dev: https://addyosmani.com · https://web.dev/learn/performance · https://www.patterns.dev
- Matt Pocock: https://www.totaltypescript.com · https://github.com/total-typescript/ts-reset
- Star counts and release tags: live from https://ungh.cc/repos/{owner}/{repo} on 2026-12-06.
