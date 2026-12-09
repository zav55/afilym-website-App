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

