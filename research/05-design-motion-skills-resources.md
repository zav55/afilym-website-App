# 05 — Design, Motion & Agent-Skills Resource Library (EFILYM)

> Research only; nothing was built. Compiled 2026-12-06 from web searches and GitHub/README fetches.
> **How sure each entry is:** **V** = I checked the repo or official page directly. **S** = consistent across several search sources but I did not open the repo. **?** = not verified or unclear.
> Star counts on third-party skill directories disagree widely, so I left them out. Always install from the **canonical owner** listed here, because most of these skills have many forks and mirrors with the same name.
> **Security note:** skills are instructions your agent runs. Read each SKILL.md before you install it. Tessl and other scanners flagged "skip permission prompts" lines in a few of them (impeccable, cloudflare security-audit).

---

## 1. The founder's named skills and tools, identified

### 1a. Design-quality / "anti-AI-slop" skills

| Name | Canonical project | Author | What it does | Install in Claude Code | License | Conf. |
|---|---|---|---|---|---|---|
| **impeccable** | https://github.com/pbakaus/impeccable | Paul Bakaus | One design skill built on Anthropic's frontend-design skill, with about 20 slash commands (`audit`, `polish`, `critique`, `shape`, …). Covers typography, spacing, color, motion, interaction, responsive design and a curated anti-pattern list. | `/plugin marketplace add pbakaus/impeccable` or `npx impeccable skills install` | Apache-2.0 | S |
| **taste-skill** | https://github.com/Leonxlnx/taste-skill | Leonxlnx | "Anti-slop" SKILL.md set. The default skill, `design-taste-frontend`, infers a design direction and tunes 3 dials (variance / motion / density). It also has a stricter GSAP-heavy variant and image-mockup skills. | `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` | MIT | S |
| **hallmark** | https://github.com/nutlope/hallmark | Together AI (Hassan / Nutlope) | Design skill that "refuses to look AI-generated". It offers 20 named themes, a 65-gate slop test, and the verbs `audit`, `redesign`, `study <URL/screenshot>`. It also exports tokens.css and logs each run in `.hallmark/log.json`. | `npx skills add nutlope/hallmark -g` (Node 18+) | MIT | V |
| **ui-ux-pro-max** | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (site: https://uupm.cc) | nextlevelbuilder | Searchable design-intelligence database: styles, palettes, font pairings, chart types and UX rules for each tech stack. It runs `scripts/search.py`, so it needs Python. | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill`, or the CLI `ui-ux-pro-max-cli` | MIT | S |
| **web-design-guidelines** (Vercel) | Skill: https://github.com/vercel-labs/agent-skills · Rules: https://github.com/vercel-labs/web-interface-guidelines · Human-readable: https://vercel.com/design/guidelines | Vercel Labs | Audits UI code against Vercel's Web Interface Guidelines for accessibility, forms, focus, motion, copy and performance. It fetches the rules at runtime and outputs `file:line` findings. | `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` | MIT | S |
| **addyosmani frontend skills** | https://github.com/addyosmani/agent-skills (site: https://skills.addy.ie) | Addy Osmani | 24 production-engineering skills. The relevant ones are `frontend-ui-engineering` (components, design systems, state, responsive design, WCAG 2.1 AA) and `performance-optimization`. | `/plugin marketplace add addyosmani/agent-skills` then `/plugin install agent-skills@addy-agent-skills`, or `npx skills add addyosmani/agent-skills --skill frontend-ui-engineering` | MIT | S |
| **material-ui** | Official MUI MCP: https://mui.com/material-ui/getting-started/mcp/ (package `@mui/mcp`, source in https://github.com/mui/mui-x) | MUI | An MCP server, not a skill. It gives the agent MUI docs lookup (free), and code generation if you set `MUI_RECIPES_API_KEY`. | `claude mcp add mui-mcp -- npx -y @mui/mcp@latest` | MIT | S |

> **Recommendation:** you'll probably build EFILYM on **Next.js + Tailwind + shadcn/Radix**. Material UI is a different styling system (Emotion, Material look). Use MUI only if you deliberately choose it, for example for an internal admin. **Don't mix it with shadcn** in the storefront.

### 1b. Motion skills

| Name | Canonical project | Author | What it does | Install | License | Conf. |
|---|---|---|---|---|---|---|
| **emilkowalski skills** (incl. `animate`, `apple-design`, `gestures`) | https://github.com/emilkowalski/skills | Emil Kowalski | 20 skills: `emil-design-eng` (main), `animate`, `animate-expo` (React Native: gestures, sheets, haptics), `review-animations`, `improve-animations`, `find-animation-opportunities`, `remove-animations`, `choreograph`, `animation-performance`, `animation-vocabulary`, `apple-design` (WWDC fluid-motion principles for the web), `gestures` (drag, swipe and sheets with velocity handoff), `pick-ui-library`, `prototype`, `mobile-native`, `break-ui`, `fix-layout-shift`, `learn-taste`, `ask-emil`, `ask-sonner` | `npx skills@latest add emilkowalski/skills` or `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` | MIT | V |
| **GSAP suite** | https://github.com/greensock/gsap-skills | GreenSock (Webflow) | Official skills: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, plugins, React/Vue/Svelte, performance (8 skills) | `/plugin marketplace add greensock/gsap-skills` or `npx -y skills add greensock/gsap-skills --agent claude-code` | MIT | S |
| **motion-\*** (Motion / framer-motion) | **Official:** Motion AI Kit at https://motion.dev/docs/ai-kit (source https://github.com/motiondivision/ai-kit) | Motion (Matt Perry) | Installs a `/motion` skill and connects Motion's hosted MCP. Best practices and docs search are free. Examples search, spring generator, transition editor and "Performance Doctor" need **Motion+** (a one-time purchase). | `npx motion-ai` | MIT (installer and skill) | S |
| ↳ community "motion-react" skills | e.g. `pedronauck/skills --skill motion-react`, `secondsky/claude-skills --skill motion` | various | Unofficial Motion/framer-motion skills | `npx skills add pedronauck/skills --skill motion-react` | varies | ? (unofficial; prefer the AI Kit) |
| **scroll-craft** | https://github.com/nateherkai/scroll-craft | Nate Herk | Builds premium scroll-driven landing pages: interview brief, layered hero, "signature move", scroll engine, and screenshot checks per scroll position including a reduced-motion check | `/plugin marketplace add nateherkai/scroll-craft` then `/plugin install nateherk-design`, run as `/nateherk-design:scroll-craft` | MIT | V |
| **hyperframes** | https://github.com/heygen-com/hyperframes | HeyGen (launched 2026-04-17) | Write videos as HTML and render them to MP4 (captions, TTS, transitions, audio-reactive). Use it for **product promo videos, ads and launch reels**, not for the storefront UI. | `npx skills add heygen-com/hyperframes` (also a Claude plugin), render with `npx hyperframes render x.html --output x.mp4` | Apache-2.0 | S |

### 1c. Codebase understanding, browser and QA tools

| Name | Canonical project | What it does | Install | License | Conf. |
|---|---|---|---|---|---|
| **REA / REA_Skill** | https://github.com/morluto/rea ("Reverse Engineer Anything") | Reverse-engineering MCP and skills for binaries, Electron/JS apps, APKs, firmware and browser targets (70+ MCP tools) | `/plugin marketplace add morluto/rea` then `/plugin install rea@rea` (installing the skill alone gives only instructions; the MCP and engines are needed for the tools) | MIT | S. **I found no repo literally named "REA_Skill"**, so ask the founder for the exact URL. Use it only on software you have rights to analyse (e.g. your own apps), not on competitors' apps. |
| **Understand-Anything** | https://github.com/Lum1104/Understand-Anything | Multi-agent pipeline that builds a codebase knowledge graph (`.understand-anything/knowledge-graph.json`) and a dashboard. Commands: `/understand`, `/understand-dashboard`, `/understand-onboard`, `/understand-explain` | `/plugin marketplace add Lum1104/Understand-Anything` then `/plugin install understand-anything` | check repo | S (mirrors under Egonex-AI, thinhlpg; use Lum1104) |
| **agent-browser** | https://github.com/vercel-labs/agent-browser · docs https://agent-browser.dev | Vercel's Rust/Node browser-automation CLI for agents (snapshot, click, screenshot) | `npm i -g agent-browser && agent-browser install`, then `npx skills add vercel-labs/agent-browser` | Apache-2.0 (verify) | S |
| **chrome-devtools MCP** | https://github.com/ChromeDevTools/chrome-devtools-mcp · docs https://developer.chrome.com/docs/devtools/agents/get-started | Official Google MCP: drives Chrome, performance traces (LCP/INP/CLS), network and console | `claude mcp add chrome-devtools -- npx -y chrome-devtools-mcp@latest`, or the plugin: `/plugin marketplace add ChromeDevTools/chrome-devtools-mcp` then `/plugin install chrome-devtools-mcp@chrome-devtools-plugins` | Apache-2.0 | S |
| **strix** | https://github.com/usestrix/strix · https://strix.ai | Autonomous AI pentest agents in a Docker sandbox. They validate findings with proofs of concept and can run in CI on pull requests. | Install script from strix.ai or `pipx install strix-agent`, then set the LLM env vars. It is a CLI, not a Claude skill. | Apache-2.0 | S. Test only systems you own. |
| **cloudflare security-audit** | https://github.com/cloudflare/security-audit-skill | Turns Claude Code or Codex into a code security auditor. Includes a report JSON schema and validators. | `npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit [--global]` (Node 22.20+) | MIT | S |

### 1d. Workflow and methodology packs

| Name | Canonical project | What it is | Install | License | Conf. |
|---|---|---|---|---|---|
| **ECC stack skills** | https://github.com/affaan-m/everything-claude-code (the skills CLI also uses `affaan-m/ecc`) | "Everything Claude Code": a large pack of agents, skills, rules and hooks (100+ skills, including a `motion-ui` skill). The `configure-ecc` wizard installs subsets at user or project level. | `/plugin marketplace add affaan-m/everything-claude-code` then `/plugin install everything-claude-code@everything-claude-code`, or `npx skills add affaan-m/ecc --skill configure-ecc` | MIT (verify) | S. Install only the parts you need; it is very large. |
| **mattpocock skills** | https://github.com/mattpocock/skills · catalog https://www.aihero.dev/skills-catalog | Matt Pocock's engineering skills (TDD, planning, issue triage, TypeScript). Run `/setup-matt-pocock-skills` once per repo. | `npx skills@latest add mattpocock/skills` (interactive). Sources give different plugin commands, so check the README. | MIT | S |
| **BMAD Method** | https://github.com/bmad-code-org/BMAD-METHOD · docs https://docs.bmad-method.org | Agile "agent team" method (Analyst, PM, Architect, SM, Dev, QA personas) with PRD, architecture and story workflow | `npx bmad-method install` (Node 20+). Alternatives: `npx skills add bmad-code-org/BMAD-METHOD`, or `/plugin marketplace add bmad-code-org/bmad-plugins` | MIT | S |

**Skills ecosystem references:** skills CLI and directory https://skills.sh · Tessl registry with security and quality scans https://tessl.io/registry · Claude Code plugin docs https://docs.claude.com/en/docs/claude-code/plugins

**Suggested EFILYM skill stack (keep it lean):** impeccable **or** hallmark (pick one design "voice"), then Vercel web-design-guidelines (audit), emilkowalski/skills (motion), Motion AI Kit (free tier), chrome-devtools MCP (performance), cloudflare security-audit and strix (security). Add GSAP and scroll-craft only for marketing and landing pages. Use hyperframes only for video content.

---

## 2. Ecommerce design resources

### 2a. Design systems to study

| System | URL | Why study it for EFILYM |
|---|---|---|
| Shopify Polaris | https://polaris.shopify.com · migration: https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react | The best reference for a **seller center / merchant admin**: IA, data tables, empty states, content guidelines. Note: **Polaris React is deprecated**; Polaris Web Components went stable on 2025-10-01. |
| Material Design 3 | https://m3.material.io | Android app patterns, dynamic color, motion tokens, M3 Expressive |
| Apple Human Interface Guidelines | https://developer.apple.com/design/human-interface-guidelines | iOS app conventions, sheets, haptics, RTL |
| Atlassian Design System | https://atlassian.design | Token architecture, rigorous accessibility docs |
| Radix Themes / Primitives | https://www.radix-ui.com/themes · https://www.radix-ui.com/primitives | Accessible primitives under shadcn |
| shadcn/ui | https://ui.shadcn.com · blocks https://ui.shadcn.com/blocks · registry directory https://ui.shadcn.com/docs/directory | The likely base layer for EFILYM's web app |
| Base UI | https://base-ui.com | A Radix alternative (from the MUI / Radix / Floating UI team); used by coss ui |
| IBM Carbon | https://carbondesignsystem.com | Data-dense dashboards, a good model for seller analytics |
| GOV.UK Design System | https://design-system.service.gov.uk | Gold standard for forms, checkout-style flows and error messages |
| Amazon | No public storefront design system. Cloudscape (https://cloudscape.design) is AWS's console system, useful for admin and console patterns only. | |
| Daraz / Alibaba / Flipkart / Noon | No public design systems. Study their live apps via Mobbin for South Asia / MENA marketplace conventions (COD badges, vouchers, flash sales). | |

### 2b. Ecommerce UX research and inspiration galleries

| Resource | URL | Use |
|---|---|---|
| Baymard Institute: Ecommerce UX research and page designs | https://baymard.com/research · https://baymard.com/ecom-design-examples · free articles https://baymard.com/blog | **Top priority.** Evidence-based checkout, PDP, search and filter guidelines; benchmarks (paid tiers exist) |
| Nielsen Norman Group: ecommerce | https://www.nngroup.com/topic/e-commerce/ | Research articles |
| Mobbin | https://mobbin.com | Real app and web screens and flows (Shopee, Temu, Amazon, Zara…). Paid, with a free tier. |
| Page Flows | https://pageflows.com | Recorded user flows (onboarding, checkout) |
| Land-book | https://land-book.com | Landing-page gallery |
| Godly | https://godly.website | High-end, motion-heavy web inspiration |
| Awwwards: ecommerce | https://www.awwwards.com/websites/e-commerce/ | Award-level storefronts (watch performance; many are too heavy for marketplace scale) |
| Dribbble: ecommerce | https://dribbble.com/search/ecommerce-app | Concept visuals (treat them as mood, not UX truth) |
| Refero | https://refero.design | Searchable UI reference library |
| Checkout / ecommerce UI kits on Figma Community | https://www.figma.com/community/search?resource_type=mixed&sort_by=relevance&query=ecommerce%20ui%20kit | Free kits; also search "marketplace app", "multi-vendor", "seller dashboard" |
| Untitled UI (Figma + React) | https://www.untitledui.com | Large professional Figma kit plus React components |
| shadcn/ui Figma kits | https://www.shadcndesign.com · https://shadcn.obra.studio (verify) | Figma kits that match shadcn code |
| Shopify Horizon / Dawn themes (reference storefronts) | https://themes.shopify.com · https://github.com/Shopify/dawn | Open-source, accessible, fast storefront patterns |
| Vercel Next.js Commerce | https://github.com/vercel/commerce · demo https://demo.vercel.store | Reference Next.js ecommerce architecture |

### 2c. Typography (Latin + Urdu/Arabic)

| Font | URL | Notes |
|---|---|---|
| **Noto Nastaliq Urdu** | https://fonts.google.com/noto/specimen/Noto+Nastaliq+Urdu | Proper Nastaliq for Urdu. It is tall: set line-height ≥ 1.8–2.2 and test truncation. Heavy, so subset it and use `font-display: swap`. |
| Noto Naskh Arabic | https://fonts.google.com/noto/specimen/Noto+Naskh+Arabic | More compact Naskh for UI chrome, prices and small text where Nastaliq is too tall |
| Gulzar | https://fonts.google.com/specimen/Gulzar | Display Nastaliq alternative (headlines) |
| Noto Sans Arabic | https://fonts.google.com/noto/specimen/Noto+Sans+Arabic | Sans Arabic-script companion for UI |
| IBM Plex Sans Arabic | https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic | Clean UI sans with Arabic support (Urdu-specific letters need testing) |
| Vazirmatn | https://github.com/rastikerdar/vazirmatn | Popular open Arabic-script UI sans (Persian-first; test Urdu glyphs ٹ ڈ ڑ ں ے) |
| **Inter** | https://rsms.me/inter · https://fonts.google.com/specimen/Inter | Workhorse UI sans, tabular numbers for prices |
| **Geist / Geist Mono** | https://vercel.com/font · https://github.com/vercel/geist-font | Vercel's typeface; ships with `next/font` |
| Plus Jakarta Sans / Manrope / DM Sans | https://fonts.google.com | Friendlier marketplace brand-display options |
| Type-pairing and testing tools | https://fonts.google.com/knowledge · https://www.typewolf.com · https://wakamaifondue.com (inspect font features) | |

**RTL notes:** use CSS logical properties (`margin-inline-start`), `dir="rtl"`, Tailwind `rtl:` variants, and mirror the right icons (arrows yes, play/cart no). Reference: https://rtlstyling.com and https://m3.material.io/foundations/layout/bidirectionality-rtl (verify path).

### 2d. Color and branding guidance for marketplaces

| Resource | URL | Use |
|---|---|---|
| Radix Colors (12-step scales with accessible pairs) | https://www.radix-ui.com/colors | Token scales that fit shadcn |
| Tailwind v4 colors (OKLCH) | https://tailwindcss.com/docs/colors | |
| tweakcn (shadcn theme editor) | https://tweakcn.com | Visual shadcn theme generation |
| Leonardo (Adobe, contrast-based palettes) | https://leonardocolor.io | Generates palettes that meet contrast targets |
| APCA / WCAG contrast checker | https://www.myndex.com/APCA/ · https://webaim.org/resources/contrastchecker/ | |
| Huetone | https://huetone.ardov.me | Perceptual palette builder |
| Material color system | https://m3.material.io/styles/color/system/overview | Semantic roles (primary, error, surface…) |

**Marketplace color principles** (synthesised from Baymard and the systems above): keep **one** strong brand accent and a separate, consistent **action color** for Buy/Add-to-cart. Price, discount and "sale" colors should be semantic tokens, not brand colors. Product photos should dominate, so use neutral surfaces. Reserve red for errors and urgency. Test colors against seller-uploaded imagery. Plan dark mode from day one with semantic tokens.

---

## 3. Motion

### 3a. Learning: Emil Kowalski and others

| Resource | URL | Notes |
|---|---|---|
| Animations on the Web (course) | https://animations.dev | Emil Kowalski's interactive course (launched Jan 2024, 10k+ students). A mirror showed $149/$199; **verify the price on the official site.** |
| Emil's articles | https://emilkowal.ski/ui | Read "Great animations", "You don't need animations", "Building a toast component", "The magic of clip-path" and "Good vs great animations" (verify titles) |
| Emil's agent skill page | https://emilkowal.ski/skill | |
| Sonner (toasts) | https://sonner.emilkowal.ski · https://github.com/emilkowalski/sonner | Already the shadcn toast. Use it for "Added to cart" confirmations. |
| Vaul (drawer) | https://vaul.emilkowal.ski · https://github.com/emilkowalski/vaul | Mobile bottom-sheet drawer (cart, filters). **Check the maintenance status**: the README has said it is unmaintained; shadcn Drawer wraps it. |
| Josh Comeau: Whimsical Animations | https://whimsy.joshwcomeau.com | Course |
| Josh Comeau: springs and easing article | https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/ | |
| Rauno Freiberg: Invisible Details of Interaction Design | https://rauno.me/craft/interaction-design | |
| Easings reference | https://easings.net · https://www.cssportal.com/css-cubic-bezier-generator/ | |

### 3b. Libraries and platform APIs

| Tool | URL | Status / notes |
|---|---|---|
| **Motion** (formerly Framer Motion) | https://motion.dev · https://github.com/motiondivision/motion | Package `motion` (`motion/react`). MIT. Hybrid WAAPI engine; layout animations; `AnimatePresence`. Motion+ is paid (premium examples and components). AI Kit: https://motion.dev/docs/ai-kit |
| **GSAP 3.13+** | https://gsap.com · https://github.com/greensock/GSAP | **Verified: 100% free since 30 Apr 2025, including all former Club plugins** (SplitText, MorphSVG, ScrollSmoother, DrawSVG, Inertia…), funded by Webflow. **License caveat:** the Standard "No Charge" license is **not OSI open-source**. It restricts use in tools that compete with Webflow's visual builders, and Webflow can revoke it. Read https://gsap.com/community/standard-license/ . Announcement: https://webflow.com/blog/gsap-becomes-free · 3.13 notes: https://gsap.com/blog/3-13/ |
| **Lenis** (smooth scroll) | https://lenis.darkroom.engineering · https://github.com/darkroomengineering/lenis | MIT. Use only on marketing and landing pages; avoid on product listings, search and checkout (it hurts native scroll feel and accessibility). |
| **View Transitions API** | MDN https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API · Chrome guide https://developer.chrome.com/docs/web-platform/view-transitions · React `<ViewTransition>` https://react.dev/reference/react/ViewTransition · Next.js https://nextjs.org/docs/app/api-reference/config/next-config-js/viewTransition | Same-document transitions are cross-browser (Chrome, Edge, Safari 18+, Firefox 144+); cross-document MPA transitions are Chromium and Safari. Ideal for **product grid to PDP image morph** (shared `view-transition-name`). Check the current Firefox status on https://caniuse.com/view-transitions |
| CSS scroll-driven animations | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations · https://scroll-driven-animations.style | Free, off-main-thread scroll effects. Check Safari support. |
| **Rive** | https://rive.app · runtime https://github.com/rive-app/rive-react | Interactive state-machine animations (mascot, empty states, onboarding, "order placed" celebration). Small files. Free tier; editor paid for teams. |
| **Lottie** | https://airbnb.io/lottie · LottieFiles https://lottiefiles.com · dotLottie https://dotlottie.io · player https://github.com/LottieFiles/dotlottie-web | After Effects-based vector animations. Use `.lottie` for size. |
| React Native: Reanimated, Gesture Handler, Expo Haptics | https://docs.swmansion.com/react-native-reanimated/ · https://docs.swmansion.com/react-native-gesture-handler/ · https://docs.expo.dev/versions/latest/sdk/haptics/ | For EFILYM mobile apps (pairs with Emil's `animate-expo` skill) |
| AutoAnimate | https://auto-animate.formkit.com | One-line list and cart add/remove animations |
| Number Flow | https://number-flow.barvian.me | Animated price, quantity and cart-count changes |

### 3c. Ecommerce micro-interaction patterns

| Pattern | Guidance | References |
|---|---|---|
| Add-to-cart "fly to cart" | Clone the product thumbnail and animate it along a curve to the cart icon (~400–600 ms, ease-out), then bump the cart badge with Number Flow. Always pair it with a **Sonner toast or mini-cart drawer** so the action is clearly confirmed (Baymard: users miss subtle confirmations). Skip the fly when reduced motion is on. | Motion layout/`layoutId`; GSAP Flip https://gsap.com/docs/v3/Plugins/Flip/ ; Baymard add-to-cart feedback articles https://baymard.com/blog |
| Skeleton loaders | Match the final layout exactly (no CLS). Use a subtle shimmer, or a static skeleton when reduced motion is on. Use Next.js `loading.tsx` / Suspense streaming. | shadcn Skeleton https://ui.shadcn.com/docs/components/skeleton · NN/g https://www.nngroup.com/articles/skeleton-screens/ |
| Optimistic UI | Update the cart and wishlist instantly and roll back on error | React `useOptimistic` https://react.dev/reference/react/useOptimistic |
| Wishlist heart | Scale spring (stiffness ~400) with a particle burst. Keep it under 300 ms. | Emil skills `animate` |
| Image gallery and zoom | Swipe with velocity (Embla https://www.embla-carousel.com), pinch-zoom, shared-element transition to fullscreen | Emil `gestures` skill |
| Bottom sheets (filters, variant picker, cart) | Drag to dismiss with momentum; snap points | Vaul; Emil `apple-design` |
| Haptics | Mobile apps: light impact on add-to-cart, success notification on order placed. Web: `navigator.vibrate()` works only on Android Chrome (not iOS Safari), so treat it as progressive enhancement. | https://docs.expo.dev/versions/latest/sdk/haptics/ · https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate · Apple HIG Playing haptics https://developer.apple.com/design/human-interface-guidelines/playing-haptics |
| Checkout progress | Calm and minimal: no decorative motion. Use instant validation feedback. | Baymard checkout research |
| Flash-sale countdown | Tabular numbers; avoid per-second layout shifts | Number Flow |

### 3d. Performance and accessibility rules

- Animate only `transform`, `opacity`, `filter` and `clip-path`. Avoid animating `width`, `height` and `top`. Ref: https://web.dev/articles/animations-guide
- Keep UI motion short: about 150–300 ms for UI, under 500 ms for spatial moves. Don't animate keyboard-initiated or high-frequency actions (Emil's rule).
- **`prefers-reduced-motion`:** wrap motion in `@media (prefers-reduced-motion: no-preference)`; use Motion's `useReducedMotion` / `<MotionConfig reducedMotion="user">`; GSAP `gsap.matchMedia()`. Refs: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion · https://web.dev/articles/prefers-reduced-motion · WCAG 2.3.3 https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
- Core Web Vitals (INP, CLS, LCP) matter for SEO and conversion: https://web.dev/articles/vitals. Measure with the chrome-devtools MCP and the Vercel Speed Insights / Web Vitals reports.
- Lazy-load heavy motion libraries (GSAP plugins, Rive/Lottie runtimes) only on the routes that use them. Keep product listing and checkout bundles lean, and tree-shake Motion (`m` + `LazyMotion`, https://motion.dev/docs/react-reduce-bundle-size).
- Low-end Android devices and slow networks are likely common for a South Asian marketplace (an assumption, not researched here). Test on throttled CPU (4–6x) and use Emil's `fix-layout-shift` skill.

---

## 4. Component libraries for Next.js + shadcn

| Library | URL | What it gives | License / cost | Fit for EFILYM |
|---|---|---|---|---|
| **shadcn/ui + Blocks** | https://ui.shadcn.com · https://ui.shadcn.com/blocks | Core components, dashboard, sidebar and auth blocks; registry CLI | MIT | **Base layer** |
| shadcn registry directory | https://ui.shadcn.com/docs/directory | Index of community registries installable with `npx shadcn add` | | Discovery |
| **Magic UI** | https://magicui.design · https://github.com/magicuidesign/magicui | 150+ animated components (marquee, number ticker, bento, shimmer button). Built with Motion. | MIT; Pro templates paid | Marketing and landing pages, promo banners |
| **Aceternity UI** | https://ui.aceternity.com | Flashy animated sections (3D cards, spotlight, parallax) | Free components; Pro paid | Campaign pages only; too heavy for core shopping UI |
| **Origin UI → coss ui** | https://coss.com/ui (legacy https://originui.com) | Origin UI evolved into **coss ui** (cal.com's parent company), now built on **Base UI**, with "particles" patterns | MIT | Excellent form inputs, steppers, filters. Note the Base UI vs Radix difference. |
| **Kibo UI** | https://www.kibo-ui.com · https://github.com/shadcnblocks/kibo (acquired by Shadcnblocks, Oct 2025) | Advanced components: Kanban, Gantt, data tables, dropzone, color picker, AI elements | MIT | Seller center (orders Kanban, image dropzone) |
| **Shadcnblocks** | https://www.shadcnblocks.com | 1,000+ marketing and app blocks | Paid (some free) | Fast landing pages |
| **Tremor** | https://tremor.so · https://blocks.tremor.so · https://github.com/tremorlabs/tremor | Charts, KPI cards, 300+ dashboard blocks. **Acquired by Vercel (Jan 2025); all products, including Blocks, now free under MIT.** | MIT | **Seller center analytics** |
| shadcn Charts (Recharts) | https://ui.shadcn.com/charts | Native shadcn chart wrappers | MIT | Lightweight alternative to Tremor |
| TanStack Table | https://tanstack.com/table | Headless data grid (orders, inventory) | MIT | Seller and admin tables |
| Vercel AI Elements | https://ai-sdk.dev/elements | shadcn-based chat and AI UI | MIT | AI shopping assistant |
| 21st.dev | https://21st.dev | Community component marketplace plus "Magic" MCP | Free / paid | Inspiration and discovery |
| Animate UI | https://animate-ui.com | Animated shadcn-style primitives (Motion) | MIT | Polished interactive primitives |
| Cult UI | https://www.cult-ui.com | Animated shadcn components | MIT | Optional |
| React Native: React Native Reusables (shadcn for RN), NativeWind, Tamagui, gluestack | https://rnr-docs.vercel.app (verify) · https://www.nativewind.dev · https://tamagui.dev · https://gluestack.io | Share tokens between the web app and the mobile apps | MIT | If the apps use Expo |

---

## 5. Branding: naming, logo and identity for "EFILYM"

**Observation:** **EFILYM spelled backwards is "MYLIFE".** This could anchor the brand story (e.g. "everything for my life") or the logo (a mirrored or reversed wordmark), but check that it reads well to customers.

### 5a. Process (recommended order)

| Step | Activity | Resources |
|---|---|---|
| 1 | Brand strategy: positioning, audience, personality (3–5 adjectives), voice | Marty Neumeier *The Brand Gap* / *ZAG*; Brand strategy canvas https://www.brandmaster.academy (optional); `brand-voice:generate-guidelines` skill in this environment |
| 2 | Name validation: pronunciation tests in English, Urdu and Arabic script (ای فلم / ایفلم?). Decide the **official Urdu spelling** early and check it for unintended meanings in Urdu, Punjabi, Arabic, Hindi and Turkish. | Native-speaker panels; https://www.wordsafety.com (linguistic screening) |
| 3 | Trademark clearance (**do this before logo spend**) | USPTO search https://tmsearch.uspto.gov · WIPO Global Brand Database https://branddb.wipo.int · EUIPO TMview https://www.tmdn.org/tmview · **IPO Pakistan** https://ipo.gov.pk (verify the search portal) · UAE / KSA registries if expanding to the Gulf. Nice classes **35** (online retail and marketplace services), **9** (apps / software), **42** (SaaS / platform), **39** (delivery). Madrid Protocol via WIPO https://www.wipo.int/madrid |
| 4 | Domains | Check efilym.com, .pk, .ae, .app, .shop, .store and common misspellings (efilim, efillym). Tools: https://instantdomainsearch.com · https://www.namecheap.com · PKNIC for .pk https://pk6.pknic.net.pk (verify) · a GoDaddy / Vercel domain availability MCP is available in this environment |
| 5 | Social handles | https://namechk.com · https://namecheckr.com. Instagram, TikTok, Facebook, X, YouTube, LinkedIn, Threads, WhatsApp Business |
| 6 | App store names | Search the App Store and Google Play for collisions |
| 7 | Company registry | SECP Pakistan name availability https://eservices.secp.gov.pk (verify) |
| 8 | Logo and identity: wordmark plus a monogram ("E" / mirrored mark) that works at 16 px favicon and app-icon sizes, in Latin **and** Urdu lockups, mono and reversed versions | Inspiration: https://www.brandnew.underconsideration.com · https://logopond.com · https://www.logosystem.co · https://www.designsystems.surf (brand books). Tools: Figma, https://www.fontpair.co |
| 9 | Visual identity system: color tokens, type, iconography (Lucide https://lucide.dev, Phosphor https://phosphoricons.com), photography rules for seller images (white or neutral backgrounds), illustration and motion principles | Brand guideline examples: https://brandingstyleguides.com · https://www.brandguidelines.org (verify) |
| 10 | Motion identity: logo animation (Rive or Lottie), sound/haptic signature for "order placed" | Rive, LottieFiles; hyperframes for launch video |
| 11 | Accessibility check of the brand: contrast of the brand accent on white and dark; color-blind simulation | https://www.color-blindness.com/coblis-color-blindness-simulator/ |

### 5b. Brand checklist for EFILYM (to do)

- [ ] Trademark knock-out search (USPTO, WIPO, IPO-PK, EUIPO) for EFILYM and phonetic variants
- [ ] Domain portfolio secured (.com, .pk, plus key typos)
- [ ] Social handles and app-store names reserved
- [ ] Urdu spelling decided and checked by native speakers
- [ ] Linguistic negative-meaning screen
- [ ] Brand strategy one-pager, then logo brief, then 2–3 directions, then test with users
- [ ] Token-based design system (colors, type, radius, motion) shared across web (Tailwind/shadcn) and apps

---

## 6. Unverified or not found

| Item | Status |
|---|---|
| "REA_Skill" | No repo found under that exact name. Closest match is **morluto/rea** (Reverse Engineer Anything). Ask the founder for the exact link. |
| "motion-\*" skills | No single project. The official one is **Motion AI Kit (`npx motion-ai`)**; many community `motion-*` skills exist. |
| "material-ui" skill | There's no official MUI "skill"; the official integration is the **@mui/mcp** MCP server. |
| "ECC stack skills" | Interpreted as **affaan-m/everything-claude-code**. Confirm with the founder. |
| GSAP "free" | Verified free of charge, including all plugins, but under a proprietary no-charge license, not MIT. |
| Animations.dev price | Not confirmed from the official site. |
| Some URLs marked "(verify)" | Path or status was not confirmed in this session. |
