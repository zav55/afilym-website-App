# On (on.com/en-us): design teardown

Captured 2026-12-06 with headless Chromium (Playwright), 1440x900 at DPR 1, plus 390x844 mobile. No blocking: every page returned 200 with no captcha. On first load a "Don't miss a step" email modal appears (it reappears on a delay on listing pages), along with a OneTrust cookie banner. Escape or the round X closes both.
Pages: home `/en-us/`, category `/en-us/shop/womens/shoes`, product `/en-us/products/cloudnova-2-3we3022/womens/biscuit-desert-shoes-3WE30226014`, about `/en-us/explore/about-on`.
Raw data: `data.json`. Values are computed styles unless marked "sampled" (taken from screenshot pixels).

## 1. Visual system

### Typography (three in-house faces)
| Role | Font | Size / line-height | Weight | Tracking | Case |
|---|---|---|---|---|---|
| Page H1 (category, About hero) | **On** (proprietary grotesk; fallbacks Noto Sans JP/KR, system-ui) | 63.25px / 69.57px | 700 | -1.26px (-0.02em) | Sentence case |
| Hero H1 / section H2 ("Shop", "New arrivals", "Stories that move") | On | 49.58px / 54.54px (26px on mobile) | 700 | -0.5px (-0.01em) | Sentence case |
| H2 small ("Related pages") | On | 39.23px / 47.08px | 700 | -0.39px | – |
| H3 / PDP product name | On | 30.8px / 36.96px | 700 | -0.31px | – |
| Large lead paragraph (About) | On | 39.23px / 51px, or 30.8px / 40px | 400 | -0.39px | – |
| Body | On | 16px (hero subline 30.8px) | 400 | normal | – |
| Card name / card subtitle | On | 15.31px / 22.97px | 700 / 400 | – | – |
| Card price | On | 13.39px / 20.09px | 400 | – | – |
| **Utility / meta** (ticker, breadcrumb "SHOP > WOMENS", "128 RESULTS", PDP price "$170.00", badges, accordion titles, size list) | **On Mono** (monospace) | 12–16px | 400–500 | wide | often UPPERCASE |
| Secondary link labels ("SHOP MEN'S") | On Diatype Standard | 14px | 700 | 0.84px | UPPERCASE |

The sizes follow a modular scale of about 1.25 (12.0 → 13.39 → 15.31 → 16 → 24.18 → 30.8 → 39.23 → 49.58 → 63.25), probably fluid `clamp()` values. **Grotesk headlines with tight negative tracking, plus a monospace for data and labels**, is the signature: it reads like an engineering spec sheet.

