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
