import json, re, ast, math
R = '/home/user/efilym-research/top50'
sites = json.load(open(R + '/page/sites.json'))
html = open(R + '/page/index.html').read()

def js_array(name):
    s = html.index(f'const {name} = [')
    e = html.index('\n];', s)
    body = html[s + len(f'const {name} = '):e + 2].replace('null', 'None')
    return ast.literal_eval(body)

PAGES, FEATS, SKILLS = js_array('PAGES'), js_array('FEATS'), js_array('SKILLS')
okn = sum(1 for s in sites if s['ok'])
count = lambda k: sum(1 for s in sites if s['ok'] and k in s['features'])

BLOB = {'A': '68ab557801eeb978fc240cd0ae8188e5', 'B': '7cad8ce60b150b45b394e92d4a251242', 'C': 'ae847100468b1bd19c1d944adc381930',
        'D': '2591c102d68ace49477321e2171c7d95', 'E': '4ea5907207584d9911f91c0d83ea915e', 'F': 'f7e70886c7384e46d9fb3b0c01d27d7f'}
CATS = {'A': 'Marketplaces & super-apps (10)', 'B': 'Pakistani fashion brands (8): our direct competitors', 'C': 'Global fashion & sportswear (10)',
        'D': 'Beauty & personal care (6)', 'E': 'Tech & electronics brands (8)', 'F': 'Home, lifestyle & DTC brands (8)'}

WHY = {
'amazon': "World's largest online store; sets the standard for delivery promises, reviews and one-click buying.",
'daraz': "Pakistan's biggest marketplace (Alibaba-owned); the store most EFILYM shoppers already know.",
'flipkart': "India's leading marketplace (Walmart-owned); proves trust pages and COD work in South Asia.",
'aliexpress': "Global cross-border leader; strongest buyer-protection and dispute system.",
'temu': "Fastest-growing shopping app worldwide; masters low prices and safety pages.",
'shein': "Largest online-only fashion store; drops thousands of new styles a day.",
'walmart': "Biggest US retailer; best at repeat buying (reorder, lists, subscriptions).",
'noon': "Middle East leader; Arabic/English and fast delivery for a market like Pakistan's diaspora.",
'myntra': "India's top fashion app; loyalty tiers and size advice built for South Asian shoppers.",
'etsy': "Best marketplace for small makers; model for when EFILYM opens to other sellers.",
'khaadi': "Pakistan's best-known fashion brand online; own typeface and video-led home page.",
'sapphire': "Most polished Pakistani fashion site; sells worldwide in PKR, USD, AED and GBP.",
'outfitters': "Pakistan's leading youth brand; campaign-style pages and pay-later with BaadMay.",
'jdot': "Covers the whole family (woman, man, teens, kids, beauty) with reviews and smart search.",
'gulahmed': "Heritage textile giant with WhatsApp support, rewards and stores in 4 countries.",
'limelight': "Fast-growing value brand; clear price-point edits and a clean, short footer.",
'alkaram': "Shop by category, collection and occasion; separate international store.",
'mariab': "Premium and bridal leader; live video shopping and bridal consultations.",
'nike': "World's biggest sportswear brand; the benchmark for membership and help pages.",
'adidas': "Global #2 in sportswear; strong loyalty club and product customisation.",
'zara': "World's largest fashion retailer; calm, photo-only home page with almost no text.",
'hm': "Global fashion chain; membership and find-in-store done at huge scale.",
'uniqlo': "Explains product technology simply (HEATTECH, AIRism); excellent size advice.",
'gymshark': "Grew from a garage to a global brand online; fights fake products in the open.",
'asos': "Online-only fashion giant; 'see my fit' on different body sizes and visual search.",
'skims': "One of the fastest-growing DTC brands; best self-serve returns centre.",
'on': "Premium running brand; community, resale and athlete stories in one site.",
'alo': "Lifestyle brand built on community: studios, events and an ambassador programme.",
'sephora': "World's leading beauty store; virtual try-on and the best loyalty tiers.",
'glossier': "Built a beauty brand online from a blog; lists authorised sellers to stop fakes.",
'fenty': "Celebrity beauty brand known for inclusive shades and clear contact details.",
'rarebeauty': "Top-selling celebrity beauty brand; shade finder in the main menu.",
'ordinary': "Science-led skincare; a regimen builder turns advice into a bundle sale.",
'aesop': "Most elegant brand site in beauty; calm type and very few words per screen.",
'apple': "The benchmark for product storytelling: scroll, video, compare and trade-in.",
'samsung': "Huge range made simple; online repairs, protection plans and trade-in.",
'dyson': "Premium tech sold with demos and owner support after the sale.",
'nothing': "New brand that won attention with a bold monochrome identity and community.",
'oura': "Sells one product brilliantly: a chooser, sizing kit and 'buy with confidence'.",
'bose': "Premium audio; protection plans and refurbished products on the product page.",
'xiaomi': "Global phone maker; community reviews, flash sales and a clear price ladder.",
'te': "Cult design brand; tiny menu, strong identity and helpful guides.",
'ikea': "World's biggest home store; shop by room and services like delivery and assembly.",
'muji': "Minimal brand; honest care pages and a counterfeit notice.",
'allbirds': "DTC pioneer; sells through its materials story and care guides.",
'bellroy': "Small-goods brand with warranties, repairs and bundles that build trust.",
'ridge': "DTC wallet brand with a lifetime warranty and strong comparison pages.",
'ourplace': "Cookware brand that grew through care-and-use guides and reviews.",
'away': "Luggage brand with a compare tool, personalisation and pre-owned shop.",
'liquiddeath': "Water brand with the strongest personality online: humour, games, drops.",
}
src = open('/tmp/claude-0/s/774926767513/scratchpad/build_master.py').read()
N = ast.literal_eval('{' + src.split('N = {', 1)[1].split('\n}\n', 1)[0] + '\n}')

