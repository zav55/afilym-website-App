import json, re, math, os
S = '/tmp/claude-0/s/774926767513/scratchpad'
R = '/home/user/efilym-research/v2'
blob = json.load(open(f'{S}/blobmap.json'))
meta = json.load(open(f'{S}/upmeta.json'))

LINK_RE = re.compile(r'\[([^\]]*)\]\([^)]*\)')
def vis(t):
    return LINK_RE.sub(lambda m: m.group(1), t).replace('**', '').replace('`', '')
def text_h(t, wrap, size=16):
    cpl = max(10, wrap / (size * 0.5))
    lines = 0
    for ln in t.split('\n'):
        lines += max(1, math.ceil(len(vis(ln)) * 1.08 / cpl))
    return int(lines * size * 1.35 + 10)

# ---------- parsing ----------
def sections(path):
    lines = open(path).read().split('\n')
    intro, secs, cur = [], [], None
    for ln in lines[1:]:
        if ln.startswith('## '):
            cur = [ln[3:].strip(), []]; secs.append(cur)
        elif cur is None: intro.append(ln)
        else: cur[1].append(ln)
    return '\n'.join(intro), secs

def clean(t):
    out = []
    for ln in t.split('\n'):
        s = ln.rstrip()
        if s.strip() == '---': continue
        if s.startswith('### '): s = '**' + s[4:].strip() + '**'
        out.append(s)
    t = '\n'.join(out)
    t = re.sub(r'\n{3,}', '\n\n', t).strip()
    return t

def parse_table(lines, abbrev):
    rows = [l for l in lines if l.startswith('|')]
    if len(rows) < 3: return []
    hdr = [c.strip().lower() for c in rows[0].strip('|').split('|')]
    out = []
    for r in rows[2:]:
        cells = [c.strip() for c in r.strip().strip('|').split('|')]
        d = dict(zip(hdr, cells))
        def col(*keys, exclude=()):
            for h in hdr:
                if any(k in h for k in keys) and not any(e in h for e in exclude): return d.get(h, '')
            return ''
        img = col('image url'); page = col('page'); what = col('what', 'file'); style = col('style', 'brand')
        page = abbrev.get(page, page)
        out.append(dict(what=what, style=style, img=img, page=page, raw=r))
    return out

def ref_of(row, d):
    m = re.search(r'([a-z]+-[a-z]+-\d\d)\.jpg', row['raw'])
    if m: return m.group(1)
    m = re.search(r'\(([a-z]+-\d\d)\)', row['what'])
    if m: return f'{d}-{m.group(1)}'
    return None

def parse_styles(body):
    rule, styles, extra = [], [], []
    cur = None
    for ln in body:
        if ln.startswith('### '):
            cur = dict(name=ln[4:].strip(), look='', refs='', prompt=''); styles.append(cur); continue
        s = ln.strip()
        if not s or s == '---': continue
        if cur is None: rule.append(s); continue
        m = re.match(r'^(?:- )?\*\*(Look|Flow refs|Prompt):\*\*\s*(.*)', s)
        if m:
            k = {'Look': 'look', 'Flow refs': 'refs', 'Prompt': 'prompt'}[m.group(1)]; cur[k] = m.group(2); continue
        m = re.match(r'^(Look|Flow refs|Flow reference):\s*(.*)', s)
        if m: cur['look' if m.group(1) == 'Look' else 'refs'] = m.group(2); continue
        if s.startswith('> '): cur['prompt'] = s[2:]; continue
        extra.append(s)
    return rule, styles, extra

