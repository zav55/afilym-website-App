# EFILYM Shoes & Activewear: reference research (slug: `shoes`)

Sites: **Nike** (main, not blocked) and **On** (on.com/en-us, added for variety). Both returned HTTP 200 with a desktop Chrome user agent. On's newsletter pop-up was closed before the screenshots.
Pages captured:
- Nike: homepage, men's shoes listing (`/w/mens-shoes-nik1zy7ok`), Pegasus 42 product page and the `/running` story hub.
- On: homepage, men's shoes listing (`/shop/mens/shoes`) and Cloud 6 product page.

Screenshots: `shots/` (desktop 1440 wide and mobile 390 wide, capped at 6000px tall). References: `refs/` (20 JPEGs, longest side at most 1600px).

## 1. Photography style per site

### Nike (nike.com)
- **Product (product page and listing):** the shoe is shown in side profile, toe pointing left, on a flat light grey #F5F5F5 (it renders as #ECECEA). The light is a soft, shadowless overhead softbox with only a faint contact shadow. The lens feels long (about 100mm), and the crop is 4:5 with the shoe filling about 80% of the width. The gallery adds a sole shot, a top-down pair, a heel pair, 3/4 angles, and macros of the mesh and the foam edge on the same grey.
- **Tech heroes:** the shoe or sole floats on pure black #000000 under hard rim lights. Some are CGI-like: an x-ray red shoe on a #E0201B field, or a gold shoe with lit-up pods. Glossy and high-contrast, with no grain.
- **Campaign (running):** real weather is the theme: saturated orange dusk #C8642A, fog, cobalt rain lit from behind, and night rain with flash. Many shots are wide (24–35mm) and low, with runners caught mid-stride and both feet off the ground. The edit is punchy, with crushed blacks and a slight teal tint in the shadows.
- **Homepage seasonal:** cold blue concrete and snow #2D4258 with mixed flash, a documentary feel and grain. On-foot crops cut at the knee and look down at the shoe. Outfits are dark and layered with one neon accent: volt #D4F04A or magenta.
- **Product vs campaign:** product shots are sterile, grey and evenly lit. Campaign shots are hard-lit and full of weather, with one strong colour cast per image.