NOTES = {
'A': "**Comment: why marketplaces matter for EFILYM**\nThey win on trust pages and delivery promises, not looks. Copy their help, tracking and buyer-protection pages; skip their crowded footers and early pop-ups.",
'B': "**Comment: our real competition**\n6 of 8 run on Shopify; they win with video lookbooks, WhatsApp and BaadMay. EFILYM beats them with a faster site, a calm brand home and an authenticity promise.",
'C': "**Comment: the look you asked for**\nPhotos first, very little text, easy returns and membership. Zara is the model for a brand-only home page; Gymshark for a 'report a fake' page.",
'D': "**Comment: selling by helping people choose**\nShade finders, regimen builders, reviews with photos, sets and minis. Useful if EFILYM sells beauty or fragrance.",
'E': "**Comment: story first, then make buying safe**\nScroll and video tell the product story; compare, trade-in, warranty and repair remove the risk. Our 3D hero idea starts here.",
'F': "**Comment: personality and care**\nMaterials stories, warranties, compare tools, bundles and fun moments (Liquid Death's mini game) make people remember the brand.",
}

ops = []
n = [785]
def nid():
    i = f'e{n[0]}'; n[0] += 1; return i
def add(d):
    i = nid(); ops.append({'op': 'set', 'path': 'elements/' + i, 'data': d}); return i

Y0 = 13000
add({'type': 'text', 'x': 0, 'y': Y0, 'size': 'title', 'text': 'EFILYM · 50 best online stores studied: screenshots, why they lead, what to copy'})
add({'type': 'text', 'x': 0, 'y': Y0 + 84, 'wrap': 1760, 'text': "On 6 Dec 2026 a real browser visited 50 top marketplaces and brand sites, read every menu, footer and sitemap, and opened 22 product pages. 36 could be read in full; 14 block automated visits (notes from sitemaps). **Bottom line:** the best stores lead with photos and video, make help and returns easy, and fight fakes openly. None uses live 3D, so a fast 3D brand home would set EFILYM apart. Full interactive version, with all 50 links: see the card on the right."})
add({'type': 'link', 'x': 1840, 'y': Y0 + 90, 'href': 'https://claude.ai/artifact/TPM95NB1BnrHcc2xWmn91Q', 'title': 'EFILYM Top 50 Stores (interactive master list)', 'kind': 'dashboard'})

FIND = [
 "**No live 3D anywhere**\n0 of 36 home pages and 0 of 22 product pages used WebGL. Apple's AirPods page uses 16 videos instead.",
 "**Pop-ups come too early**\n13 of 36 showed a discount or login pop-up within 6 seconds. EFILYM: sign-up inside the page, never on arrival.",
 "**Pakistani brands run on Shopify**\n6 of 8 (Outfitters, J., Gul Ahmed, Limelight, Alkaram, Maria B). Khaadi and Sapphire use Salesforce.",
 f"**Trust pages are standard**\nFAQ {count('faq')}/{okn}, returns {count('returns')}, shipping {count('shipping')}, track order {count('trackOrder')}. Gymshark, Glossier and MUJI have anti-fake pages.",
]
for k, t in enumerate(FIND):
    add({'type': 'shape', 'kind': 'rounded', 'color': 'blue', 'x': k * 1840, 'y': Y0 + 290, 'w': 1780, 'h': 130, 'textAlign': 'left', 'text': t})