### Colour
- Nearly monochrome. Text **#000000** (133–292 nodes per page). Secondary grey text **#4d4d4d**, and greys #666666 / #999999 / #e5e5e5.
- Background **#ffffff**. Product-image background is a cool light-grey studio gradient, **#edeef0** at the edges (sampled). Feature imagery on the PDP sits on a warm **#f1ebeb** (sampled).
- Accent: **#995c00** (amber/ochre) is used only for the outlined "BESTSELLER" badge (mono, uppercase, 1px border, ~3px radius). Sale/error red: **#ed0000**.
- Dark block: **#151522** (blue-black) colour-block section on home ("Stories that move" / "Our mission"). In the full-page capture the same block is white, so the background probably changes as you scroll into view.
- Inputs: **rgba(0,0,0,0.05)** fill (~#f2f2f2), 1px rgba(0,0,0,0.05) border, 64px tall, 0 radius. The "Email *" label sits inside the field.
- Colour comes from photography (warm wood-panel holiday sets, green apparel), not from UI chrome.

### Shape, spacing, layout
- **Pill buttons everywhere**: radius **40px**, height **48px**, padding `0 24px`, On 16px/700, no uppercase. Primary is black #000 with white text. On imagery it is white with black text. Secondary is outlined (1px #000, transparent).
- PDP buttons are a little shorter: **40px** tall ("Select a size" outlined with a chevron, "Add to bag" solid black), 445px wide.
- Circular icon buttons: 48x48, radius 50%, white (carousel prev/next, gallery arrows).
- Images and cards: **0 radius**. Only the badge has ~3px.
- Page gutter: **48px** at 1440 (content 1344px). The product grid sits at 56px (1336px).
- **Section rhythm: exactly 81px between home sections** (measured gaps 81/81/81/81/81). Sections have no padding of their own; the gap does the spacing.
- Category grid: CSS grid **3 columns (442.7px each), gap 32px row / 4px column**. Large tiles, three across.
- Transitions: `transform 0.3s cubic-bezier(0.87,0,0.13,1)` (a strong ease-in-out "snap", the most common), `background 0.2–0.3s ease`, `opacity 0.3s ease-out`, `fill 0.5s cubic-bezier(0.25,1,0.5,1)`.

### Header
- **48px announcement ticker** (marquee): On Mono 12px uppercase, "JUST LANDED: FRESH NEW COLORS. • SHOP NOW." repeating. It is a CSS keyframe animation (`_ticker`, ~226s loop) with a **pause button** at the right.
- **90px nav row**, `position:absolute` at top 48: logo left, three centred items **Shop · Sports · Explore** (On 20px/700), then icons at the right: search, bag, an "AI" assistant icon with a tiny "AI" badge, and account.
- **Transparent over the full-bleed hero** with white icons and text on home; black on white on other pages.
- **Not sticky on desktop**: it scrolls away and does not come back on scroll-up (checked).
- **Mobile**: the nav moves to a **fixed bottom tab bar** (search, bag, AI, account, hamburger). Only the logo stays at the top. On the PDP the bottom bar becomes **[Add to bag pill] + [menu]**.

## 2. Structure

### Home (6384px)
1. Ticker and transparent header over the **full-viewport hero** (852px): an editorial photo with a bottom-left 49.6px headline "Last call for gifts", a 30.8px subline, and two white pills "Shop men's" / "Shop women's".
2. **"Shop"**: H2 and 3 tall portrait image tiles (Shoes / Apparel / Accessories), each with a white label in the bottom-left corner.
3. **Sport index**: a large list of links (Running →, Marathon →, Trail running →, Lifestyle →, Hiking and outdoor →, Tennis →, Training and gym →) in ~31px bold, beside one tall image that changes with the hovered row (hover-preview list).
4. **Franchise carousel**: shoe cut-outs on grey (Cloudmonster, Cloud, Cloudtilt, Cloudnova, Cloudrunner, THE ROGER...), name and arrow under each, prev/next arrows and a thin progress bar.
5. **"New arrivals"** product carousel (cards with BESTSELLER badges and heart), same controls.
6. Colour block (#151522 → white): **"Stories that move"** 4 portrait story cards (On's shoe finder, Tenniscore styling, Lane 1, Discover our athletes), then **"Our mission"** with a mixed-size collage carousel ("Inspired by athletes.", "Powered by Swiss engineering.") and a black "Read more →" pill.
7. Footer.

### Navigation ("mega-menu")
Clicking Shop / Sports / Explore opens a **right-hand half-screen drawer** (846px wide, starting x=594, white). The page stays visible on the left under a light blur backdrop. Level 1 is a stack of **large 31px bold links**:
- **Shop**: Women, Men, Kids, Shop all, The Gift Edit by On, On collaborations, Shop Resale, Featured, Last Season, Best for, Shoe Finder. Then small 16px utility links: Order status, On app, Store locator, Refer a friend, Help and support, Become a member.
- **Sports**: Soccer, Running, Road running, Trail running, Marathon, Hiking and outdoor, Tennis, Training and gym.
- **Explore**: OFF Stories, Athletes, Innovation, Meet On.
Each level-1 item drills into level 2 (e.g. Women → Shop all, Shoes, Apparel, Accessories, New arrivals, Best sellers, Last season, Shop Resale, Leggings and tights guide). Sports items open "See the collection" plus apparel / shoes / accessories.

### Category page (Women's shoes, 14255px with infinite load)
Mono breadcrumb "SHOP > WOMENS" → H1 "Women's shoes" (63px) → a row of filter pills: an active "Shoes ×" chip, then tab-style sport filters (All · Running · Training & gym · Tennis · Hiking · Lifestyle; the active one underlined) → a **sticky bar** (88px, white) with an outlined pill "Show filters (2)" on the left and mono "128 RESULTS" on the right → 3-column grid with **editorial tiles inserted into the grid** ("Gift movement", "Top of the list gifts") → "Show more" black pill → "You may be interested in" carousel → SEO paragraph → "Related pages" as outlined pills (Best Shoes For Women, Trendy Women's Shoes...) → footer.

### Product page
- **Gallery**: a horizontal **Swiper carousel of large square images (706x706)**. The second slide peeks at the right edge (a cropped half-image), with ← → arrows and a mono "1/6" counter under it. It is not a grid.
- **Info column** (right, x=963, ~445px wide): mono breadcrumb "SHOP > WOMENS > SHOES" → name "Cloudnova 2" (30.8px/700) with a heart at the far right → amber outlined "BESTSELLER" badge → price "$170.00" in **On Mono 14px** → 3-line description → **Women's / Men's segmented toggle** (pill, the active side outlined) → colour name "Biscuit | Desert" → **colour picker as 48px product-photo thumbnails** (9 colourways, the active one underlined with a black bar) → "Select a size ⌄" outlined pill → "Add to bag" black pill → Klarna "4 payments of $42.50" with a "Check purchase power" link.
- **Size picker**: clicking "Select a size" opens a **floating dropdown panel** titled "US Women's Sizes" with an X, a full-width list of rows (453x56, sizes 5–12 in On Mono, hairline separators, grey hover), and a footer with "📏 Size chart" and "True to size".
- **Accordions** below the gallery (left column): SIZE & FIT (the fit note "True to size." plus an inline size-conversion table US/BR/MX/EU/JP/UK), SHIPPING & RETURNS ("Free shipping on all orders over $50", "Free returns within 90 days"), MATERIALS & TRANSPARENCY. Titles are mono uppercase with a "+" icon and hairline dividers.
- **Spec strip**: 3 columns with line icons (LACING: Standard · HEEL TO TOE DROP: 14mm · WEIGHT: 264.2 g). Each has an "i" tooltip ("What does Heel to toe drop mean?"), a mono label and a bold value, underlined by a 1px rule.
- **Key features** bullet list, then a **3-up feature story** (image on #f1ebeb plus a 30.8px heading: "Better fit", "Innovative materials", "A smooth ride", and a paragraph).
- **"Viewed together"** carousel → a large mission statement paragraph with a "Learn more" link → footer.
- No reviews or ratings are shown on the PDP. On desktop there is no sticky add-to-bag bar. **On mobile there is a fixed bottom "Add to bag" bar**.

### About page ("Dream On.", 8419px)
Inset hero **video** (1344x640, muted, looping, playsinline, with a "Pause video" control) with "Dream On." 63px in white and the mission line → huge **39px lead paragraph** in black ("At On, we believe incredible things happen when humans move...") → "The On story": a horizontal scrolling storyboard of image and text cards (Swiss Alps origin) and a "See the story" pill → "Welcome to the On Lab" with a "More on technology" pill and a large image → "From the Oniverse": a carousel of 4 portrait cards (Right to Run, CleanCloud, On Athletics Club, CloudTec®) → "Innovating the future" (sustainability) → "Created by athletes, for athletes" → "Diversity, equity and inclusion at On" with "Read the report". Each chapter is a heading, a 16–20px paragraph and a small black pill, with a full-width image between chapters.

### Footer
White background. Left: "Stay in the loop, with exclusive offers and product previews." with a grey email field and a Subscribe pill (432px). Middle: round icon links "Help & support", "Chat". Two link columns, **without headings**: (Become a member, Refer a friend, Gift Cards, On stores, Shop locator, Supplier portal, Sitemap) and (About On, Ondesign, Careers, Investors, Press & media, Affiliates, Backstage). Below: country selector "🇺🇸 United States", "© On 2026", a legal row (Terms & conditions, Privacy policy, Accessibility, Imprint, Vulnerability reporting, Do not sell..., Consent Settings, Supply Chains Act, Modern Slavery Act, Community Discounts), and social icons (Facebook, Instagram, LinkedIn, Strava, TikTok, X, YouTube).

## 3. Product card
- Card 443px wide. **Square 1:1 image (395x395 inside a ~443px grey tile)** on the #edeef0 studio gradient, product side view, 0 radius. Heart (save) at the top right.
- **Hover swaps the image to a second angle** (side view → top-down view). Both images are already in the DOM.
- Under the image: a **row of colourway thumbnails** (40px product photos, not dots; the active one underlined with a black bar; the row overflows and scrolls).
- Optional **BESTSELLER** badge (On Mono uppercase, #995c00 text and border) → **name** (15.3px/700) → **"Women – Everyday wear, comfort, lifestyle"** use-case line (15.3px/400) → **price** (13.4px). No quick-add button.

## 4. Motion and tech
- Front-end: **Nuxt 3 (Vue)**. Evidence: `div#__nuxt`, `script#__NUXT_DATA__`, `/_nuxt/*.js` chunks. CSS Modules with hashed class names (`_productCard_fauzw_27`). Content and video come from **Contentful** (videos.ctfassets.net). Not Shopify. No GSAP, Lenis, Lottie or three.js. **Swiper** powers the carousels (`swiper-slide-active`, the `--swiper-theme-color` var).
- Motion is restrained and CSS-driven: ticker keyframes; image skeleton shimmer `_load` (1.2s, infinite) then a `_fadein` (0.4s) when the image loads; header items `_display-fade-in` at 250ms; the drawer menu slides in with a light backdrop blur; the colour block changes on scroll (probable); and the hover preview image in the sport list.
- Video: an autoplay-style muted looping video on About (with a pause control). The home hero was a still image on capture day.
- Extras: an "AI" shopping assistant icon in the header (an OpenAI script host is present), Klarna, OneTrust, Braze/Sailthru email, Segment, Amplitude, Hotjar, many ad pixels.

## 5. 10 things worth borrowing as ideas (not copying)
1. **A monospace "data voice"** for prices, breadcrumbs, result counts, size lists and badges. EFILYM could pair a mono with its display font for fabric specs (GSM, thread count, stitch type) to signal craft precision.
2. **A modular type scale with tight negative tracking** on large sentence-case headlines: calm and premium without shouting.
3. **A consistent pill system**: one 48px / radius-40 button in three variants (solid black, white-on-image, outline). Simple and recognisable.
4. **A fixed 81px section gap** with no ad-hoc padding, which gives a steady vertical rhythm.
5. **Colourway thumbnails instead of colour dots** on cards and the PDP. This suits printed or embroidered textiles, where a flat colour dot cannot show the pattern.
6. **Hover to a second angle** (front → detail or back) on product cards.
7. **A spec strip on the PDP** with icon, mono label, value and an "i" explainer. For EFILYM this could be Fabric · Work (embroidery type) · Pieces (2-pc/3-pc) · Care.
8. **A size dropdown panel with an inline size chart, a fit note ("True to size") and a conversion table** in an accordion. For EFILYM: PK/UK/US sizing or unstitched/stitched measurements.
9. **A sticky mobile bottom bar** (navigation icons on browse pages, Add to bag on the PDP). It is thumb-friendly for a mobile-first Pakistani audience.
10. **Editorial tiles inside the product grid** and a **hover-preview sport/category index** (big text links with an image that changes). For EFILYM: an occasion index (Eid, Mehndi, Office, Everyday).

Also good: the half-screen drawer menu with huge type, chapter-style About page with an inset video, and "Related pages" pills for SEO.

## 6. Things to avoid
- **A non-sticky desktop header**. After scrolling there is no quick way back to navigation or the bag.
- **Proprietary fonts with very large fluid headings** (63px) can overflow with longer Urdu or English product names. Test with real names.
- **Weak use of colour**. The site is almost pure black and white, and the only accent appears on badges. EFILYM's textiles need a warmer frame than a cool grey studio.
- **Delayed re-triggering email modal** on listing pages, plus the cookie banner and AI icon, is a lot of interruption.
- **The PDP gallery is a single carousel** with a cut-off peeking slide. On desktop a 2-column image grid shows fabric detail better.
- **No reviews on the PDP**. Social proof matters for a new brand.
- A ~226-second ticker loop that repeats "SHOP NOW." is visually noisy. If EFILYM uses a ticker, keep it slow and meaningful.

## Screenshots (this folder)
home-desktop.jpg, home-full.jpg, home-mobile.jpg, home-megamenu.jpg, home-megamenu-shop.jpg, home-megamenu-sports.jpg, home-megamenu-explore.jpg, category-desktop.jpg, category-full.jpg, category-grid.jpg, category-card-hover.jpg, product-desktop.jpg, product-full.jpg, product-mobile.jpg, product-scrolled.jpg, product-scrollup-header.jpg, product-size-picker.jpg, product-accordion.jpg, about-desktop.jpg, about-full.jpg.
