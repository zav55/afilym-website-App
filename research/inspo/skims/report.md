# SKIMS (skims.com): design teardown

Captured 2026-12-06 with headless Chromium (Playwright), 1440x900 at DPR 1, plus 390x844 mobile. No blocking: every page returned 200.
Pages: home `/`, category `/collections/clothing`, product `/products/cotton-jersey-long-sleeve-t-shirt-amethyst`, about `/pages/about`.
Raw data: `data.json`. Values are computed styles unless marked "sampled", which means taken from screenshot pixels.

## 1. Visual system

### Typography
| Role | Font | Size / line-height | Weight | Tracking | Case |
|---|---|---|---|---|---|
| Hero H1 (home banners) | **T-Star** (condensed grotesk, self-hosted) | 48px / 56px (30px on mobile) | 900 | 1.2px (0.025em) | UPPERCASE |
| Category H1 | T-Star | 30px / 36px | 900 | 0.75px | UPPERCASE |
| Section H2 ("GET YOUR GIFTS ON TIME!", "STAY IN THE KNOW") | T-Star | 24px / 30px | 900 | 0.6px | UPPERCASE |
| Footer column heads | T-Star | 16px / 20px | 900 | 0.4px | UPPERCASE |
| Eyebrow / fabric line on cards and PDP ("COTTON JERSEY") | T-Star | 12px / 16px | 700 | 0.3px | UPPERCASE |
| Body, nav, product names, prices | **Inter** | 16px base. Nav 14px/20px at 700. Card name 14px/20px at 700 (0.35px). Price 14px at 400 (PDP price 16px at 500) | 400–700 | normal | none |
| Primary CTA label | T-Star | 16px | 900 | 0.4px | UPPERCASE |
| Mega-menu column labels / links | Inter | 12px / 16px | 700 / 400 | – | none |

Font usage across visible text: Inter about 78%, T-Star about 22%. The rule is simple: the display face is always uppercase and heavy (900), and Inter handles everything functional.

### Colour
- Text, primary: **#2d2a26**, a warm near-black used instead of #000 (169 of ~200 text nodes on the category page).
- Accent text: **#986b58** (terracotta/clay) for "New Color" / "New" / "Best Seller" labels.
- Muted / disabled: **#787572** (the CTA label before a size is chosen).
- Page background **#ffffff**. Product-shot background **#efefef** (sampled). Search pill **#f7f7f5** (sampled). Inputs use translucent fills (`oklab(... / 0.04)`).
- Info band: **#eee6da** (warm sand). Promo band: **#6b1228** (deep burgundy, sampled) with white text.
- Logo: pale blue-grey wordmark, about **#c5cfd7** (sampled).
- Dark UI fills (submit circle, floating pill, back-to-top): #2d2a26. Swatches use real product colours (#715d5e, #f8d3e9, #a64c52, #c6cbcc, #352a2a ...).

### Shape, spacing, layout
- Radius: almost everything is square. Primary CTA **2px**, size chips 0px, cards/images 0px. Fully rounded (9999px) only for the search pill, newsletter input, colour swatches, the round submit arrow and the wishlist/quick-add capsule.
- Primary button: **52px tall**, padding `16px 16px 14px`, 1px border, full info-column width (624px). Before a size is chosen it reads "SELECT A SIZE" in #787572 on white with a #787572 border.
- Secondary "Select Size" dropdown (Complete-the-look cards): 36px, padding `8px 32px 8px 12px`, radius 2px, 1px #2d2a26 border, Inter 12px.
- Size chips **56x32px**, 4px gap, outlined.
- Gutter 24px at 1440 (content 1392px). Max-widths: 1600px outer, 1440px, 768px for centred text.
- Home sections are **edge-to-edge with 0 vertical padding**, separated by thin 15–20px white spacer rows. Editorial blocks (brand statement, footer newsletter) use about 80–100px of internal padding.
- Product grid: CSS grid **4 x 345px**, gap **24px row / 4px column**, so images nearly touch (a "contact sheet" look).

### Header
- Two rows. (1) A **48px announcement row**: logo at the left, a centred rotating message ("Free Shipping on Domestic Orders $75+" / "Join SKIMS Rewards for Free Returns" / "Sign Up for Email & SMS"), and a pause button and USD currency selector at the right. (2) A **~65px nav row** with 11 text links (Inter 14px/700), a 326x48 search pill (radius 9999), and wishlist, account and bag icons.
- Total height: **113px desktop, 154px mobile** (search gets its own row on mobile). `header` is `sticky top-0 z-50`.
- On the **home page the nav row is transparent over the hero** with white text. Other pages, and the open mega-menu, use solid white with #2d2a26 text and a hairline border.

