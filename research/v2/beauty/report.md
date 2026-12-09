# EFILYM Beauty research: Skincare + Perfume (slug: beauty)

Captured 2026-12-09. Playwright Chromium, 1440x900 desktop and 390x844 mobile, JPEG q70, capped at 6000px.

**Sites used**
- Skincare: Glossier, Drunk Elephant, CeraVe. **Aesop and La Roche-Posay were blocked**: Cloudflare returned "Just a moment..." with HTTP 403, and a second try with a Firefox/Mac user agent was also blocked. I used Drunk Elephant and CeraVe instead.
- Perfume: Le Labo, Byredo, Diptyque. diptyqueparis.com/en-us returned 404, so the Diptyque pages are from the fr-fr store.
- `shots/`: home + listing at desktop and mobile, plus a product page at desktop, for all 6 sites (30 files). Pop-ups were dismissed. On the Drunk Elephant home shot, the hover mega-menu stayed open over part of the hero.
- `refs/`: 13 skincare + 13 perfume, longest side up to 1600px. Le Labo product (600px) and Diptyque (900px wide) are the largest sizes their CDNs serve.

---

## 1. Skincare: how each brand photographs

**Glossier** (glossier.com)
- Product: one item, centred and small, on a flat pale grey `#F4F4F4` to `#EFEFEF` seamless. Soft overhead light with only a faint contact shadow, shot straight on at eye level, 4:5 crop.
- Skin: very tight macro crops (eye to jaw) of real skin on deep brown, olive and freckled faces. Daylight from the side, pores and peach fuzz left visible, almost no retouching. Cream is shown as a fresh swipe on the cheek or forearm.
- Campaign: warm direct flash or mixed light in real homes (fireplace, wood floor). Pink `#F3C6CF` and ribbon red `#9E1B2B` props, tissue paper, a slightly 2000s snapshot feel.
- Product shots are clinical and calm. Campaign shots are messy, candid and lived-in, with a playful hand-held pose (an open palm full of minis).

**Drunk Elephant** (drunkelephant.com)
- Product: renders and photos on white `#FFFFFF` or tinted pastels (mint `#E6F7F5`, lilac). Even strobe light with crisp highlights on glossy lids.
- Campaign/PLP tiles: saturated colour-block sets (lime `#C8EE5E`, aqua `#5FD3C6`, candy pink `#F6A4B8`, sky `#8CCBF0`). Hard direct sun or bare strobe with sharp graphic shadows, low angles, jars stacked on plinths.
- Texture: large macros of white cream folds and of golden oil pools with droppers, backlit on ivory `#F1ECE3`. Also wet ingredient macros (soybeans, peptide "beads").
- Models: dewy, glowing close-ups (oil drop running down the cheek) that are clean, glossy and polished, with moderate retouching. Hands are manicured in neutral or nude polish and hold the jar against white.

**CeraVe** (cerave.com)
- Product: cut-out packshots on pure white `#FFFFFF`, perfectly flat light, no shadow, front view. The listing reads like a pharmacy shelf.
- Texture: an isolated white cream smear on white, shot from above with soft shadow in the folds. This is the single most re-usable "swatch" visual.
- Campaign: heavily composited CGI-like scenes (desert sand, dramatic sky) and clinical beauty portraits with a pink serum dot on the cheek. Retouching is high and the skin is smooth.
- Brand blue `#0D6FB8` panels and colour-coded category bars do most of the work. The photography itself is functional, not moody.

## 2. Perfume: how each brand photographs

**Byredo** (byredo.com)
- Product: bottle small and centred on a warm-white sweep `#F6F5F2`. Huge soft top light with a faint shadow under the base, straight-on, square crop. No props.
- Detail: extreme top-down macros of cap and glass, with liquid colour (straw, amber, rose) filling the frame and the label cropped off the edge.
- Campaign (Holiday 26): real outdoor or set builds lit with hard on-camera flash. Bottles sit in bare branches against a lilac-peach dusk sky, on raw pine blocks against a brick-red wall `#8B2A22`, or in a vintage wooden cabinet under tungsten light. Saturated film colour with grain.
- Very strong split: sterile gallery packshots against surreal, colourful, flash-lit campaigns.

