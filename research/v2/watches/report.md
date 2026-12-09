# EFILYM watches: reference photography research

Slug: `watches` · Captured 2026-12-09 · Output: `shots/` (27 screenshots), `refs/` (20 images), this report.

**Access notes.** rolex.com and tudorwatch.com return Akamai "Access Denied" (403) to Playwright with both a desktop Chrome UA and an iPhone Safari UA, so neither is covered. I used Omega, Longines and Tissot from the brief's list, plus Grand Seiko (best macro dial and nature still-life work) and Oris (wrist and dial details). Omega's and Longines' image CDNs drop curl connections (bot filtering), so their images are in `refs/` and described below but **not** in the link table. Every URL in the link table is from Grand Seiko, Tissot or Oris and returned HTTP 200 with curl.

## 1. How each brand photographs

**Omega** (omegawatches.com)
- Packshots: dead-frontal, 12 o'clock up, on pure white #FFFFFF with no shadow. Lighting is even softbox strobe with long specular strips down the bracelet.
- Hero and campaign: saturated solid colour fields (festive crimson #8E1630, navy wave pattern #1B2A4A) with the watch tight-cropped so the dial fills the frame. The homepage hero crops the case at the bottom edge.
- Macro: dial-only crops at 3000px+, a slight 10-15° tilt, and a hard key light that makes the applied indices glint. Grain is zero and retouching heavy, so it reads almost CGI.
- Lifestyle: anonymous hands (hand in trouser pocket on black, fingers holding the case on grey) and a vintage paper flat-lay with a 45° top light. Models are cropped at the wrist or chest, with no face.
- Product shots are clinical and white. Campaign shots are one bold colour plus one prop, such as a bauble or ribbon.

**Longines** (longines.com)
- Packshots: 3/4 view rotated about 25° with the crown towards the camera. The background is a soft grey-to-white vertical gradient (#D9DADC to #F6F6F6) with a gentle shadow under the case. The image is tall (1662x2000) and the watch fills about 80% of it.
- Campaign "Home of Elegance": warm tungsten interiors with walnut panelling, cream sofas and shelves of ceramics. The palette is amber #B8743E, cream #EFE6D8 and taupe suiting. Light is soft and large from window-left, with a slightly lifted film-like contrast.
- Models (celebrity ambassadors) hold the wrist near the chin or chest so the watch sits by the face. Poses are calm and seated, and crops run from mid-thigh to head.
- Still life: the watch lies flat on travertine in hard low sun, with a long diagonal shadow on a warm stone wall (#C9A27A).
- Product shots are cool and neutral grey. Campaign shots are warm and interior-led.

**Tissot** (tissotwatches.com)
- Packshots: square, light grey #EEEEEE card tiles. The watch is frontal and upright with a soft drop shadow, and the PLP also shows a "WRIST" render.
- Campaign: cinematic night and dusk landscapes (alpine peaks under stars, red-orange horizon #C8462B fading to navy #0C1426). The watch stands on a red-and-black plinth or a black mirror floor that reflects it.
- On-model: tight wrist crops on women with lips and hair in frame, shot against a bright sky with wind-blown hair. Men are lifestyle subjects (train seat, gift box, mountain window) in natural daylight with a warm key.
- Macro: frontal moonphase dial macros with sunray guilloché catching a broad soft light. 3/4 studio crops sit on single-hue gradients (pale blue #BFD4E3, deep red #7A0E14).
- The look is more saturated and commercial than the others, with crisp digital sharpness and almost no grain.

**Grand Seiko** (grand-seiko.com)
- Its signature is the watch standing upright in nature at macro scale: snow crust, rippled water, cherry petals, ice, birch logs, waterfalls and mountain rock.
- The lens feel is a macro or 100mm from ground level with very shallow depth of field, so the background melts into texture. The palette is mostly cool: snow white #EEF1F5, ice blue #9FC0D9, water navy #1D3A5C. Accents are blush pink #E7C6D3 or gold dusk #E0A452.
- Light is soft overcast or backlit, with a low sun used for rim light. Reflections are kept clean, with a subtle bloom.
- Detail shots: textured dial macros against black with a single raking light, and a bare dial held in tweezers on pale grey.
- Product pages use a white or grey seamless 3/4 view and case-side profiles. Campaign and product images share the same cool, quiet restraint.

**Oris** (oris.ch)
- Packshots: a 3/4 view from about 30° above on pure white #FFFFFF with a tight contact shadow. The format is a wide 710x471 crop.
- Detail and lifestyle: macro dial crops that are almost abstract (blue diver bezel, black dial printing), and a casual on-wrist shot with a cream knit sleeve in soft window light.
- Architecture and brutalist dusk city scenes (teal-black #12221F) are used for collection banners.
- The look is less glossy than the others: natural daylight, mild contrast and a documentary feel.

## 2. Image links (all tested: HTTP 200 with curl)

| # | What it shows | Style category | Image URL | Source page |
|---|---|---|---|---|
| 1 | Grand Seiko: Macro of textured white dial and hands on black, raking side light | macro dial | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/evolution9/2024/SLGA009_dial_deatail.jpg?h=1125&iar=0&w=2000 | https://www.grand-seiko.com/us-en/collections/evolution9 |
| 2 | Grand Seiko: Bare textured dial held by tweezers, pale grey-blue, shallow focus | macro dial | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/CollectionLinkSettings/thumbnail_worldOfGrandSeiko.jpg | https://www.grand-seiko.com/us-en/collections/sbga211g |
| 3 | Grand Seiko: Close 3/4 of steel watch half-buried in snow drift | macro dial | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/STGF359/02_STGF359_kv_sp.jpg | https://www.grand-seiko.com/us-en |
| 4 | Grand Seiko: Steel watch 3/4 angle on white-to-grey gradient | 3/4 studio | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA211/SBGA211_caseside.jpg | https://www.grand-seiko.com/us-en/collections/sbga211g |
| 5 | Grand Seiko: Steel watch frontal on white seamless | 3/4 studio | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA211/SBGA211_dial.jpg | https://www.grand-seiko.com/us-en/collections/sbga211g |
| 6 | Grand Seiko: Movement parts scattered on grey, top-down | detail | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/CollectionLinkSettings/thumbnail_movement.jpg | https://www.grand-seiko.com/us-en/collections/sbga211g |
| 7 | Grand Seiko: Watch standing upright in textured snow, cool soft light | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGX359_361/SBGX359_KV_4-5.jpg | https://www.grand-seiko.com/us-en |
| 8 | Grand Seiko: Watch standing in rippled deep-blue water | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/20260624/SLGB013/SLGB013_KV_5-9_RGB.jpg | https://www.grand-seiko.com/us-en |
| 9 | Grand Seiko: Watch on pink cherry petals, very shallow focus | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA413/sbga413_kv_sp.jpg | https://www.grand-seiko.com/us-en |
| 10 | Grand Seiko: Watch on dark ground backlit by low golden sunset | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/WW2025/SLGC009_KV_PC.webp | https://www.grand-seiko.com/us-en |
| 11 | Grand Seiko: Watch on dark rock in front of long-exposure waterfall | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/2026WW/SBGZ011/SBGZ011_KV.webp | https://www.grand-seiko.com/us-en |
| 12 | Grand Seiko: Watch on cracked blue ice block, close | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGY007/04_SBGY007_4sp.jpg | https://www.grand-seiko.com/us-en |
| 13 | Grand Seiko: Watch on birch log, white birch forest behind, misty | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/20260624/SLGH031/SLGH031_KV_5-9_RGB.jpg | https://www.grand-seiko.com/us-en |
| 14 | Grand Seiko: Blue-dial watch in dark navy geometric light shaft | editorial studio | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA375/01_GS_2021SS_SBGA375_pc.webp | https://www.grand-seiko.com/us-en |
| 15 | Grand Seiko: Watch on reflective floor with warm golden haze and lens flare | editorial studio | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGW301/SBGW301_SP.jpg | https://www.grand-seiko.com/us-en |
| 16 | Grand Seiko: Green-bezel watch on rock, mountain valley behind | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGE295/SBGE295_SP.jpg | https://www.grand-seiko.com/us-en |
| 17 | Grand Seiko: Watch in soft white sand/snow dunes, high key | editorial nature | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA415/01_SBGA415-pc.webp | https://www.grand-seiko.com/us-en |
| 18 | Tissot: Watch on woman's wrist, lips in frame, warm daylight | on wrist | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw02a89322/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-3-960x960.jpg | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 19 | Tissot: Wrist with watch against bright sky and windblown hair | on wrist | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dwc455c430/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-2-960x960.jpg | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 20 | Tissot: Macro of white sunray dial with moonphase | macro dial | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw0f968d90/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-5-960.jpg | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 21 | Tissot: Macro of deep blue starry dial with moonphase | macro dial | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dwc075c2a4/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-4-720.jpg | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 22 | Tissot: Bracelet watch on black mirror, red-orange dusk mountain horizon | editorial dusk | https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw676db38a/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-1-840x420.jpg?sw=1920&sh=960&sm=cut | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 23 | Tissot: Pale blue dial 3/4 crop on pale blue gradient | 3/4 studio | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw0afeeb1d/2-PLP/3-MENU-PUSH/Tis-Digital-PRC-100-Solar-Menu-Push-Collection.jpg | https://www.tissotwatches.com/en-us/collection/main-collections/tissot-prx.html |
| 24 | Tissot: Green dial 3/4 on deep red gradient | 3/4 studio | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw2ce2ef9c/2-PLP/3-MENU-PUSH/Tis-Digital-Menu-Push-Men-Gent-38mm.jpg | https://www.tissotwatches.com/en-us/collection/main-collections/tissot-prx.html |
| 25 | Tissot: Watch on red-and-black plinth, snowy mountains at night | editorial campaign | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dwfe435efa/2-PLP/1-PLP-BANNER/DESKTOP/WEB-PLP-Banner-Men-Gifts-Desktop.jpg | https://www.tissotwatches.com/en-us/collection/main-collections/tissot-prx.html |
| 26 | Tissot: Man in train seat holding gift box, watch on wrist, mountains in window | lifestyle on wrist | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw641a7066/1-HOMEPAGE/1-SQUARE-IMAGE-ASSET/DEKSTOP/WEB-Gifting-Watches-Him-Desktop.jpg | https://www.tissotwatches.com/en-us |
| 27 | Tissot: Woman in profile, hand to hair, watch on wrist, deep blue backdrop | on-model campaign | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw97161e9d/1-HOMEPAGE/1-SQUARE-IMAGE-ASSET/MOBILE/WEB-Gifting-Watches-Her-Mobile.jpg | https://www.tissotwatches.com/en-us |
| 28 | Tissot: Blue chronograph 3/4 on black, hard rim light | 3/4 studio dark | https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw5bfd5bb1/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-PRXChronoQ/WEB-MagNews-PRXChronoQ-283x377-2.jpg?sw=720&sh=960&sm=cut | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 29 | Tissot: Diver watch in blue spotlight beam on navy | editorial studio | https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw4fcb7e61/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-seastar-pro/2-283x377.jpg?sw=720&sh=960&sm=cut | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html |
| 30 | Tissot: Two hands passing black gift box with red ribbon, grey seamless | lifestyle | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw1a160847/1-HOMEPAGE/1-SQUARE-IMAGE-ASSET/DEKSTOP/tis-digital-gift-halfhalf-desktop.png | https://www.tissotwatches.com/en-us |
| 31 | Oris: Watch on wrist, cream knitwear sleeve, soft window light | on wrist | https://oris.rokka.io/fe_vuepal_crop/variables-w-2560-h-1440/1c86760124f6baf388e272814b91a60926ecdc2d/01%20733%207772%204034-Set_gallery_2560x1440px_ws_02_Q70-v1.jpg | https://www.oris.ch/en-US/product/watch/divers/divers-sixty-five/01-733-7772-4034-Set |
| 32 | Oris: Macro of blue diver dial and bezel, tight crop | macro dial | https://oris.rokka.io/dynamic/options-timestamp-00:00:00/764dcd.jpg | https://www.oris.ch/en-US/product/watch/divers/divers-sixty-five/01-733-7772-4034-Set |
| 33 | Oris: Macro of black dial printing and hands | macro dial | https://oris.rokka.io/fe_vuepal_crop/variables-w-2560-h-1440/ad9e55ab786dd1e23601380ad6231cf5836808d0/Oris%20waterproof-v1.jpg | https://www.oris.ch/en-US/product/watch/divers/divers-sixty-five/01-733-7772-4034-Set |
| 34 | Oris: Diver watch 3/4 on white with soft contact shadow | 3/4 studio | https://oris.rokka.io/fe_vuepal_no_crop/variables-w-710/-https://image.oris.ch/data/37141_0173377724034-Set_horizontale_ds.png-/37141_0173377724034-Set_horizontale_ds-v1.jpg | https://www.oris.ch/en-US/product/watch/divers |

## 3. Files in `refs/` and where they came from

| File | Brand | Source page | Image URL |
|---|---|---|---|
| watches-macro-01.jpg | omega | https://www.omegawatches.com/en-us/watches/speedmaster/moonwatch-professional/catalog | https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31060425010002-portrait-2-9abc3c.png?w=3840 |
| watches-macro-02.jpg | gs | https://www.grand-seiko.com/us-en/collections/evolution9 | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/evolution9/2024/SLGA009_dial_deatail.jpg?h=1125&iar=0&w=2000 |
| watches-macro-03.jpg | gs | https://www.grand-seiko.com/us-en/collections/sbga211g | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/CollectionLinkSettings/thumbnail_worldOfGrandSeiko.jpg |
| watches-macro-04.jpg | tissot | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw0f968d90/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-5-960.jpg |
| watches-wrist-01.jpg | tissot | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw02a89322/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-3-960x960.jpg |
| watches-wrist-02.jpg | omega | https://www.omegawatches.com/en-us/ | https://www.omegawatches.com/media/wysiwyg/AT-black-push-left.jpg |
| watches-wrist-03.jpg | oris | https://www.oris.ch/en-US/product/watch/divers/divers-sixty-five/01-733-7772-4034-Set | https://oris.rokka.io/fe_vuepal_crop/variables-w-2560-h-1440/1c86760124f6baf388e272814b91a60926ecdc2d/01%20733%207772%204034-Set_gallery_2560x1440px_ws_02_Q70-v1.jpg |
| watches-wrist-04.jpg | tissot | https://www.tissotwatches.com/en-us | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw641a7066/1-HOMEPAGE/1-SQUARE-IMAGE-ASSET/DEKSTOP/WEB-Gifting-Watches-Him-Desktop.jpg |
| watches-studio-01.jpg | longines | https://www.longines.com/en-us/watches/master/master-collection | https://api.ecom.longines.com/media/catalog/product/t/h/the-longines-master-collection-l2-950-4-99-6-detailed-view-1662x2000-3-bffabc.jpg?w=2560 |
| watches-studio-02.jpg | gs | https://www.grand-seiko.com/us-en/collections/sbga211g | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA211/SBGA211_caseside.jpg |
| watches-studio-03.jpg | tissot | https://www.tissotwatches.com/en-us/collection/main-collections/tissot-prx.html | https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw0afeeb1d/2-PLP/3-MENU-PUSH/Tis-Digital-PRC-100-Solar-Menu-Push-Collection.jpg |
| watches-studio-04.jpg | omega | https://www.omegawatches.com/en-us/watches/speedmaster/moonwatch-professional/catalog | https://www.omegawatches.com/media/wysiwyg/1957-Broad-Arrow_fallback_1600x1280.jpg?w=1600 |
| watches-nature-01.jpg | gs | https://www.grand-seiko.com/us-en | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGX359_361/SBGX359_KV_4-5.jpg |
| watches-nature-02.jpg | gs | https://www.grand-seiko.com/us-en | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/20260624/SLGB013/SLGB013_KV_5-9_RGB.jpg |
| watches-nature-03.jpg | gs | https://www.grand-seiko.com/us-en | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA413/sbga413_kv_sp.jpg |
| watches-nature-04.jpg | gs | https://www.grand-seiko.com/us-en | https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/WW2025/SLGC009_KV_PC.webp |
| watches-stilllife-01.jpg | longines | https://www.longines.com/en-us | https://cms.longines.com/media/4194/download/hp_monopusher_2col_m.jpg?v=1&w=2560 |
| watches-stilllife-02.jpg | omega | https://www.omegawatches.com/en-us/ | https://www.omegawatches.com/media/wysiwyg/OMEGA_RK_BB5A3378_RET-push.jpg |
| watches-festive-01.jpg | omega | https://www.omegawatches.com/en-us/ | https://www.omegawatches.com/media/wysiwyg/SP_festive-season2026-homekv-tablet_1.jpg?w=768 |
| watches-dusk-01.jpg | tissot | https://www.tissotwatches.com/en-us/magazine-news-tissot-desir-moonphase.html | https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw676db38a/3-STANDALONE-PAGES/3-MAGAZINE-NEWS/2026/2026-D%C3%A9sir-Moonphase/Tis-MagNews-D%C3%A9sir-1-840x420.jpg?sw=1920&sh=960&sm=cut |

(Omega and Longines URLs in this table load in a browser but are refused to curl.)

## 4. Four EFILYM watch photo styles

**Product rule for every prompt:** the watch must be an original EFILYM design and must not copy any brand's signature design. That means no crown logo, no fluted bezel, no Oyster-style or Jubilee-style bracelet, no date cyclops, no Mercedes hands, no tachymeter bezel, no snowflake or birch-bark textured dial, no Omega, Longines, Tissot, Grand Seiko or Oris names or logos. The only text on the dial is a small "EFILYM" wordmark.

### A. Snowfield Hush (cool high-key nature macro)
Look: the watch stands upright in fine snow crust, lit by soft overcast daylight. The palette is blue-white (#EEF1F5, #C9D6E3) with the snow texture melting into blur behind it. The mood is quiet, cold and premium.
Flow reference: `refs/watches-nature-01.jpg` (setting and light), plus `refs/watches-nature-02.jpg` for a water variant.
> Real photograph, Canon EOS R5 with 100mm f/2.8 macro lens at f/4, camera at ground level. An original EFILYM men's watch, 39mm round brushed-steel case with a smooth polished bezel, plain matte ice-blue dial, slim baton hands, applied baton indices, a small "EFILYM" wordmark only, on a grey suede strap. It stands upright in fine wind-sculpted snow. Light is soft overcast daylight from upper left with a faint cool rim light. The palette is white and pale blue, and the background snow dissolves into creamy bokeh. No other brand logos, no crown, no fluted bezel, no textured snowflake dial, an original design only. Fine natural grain, 4:5.

### B. Graphite Raking Light (dark low-key dial macro)
Look: the camera is extremely close on the dial against near-black (#0B0B0C). A single hard strip light grazes the surface so the indices and brushed textures glint. The image is metallic, technical and dramatic.
Flow reference: `refs/watches-macro-02.jpg` (black ground, raking light), plus `refs/watches-studio-04.jpg` for a full-watch 3/4 version.
> Real studio macro photograph, Phase One camera with 120mm macro lens at f/8, focus stacked. Extreme close-up of an original EFILYM dial: deep charcoal vertical-brushed dial, polished faceted baton indices, slim sword hands, a thin railway minute track, a small "EFILYM" wordmark only. The case edge is cropped at the frame side, angled 15 degrees. One hard strip light rakes from the right and leaves sharp highlights on the indices, and the background falls off to pure black. Cool neutral steel tones with no colour cast. No crown logo, no tachymeter, no Mercedes hands, no other brand's design. Crisp, low noise, 16:9.

### C. Amber Afternoon (warm interior, on-wrist lifestyle)
Look: low late-afternoon sun pours through a window and casts hard, long shadows on travertine and walnut. The palette is honey and amber (#C98B55, #E9DCC8, #5A3A22). An anonymous wrist in cream knit wears the watch. The mood is relaxed and old-world.
Flow reference: `refs/watches-stilllife-01.jpg` (stone and hard sun), plus `refs/watches-wrist-03.jpg` (knit sleeve wrist pose).
> Real lifestyle photograph, Leica SL2 with 50mm Summilux at f/2, eye-level. A man's forearm in a cream cable-knit sweater rests on a travertine table beside a walnut wall. He wears an original EFILYM watch: 40mm round steel case, slim stepped bezel, warm off-white dial with gold-tone baton indices, leaf hands, a small "EFILYM" wordmark only, and a cognac leather strap with cream stitching. Low golden sun from a window on the left throws hard diagonal shadows across the stone. The palette is amber, honey and cream, with no face in frame. No other brand logos or signature designs, an original design only. Kodak Portra 400 grain, 4:5.

### D. Crimson Dusk Mirror (saturated cinematic campaign)
Look: the watch stands on a black reflective surface under a dusk horizon of burnt orange (#C8462B) fading to navy (#0C1426). There is a strong mirror reflection and cool fill on the steel. The mood is bold, night-time and celebratory.
Flow reference: `refs/watches-dusk-01.jpg` (mirror floor and horizon), plus `refs/watches-festive-01.jpg` for the saturated single-colour alternative.
> Real campaign photograph, Sony A1 with 90mm macro lens at f/5.6, camera just above table height. An original EFILYM watch, 38mm round steel case, polished bezel, deep navy sunray dial with silver baton indices, a small moon-phase window at 6, a small "EFILYM" wordmark only, on a brushed steel H-link bracelet. It stands on glossy black acrylic that mirrors it. Behind it, a blurred mountain silhouette sits against a burnt-orange-to-navy dusk sky. A cool blue rim light and a soft warm front fill light the scene. No other brand names, no fluted bezel, no crown, an original design only. Clean digital, 3:2.

## 5. What to borrow for the collection page design (layout only)
- **Full-bleed hero that crops the watch** (Omega, Grand Seiko): a single dial so large that the case runs off the bottom edge, with one line of type over the plain field above it.
- **Editorial tiles inside the product grid** (Omega Moonwatch PLP, Tissot): every 6 to 8 products, one double-width campaign image breaks the grid, with a short story block beside it.
- **Uniform packshot tiles** (Longines, Tissot): every product is shot at the same angle on the same light-grey card, so the grid reads calm and the dials become the variable.
- **Two-up gender or mood split** (Tissot "Men's / Women's watches"): two half-width lifestyle images side by side, each with a one-word label and a "Discover" link.
- **Sticky product gallery with text on the right** (Omega, Oris): a 60/40 split on product pages, with a macro, wrist and case-side sequence in the gallery.
- **Mobile pattern** (Longines, Grand Seiko): a portrait hero image with the collection name in large type over the bottom third, then a 2-column grid.