## 2. Structure

### Home (4355px tall)
1. Full-bleed hero image (624px). Bottom-left T-Star 48px "THE SKIMS HOLIDAY SHOP", Inter 18px subline, and an **underlined text link "Shop Now"** (no button).
2. 4-up image tiles (~342x481) with small uppercase labels underneath (GIFTS FOR HER / HIM / MATCHING FAMILY PJS / SEXY GIFTS).
3. Sand info band "GET YOUR GIFTS ON TIME!": 3 columns, each an icon, a bold title and cutoff dates (Standard / Express / Priority).
4. Full-bleed "NEW ARRIVALS" hero (628px), same pattern as 1.
5. Two smaller overlay cards (MATCHING SETS, JACKETS) in a carousel.
6. NikeSKIMS triptych: 3 images side by side (675px) with headline overlay.
7. Burgundy promo band (360px): centred "NEW MARKDOWNS UP TO 50% OFF" and a link.
8. Brand statement (304px): centred T-Star uppercase, 3 lines.
9. Footer.

### Navigation and mega-menu
Top nav: New · Holiday Shop · NikeSKIMS (logo lock-up) · Best Sellers · Clothing · Bras · Underwear · Shapewear · Mens · Accessories · Kids · Sale.
Hover opens a full-width white panel (~360px) under the header:
- Column 1: 2–3 large bold links (14px/700: "All New Arrivals", "Mens New Arrivals", "Back In Stock").
- Columns 2–3: a small bold label ("Trending", "Color Spotlight", "Collections", "Shop by Category") over 12px link lists.
- Column 4: one editorial image (176x222) with a bold title and a 2-line blurb.
Bras and Shapewear menus also hold guides ("Bra Guide", "Bra Size Calculator", "Shapewear Guide") and attribute filters (support level Light / Mid / Strong / Extra Strong).

### Category page
H1 (T-Star 30px) and a one-line description → **horizontal sub-category rail** of image tiles (160x200 product cut-outs on grey, bold 14px label) → breadcrumb (12px) → sticky **Filter (left, "+") / Sort (right)** bar with hairlines → 4-column grid → floating "0 OF 3 PRODUCTS TO COMPARE" tray (compare feature) and a square dark back-to-top button.