**Le Labo** (lelabofragrances.com)
- Product: low-key, bottle centred on a slate grey gradient `#5C605D` to `#3D403E`. One large soft source from the side, slight vignette, 1:1. Glass looks heavy and real.
- Collection banners: knolled flat-lays on matte black `#111111`. Raw ingredients (wood, roots, dried flowers, citrus, stones) sit in tidy grids around the bottle and a kraft box, shot from directly above with soft top-left light.
- Lifestyle: dark wood lab and shop interiors with tungsten-warm practicals. Hands pour, weigh and dispense, faces are cropped out, and the crew wears aprons and denim. Desaturated, gritty, with grain.
- Product and campaign share one palette (grey, black, kraft, dark wood), which makes this the most consistent brand of the six.

**Diptyque** (diptyqueparis.com)
- Product: cut-outs on very light grey `#F5F5F5`, front view, crisp, with a 3:4 portrait crop.
- Botanical still life: bottle with fresh petals, citrus peel, leaves and rough stone or shell on off-white paper `#F1EEE8`. Soft diffuse daylight from above and an airy, illustrated, editorial feel.
- Immersive scents: candle or bottle buried in a full frame of fig leaves, blueberries or split logs. Dark and lush, side-lit, and very tactile.
- Holiday campaign: night navy `#1B2A44` with gold stars, warm candle glow and wooden toys. Theatrical set builds with high detail and medium retouching.

---

## 3. Image links table (all tested with curl: HTTP 200)