### On (on.com)
- **Product:** on the product page the shoe sits on pure white #FFFFFF. On the listing and the homepage it sits on a soft cyclorama gradient from #EDEEF0 at the top to #D9DCE0 at the floor. A soft key light comes from the upper left, and the shoe casts a gentle grounded shadow. The crop is 1:1 or 4:5 with generous headroom.
- **Detail module:** a near-black shoe (#1B1E25) on a cool slate gradient, shot from a low angle as a macro of the sole pods. One hard side light plus a cool rim light.
- **Apparel on model:** a grey-blue gradient backdrop (#667379 to #2A2F36) with a spot of light behind the model. Models stand neutral and square to the camera in mostly black clothing, cropped from head to knee or full length.
- **Campaign:** golden hour and direct sun on tracks and waterfronts, with hard warm light against a clear sky #72ACC0. There are also black-and-white documentary track frames with grain, and holiday sets with walnut walls (#472F26) under tungsten light.
- **Product vs campaign:** product shots are bright, cool, airy and gradient-lit. Campaign shots use natural light, with real skin texture and hard shadows.

## 2. Image links (all tested with curl: HTTP 200)

Page abbreviations:
- NPDP = https://www.nike.com/t/pegasus-42-mens-road-running-shoes-S1bYkOza/IB1873-001
- NRUN = https://www.nike.com/running
- NHOME = https://www.nike.com/
- OHOME = https://www.on.com/en-us/
- OPDP = https://www.on.com/en-us/products/cloud-6-m-3mf1007/mens/black-white-shoes-3MF10070299

| What it shows | Style | Image URL | Page |
|---|---|---|---|
| Black/white road runner, side profile, grey bg (studio-01) | clean product | https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/027a6d4e-a3c0-42a0-89ec-89287abb3166/AIR+ZOOM+PEGASUS+42.png | NPDP |
| Black/white trainer, side profile, white (studio-02) | clean product | https://images.ctfassets.net/hnk2vsx53n6l/2VTeUjYeSksjXCe4bQZPwN/381f58b8200e047e2ca5cdcff52f6f85/f2cb1c1e2d809b42518c7786883886eed0302c64.png?w=1600&fm=jpg&q=85 | OPDP |
| White/aqua runner, grey gradient (studio-03) | clean product | https://images.ctfassets.net/hnk2vsx53n6l/2epspDR11i7yyALvR44Kgu/7a00b894af1261d36a04feec32d35145/3MG10055261-cloudmonster_3-fw26-ivory_topaz-m-1x1-g1__1_.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Outsole on grey (detail-01) | sole detail | https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/acc6cf9b-75aa-4c57-8db7-8055ed41c39b/AIR+ZOOM+PEGASUS+42.png | NPDP |
| Macro of mesh and laces (detail-02) | texture detail | https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/d640e370-3f7e-4ac6-874f-7136069ebe7e/AIR+ZOOM+PEGASUS+42.png | NPDP |
| Macro of sole pods on slate (detail-03) | sole detail, dark | https://images.ctfassets.net/hnk2vsx53n6l/1I9rFKLsf7UrdobMohBJXI/6f0b46ed0b689fec3aaf13d39990649d/6037f79ee02e100a936c4a430b93887ebc051ee0.jpg?w=1600&fm=jpg&q=85 | OPDP |
| Tilted sole on pure black (darkhero-01) | dark hero | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/65fb36e3-7d6e-4351-82f0-363ecec67d56/image.jpg | NPDP |
| Gold shoe glowing on black (darkhero-02) | tech hero | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/022070ea-b810-4439-9e11-8fb25eaf24ae/nike-pegasus-plus-2-release-what%E2%80%99s-new-in-the-tempo-running-shoe.jpg | NRUN |
| On-foot, snow, cold blue (onfoot-01) | on-foot campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/a0b2a08d-8e62-4409-9ca6-64a3a5672a7c/nike-just-do-it.png | NHOME |
| On-foot lime shoe, crouch, street sun (onfoot-02) | on-foot campaign | https://images.ctfassets.net/hnk2vsx53n6l/1McdqMQrbZRthtrtzo5Ck3/5088f8fbb294067be4b4be60f27fb2c3/AI_SEARCH-ss26-run_brand_build-pr-product_still-cloudmonster_3-CMYK-11__1_.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Legs mid-stride over road lines (onfoot-03) | on-foot motion | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/a4d04128-ea67-437b-99c9-e332fbc813ae/running.jpg | NRUN |
| Feet on chair, walnut wall (onfoot-04) | on-foot lifestyle | https://images.ctfassets.net/hnk2vsx53n6l/32xcc6rNU5mlbA8Gyd4Y5Z/ec8d569d8a1dc00120a7c4f58e923f86/AI_SEARCH-fw26-holiday-pad-product_still-october_cloudsurfer_max-cmyk-06.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Runner against cobalt sky (motion-01) | motion campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/dd7464c9-1354-436c-864a-c72389bbf0cd/the-best-nike-running-jackets-and-vests.jpg | NRUN |
| Night race, flash, red neon (motion-02) | motion campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/b46f292e-55e5-471d-b252-5eb89f36d304/running.jpg | NRUN |
| Low-angle jump, blue sky (motion-03) | motion campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/2f5b63e6-37fa-4431-be37-845e9b45ecc7/can-your-legs-get-stronger-from-running.jpg | NRUN |
| Track drills, golden sun (motion-04) | motion campaign | https://images.ctfassets.net/hnk2vsx53n6l/2AFSf5j0mlE74RQbAWrnhz/d4f4115391794bdf90d729ef56f5e960/oac_europe_training_castellon-zero_collection-athlete_group_shot-21_jan_2025-05.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Two runners into sunset (motion-05) | golden hour | https://images.ctfassets.net/hnk2vsx53n6l/6bGPFMECZwU4JDhwoMa7m9/9cd785a4527b707b55deaba0aa60916e/AI_SEARCH-ss26-trade_assets-pr-mood_still-group_action_look1_rgb-01.jpg?w=1600&fm=jpg&q=85 | OHOME |
| B&W legs and shoes on track (motion-06) | mono documentary | https://images.ctfassets.net/hnk2vsx53n6l/5ZECC3hJ6CAsAijfQJzQP5/6ed2f7dfcceb62c2bf7bcfb1e8aa11fa/ss26-run_program_ln1-pr-mood_still-rgb-02__1_.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Reflective track suit, night flash (activewear-01) | activewear campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/a0e258c5-c60e-4b27-a532-ba694c04b748/nike-just-do-it.jpg | NHOME |
| Black tee on model, grey gradient (activewear-02) | activewear studio | https://images.ctfassets.net/hnk2vsx53n6l/3kWrLsTDcvZT8DxsBl6oFW/6045d3386b0afbb1628dbef3a6016aa7/9fc1eb2153417aa3b5cacd9a40accd9ecfbbd23b.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Sole with blue pods on black | sole detail, dark | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/2b14771c-ed40-4e76-a351-8677de76270c/image.jpg | NPDP |
| Pair of outsoles, top-down, white | sole detail | https://images.ctfassets.net/hnk2vsx53n6l/5daNXmmJs2VfsDajVL0C11/acf64bc5bb535467e13bdd5c282905c1/ec38cd531093b61433442e39624e2824625334be.png?w=1600&fm=jpg&q=85 | OPDP |
| Two runners on forest road | lifestyle campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/b567ab11-ae1b-4670-b616-08443a46c148/running.jpg | NRUN |
| Trail runner leaping over rocks | motion campaign | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/015fdb73-a801-4bcc-9b1e-16dadf2a622a/running.jpg | NRUN |
| Legs and shoes passing graffiti wall | on-foot street | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/e6f6b650-0712-4cc0-a702-9abd20a6f951/pronation-vs-supination-what%E2%80%99s-the-difference.jpg | NRUN |
| Shoe kicking up snow, low angle | motion / weather | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/c1c099ea-5792-4c9a-8d8c-fdf6c7113e70/the-best-winter-running-gear-by-nike-to-shop-now.jpg | NRUN |
| Runner on waterfront, hard sun | motion campaign | https://images.ctfassets.net/hnk2vsx53n6l/2sElqTK71RdJeolOlNlxv9/846802ecbe64262b3b63c7a7cc52ef6c/Volt_Collection20-01-26_AJF-0345.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Running jacket on model, slate gradient | activewear studio | https://images.ctfassets.net/hnk2vsx53n6l/ihcw0vxxAFIxxaFIa6KY4/4bdd327a0f4501e38acc81ea4046e9fd/d4c13de6f83bacfaec67a944897945c031e6edb5.jpg?w=1600&fm=jpg&q=85 | OPDP |
| Lilac/grey trainer on grey gradient | clean product | https://images.ctfassets.net/hnk2vsx53n6l/2UrurTNI7aBWK1AUVQhTmt/38ac3e397fa9969d3e596711a82c88a3/1.jpg?w=1600&fm=jpg&q=85 | OHOME |
| Red x-ray glowing shoe (CGI) | tech hero | https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/bc846099-e5b7-4620-8775-9cdf220d1ab5/image.png | NPDP |

## 3. Four photo styles for EFILYM shoes & activewear
All four describe generic EFILYM products: no swoosh, no other brand marks and no copied sole patterns. The only mark is a small tonal "E".

### Style A: "Cool Cyclorama Profile" (clean product)
- **Look:** one sneaker in exact side profile on a cool-grey gradient sweep (#EDEEF0 to #D6D9DE), lit by an overhead softbox with one crisp contact shadow.
- **Flow refs:** refs/shoes-studio-03.jpg, refs/shoes-studio-01.jpg, refs/shoes-detail-01.jpg
- **Prompt:** Commercial studio product photograph of a single EFILYM running sneaker in exact lateral side profile, toe pointing left, floating 1 cm above a seamless cool grey cyclorama that fades from pale grey #EDEEF0 at top to #D6D9DE at the floor. Engineered off-white knit upper, smooth white foam midsole with a sculpted wave sidewall, graphite rubber outsole, tiny tone-on-tone embossed "E" on the heel, no other logos. Large overhead softbox plus white fill cards, soft crisp contact shadow, no reflections. Shot on Phase One medium format, 120mm macro lens at f/11, perfectly sharp, ultra-clean retouching, no grain. Shoe fills 80% of frame width. Aspect ratio 4:5.

### Style B: "Blackout Rim Light" (sole and texture detail)
- **Look:** low-key and glossy. The outsole is tilted towards the lens on pure black #050505, hard strip rim lights carve the edges, and there is one saturated accent colour.
- **Flow refs:** refs/shoes-darkhero-01.jpg, refs/shoes-detail-03.jpg, refs/shoes-detail-02.jpg
- **Prompt:** Dramatic low-key studio photograph of an EFILYM performance running shoe tilted 60 degrees so the outsole faces the camera, suspended in pure black void #050505. Outsole shows a generic geometric hexagon traction pattern in graphite rubber with an electric cobalt #2B4BFF foam window; matte black knit upper just visible along the edge. Two hard strip softboxes as rim lights left and right, a narrow snoot of light raking across the tread to reveal rubber texture and dust-free micro detail. Shot on Hasselblad, 100mm macro lens, f/16, focus stacked, specular highlights, deep crushed blacks, no logos, no grain. Aspect ratio 4:5.

### Style C: "High Noon Cobalt" (motion, sport campaign)
- **Look:** hard midday sun and a saturated cobalt sky (#1F5FA8). A ground-level wide shot turns the athlete into a graphic silhouette over pale concrete.
- **Flow refs:** refs/shoes-motion-03.jpg, refs/shoes-motion-01.jpg, refs/shoes-motion-04.jpg
- **Prompt:** Sports campaign photograph, worm's-eye view from the pavement, a young South Asian athlete mid-leap with both feet off the ground above a pale concrete rooftop in Karachi, deep cloudless cobalt sky #1F5FA8 behind. He wears a fitted black EFILYM track top with a single white piping line, 5-inch charcoal running shorts and white EFILYM sneakers with chunky foam soles, no visible logos. Harsh overhead noon sun, hard short shadows, a small silver bounce on the face. Shot on Canon EOS R5, 20mm wide lens at f/8, 1/4000 s frozen motion, punchy saturated colour, crisp contrast, very fine digital grain. Aspect ratio 4:5.

### Style D: "Night Flash Street" (on-foot, activewear)
- **Look:** city running after dark. Direct flash over sodium-orange and red neon light, a shutter-drag streak and 35mm grain.
- **Flow refs:** refs/shoes-motion-02.jpg, refs/shoes-onfoot-03.jpg, refs/shoes-activewear-01.jpg
- **Prompt:** Night street running photograph in Lahore after rain: a woman runner mid-stride on wet asphalt, cropped from the waist down to the shoes, with blurred orange sodium streetlights and red shop neon behind. She wears an EFILYM black zip-up track top with reflective silver trims, black bike shorts, crew socks and volt-yellow #D4F04A EFILYM running shoes with a translucent foam sole, no logos. Direct on-camera flash freezes her legs while a 1/15 s shutter drag smears the background into light trails. Shot on Contax T2 35mm, Kodak Portra 800 pushed one stop, heavy grain, deep blacks, warm red cast. Aspect ratio 4:5.

## 4. Collection page design ideas (layout only)
- **Split-hero strip:** 3–4 vertical panels, each showing the same subject in a different light. This is the ideal way to show Styles A–D together.
- **Uniform grid:** every shoe sits on the same grey tile at the same angle and scale. Filter chips (Running / Training / Lifestyle / Slides) go above the grid.
- **Category triptych:** three portrait tiles (Shoes / Apparel / Accessories) with a small label on each.
- **Three dark detail crops:** each gets a bold heading and 2 lines of copy (cushioning / grip / breathable knit).
- **Stories row:** four 4:5 cards mixing colour, black-and-white and on-foot shots.
- **"Shop by" rails:** cut-out side-profile shoes on white, each with a one-line "best for" note.