### Product page
- **50/50 split.** Left: a single-image **carousel** (720x787, ratio ~0.915) with arrows on the image, zoom (top-left), wishlist (top-right), a "MODEL SIZING" chip (bottom-left; on mobile a line under the image: "Bruna is 5'11" (180cm), a size 4, wearing SKIMS S"), and a **segmented progress bar** under the image.
- Right column (624px, x=768): "New Color" (accent 12px) → eyebrow "COTTON JERSEY" (T-Star 12px) → H1 name (Inter ~26px bold, sentence case) → price $58 (Inter 16px/500) → colour groups **"Limited Edition: Amethyst"** and **"Classic Shades"** (rows of 32px round swatches; the selected one ringed, a red dot for limited) → "Size" plus a right-aligned underlined "Size Guide" link → 9 chips XXS–4X → full-width CTA → Klarna/Afterpay lines → "Returns are free for SKIMS rewards members" app plug.
- **Tabs, not accordions**: Details · Fit & Fabric · Shipping & Returns (Inter 16px, padding 16x48, active tab bold with an underline).
- **Sticky bottom bar** (fixed, 101px, full width) after scroll: thumbnail, eyebrow, name, colour, price, "SELECT A SIZE".
- Recommendation carousels: **COMPLETE THE LOOK** (cards with their own size dropdown and ADD TO CART, "1 / 2" pager, black tag badges "Styled With" / "New Color") → SIMILAR STYLES → MORE IN THIS COLOR → EXPLORE COLLECTION → WE THINK YOU'D LIKE → breadcrumb → footer.
- Reviews: no visible stars or review section, although an Okendo script is loaded.

### About page
Short (1626px): a 2-column block with a T-Star 48px/56px uppercase manifesto (6 lines) and a 16px/24px paragraph on the left, one 740x494 image on the right, then the footer.

### Footer
White, centred 3 columns: **HELP** (Return Center, Order & Return Tracking, Size Guides, Ordering, Shipping, FAQs, Contact Us, Live Chat) | **STAY IN THE KNOW** (pill email input with a round dark arrow button, SMS opt-in "Text SKIMS to 68805", legal microcopy) | **MORE** (About, SKIMS Rewards, E-Gift Card, Store Locator, Environmental and Social Partnerships, Careers, Blog). Then social icons (IG, FB, YouTube, X, TikTok), a hairline, and a legal row (Sitemap, CA Transparency Act, Accessibility, Privacy, Terms, Do Not Sell...).

## 3. Product card
- Image **345x498 (ratio 0.692, about 2:3)**, 0 radius, grey studio background, on-model first.
- Hover: **arrow buttons appear on the image** (an in-card carousel that lazy-loads the next shot). Segmented dashes along the image bottom show the position. It is not a crossfade swap.
- Bottom-right of the image: a translucent white vertical capsule with a **wishlist heart** and a **quick-add (bag+) icon**.
- Below: a row of **24px round swatches** (up to ~10, the selected one ringed) → badge ("New Color" / "New" / "Best Seller", 12px/700, #986b58) → fabric eyebrow (T-Star 12px caps) → name (Inter 14px/700) → price (Inter 14px). Sale: struck-through grey with the new price in red.

## 4. Motion and tech
- **Shopify** backend (`window.Shopify`, cdn.shopify.com) with a **custom React + Tailwind headless front-end** (Tailwind utilities, `data-discover` attributes typical of React Router/Remix). Not Next.js.
- **Swiper** for carousels. No GSAP, Lenis, Lottie, Framer Motion, three.js or AOS. No video on home on capture day. No marquee: the announcement bar rotates messages and has a pause control.
- Transitions are Tailwind defaults: colour/background/border at 150–200ms `cubic-bezier(0.4,0,0.2,1)`, opacity at 300ms. No scroll-triggered reveals. The site feels static and fast.
- Third parties: Global-e, Klarna, Afterpay, Attentive (SMS modal + floating "Be the first to know" pill), OneTrust, Dynamic Yield, Algolia, Klaviyo/Braze, Okendo, Sierra (AI chat), many ad pixels (40+ script hosts).
- First visit: a centred email modal (image left, form right: "NEVER MISS A DROP", Women/Men/Both radios, dark "GET ON THE LIST" and outlined "NO THANKS") plus a bottom cookie banner. Esc closes the modal.

## 5. 10 things worth borrowing as ideas (not copying)
1. A **two-typeface rule**: a heavy condensed display face only in uppercase for headlines and eyebrows, and a neutral grotesk for everything functional.
2. A **warm near-black** for text and dark fills instead of pure black. It reads softer and more "fabric".
3. A **fabric line as an eyebrow** above the product name (e.g. LAWN / KHADDAR / COTTON NET), which teaches the material system on every card.
4. **Colour groups on the PDP** (limited or seasonal versus core shades).
5. A **model-sizing chip** on the main image (height and size worn).
6. A **sticky bottom add-to-bag bar** with thumbnail, name, chosen colour and price.
7. A **CTA that says what is missing** ("SELECT A SIZE") until the choice is valid.
8. A **sub-category image rail** at the top of listing pages for quick mobile browsing.
9. A **delivery-cutoff info band** at seasonal peaks (EFILYM: Eid and wedding-season dispatch dates).
10. A **"Complete the look" carousel with inline size select and add buttons**, so an outfit can be built without leaving the PDP.

Also useful: a mega-menu with one editorial tile, segmented image-progress dashes on cards, and tabs for Details / Fit & Fabric / Shipping.

## 6. Things to avoid
- Pop-up stacking (email modal, cookie banner, floating SMS pill, chat) on first visit.
- A low-contrast logo (#c5cfd7 on white) and a grey CTA label (#787572): weak accessibility.
- An underlined "Shop Now" text link as the only hero CTA; it gets lost on busy photography.
- Five stacked recommendation carousels on the PDP: repetitive and very long.
- A 4px column gap: too tight for patterned or embroidered fabrics. Give cards more air.
- A thin About page that wastes the brand story.
- A heavy third-party script load. Stay lean for Pakistani mobile networks.

## Screenshots (this folder)
home-desktop.jpg, home-full.jpg, home-mobile.jpg, home-megamenu.jpg, category-desktop.jpg, category-full.jpg (the grid is partly blank because of lazy-load and the sticky compare tray; see category-grid.jpg), category-grid.jpg, category-card-hover.jpg, product-desktop.jpg, product-full.jpg, product-scrolled.jpg (sticky bar), product-mobile.jpg, about-desktop.jpg, about-full.jpg.