| # | What it shows | Style category | Image URL | Page |
|---|---|---|---|---|
| 1 | clean product: pale-grey seamless, cleanser bottle | clinicwhite (refs/skincare-clinicwhite-01.jpg) | https://glossier-prod.imgix.net/files/glossier-skincare-mjc177ml-carousel-1.png?auto=compress,format&cs=srgb&w=1600 | https://www.glossier.com/collections/skincare |
| 2 | texture: white cream smear on white | clinicwhite (refs/skincare-clinicwhite-02.jpg) | https://www.cerave.com/-/media/project/loreal/brand-sites/cerave/americas/us/product_dec2020/moisturizing-cream/700x700c/moisturizingcream700x700_01.jpg?rev=42559cbd1aab45afa814ecbb8bfc254c | https://www.cerave.com/skincare/moisturizers/moisturizing-cream |
| 3 | clean product: jar on pure white | clinicwhite (refs/skincare-clinicwhite-03.jpg) | https://www.cerave.com/-/media/project/loreal/brand-sites/cerave/americas/us/skincare/moisturizers/moisturizing-cream/moisturizing-cream-12oz-front.jpg | https://www.cerave.com/skincare/moisturizers/moisturizing-cream |
| 4 | texture: cream swatch on deep-brown skin | skinclose (refs/skincare-skinclose-01.jpg) | https://glossier-prod.imgix.net/files/glossier-1120-after-baume-carousel-02.png?auto=compress,format&cs=srgb&w=1600 | https://www.glossier.com/collections/skincare |
| 5 | in use: fingertip applying gel to cheek, macro | skinclose (refs/skincare-skinclose-02.jpg) | https://glossier-prod.imgix.net/files/glossier-1120-mjc-carousel-02.png?auto=compress,format&cs=srgb&w=1600 | https://www.glossier.com/collections/skincare |
| 6 | on-model: sunlit portrait, wind in hair | skinclose (refs/skincare-skinclose-03.jpg) | https://glossier-prod.imgix.net/files/glossier-futuredew-09.png?auto=compress,format&cs=srgb&w=1600 | https://www.glossier.com/collections/skincare |
| 7 | hand-held: open palm holding mini bottles, white wall | skinclose (refs/skincare-skinclose-04.jpg) | https://glossier-prod.imgix.net/files/glossier-holiday-26-gift-guide-1up-ingrid-desktop.jpg?auto=compress,format&cs=srgb&w=1600 | https://www.glossier.com/collections/skincare |
| 8 | texture/hand: cream swatch on back of hand, lime backdrop | colorblock (refs/skincare-colorblock-01.jpg) | https://www.drunkelephant.com/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dwd977e795/contentassetimages/2025/plp/Protini_PDP_Carousel_03.jpg | https://www.drunkelephant.com/collections/moisturizers/ |
| 9 | still-life: stacked jars on colour blocks, hard sun | colorblock (refs/skincare-colorblock-02.jpg) | https://www.drunkelephant.com/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dw706fd4d0/contentassetimages/2025/plp/Bora_Barrier_Creative_40_2000px_300dpi.jpg | https://www.drunkelephant.com/collections/moisturizers/ |
| 10 | hand-held: fingertips holding jar, white | colorblock (refs/skincare-colorblock-03.jpg) | https://www.drunkelephant.com/dw/image/v2/BBSK_PRD/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dwde38b0e9/DE-redesign-2024/footer/img/footer-Protini-img.jpg?sw=1600&sfrm=jpg | https://www.drunkelephant.com/ |
| 11 | texture: dropper and oil pools on cream | liquidmacro (refs/skincare-liquidmacro-01.jpg) | https://www.drunkelephant.com/dw/image/v2/BBSK_PRD/on/demandware.static/-/Sites-itemmaster_drunkelephant/default/dw949b0043/products/images/2026/January/Hover_new_images/dotcom-plp-hover_VMO-999DE00000105.jpg?sw=1600&sh=1600&sm=fit | https://www.drunkelephant.com/collections/moisturizers/ |
| 12 | texture: white cream folds macro | liquidmacro (refs/skincare-liquidmacro-02.jpg) | https://www.drunkelephant.com/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dw82aae750/contentassetimages/2026/hp/HP_DE-Difference_Background_Desktop_updated-20260209-110935.jpg | https://www.drunkelephant.com/ |
| 13 | in use: oil drop on dewy face | liquidmacro (refs/skincare-liquidmacro-03.jpg) | https://www.drunkelephant.com/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dwafc446c0/contentassetimages/2025/plp/VMO_PDP_Carousel_02.jpg | https://www.drunkelephant.com/collections/moisturizers/ |
| 14 | clean product: bottle on soft white | gallerywhite (refs/perfume-gallerywhite-01.jpg) | https://www.byredo.com/cdn-cgi/image/width=1600,format=jpeg,quality=85/https://www.byredo.com/media/catalog/product/cache/538055185084634e259189a2a72f806b/b/y/byredo_absolu_gypsy_water_50ml_1_.jpg | https://www.byredo.com/us_en/c/perfume/personal-fragrances/categories/perfumes |
| 15 | detail: top-down macro of cap and glass | gallerywhite (refs/perfume-gallerywhite-02.jpg) | https://www.byredo.com/cdn-cgi/image/width=1600,format=jpeg,quality=85/https://www.byredo.com/media/catalog/product/cache/538055185084634e259189a2a72f806b/b/y/byredo_2509295183_gypsy_water_50ml_1_.jpg | https://www.byredo.com/us_en/c/perfume/personal-fragrances/categories/perfumes |
| 16 | texture: roll-on with bubbles in amber liquid | gallerywhite (refs/perfume-gallerywhite-03.jpg) | https://www.byredo.com/cdn-cgi/image/width=1600,format=jpeg,quality=85/https://www.byredo.com/media/catalog/product/cache/538055185084634e259189a2a72f806b/0/0/0065202803_2_no_no.jpg | https://www.byredo.com/us_en/c/perfume/personal-fragrances/categories/perfumes |
| 17 | clean product: bottle on slate grey | apothecary (refs/perfume-apothecary-01.jpg) | https://lelabo.ips.photos/lelabo-java/images/skus/100PS33100__PRODUCT_01--IMG_600--SANTAL33--658479761.jpg | https://www.lelabofragrances.com/santal-33.html |
| 18 | still-life: knolled ingredients flat lay on black | apothecary (refs/perfume-apothecary-02.jpg) | https://lelabo.ips.photos/lelabo-java/images/categories/14_LARGE_IMAGE_02_1900_411845917.jpg | https://www.lelabofragrances.com/classic-collection.html |
| 19 | in use: hands pouring at lab scale | apothecary (refs/perfume-apothecary-03.jpg) | https://lelabo.ips.photos/lelabo-java/images/content/1635_ONE_SIZE_IMAGE_01_15414_-14777587.jpg | https://www.lelabofragrances.com/ |
| 20 | hand-held: lotion into palm, apron | apothecary (refs/perfume-apothecary-04.jpg) | https://lelabo.ips.photos/lelabo-java/images/content/1639_ONE_SIZE_IMAGE_01_15422_156933757.jpeg | https://www.lelabofragrances.com/ |
| 21 | still-life: petals, peel, leaf on white | botanical (refs/perfume-botanical-01.jpg) | https://diptyqueparis.com/cdn/shop/files/diptyque-rose-roche_ROSEROC100_hover.webp?v=1761313769&width=1600 | https://www.diptyqueparis.com/fr-fr/products/eau-de-parfum-rose-roche-roseroc100 |
| 22 | still-life: bottle with stone and paper petals | botanical (refs/perfume-botanical-02.jpg) | https://diptyqueparis.com/cdn/shop/files/les_essences_2024_visuel_mono_rose_roche_rvb_2025x2700px_diptyque_visual_only.jpg?v=1785746862&width=1600 | https://www.diptyqueparis.com/fr-fr/products/eau-de-parfum-rose-roche-roseroc100 |
| 23 | campaign: lit candle buried in fig leaves | botanical (refs/perfume-botanical-03.jpg) | https://diptyqueparis.com/cdn/shop/files/HERBIER_CTM_VISUEL_FIGUIER-190G_2024_RVB_HD_DIPTYQUE_RVB_2025x2700px.jpg?v=1785337515&width=1600 | https://www.diptyqueparis.com/fr-fr |
| 24 | campaign: bottles in bare branches at dusk | outdoor (refs/perfume-outdoor-01.jpg) | https://byredo.com/cdn-cgi/image/width=1400,format=jpeg,quality=85/https://www.byredo.com/media/catalog/category/BYREDO_HOLIDAY_26_CAMPAIGN_PRODUCT_FOCUS_STILL_10_SPOTVIEW_UNBRANDED_1400x1400.jpg | https://www.byredo.com/us_en/c/perfume/best-sellers/mojave-ghost |
| 25 | still-life: bottles on raw wood, red wall, hard flash | outdoor (refs/perfume-outdoor-02.jpg) | https://images.eu.ctfassets.net/ud20h5tscuj7/r73wkPmyQmlrchzKgrEJF/ee1e286b70716dd369e49c677e9bdd01/BYREDO_HOLIDAY_26_PRODUCT_FOCUS_STILL_49_HOMEPAGE_UNBRANDED_1080x1350__1_.jpg?fm=jpg&q=85&w=1600 | https://www.byredo.com/us_en/c/perfume/personal-fragrances/categories/perfumes |
| 26 | still-life: bottles in wooden cabinet, warm tungsten | outdoor (refs/perfume-outdoor-03.jpg) | https://byredo.com/cdn-cgi/image/width=1400,format=jpeg,quality=85/https://www.byredo.com/media/catalog/category/BYREDO_HOLIDAY_1400x1400_MAX_QUALITY_2_.jpg | https://www.byredo.com/us_en/c/perfume/personal-fragrances/categories/perfumes |
| 27 | still-life: bottles among ribbon and tissue, warm flash | campaign still-life (link only) | https://glossier-prod.imgix.net/files/glossier-dec-evergreen-fixed-category-desktop-04.png?auto=compress,format&cs=srgb&w=720 | https://www.glossier.com/ |
| 28 | still-life: three jars on glossy pastel reflective set | colorblock (glossy pastel) (link only) | https://www.drunkelephant.com/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dw006f4fb1/contentassetimages/2025/plp/Core-2025_Group-Creative-1162b-horizontal.png | https://www.drunkelephant.com/collections/moisturizers/ |
| 29 | ingredient macro: wet green soybeans | liquidmacro (ingredient) (link only) | https://www.drunkelephant.com/on/demandware.static/-/Sites-drunkelephant_us-Library/default/dw0eb2afd0/Ingredients_Library/soybean_extract.jpg | https://www.drunkelephant.com/collections/moisturizers/protini-polypeptide-firming-refillable-moisturizer-999DE00000103.html |
| 30 | campaign: bottles on tree stump, navy night, gold stars | campaign night (link only) | https://diptyqueparis.com/cdn/shop/files/HOLIDAY_2026_VISUEL_SECONDAIRE_MULTI-PRODUITS_PARFUM_CORE_CAT_RGB_HD_2025_x_1518_px_DIPTYQUE.jpg?v=1796030647&width=2000 | https://www.diptyqueparis.com/fr-fr |
| 31 | lifestyle: bottle and box on dark shop counter | apothecary lifestyle (link only) | https://lelabo.ips.photos/lelabo-java/images/content/1674_ONE_SIZE_IMAGE_01_18504_1821297937.jpg | https://www.lelabofragrances.com/ |
| 32 | still-life: bottles on wooden stool, warm beige wall | outdoor/warm still-life (link only) | https://images.eu.ctfassets.net/ud20h5tscuj7/5k5rWIj44129uUlS5zEiIz/a3e36f4c997ecc6aac0aced5d47266a5/BYREDO_HOLIDAY_26_PRODUCT_FOCUS_STILL_39_HOMEPAGE_UNBRANDED_1920x1080__1_.jpg?q=70&fm=avif&w=1920&fit=fill | https://www.byredo.com/us_en |

