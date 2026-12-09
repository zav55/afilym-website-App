import json, re, math, sys
sys.path.insert(0, '/tmp/claude-0/s/774926767513/scratchpad')
from gen import *

SITE_URL = sys.argv[1] if len(sys.argv) > 1 else None
els = []  # (id, data)
nid = [838]
def add(d):
    i = f'e{nid[0]}'; nid[0] += 1
    els.append((i, d)); return i
def T(x, y, text, size=None, wrap=None):
    d = {'type': 'text', 'x': int(x), 'y': int(y), 'text': text}
    if size: d['size'] = size
    if wrap: d['wrap'] = int(wrap)
    return add(d)
def SH(x, y, w, h, text, color='gray', size='body', align='center', kind='rounded'):
    return add({'type': 'shape', 'kind': kind, 'x': int(x), 'y': int(y), 'w': int(w), 'h': int(h), 'color': color, 'size': size, 'text': text, 'textAlign': align})
def AR(a, b, fs, ts, label=None):
    d = {'type': 'arrow', 'from': a, 'to': b, 'fromSide': fs, 'toSide': ts}
    if label: d['label'] = label
    return add(d)
def IMG(x, y, w, h, src, alt, href=None):
    d = {'type': 'image', 'x': int(x), 'y': int(y), 'w': int(w), 'h': int(h), 'src': '/_blob/' + src, 'alt': alt}
    if href: d['href'] = href
    return add(d)
def chunks(text, limit=3600):
    out, cur = [], ''
    for para in text.split('\n'):
        if len(cur) + len(para) + 1 > limit and cur:
            out.append(cur.rstrip('\n')); cur = ''
        cur += para + '\n'
    if cur.strip(): out.append(cur.rstrip('\n'))
    return out
def textblock(x, y, text, wrap, size=None):
    for c in chunks(text):
        T(x, y, c, size, wrap)
        y += text_h(c, wrap, {None: 16, 'small': 14, 'body': 16}.get(size, 16)) + 12
    return y

def style_label(name):
    n = re.sub(r'^(Style\s+)', '', name)
    n = n.replace('"', '')
    n = re.sub(r'^([A-Z0-9]+)[.:]\s*', r'\1 · ', n)
    return n
def short_name(name):
    n = style_label(name).split(' · ', 1)[-1]
    n = re.split(r'[:(]', n)[0].strip()
    return n

def img_size(name, w):
    iw, ih = meta[name][:2]
    return w, int(round(w * ih / iw))

# ---------- counts ----------
stats = []
allshots = [n for n in blob if n.startswith('shot--')]
allrefs = [n for n in blob if not n.startswith('shot--')]
total_links = len({r['img'] for k, *_ , x, a, b in [(c[0], c[3], c[4], c[5]) for c in COLS] for r in x['links']})

Y0 = 19500
T(0, Y0, 'EFILYM photo research for Google Flow: 6 collections, 24 photo styles', 'title')
desc = ('Five research agents visited 16 brand websites and brought back **106 reference photos**, **85 page screenshots** and '
        f'**{total_links} image links** (each tested). They found **4 real-life photo styles for every collection**. '
        '**Why:** last round, every Flow photo had the same light and colours. Now the 4 looks in each collection differ in light '
        '(soft to hard) and colour (cool to warm), as the style map shows. '
        '**How to use it in Flow:** upload the 1–3 reference photos shown under a style, paste its prompt, and keep "no logo". '
        '**Rules:** take only light, colour and pose from the references, never a face, logo or signature design. These images are for testing only; '
        'the photos on the live site must be new EFILYM images. **Blocked:** Rolex and Tudor (Akamai 403), Aesop and La Roche-Posay (Cloudflare 403); '
        'other brands of the same class were used instead.')
T(0, Y0 + 80, desc, 'body', 2400)

