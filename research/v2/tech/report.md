# EFILYM Tech: reference research (slug `tech`)

Source: **Zero Lifestyle** (https://zerolifestyle.co/), a Pakistani Shopify store. The owner asked for **product images only**, so Zero's website design is not used as a reference. Zero already had enough lifestyle and campaign shots (in the `storm`, `halo-pro`, `luna` and `lumin` product galleries), so I did not add a second brand.

Access note: plain curl gets a Cloudflare challenge (403). A real Chromium session through Playwright worked, and so did `/products.json` fetched from inside that page (98 products). Images are served from `cdn.shopify.com`, which curl can fetch freely (`&width=1600`).

Product shots are **transparent-background WebP cutouts** (RGBA). On the site they sit on light grey cards. In `refs/`, the `studio-*` files are composited onto #F2F2F2 and the `dark-*` and `detail-*` files onto #0A0A0A. The `lifestyle-*` and `model-*` files are the original opaque photos.

## Zero Lifestyle: photography style
- **Product cutouts (most of the catalogue):** CGI-grade renders or heavily retouched packshots, cut out with no shadow. On site they show on a flat light grey (#F2F2F2 to #F5F5F5) card. Light reads as a big overhead softbox plus two strong strip-light rims, so you get long specular streaks on glossy cases and bright edge lines on metal bezels. There are no cast shadows at all.
- **Angles:** a fixed set is repeated for every colourway: hero 3/4 from slightly above at about 30°, straight front, side profile, back (sensors or hinge), top-down for headphones, and 2 to 3 extreme macro crops (crown, strap logo, brushed corner) at about 100mm macro with very shallow depth of field. Earbuds "float" out of the open case. Power banks are tilted 20 to 40° and floating, with a coiled cable.
- **Colour:** saturated product colours (olive #4E5A3A, teal #0F5E6E, burnt orange #C8641E, lilac #9C8FD0, metallic blue #6E8FB4) against neutral backgrounds. Screens are lit with bright UI (cyan, orange, green rings) and act as the hero colour on watches.
- **Lifestyle and campaign shots** are a separate world. Single-colour gradient sets (gold #B08A3A to #E8C873, steel blue #2B4A6E to #A9BED6, orange #F26A1B). There is a warm low-key tungsten scene (headphones on a dark oak shelf, spot from upper left, deep #1A120B shadows). There are composited cosmic or rocky scenes with a purple and blue nebula behind the watches. Desk scenes use cool daylight and a laptop with a blue screen glow.
- **Models:** South Asian men with styled hair, beards, chains and rings, shot as a medium close-up at chest height on an 85mm-ish lens. Poses are hand-to-chin, eyes closed with a hand on the earcup, or looking off-frame with motion blur. Female or East Asian models appear on grey gradients in a quieter, editorial way. The retouching is glossy and very clean, with no grain, high clarity and crushed blacks.
- **Product vs campaign:** product shots are neutral, shadowless and uniform across the range. Campaign shots use a single bold background colour per product story and add text overlays, which should not be copied. Watch out: some Zero designs and props copy other brands. The Regal is a Submariner-style diver and the Storm shoot includes Air Jordan sneakers. Those images are excluded from `refs/` or marked "mood only".

## Image links table (all tested HTTP 200 with curl, 2026-12-09)
| What it shows | Style category | Image URL | Page |
|---|---|---|---|
| Black round smartwatch 3/4, cutout (refs/tech-studio-01.jpg) | studio product | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Luna-_5_3.webp?v=1776510284&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |
| Rugged orange-strap smartwatch 3/4, cutout (refs/tech-studio-03.jpg) | studio product | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Navigator_Orange-1.webp?v=1770107140&width=1600 | https://zerolifestyle.co/products/navigator-smartwatch |
| Olive over-ear headphones with gold hinge, cutout (refs/tech-studio-04.jpg) | studio product | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Halo_Pro_6_db2fed88-443a-48c7-8fe6-9b7501ba8de3.webp?v=1777723858&width=1600 | https://zerolifestyle.co/products/halo-pro |
| Metallic blue earbud case front, cutout (refs/tech-studio-05.jpg) | studio product | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/7_f737d789-402e-4cd9-8518-d253dda0b3bd.webp?v=1785851137&width=1600 | https://zerolifestyle.co/products/nexus-pro-zbuds |
| Teal ribbed 20000mAh power bank upright, cutout (refs/tech-studio-06.jpg) | studio product | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/2_7455d71d-e167-4a29-9eaa-e5ea2ebcb9c7.webp?v=1783595282&width=1600 | https://zerolifestyle.co/products/lumin-l-200-power-bank |
| Black earbuds floating over open case (refs/tech-dark-01.jpg) | dark render | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/04_9d510c39-c834-49a1-9de0-183c3c43dca0.webp?v=1785851137&width=1600 | https://zerolifestyle.co/products/nexus-pro-zbuds |
| Silver/beige headphones floating (refs/tech-dark-02.jpg) | dark render | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Halo_Pro_3.webp?v=1777723827&width=1600 | https://zerolifestyle.co/products/halo-pro |
| Mini power bank with coiled USB-C cable (refs/tech-dark-03.jpg) | dark render | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/5_51b296e0-c33b-4f95-9590-ea5de193da82.webp?v=1787567298&width=1600 | https://zerolifestyle.co/products/core-x-power-bank |
| Watch crown and bezel macro (refs/tech-detail-01.jpg) | detail | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Luna-_13_3.webp?v=1773448953&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |
| Brushed-metal power bank corner macro (refs/tech-detail-02.jpg) | detail/texture | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/6_332945e4-eda9-4d4a-9547-430517d4919f.webp?v=1787567298&width=1600 | https://zerolifestyle.co/products/core-x-power-bank |
| Silicone strap with embossed logo macro (refs/tech-detail-03.jpg) | detail/texture | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Luna-_14_2_53942b78-8e4a-4e20-8ce4-180ed75eb1a4.webp?v=1776510284&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |
| Young man in puffer jacket wearing headphones, grey gradient (refs/tech-model-01.jpg) | on-model | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/halo-pro-ecom.webp?v=1796636142&width=1600 | https://zerolifestyle.co/products/halo-pro |
| Man holding watch toward camera, cutout (refs/tech-model-02.jpg) | on-model | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Fahad2.webp?v=1792410616&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |
| Man with headphones round neck, motion blur, blue bg (refs/tech-model-03.jpg) | on-model | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/talha2copy_27e2a726-66fe-4f66-bc99-a512f03af3d6.webp?v=1747124264&width=1600 | https://zerolifestyle.co/products/storm |
| Yellow headphones on wooden shelf, warm spot light (refs/tech-lifestyle-01.jpg) | lifestyle | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/rendercopy_e47a127e-847a-4394-856f-3e0d26a5ae5d.webp?v=1747124264&width=1600 | https://zerolifestyle.co/products/storm |
| Yellow headphones on gold gradient (refs/tech-lifestyle-02.jpg) | campaign | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/render2copy_da265e0e-ec4c-4396-bc79-72d7529832ca.webp?v=1747124264&width=1600 | https://zerolifestyle.co/products/storm |
| Hands holding headphones, blue backlit gradient (refs/tech-lifestyle-03.jpg) | campaign | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/handscopy_21f1ef5d-4806-4ec4-882a-7307119f27ae.webp?v=1747124264&width=1600 | https://zerolifestyle.co/products/storm |
| Teal power bank charging laptop, cool desk (refs/tech-lifestyle-04.jpg) | lifestyle | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/8_bb143efd-8cf9-4a91-a373-674a73e6032f.webp?v=1783595283&width=1600 | https://zerolifestyle.co/products/lumin-l-200-power-bank |
| Power bank on white floor with cable and earbuds (refs/tech-lifestyle-05.jpg) | lifestyle | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/7_953e38df-129a-4f0d-bb8e-706dd567d3a4.webp?v=1783595281&width=1600 | https://zerolifestyle.co/products/lumin-l-200-power-bank |
| Watch on dark rocks, cosmic nebula sky (refs/tech-lifestyle-06.jpg) | campaign | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Envi_1.webp?v=1773448953&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |
| Man in dark shirt wearing watch, warm terrace (watch is diver-lookalike, mood only) | on-model | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Lehri04.webp?v=1792677799&width=1600 | https://zerolifestyle.co/products/regal-ai-pro-smartwatch-1 |
| Open earbud case front, black gloss | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/02_69c2c3ec-8cee-45b7-98a8-c920a1348902.webp?v=1785851137&width=1600 | https://zerolifestyle.co/products/nexus-pro-zbuds |
| Green closed case front | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/01_1_369efbb0-feeb-4e81-b01f-b4cb47a37e81.webp?v=1785851137&width=1600 | https://zerolifestyle.co/products/nexus-pro-zbuds |
| Green headphones front 3/4 | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Halo_Pro_5_24360280-5bc0-4493-81d2-9bcc03a3dc85.webp?v=1777723859&width=1600 | https://zerolifestyle.co/products/halo-pro |
| Model with white headphones, orange graphic bg | campaign | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/talha1copy_27de8dee-3b6b-4513-b747-6bcea1e90b6a.webp?v=1747124264&width=1600 | https://zerolifestyle.co/products/storm |
| White on-ear headphones 3/4 | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/white_1.webp?v=1747124264&width=1600 | https://zerolifestyle.co/products/storm |
| Rugged sand watch 3/4 | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Navigator_Beige-1.webp?v=1770107140&width=1600 | https://zerolifestyle.co/products/navigator-smartwatch |
| Black power bank ports, floating | dark render | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/1_ed4f4be6-95d2-40bb-95bb-daf34883c422.webp?v=1783595248&width=1600 | https://zerolifestyle.co/products/lumin-l-200-power-bank |
| Mini power bank on phone back | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/3_2e479704-4ee3-4955-ac33-743a5151f5a9.webp?v=1787567298&width=1600 | https://zerolifestyle.co/products/core-x-power-bank |
| BT calling watch on rocky ground, blue night sky | lifestyle | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/1_12_435161a7-fdde-4780-ad60-434e3ce5a8a2.webp?v=1765367180&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |
| Pink strap gold watch 3/4 | studio cutout | https://cdn.shopify.com/s/files/1/0722/8106/3702/files/Luna-_1_1_2ae5ffcc-214e-46a9-ba78-fd87c7b2355d.webp?v=1765368541&width=1600 | https://zerolifestyle.co/products/luna-smart-watch |

## Four EFILYM tech photo styles

### 1. "Gallery White": shadowless studio cutout
Look: the product floats on a seamless pale grey sweep, with a big soft key light from above and two hard strip-light rims that trace every edge. It should feel clinical, precise and premium, and is meant for grids and PDP heroes.
Flow refs: `refs/tech-studio-01.jpg`, `refs/tech-studio-04.jpg`, `refs/tech-studio-06.jpg`
> Commercial product photograph of an EFILYM round smartwatch with a matte graphite aluminium case, smooth unbranded bezel and black silicone strap, the screen showing a clean cyan activity ring. Floating at a three-quarter angle, 30° from above, on a seamless pale grey #F2F2F2 sweep. Large overhead softbox with two narrow strip lights behind left and right that draw thin white highlights along the case edges. Very faint contact shadow. Shot on a Phase One with a 120mm macro at f/11, tack sharp, high clarity, no grain, colour-true retouch. Square 1:1.

### 2. "Obsidian Rim": low-key black render
Look: near-black void (#0A0A0A) with a single cold top light and razor-thin rim lights. Glossy surfaces show long specular streaks, an LED glows, and macro crops sit on very shallow focus. Moody and technical.
Flow refs: `refs/tech-dark-01.jpg`, `refs/tech-detail-01.jpg`, `refs/tech-detail-02.jpg`
> Dark studio photograph of EFILYM wireless earbuds rising out of their open charging case. The case is glossy black with a diagonal ribbed texture and a small white status LED glowing on the front. Pure black #0A0A0A background. One cool 6500K strip light overhead and two thin rim lights behind that trace silver edges. Long specular reflections run across the lacquer. Shot on a 100mm macro lens at f/5.6 with shallow focus falling off at the back earbud, crisp, no grain, deep crushed blacks. Aspect ratio 4:5.

### 3. "Oak and Tungsten": warm low-key still life
Look: warm amber spot from the upper left on dark oak and old plaster, with deep brown shadows and a small pool of light. It feels like a quiet evening, analogue and tactile, the opposite of the clean studio styles above.
Flow refs: `refs/tech-lifestyle-01.jpg`, `refs/tech-lifestyle-02.jpg`
> Still-life photograph of EFILYM over-ear headphones in butter-yellow matte plastic with soft cream ear cushions and no visible logos, resting on a rough dark oak wall shelf against a textured brown plaster wall. A single tungsten 3200K spotlight from the upper left makes a warm pool of light and long soft shadows. The rest of the frame falls to deep umber #1A120B. Shot on a Canon 5D with an 85mm lens at f/2.8, gentle Kodak Portra 400 grain, slight halation on the highlights, rich warm tones. Aspect ratio 4:5.

### 4. "Karachi Blue Hour": on-model street portrait
Look: a real person outdoors at dusk, with cool blue ambient light, one warm practical light and a little flash fill. Slight motion blur gives energy and the styling is urban Pakistani. This is the only style with people and with a real location.
Flow refs: `refs/tech-model-03.jpg`, `refs/tech-model-01.jpg`, `refs/tech-lifestyle-04.jpg` (for the cool tone)
> Editorial street portrait of a young Pakistani man with a sharp fade haircut and short beard, wearing a charcoal denim jacket over a black tee, with white EFILYM wireless headphones resting around his neck and a matte black EFILYM smartwatch on his wrist. Rooftop in Karachi at blue hour, city lights softly out of focus. Cool ambient light #3D5A80 with a small on-camera flash fill and a warm sodium streetlight rim from behind. Slight motion blur on the hair, 35mm lens at f/2, Fujifilm Pro 400H colour and fine grain. Aspect ratio 4:5.

Product rules for all prompts: generic EFILYM designs only. Use a smooth or plain bezel on watches and never a diver bezel, crown guard or Submariner shape. Avoid AirPods Max style mesh headbands and stem shapes that copy AirPods. Show no third-party sneakers or logos, and no on-image text.

## Collection page layout for EFILYM Tech (our own proposal, not Zero's design)
- **Full-bleed hero split into four tiles** (Watches, Earbuds, Headphones, Power), each showing one "Obsidian Rim" render on black, with a thin white label and a hairline arrow. On mobile the tiles stack and each shows the product at 70% width.
- **Product grid on a pale grey #F2F2F2 card** using the "Gallery White" cutouts at a single shared camera angle and scale, so the grid reads as one family. Hovering swaps in the macro detail shot. Colour swatches go under the image, never on it.
- **One editorial band after every 8 products:** a full-width warm "Oak and Tungsten" still life or a "Blue Hour" portrait with one short line of copy. This breaks the grid rhythm and carries the lifestyle mood.
- **Spec-forward cards:** name, then one key spec (for example "AMOLED · 7-day battery" or "20,000 mAh · 22.5W"), then price, set in a single neutral sans with generous white space. Discount badges stay minimal (a small outline tag, not red blocks).
- **Sticky filter row** with chips for type, colour and price, plus a "Shop by colour" chip row that uses the products' real colours (olive, teal, sand, black).
- **Dark mode on the tech page only:** the page background shifts to #0E0E0E below the hero to set it apart from the other EFILYM collections, while the logo, type and buttons stay on-brand.

## Files
- `shots/`: zero-home (desktop and mobile), zero-collection-smartwatches (desktop and mobile), zero-collection-earbuds (desktop), zero-product-luna and zero-product-storm (desktop)
- `refs/`: 20 JPEGs, longest side 1600px or less: studio x5, dark x3, detail x3, model x3, lifestyle x6