---

## 4. Four photo styles for EFILYM SKINCARE

### S1. Clinic White
Look: shadowless high-key white/pale grey `#F3F3F1`, one product dead centre and a single thick cream smear. It feels honest, dermatological and quiet.
Flow refs: `refs/skincare-clinicwhite-01.jpg`, `refs/skincare-clinicwhite-02.jpg`, `refs/skincare-clinicwhite-03.jpg`
> Studio product photograph of a frosted white EFILYM face-cream jar with a matte sage-green lid, standing centred on a seamless pale grey-white backdrop, with one thick swipe of white cream smeared on the surface beside it. Medium-format digital camera, 100mm macro lens at f/11, eye level. A large overhead softbox and white bounce cards on both sides remove almost every shadow, leaving only a faint contact shadow. Crisp, clinical, true-to-colour, no props, no grain, light retouching. Small plain EFILYM wordmark on the jar. 4:5 aspect ratio.

### S2. Bare Skin, Window Light
Look: tight macro crops of real South Asian skin, with cream mid-application and side window light. Warm neutral skin, ivory and blush tones; pores visible, unretouched and intimate.
Flow refs: `refs/skincare-skinclose-01.jpg`, `refs/skincare-skinclose-02.jpg`, `refs/skincare-skinclose-04.jpg` (hand-held variant)
> Close-up beauty photograph of a Pakistani woman with warm brown skin smoothing white EFILYM moisturiser onto her cheekbone with two fingertips, the cream still visible in soft swirls. Cropped tight from eyebrow to jaw, her eyes looking just off camera. Soft north-facing window light from the left falls off gently into shadow on the right. She wears no makeup; pores and fine facial hair are kept, with minimal retouching. 35mm film camera, 90mm lens at f/4, Kodak Portra 400 grain, warm neutral tones of skin, ivory and blush pink. 4:5 aspect ratio.