# ---------- pipeline ----------
PY = 19820
steps = [
    ('**1. Your brief**', 'Real photos, 4 different looks per collection, links + references'),
    ('**2. Five agents**', 'One each: hoodies, shoes, tech, watches, skincare + perfume'),
    ('**3. 16 brand sites**', 'Opened in a real browser; 4 sites blocked us'),
    ('**4. Collected**', '106 refs · 85 screenshots · ' + str(total_links) + ' tested links'),
    ('**5. 24 photo styles**', 'Each: look, palette, refs, full Flow prompt'),
    ('**6. Google Flow (you)**', 'Upload 1–3 refs + paste prompt'),
    ('**7. Check, then rebuild**', 'You send results; site rebuilt on the new concept'),
]
cw = 24 + 7 * 260 + 6 * 64 + 24
add({'type': 'container', 'x': 0, 'y': PY, 'w': cw, 'h': 24 + 130 + 24, 'text': 'How this research was made'})
prev = None
for i, (a, b) in enumerate(steps):
    s = SH(24 + i * 324, PY + 24, 260, 130, a + '\n' + b, 'blue' if i in (5,) else 'gray', 'body')
    if prev: AR(prev, s, 'right', 'left')
    prev = s

# ---------- site structure ----------
MX = cw + 96
MW = 24 + 6 * 480 + 5 * 40 + 24
MH = 24 + 120 + 144 + 250 + 24
add({'type': 'container', 'x': MX, 'y': PY, 'w': MW, 'h': MH, 'text': 'New site structure (your brief): home shows only the category photos'})
home = SH(MX + MW / 2 - 360, PY + 24, 720, 120, '**Homepage**\nOnly 6 big category photos, one per collection. No footer, no other sections.', 'yellow', 'body')
for i, c in enumerate(COLS):
    key, title, brands, x = c[0], c[1], c[2], c[3]
    names = [short_name(s['name']) for _, st in x['styles'] for s in st]
    s = SH(MX + 24 + i * 520, PY + 24 + 120 + 144, 480, 250,
           f'**{title}**\nOwn page, own look:\n' + '\n'.join('- ' + n for n in names), 'gray', 'body', 'left')
    AR(home, s, 'bottom', 'top')
if SITE_URL:
    add({'type': 'link', 'x': MX + MW - 320, 'y': PY + MH + 24, 'href': SITE_URL, 'kind': 'design'})

# ---------- stats table ----------
TY = PY + MH + 150
rows = {'r1': {'at': 1, 'c1': 'Collection', 'c2': 'Brands studied', 'c3': 'Ref photos', 'c4': 'Screenshots', 'c5': 'Image links', 'c6': 'Styles'}}
tot = [0, 0, 0, 0]
for i, c in enumerate(COLS):
    key, title, brands, x, isref, isshot = c
    nr = sum(1 for n in blob if isref(n)); ns = sum(1 for n in blob if isshot(n))
    nl = len({r['img'] for r in x['links']}); nst = sum(len(st) for _, st in x['styles'])
    tot = [tot[0] + nr, tot[1] + ns, tot[2] + nl, tot[3] + nst]
    rows[f'r{i+2}'] = {'at': i + 2, 'c1': title, 'c2': brands, 'c3': str(nr), 'c4': str(ns), 'c5': str(nl), 'c6': str(nst)}
rows['r8'] = {'at': 8, 'c1': 'Total', 'c2': '16 sites', 'c3': str(tot[0]), 'c4': str(tot[1]), 'c5': str(tot[2]), 'c6': str(tot[3])}
colw = {'c1': 210, 'c2': 560, 'c3': 130, 'c4': 140, 'c5': 140, 'c6': 100}
TW = sum(colw.values()) + 48
add({'type': 'container', 'x': 0, 'y': TY, 'w': TW, 'h': 24 + 8 * 44 + 80, 'text': 'What was collected, per collection'})
add({'type': 'table', 'x': 24, 'y': TY + 24, 'cols': {k: {'at': j + 1, 'w': v} for j, (k, v) in enumerate(colw.items())},
     'rows': rows, 'fills': {'r8': {k: 'yellow' for k in colw}}})