def load(d):
    intro, secs = sections(f'{R}/{d}/report.md')
    notes, layout, links, styles, rules = [], [], [], [], []
    abbrev = {}
    for h, body in secs:
        hl = h.lower()
        for ln in body:
            m = re.match(r'^- ([A-Z]{3,6}) = (https?://\S+)', ln)
            if m: abbrev[m.group(1)] = m.group(2)
        if 'style' in hl and ('four' in hl or 'photo styles' in hl) and 'per site' not in hl:
            r, st, ex = parse_styles(body)
            styles.append((h, st)); rules += r + ex
        elif '|' in ''.join(body) and any(l.startswith('|---') for l in body):
            links += parse_table(body, abbrev)
            prose = [l for l in body if not l.startswith('|')]
            pt = clean('\n'.join(prose))
            if pt and 'image links' not in hl: notes.append((h, pt))
        elif any(k in hl for k in ('layout', 'borrow', 'design ideas')):
            layout.append((h, clean('\n'.join(body))))
        else:
            notes.append((h, clean('\n'.join(body))))
    return dict(intro=clean(intro), notes=notes, layout=layout, links=links, styles=styles, rules=rules)

data = {d: load(d) for d in ['hoodies', 'shoes', 'tech', 'watches', 'beauty']}

# ref name -> (img url, page)
refsrc = {}
for d, x in data.items():
    for row in x['links']:
        r = ref_of(row, d)
        if r and r not in refsrc: refsrc[r] = (row['img'], row['page'])

PERF = re.compile(r'perfume|byredo|le ?labo|lelabo|diptyque', re.I)
def split_beauty():
    b = data['beauty']
    sk = dict(intro=b['intro'], notes=[], layout=[], links=[], styles=[], rules=[])
    pf = dict(intro='', notes=[], layout=[], links=[], styles=[], rules=[])
    for h, t in b['notes']:
        (pf if 'Perfume' in h else sk)['notes'].append((h, t))
    for row in b['links']:
        (pf if PERF.search(row['raw']) else sk)['links'].append(row)
    for h, st in b['styles']:
        (pf if 'PERFUME' in h else sk)['styles'].append((h, st))
    pf['rules'] = b['rules']
    for h, t in b['layout']:
        parts = re.split(r'\*\*Perfume\*\*', t)
        sk['layout'].append((h + ' (Skincare)', parts[0].replace('**Skincare**', '').strip()))
        if len(parts) > 1: pf['layout'].append((h + ' (Perfume)', parts[1].strip()))
    pf['intro'] = 'Shared capture notes for skincare and perfume are in the Skincare section above.'
    return sk, pf
sk, pf = split_beauty()

COLS = [
    ('hoodies', 'Hoodies & sweats', 'Fear of God / Essentials, Stüssy', data['hoodies'], lambda n: n.startswith('hoodies-'), lambda n: '--hoodies--' in n),
    ('shoes', 'Shoes & activewear', 'Nike, On', data['shoes'], lambda n: n.startswith('shoes-'), lambda n: '--shoes--' in n),
    ('tech', 'Tech', 'Zero Lifestyle (product photos only)', data['tech'], lambda n: n.startswith('tech-'), lambda n: '--tech--' in n),
    ('watches', 'Watches', 'Omega, Longines, Tissot, Grand Seiko, Oris (Rolex and Tudor blocked us)', data['watches'], lambda n: n.startswith('watches-'), lambda n: '--watches--' in n),
    ('skincare', 'Skincare', 'Glossier, Drunk Elephant, CeraVe (Aesop and La Roche-Posay blocked us)', sk, lambda n: n.startswith('skincare-'), lambda n: '--beauty--skincare' in n),
    ('perfume', 'Perfume', 'Byredo, Le Labo, Diptyque', pf, lambda n: n.startswith('perfume-'), lambda n: '--beauty--perfume' in n),
]

if __name__ == '__main__':
    for key, title, brands, x, isref, isshot in COLS:
        refs = [n for n in blob if isref(n)]; shots = [n for n in blob if isshot(n)]
        print(key, 'notes', [h for h, _ in x['notes']], 'layout', len(x['layout']), 'links', len(x['links']),
              'styles', [s['name'] for _, st in x['styles'] for s in st], 'rules', len(x['rules']), 'refs', len(refs), 'shots', len(shots))
        for _, st in x['styles']:
            for s in st:
                if not (s['look'] and s['refs'] and s['prompt']): print('  MISSING', s)
    print(len(refsrc), 'refs with source')
