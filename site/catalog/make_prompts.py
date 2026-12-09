import json
STYLE_NO = "No text, no logos, no brand names, no watermarks."
PACK_BG = "on a seamless warm off-white background (very light soft cream), soft diffused studio light from the upper left, a gentle natural shadow under the product"
QUAL = "true-to-life colours, crisp sharp focus, photorealistic, high resolution, premium e-commerce photography"
WOMAN = "a young Pakistani woman model with dark hair tied in a low bun, natural makeup, calm confident expression"
MAN = "a young Pakistani man model with short dark hair and a neat trimmed beard, calm confident expression"

C = [
 ("women", "Women", [
  ("w1", "Noor Lawn Suit", 6490, "a three-piece women's lawn suit in soft peach: a straight knee-length kameez with delicate cream thread embroidery on the neckline and sleeves, matching straight trousers, and a light cream chiffon dupatta with a thin peach border"),
  ("w2", "Saba Cotton Kurta", 3290, "a women's straight-cut cream cotton kurta, knee length, with a narrow hand block-printed border in muted burnt orange along the hem and sleeves, a round neck with a small front slit"),
  ("w3", "Mehr Chiffon Dupatta", 2190, "a sand-coloured soft chiffon dupatta with scattered small peach thread-embroidered flowers and a fine scalloped edge"),
  ("w4", "Everyday Wide-Leg Trousers", 2490, "women's wide-leg trousers in cream cotton twill with an elasticated waist and side pockets, ankle length"),
  ("w5", "Sahar Linen Co-ord Set", 5490, "a women's two-piece linen co-ord set in warm sand: a relaxed long button-front shirt with rolled sleeves and matching straight trousers"),
 ]),
 ("men", "Men", [
  ("m1", "Classic Cotton Kurta", 3990, "a men's classic cream cotton kurta, knee length, with a band collar, a half placket with small cream buttons and side pockets, crisp and well pressed"),
  ("m2", "Linen Kurta", 4490, "a men's relaxed kurta in warm sand-coloured linen with visible natural linen texture, band collar, hidden button placket, slightly shorter modern length"),
  ("m3", "Textured Waistcoat", 5990, "a men's slim-fit waistcoat in deep warm charcoal-brown textured fabric with a band collar, five covered buttons and two welt pockets"),
  ("m4", "Peshawari Chappal", 4990, "a pair of men's handmade Peshawari chappals in tan leather with a stitched sole, an open toe strap and a back strap with a small buckle"),
 ]),
 ("accessories", "Watches & accessories", [
  ("a1", "Day Watch, Tan Leather", 7990, "a minimal men's and women's wristwatch with a 38 mm polished steel case, a cream dial with thin dark hour markers and slim hands, no numbers, and a tan leather strap"),
  ("a2", "Mesh Steel Watch", 9490, "a minimal wristwatch with a 40 mm brushed steel case, a warm sand-coloured dial with fine baton markers, and a fine steel mesh bracelet"),
  ("a3", "Leather Card Wallet", 2490, "a slim tan leather card wallet with three card slots on the front, neat cream stitching along the edges, with two plain cards tucked in"),
  ("a4", "Canvas Everyday Tote", 1990, "a large cream heavy cotton canvas tote bag with sturdy tan leather handles and a small inside pocket"),
 ]),
 ("beauty", "Beauty", [
  ("b1", "Daily Glow Serum", 2490, "a 30 ml frosted glass serum bottle with a cream dropper top and a plain blank cream label, filled with a light golden serum"),
  ("b2", "Soft Cream Moisturiser", 1990, "a 50 ml round cream-coloured ceramic-look jar with a matte muted burnt-orange lid and a blank label, holding a thick white cream"),
  ("b3", "Lip & Cheek Tint", 1490, "a set of three small round glass pots of creamy lip and cheek tint in soft peach, rose and terracotta shades, each with a matte cream lid"),
  ("b4", "Oud & Rose Attar", 2990, "a 12 ml small amber glass perfume oil bottle with a roller ball and a faceted gold-tone cap, with a blank cream label"),
  ("b5", "Gentle Face Wash", 1290, "a 100 ml soft-touch cream squeeze tube of face wash with a muted burnt-orange flip cap and a blank label"),
 ]),
 ("home", "Home", [
  ("h1", "Stoneware Mug Pair", 2490, "a pair of handmade stoneware mugs with a speckled cream glaze, an unglazed sandy base and a rounded handle"),
  ("h2", "Linen Cushion Cover", 1790, "a square 45 cm cushion cover in soft peach washed linen with a thin cream piped edge, on a plump cushion"),
  ("h3", "Amber Glass Candle", 1990, "a scented candle in a ribbed amber glass tumbler with a cream wax top and a cotton wick, with a blank label"),
 ]),
 ("tech", "Tech accessories", [
  ("t1", "Wireless Earbuds", 5990, "a pair of cream-white wireless earbuds with a matte finish in a small rounded open charging case"),
  ("t2", "10,000 mAh Power Bank", 3990, "a slim rounded-rectangle power bank in matte sand colour with a small row of indicator lights and a USB-C port"),
  ("t3", "Braided USB-C Cable", 990, "a 1.5 metre braided USB-C charging cable in cream and sand woven fabric, neatly coiled, with matte metal connectors"),
 ]),
]