# ---------- style map ----------
SX = TW + 96; SW = 2700; SHH = 1620
add({'type': 'container', 'x': SX, 'y': TY, 'w': SW, 'h': SHH, 'text': 'Style map: no two styles share the same light and colour'})
pos = {  # (cool->warm 0..1, soft->hard 0..1)
 'hoodies': [(.30, .20), (.88, .62), (.38, .80), (.62, .96)],
 'shoes': [(.12, .12), (.06, .78), (.22, .92), (.80, .88)],
 'tech': [(.46, .06), (.02, .62), (.92, .52), (.18, .42)],
 'watches': [(.04, .26), (.40, .70), (.82, .74), (.68, .46)],
 'skincare': [(.52, .16), (.72, .34), (.52, .98), (.97, .36)],
 'perfume': [(.70, .04), (.34, .54), (.62, .24), (.30, .86)],
}
px0, py0, pw, ph = SX + 200, TY + 90, SW - 200 - 24 - 330, 1260
placed = []
for c in COLS:
    key, title = c[0], c[1]
    names = [short_name(s['name']) for _, st in c[3]['styles'] for s in st]
    for (cx, cy), n in zip(pos[key], names):
        x = px0 + cx * pw; y = py0 + cy * ph
        for _ in range(40):
            if all(x + 330 + 16 <= a or a + 330 + 16 <= x or y + 56 + 12 <= b or b + 56 + 12 <= y for a, b in placed): break
            y += 34
        placed.append((x, y))
        SH(x, y, 330, 56, f'**{title.split(" ")[0]}** · {n}', 'gray', 'small')
ax_y = TY + SHH - 70
add({'type': 'stroke', 'x': px0, 'y': ax_y, 'points': [0, 0, pw + 330, 0], 'color': 'ink', 'width': 3})
T(px0, ax_y + 12, '← cooler colour (blue, grey, white)', 'body')
T(px0 + pw + 330 - 330, ax_y + 12, 'warmer colour (amber, tan, red) →', 'body')
add({'type': 'stroke', 'x': SX + 150, 'y': py0, 'points': [0, 0, 0, ax_y - py0], 'color': 'ink', 'width': 3})
T(SX + 24, py0 - 50, '↑ soft, even light', 'body')
T(SX + 24, ax_y + 12, '↓ hard light', 'body')

