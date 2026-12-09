import json, re, subprocess, sys, gzip, collections
from urllib.parse import urlparse
sites = json.load(open(sys.argv[1]))
OUT = '/home/user/efilym-research/top50/sitemaps.json'
UA = 'Mozilla/5.0 (compatible; research-crawler)'

def get(url, binary=False):
    try:
        r = subprocess.run(['curl', '-sL', '-m', '20', '--compressed', '-A', UA, url], capture_output=True, timeout=25)
        data = r.stdout
        if data[:2] == b'\x1f\x8b':
            data = gzip.decompress(data)
        return data.decode('utf-8', 'ignore')
    except Exception:
        return ''

res = {}
for s in sites:
    u = urlparse(s['url']); base = f"{u.scheme}://{u.netloc}"
    robots = get(base + '/robots.txt')
    if '<html' in robots[:500].lower(): robots = ''
    maps = re.findall(r'(?im)^\s*sitemap:\s*(\S+)', robots)
    if not maps: maps = [base + '/sitemap.xml']
    children, urls = [], []
    for m in maps[:4]:
        x = get(m)
        locs = re.findall(r'<loc>\s*([^<\s]+)\s*</loc>', x)
        if '<sitemapindex' in x: children += locs
        else: urls += locs
    # sample child sitemaps: names tell page types
    for c in children[:12]:
        x = get(c)
        urls += re.findall(r'<loc>\s*([^<\s]+)\s*</loc>', x)[:400]
    # page type = first path segment (skip locale-like segments)
    seg = collections.Counter()
    for l in urls:
        parts = [p for p in urlparse(l).path.split('/') if p]
        parts = [p for p in parts if not re.fullmatch(r'[a-z]{2}([-_][a-zA-Z]{2})?|[a-z]{2}-[a-z]{2}', p)]
        if parts: seg[parts[0][:40]] += 1
    childNames = [urlparse(c).path.rsplit('/', 1)[-1] for c in children]
    disallow = re.findall(r'(?im)^\s*disallow:\s*(\S+)', robots)[:60]
    skip=re.compile(r'^/(?:[a-z]{2}(?:[-_][a-zA-Z]{2})?/)?(products?|collections?|p|c|item|q|sets|shop/buy|t|w|category)/|\.(jpg|png|webp)$')
    info=sorted(set(urlparse(l).path.rstrip('/') for l in urls if not skip.search(urlparse(l).path)))
    res[s['id']] = {'infoPages': info[:250], 'robotsFound': bool(robots), 'sitemaps': maps[:6], 'childSitemaps': childNames[:60],
                    'childCount': len(children), 'urlSample': len(urls), 'topSegments': seg.most_common(30),
                    'disallow': disallow}
    print(s['id'], 'robots' if robots else '-', len(children), len(urls), [k for k, _ in seg.most_common(8)], flush=True)
json.dump(res, open(OUT, 'w'), indent=1)