def shots(cat, desc):
    pack = f"Professional e-commerce product photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, {PACK_BG}. The product is centred and fills about 70% of the frame, {QUAL}. {STYLE_NO}"
    if cat == "women" or (cat == "men" and "chappal" not in desc):
        model = WOMAN if cat == "women" else MAN
        lower = "wearing a simple cream kurta and draping over her shoulders" if desc.startswith("a sand-coloured soft chiffon dupatta") else "wearing"
        return [
         ("1", "Main photo on a model, front", f"Professional fashion e-commerce photograph, portrait 4:5. Full-length front view of {model}, {lower} {desc}. Standing relaxed and straight, arms gently at the sides, {PACK_BG.replace("under the product","at the feet")}. The whole outfit is clearly visible from head to toe, {QUAL}, natural skin texture, correct hands with five fingers. {STYLE_NO}"),
         ("2", "Second photo on the model, side or back (shows when people hover)", f"Professional fashion e-commerce photograph, portrait 4:5. Full-length three-quarter back view of {model}, {lower} {desc}, looking softly over the shoulder, {PACK_BG.replace("under the product","at the feet")}. Shows the back and side of the garment and how it falls, {QUAL}, natural skin texture, correct hands. {STYLE_NO}"),
         ("3", "Close-up of the fabric and details", f"Close-up detail photograph, portrait 4:5. Macro view of the fabric, stitching and embroidery of {desc}, folded softly so the texture and the finishing are clearly visible. Soft directional daylight from the left raking across the fabric, shallow depth of field, {QUAL}. {STYLE_NO}"),
         ("4", "Lifestyle", f"Editorial lifestyle photograph, portrait 4:5. {model[0].upper()+model[1:]}, {lower} {desc}, standing by a tall arched window in a sunlit room with lime-washed peach walls and a terracotta floor. Soft golden daylight, calm modern Pakistani mood, warm palette of peach, sand and cream, photorealistic, 50mm lens, natural skin, correct hands. {STYLE_NO}"),
        ]
    detail = {
     "men": f"Close-up detail photograph, portrait 4:5. Macro view of the leather texture, hand stitching and sole edge of {desc}. Soft directional daylight from the left, shallow depth of field, {QUAL}. {STYLE_NO}",
     "accessories": f"Close-up detail photograph, portrait 4:5. Macro view of the finish, texture and fine details of {desc}, with soft reflections. Soft directional daylight from the left, shallow depth of field, {QUAL}. {STYLE_NO}",
     "beauty": f"Beauty texture photograph, portrait 4:5. {desc[0].upper()+desc[1:]} with a smooth swatch and a small smear of the product's texture on a cream stone surface beside it, showing its colour and consistency. Soft diffused daylight, shallow depth of field, {QUAL}. {STYLE_NO}",
     "home": f"Close-up detail photograph, portrait 4:5. Macro view of the material, glaze or weave and finishing of {desc}. Soft directional daylight from the left, shallow depth of field, {QUAL}. {STYLE_NO}",
     "tech": f"Close-up detail photograph, portrait 4:5. Macro view of the matte finish, edges, ports and small details of {desc}. Soft directional daylight from the left, shallow depth of field, {QUAL}. {STYLE_NO}",
    }[cat]
    life = {
     "men": f"Editorial lifestyle photograph, portrait 4:5. Cropped view from the knees down of {MAN} wearing {desc} with cream cotton shalwar, standing on a warm terracotta-tiled courtyard floor beside a lime-washed peach wall. Golden afternoon light, long gentle shadows, photorealistic, 50mm lens. {STYLE_NO}",
     "accessories": f"Editorial lifestyle photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, being worn or carried naturally by {WOMAN if 'tote' in desc else MAN}, wearing a cream cotton kurta, cropped close so the product is the clear hero, in a sunlit room with a peach lime-washed wall. Soft daylight, warm palette of peach, sand and cream, photorealistic, 85mm lens, natural skin, correct hands with five fingers. {STYLE_NO}",
     "beauty": f"Editorial beauty lifestyle photograph, portrait 4:5. {WOMAN[0].upper()+WOMAN[1:]}, glowing natural skin, gently using {desc}, in soft morning window light in a calm bathroom with a peach plaster wall. Close crop on face and hands, fresh and real, photorealistic, 85mm lens, correct hands. {STYLE_NO}",
     "home": f"Editorial interior lifestyle photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, styled naturally in a calm sunlit Pakistani living room with lime-washed peach walls, a light-oak side table, a woven cane chair and a small plant. Soft morning light, warm palette of peach, sand and cream, photorealistic, 35mm lens, lots of space. {STYLE_NO}",
     "tech": f"Editorial lifestyle photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, on a light-oak desk next to a laptop, a notebook and a cup of chai, with a hand reaching for it, in a sunlit room with a peach plaster wall. Soft daylight, warm palette of peach, sand and cream, photorealistic, 50mm lens, correct hand with five fingers. {STYLE_NO}",
    }[cat]
    second = {
     "men": f"Professional e-commerce product photograph, portrait 4:5. A side view of one shoe and a top view of the other, placed side by side, of {desc}, {PACK_BG}, {QUAL}. {STYLE_NO}",
     "accessories": f"Professional e-commerce product photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, seen from a three-quarter side angle {PACK_BG}, centred, {QUAL}. {STYLE_NO}",
     "beauty": f"Professional e-commerce product photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, seen from a three-quarter angle with the lid or cap removed and resting beside it, {PACK_BG}, {QUAL}. {STYLE_NO}",
     "home": f"Professional e-commerce product photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, seen from a three-quarter angle slightly from above, {PACK_BG}, {QUAL}. {STYLE_NO}",
     "tech": f"Professional e-commerce product photograph, portrait 4:5. {desc[0].upper()+desc[1:]}, seen from a three-quarter side angle showing the edges and ports, {PACK_BG}, {QUAL}. {STYLE_NO}",
    }[cat]
    return [("1", "Main photo (shows in the shop)", pack), ("2", "Second angle (shows when people hover)", second), ("3", "Close-up of the details", detail), ("4", "In use (lifestyle)", life)]