### S3. Colour Block Sun
Look: saturated flat paper backdrops in lime, aqua and candy pink, with hard direct light and crisp graphic shadows. Jars are stacked on plinths, and a hand swatch sits against lime. It is loud, young and Gen-Z.
Flow refs: `refs/skincare-colorblock-02.jpg`, `refs/skincare-colorblock-01.jpg`, `refs/skincare-colorblock-03.jpg`
> Bold still-life photograph of two EFILYM moisturiser jars with coral-pink lids, stacked off-centre on a mint-green cylinder plinth, the top jar open to show whipped white cream. The background is overlapping flat paper shapes in lime green, sky blue and candy pink. Hard sunlight-style strobe from the upper right with a bare reflector gives crisp graphic shadows, high saturation and glossy highlights on the lids. Medium-format digital camera, 80mm lens at f/16, slightly low angle. Clean commercial finish, no grain, playful and energetic. 1:1 aspect ratio.

### S4. Golden Liquid Macro
Look: backlit macro of serum and oil on ivory, with amber glow, droplets, a pipette and bubbles. Champagne and honey palette; glossy, sensory and luxurious.
Flow refs: `refs/skincare-liquidmacro-01.jpg`, `refs/skincare-liquidmacro-03.jpg`, `refs/skincare-liquidmacro-02.jpg`
> Macro photograph of a clear glass EFILYM serum bottle with a pipette dropper lying on its side in a shallow pool of golden facial oil on an ivory surface. Droplets and tiny air bubbles are scattered around, and one drop falls from the dropper tip. A strobe through diffusion behind the set backlights the oil so it glows amber and every droplet gets a bright rim, with a soft fill from the front. Shot from 30 degrees above with a 100mm macro lens at f/8, shallow focus plane. Glossy and luxurious, warm champagne and honey tones, no grain. 1:1 aspect ratio.

---

## 5. Four photo styles for EFILYM PERFUME

### P1. Gallery White
Look: endless warm-white sweep `#F6F5F2`, a small bottle centred, near-shadowless light. Pairs with extreme top-down macros of cap and tinted liquid. Calm, expensive and minimal.
Flow refs: `refs/perfume-gallerywhite-01.jpg`, `refs/perfume-gallerywhite-02.jpg`, `refs/perfume-gallerywhite-03.jpg`
> Minimal studio photograph of a square clear-glass EFILYM eau de parfum bottle with a brushed steel cap and a small plain white paper label, filled with pale straw-coloured liquid. It stands centred and small in frame on an endless warm-white sweep. A huge overhead softbox and side scrims give even, nearly shadowless light, a soft reflection under the base and clean highlights along the glass edges. Medium-format camera, 120mm lens at f/16, straight-on eye-level view. Gallery-catalogue calm, ultra sharp, no grain, no props. 1:1 aspect ratio.