GY = Y0 + 560
for gi, c in enumerate('ABCDEF'):
    x = (gi % 2) * 3700; y = GY + (gi // 2) * 960
    add({'type': 'container', 'x': x, 'y': y, 'w': 3600, 'h': 860, 'text': CATS[c]})
    add({'type': 'image', 'x': x + 24, 'y': y + 24, 'w': 1700, 'h': 565, 'src': f'/_blob/{BLOB[c]}'})
    add({'type': 'shape', 'kind': 'rounded', 'color': 'yellow', 'x': x + 24, 'y': y + 613, 'w': 1700, 'h': 200, 'textAlign': 'left', 'text': NOTES[c]})
    rows = {'r0': {'at': 0, 'c1': 'Site', 'c2': 'Why it is one of the best', 'c3': 'What EFILYM copies (and avoids)', 'c4': 'Link'}}
    for i, s in enumerate([s for s in sites if s['cat'] == c]):
        kind, cp, av = N[s['id']]
        host = s['url'].split('//')[1].split('/')[0].replace('www.', '')
        rows[f'r{i+1}'] = {'at': i + 1, 'c1': f"{i+1}. {s['name']}", 'c2': WHY[s['id']], 'c3': cp + (f" Avoid: {av}" if av else ''), 'c4': f"[{host}]({s['url']})"}
    add({'type': 'table', 'x': x + 1760, 'y': y + 24, 'size': 'small',
         'cols': {'c1': {'at': 1, 'w': 170}, 'c2': {'at': 2, 'w': 640}, 'c3': {'at': 3, 'w': 640}, 'c4': {'at': 4, 'w': 300}}, 'rows': rows})

WY = GY + 3 * 960 + 20
add({'type': 'container', 'x': 0, 'y': WY, 'w': 4260, 'h': 200, 'text': "Workflows · left: how the 50 sites were studied · right: EFILYM's new shopping journey (brand home first)"})
A = ["**1 · Pick 50 leaders**\nmarketplaces, PK brands, global brands", "**2 · Visit with a browser**\nmenus, footers, scripts, screenshots",
     "**3 · Sitemaps + 22 product pages**\nevery page type, 3D and motion check", "**4 · Master lists**\npages, features, footer, skills"]
LA = ['36 read in full', '+14 via sitemaps', 'counted + ranked']
ids = [add({'type': 'shape', 'kind': 'rounded', 'color': 'blue', 'x': 24 + k * 500, 'y': WY + 32, 'w': 340, 'h': 130, 'text': t}) for k, t in enumerate(A)]
for k in range(3):
    add({'type': 'arrow', 'from': ids[k], 'to': ids[k + 1], 'fromSide': 'right', 'toSide': 'left', 'label': LA[k]})
B = ["**Home = brand only**\n3D hero, story, campaign; no products", "**Shop pages**\ncollections, filters, search", "**Product page**\nsize guide, delivery date, reviews",
     "**Bag + checkout**\nCOD, JazzCash, Easypaisa, phone OTP", "**After the order**\ntrack, WhatsApp updates, easy returns"]
ids = [add({'type': 'shape', 'kind': 'rounded', 'color': 'green', 'x': 2060 + k * 440, 'y': WY + 32, 'w': 340, 'h': 130, 'text': t}) for k, t in enumerate(B)]
for k in range(4):
    add({'type': 'arrow', 'from': ids[k], 'to': ids[k + 1], 'fromSide': 'right', 'toSide': 'left'})

MY = WY + 340
add({'type': 'container', 'x': 0, 'y': MY, 'w': 5560, 'h': 2400, 'text': 'Master lists · every page, feature and skill for EFILYM, plus the footer plan'})
PH = {'1': 'Launch', '2': 'Next', '3': 'Later'}
rows = {'r0': {'at': 0, 'c1': 'Page', 'c2': 'Group', 'c3': 'When', 'c4': f'Seen on (of {okn})', 'c5': 'Study'}}
i = 0
for g, rs in PAGES:
    for p, w, k, ex, ph in rs:
        i += 1
        rows[f'r{i}'] = {'at': i, 'c1': p, 'c2': g, 'c3': PH[ph], 'c4': str(count(k)) if k else '—', 'c5': ex}
fills = {f'r{j}': {'c3': 'peach'} for j in range(1, i + 1) if rows[f'r{j}']['c3'] == 'Launch'}
add({'type': 'table', 'x': 24, 'y': MY + 24, 'size': 'small', 'fills': fills,
     'cols': {'c1': {'at': 1, 'w': 300}, 'c2': {'at': 2, 'w': 190}, 'c3': {'at': 3, 'w': 100}, 'c4': {'at': 4, 'w': 140}, 'c5': {'at': 5, 'w': 330}}, 'rows': rows})
rows = {'r0': {'at': 0, 'c1': 'Area', 'c2': 'Feature', 'c3': 'How common', 'c4': 'Study'}}
i = 0
for g, rs in FEATS:
    for f, d, ex in rs:
        i += 1; rows[f'r{i}'] = {'at': i, 'c1': g, 'c2': f, 'c3': d or '—', 'c4': ex}
add({'type': 'table', 'x': 1132, 'y': MY + 24, 'size': 'small',
     'cols': {'c1': {'at': 1, 'w': 170}, 'c2': {'at': 2, 'w': 330}, 'c3': {'at': 3, 'w': 280}, 'c4': {'at': 4, 'w': 260}}, 'rows': rows})
rows = {'r0': {'at': 0, 'c1': 'Job', 'c2': 'Skill / tool', 'c3': 'Use it for', 'c4': 'Status', 'c5': 'Install'}}
i = 0
for g, rs in SKILLS:
    for nm, what, st, cmd in rs:
        i += 1; rows[f'r{i}'] = {'at': i, 'c1': g, 'c2': nm, 'c3': what, 'c4': st, 'c5': cmd or '—'}
add({'type': 'table', 'x': 2220, 'y': MY + 24, 'size': 'small',
     'cols': {'c1': {'at': 1, 'w': 170}, 'c2': {'at': 2, 'w': 260}, 'c3': {'at': 3, 'w': 340}, 'c4': {'at': 4, 'w': 110}, 'c5': {'at': 5, 'w': 420}}, 'rows': rows})
sketch = ('<main title="EFILYM footer plan" class="p-6 bg-gray-200"><div class="grid grid-cols-5 gap-4">'
 '<div><h3>EFILYM</h3><h5>Get new drops first</h5><div class="flex gap-2"><input class="border" placeholder="Email"><button class="bg-orange-500">Join</button></div><h5>Instagram · TikTok · Facebook · YouTube</h5></div>'
 '<div><h4>Shop</h4><h5>New in</h5><h5>Bestsellers</h5><h5>Collections</h5><h5>Gift cards</h5><h5>Sale</h5></div>'
 '<div><h4>Help</h4><h5>Track my order</h5><h5>Shipping</h5><h5>Returns</h5><h5>Payment methods</h5><h5>Size &amp; care</h5><h5>FAQ</h5></div>'
 '<div><h4>EFILYM</h4><h5>Our story</h5><h5>Authenticity promise</h5><h5>Journal</h5><h5>Corporate orders</h5><h5>Careers</h5></div>'
 '<div><h4>Contact</h4><h5 class="bg-orange-500">Book a meeting</h5><h5>WhatsApp 0326 8639654</h5><h5>Call 0322 6388281</h5><h5>khanefilym@gmail.com</h5><h5>Shahpur Sadar, Sargodha</h5></div>'
 '</div><div class="flex justify-between border mt-4 p-2"><h6>© 2026 EFILYM · CEO Ali Raza Jon · Website by Zaviyar Asghar</h6><h6>Privacy · Terms · Accessibility · COD · JazzCash · Easypaisa</h6></div></main>')
add({'type': 'image', 'x': 3880, 'y': MY + 24, 'w': 1200, 'by': 'claude', 'sketch': sketch})

print('elements', len(ops), 'last', ops[-1]['path'])
# batches under ~60KB and <=50 ops
batches, cur = [], []
for o in ops:
    if len(cur) >= 45 or len(json.dumps(cur + [o])) > 58000:
        batches.append(cur); cur = []
    cur.append(o)
batches.append(cur)
for k, b in enumerate(batches):
    json.dump(b, open(f'/tmp/claude-0/s/774926767513/scratchpad/batch{k}.json', 'w'))
    print('batch', k, len(b), len(json.dumps(b)))