# ---------- collections ----------
CY = TY + SHH + 200
W = 5560
for c in COLS:
    key, title, brands, x, isref, isshot = c
    top = CY
    cont = add({'type': 'container', 'x': 0, 'y': top, 'w': W, 'h': 100, 'text': f'{title}: {brands}'})
    # col 1 notes
    y1 = top + 24
    blocks = []
    if x['intro']: blocks.append('**Capture and access notes**\n' + x['intro'])
    for h, t in x['notes']: blocks.append(f'**{h}**\n{t}')
    if x['rules']: blocks.append('**Product rules for every prompt**\n' + '\n'.join(x['rules']))
    for h, t in x['layout']: blocks.append(f'**{h}**\n{t}')
    for b in blocks:
        y1 = textblock(24, y1, b, 1100) + 24
    # styles
    used = set()
    ymax = y1
    sts = [s for _, st in x['styles'] for s in st]
    for i, s in enumerate(sts):
        sx = 1164 + i * 1080; sy = top + 24
        SH(sx, sy, 1040, 72, style_label(s['name']), 'yellow', 'large')
        sy += 72 + 20
        hexes = []
        for hx in re.findall(r'#[0-9A-Fa-f]{6}', s['look'] + ' ' + s['prompt']):
            if hx.upper() not in [h.upper() for h in hexes]: hexes.append(hx)
        for j, hx in enumerate(hexes[:6]):
            add({'type': 'shape', 'kind': 'rect', 'x': sx + j * 176, 'y': sy, 'w': 160, 'h': 44, 'color': hx.upper(), 'size': 'small', 'text': hx.upper(), 'stroke': 'ink'})
        if hexes: sy += 44 + 20
        body = f"**Look:** {s['look']}\n\n**Flow refs:** {s['refs']}\n\n**Prompt (paste into Flow):**\n{s['prompt']}"
        sy = textblock(sx, sy, body, 1040) + 12
        refs = []
        for m in re.findall(r'([a-z]+-[a-z]+-\d\d)\.jpg', s['refs']):
            if m not in refs: refs.append(m)
        for m in re.findall(r'\b((?:hoodies|shoes)-[a-z]+-\d\d)\b', s['refs']):
            if m not in refs: refs.append(m)
        rowh = 0
        for k, r in enumerate(refs):
            n = r + '.webp'
            if n not in blob: continue
            used.add(n)
            w, h = img_size(n, 508)
            if h > 680: w, h = int(508 * 680 / h), 680
            ix = sx + (k % 2) * 532
            if k % 2 == 0 and k: sy += rowh + 24; rowh = 0
            IMG(ix, sy, w, h, blob[n], f'Reference photo {r} for the {short_name(s["name"])} style', refsrc.get(r, (None, None))[1])
            rowh = max(rowh, h)
        sy += rowh + 24
        ymax = max(ymax, sy)
    cy = ymax + 40
    # other refs
    others = [n for n in sorted(blob) if isref(n) and n not in used]
    if others:
        T(24, cy, 'More reference photos (not tied to one style)', 'large'); cy += 56
        xx, rowh = 24, 0
        for n in others:
            w, h = img_size(n, 260)
            if h > 380: w, h = int(260 * 380 / h), 380
            if xx + w > W - 24: xx = 24; cy += rowh + 24; rowh = 0
            r = n[:-5]
            IMG(xx, cy, w, h, blob[n], f'Reference photo {r}', refsrc.get(r, (None, None))[1])
            xx += w + 24; rowh = max(rowh, h)
        cy += rowh + 48
    # screenshots
    shots = [n for n in sorted(blob) if isshot(n)]
    T(24, cy, f'Website screenshots ({len(shots)})', 'large'); cy += 56
    xx, rowh = 24, 0
    for n in shots:
        w, h = img_size(n, 240)
        h = min(h, 520)
        if xx + w > W - 24: xx = 24; cy += rowh + 24; rowh = 0
        nm = n.split('--')[-1][:-5]
        IMG(xx, cy, w, h, blob[n], f'Screenshot of {nm.replace("-", " ")}')
        T(xx, cy + h + 6, nm.replace('-', ' '), 'small', 240)
        xx += w + 24; rowh = max(rowh, h + 6 + 44)
    cy += rowh + 48
    # links
    T(24, cy, f'Image links ({len(x["links"])} rows, all returned HTTP 200 when tested)', 'large'); cy += 56
    lines = []
    for r in x['links']:
        what = r['what'].replace('|', '/')
        ln = f"- **{what}**" + (f" · {r['style']}" if r['style'] else '')
        if r['img'].startswith('http'): ln += f": [image]({r['img']})"
        if r['page'].startswith('http'): ln += f" · [source page]({r['page']})"
        lines.append(ln)
    per = math.ceil(len(lines) / 3)
    ybot = cy
    for k in range(3):
        part = '\n'.join(lines[k * per:(k + 1) * per])
        if part: ybot = max(ybot, textblock(24 + k * 1840, cy, part, 1800))
    cy = ybot + 24
    for i_, d in els:
        if i_ == cont: d['h'] = int(cy - top)
    CY = cy + 240

json.dump(els, open(f'{S}/els.json', 'w'))
print(len(els), 'elements, last id', els[-1][0], 'bottom', CY)
from collections import Counter
print(Counter(d['type'] for _, d in els))
sz = sum(len(json.dumps(d)) for _, d in els); print('bytes', sz)