### P2. Apothecary Dark
Look: low-key slate grey and matte black with a single soft side light. Knolled raw ingredients sit around the bottle, and hands work in a dark-wood perfume lab. Earthy, gritty and artisanal.
Flow refs: `refs/perfume-apothecary-02.jpg`, `refs/perfume-apothecary-01.jpg`, `refs/perfume-apothecary-03.jpg` (hands variant: `refs/perfume-apothecary-04.jpg`)
> Moody overhead flat-lay photograph on matte black paper. In the centre is an EFILYM perfume bottle in plain clear glass with a kraft-brown paper label, next to a kraft cardboard box. Raw ingredients are knolled in neat rows around them: sandalwood chips, green cardamom pods, dried rose buds, cracked black pepper, a curl of orange peel and a glass pipette. A single large soft light from the top left falls off deeply into the corners. Muted earthy browns, greens and greys. Medium-format camera, 80mm lens at f/11, directly above, fine film grain, slightly desaturated. 16:9 aspect ratio.

### P3. Botanical Paper Morning
Look: off-white textured paper `#F1EEE8` with fresh jasmine, rose petals, citrus peel and a river stone, in diffuse morning daylight from above. Airy pastels; poetic and editorial.
Flow refs: `refs/perfume-botanical-01.jpg`, `refs/perfume-botanical-02.jpg` (lush variant: `refs/perfume-botanical-03.jpg`)
> Soft overhead still-life photograph of a rounded clear-glass EFILYM perfume bottle with pale gold liquid, lying at a slight angle on textured off-white cotton paper. Around it are fresh white jasmine buds, three pink rose petals, a twist of lemon peel and a smooth grey river stone. Diffused morning window light from the top right casts gentle soft shadows. Airy palette of ivory, blush and lemon yellow. 50mm lens at f/5.6 from directly above, fine natural detail, light film grain, editorial and poetic. 4:5 aspect ratio.

### P4. Dusk Flash Outdoors
Look: a real outdoor location at blue hour, with the bottle perched in bare branches or on rock against a lilac-to-peach sky. Hard on-camera flash and saturated film colour make it surreal and cinematic.
Flow refs: `refs/perfume-outdoor-01.jpg`, `refs/perfume-outdoor-02.jpg` (indoor flash variant), `refs/perfume-outdoor-03.jpg`
> Campaign photograph of two EFILYM perfume bottles, rectangular clear glass with flat matte charcoal caps and small white labels, balanced in the forks of a bare winter tree branch against a twilight sky fading from dusty lilac to soft peach at the horizon. Direct on-camera flash lights the bottles and nearest twigs crisply while the sky stays rich and slightly underexposed. Surreal and cinematic. 35mm film camera, 50mm lens at f/8, low angle looking up, saturated Ektachrome-style colour, visible grain. 1:1 aspect ratio.

All prompts describe generic EFILYM packaging. They avoid each brand's signature shapes: no rounded black cap with a cube bottle (Byredo), no oval black-and-white label (Diptyque), no typewritten apothecary label (Le Labo), and no elephant or colour-coded pharmacy packs (Drunk Elephant, CeraVe).

---

## 6. What to borrow for the collection page design (layout only)

**Skincare**
- Colour-coded sub-category strip under the hero: product cut-outs standing on coloured bars, one bar per concern (CeraVe home).
- Insert one in-use or hand tile into the first row of the product grid so the grid is not all packshots (Glossier skincare listing).
- On product cards, swap to a texture or in-use image on hover (Drunk Elephant PLP).
- Use one card background for every product tile so the grid reads as one shelf (Glossier `#F4F4F4`).

**Perfume**
- Editorial split hero: collection title and a short paragraph on the left, one tall campaign image on the right, then the grid on the same white as the packshots (Byredo listing).
- Full-width dark ingredient banners per scent, with the name centred in caps, used as clickable sub-collection tiles (Le Labo classic collection).
- Product page gallery: packshot first, botanical still life second, macro detail third (Diptyque Rose Roche, Byredo PDP).