out = ["# EFILYM product photo prompts (part 2)\n",
"These are for a **sample EFILYM product line**: 24 products in 6 collections, with 4 photos each (96 prompts). I'll build the shop around them. When your real products are ready, we swap in real photos of the real items, because customers must see exactly what they get.\n",
"## How to get matching photos of the same product\n",
"1. Make **photo 1** first. Choose the best one.",
"2. For photos 2, 3 and 4, add photo 1 as a **reference image (ingredient)** in Flow, so the product looks identical in all four. If it still drifts, add this line to the start of the prompt: `Same exact product as in the reference image.`",
"3. Use the **same model** for every outfit in a collection: make the first model photo, then use it as a reference for the others.",
"4. Use **4:5 portrait** for every product photo.",
"5. **Name the files** exactly as given (for example `p-w1-1.jpg`) and send them to me in batches, one collection at a time is perfect.\n",
"**From part 1, skip** `col-phones`, `col-laptops`, `col-grocery` and `col-sports`: the sample line no longer has those collections. Everything else in part 1 is still needed.\n",
"---\n"]
cat_json = []
n = 0
for slug, name, items in C:
    out.append(f"## {name}\n")
    for pid, title, price, desc in items:
        out.append(f"### {title}, Rs {price:,} (`{pid}`)\n")
        imgs = []
        for k, lab, pr in shots(slug, desc):
            fn = f"p-{pid}-{k}.jpg"; imgs.append(fn); n += 1
            out.append(f"**{k}. {lab}**, file `{fn}`\n\n{pr}\n")
        cat_json.append({"id": pid, "c": slug, "cname": name, "t": title, "p": price, "desc": desc, "img": imgs})
    out.append("---\n")
open('/home/user/efilym-site/catalog/catalog.json','w').write(json.dumps(cat_json, indent=1))
open('/home/user/efilym-site/catalog/prompts-products.md','w').write("\n".join(out))
print(n, 'prompts')
