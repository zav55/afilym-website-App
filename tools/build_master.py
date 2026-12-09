import json, os, re, collections
from PIL import Image

R = '/home/user/efilym-research/top50'
SITE = '/home/user/efilym-research/top50/page'
os.makedirs(SITE + '/img', exist_ok=True)
sites = json.load(open('/tmp/claude-0/s/774926767513/scratchpad/sites.json'))
raw = json.load(open(R + '/raw.json'))
sm = json.load(open(R + '/sitemaps.json'))
pdp = json.load(open(R + '/pdp/raw.json'))

CATS = {
 'A': 'Marketplaces & super-apps',
 'B': 'Pakistani fashion brands',
 'C': 'Global fashion & sportswear',
 'D': 'Beauty & personal care',
 'E': 'Tech & electronics brands',
 'F': 'Home, lifestyle & DTC brands',
}

# kind: M = marketplace/app, B = own-brand store, MB = both
N = {
'amazon': ('MB', 'Delivery date on every product, "Buy again", photo reviews with an AI summary, Subscribe & Save.', ''),
'daraz': ('M', 'COD, pickup points and a "How to buy" page for first-time online buyers.', 'Footer stuffed with 60+ keyword links; slowest load in our test (18.4 s).'),
'flipkart': ('M', 'Trust pages in the footer: Grievance Redressal, a dark-pattern self-audit certificate, 24x7 customer care.', ''),
'aliexpress': ('M', 'A clear Buyer Protection page, dispute flow and "Report IPR infringement" link.', 'Very long legal footer.'),
'temu': ('M', 'Safety centre, "Report suspicious activity", product recalls and purchase protection, all in the footer.', 'Forced games and pop-ups (EU made them remove some).'),
'shein': ('M', '"How to order", "How to track" and size-guide pages for every shopper; points and coupons.', '3.6 MB home page HTML.'),
'walmart': ('MB', '"Reorder my items", Lists and Registries for repeat buyers; a visible "Delete account" link.', ''),
'noon': ('M', 'Fast-delivery lane (noon Minutes) and an Arabic/English switch: a model for Urdu/English.', ''),
'myntra': ('M', 'Fashion-first app with Insider loyalty tiers and size & fit advice.', ''),
'etsy': ('M', 'Seller shop pages, maker stories, gift mode and personalisation fields: for when EFILYM opens to other sellers.', ''),
'khaadi': ('B', 'Its own typeface, video hero (13 videos), "Cloth care" page and a "Now happening" feed.', ''),
'sapphire': ('B', 'Fabric glossary, denim fit guide, store locator, Safepay guide, PKR/USD/AED/GBP switch for overseas buyers.', ''),
'outfitters': ('B', 'Lookbook campaign pages, "Complete the look", BaadMay pay-later, mobile app pages.', 'Heaviest page tested: 37 videos and 5.2 MB HTML on the home page.'),
'jdot': ('B', 'Woman / Man / Teens / Kids / Fragrance split, celebrity picks, reviews and "Recently viewed" on product pages.', ''),
'gulahmed': ('B', 'WhatsApp support, Rewards, Lookbook, app, and country stores (PK, UAE, UK, BD).', ''),
'limelight': ('B', 'Price-point collections (the "4999 Edit") and a simple footer: tracking, policies, FAQ, stores.', ''),
'alkaram': ('B', 'Shop by category, collection and occasion; downloadable catalogues; a separate international store.', ''),
'mariab': ('B', 'Live video shopping page, bridal page with bridal FAQs, flip-book lookbook.', 'Footer almost empty on the home page.'),
'nike': ('B', 'Membership, Get Help hub, gift cards, corporate sales, and discounts for students, teachers, military and medics.', ''),
'adidas': ('B', 'adiClub points, product customisation and size recommendations.', ''),
'zara': ('B', 'Full-screen photography with almost no text: the closest model for a calm, non-dashboard home page.', ''),
'hm': ('B', 'Membership, "find in store" and sustainability pages.', ''),
'uniqlo': ('B', 'Product-technology explainers (HEATTECH, AIRism) and size advice by height and weight.', ''),
'gymshark': ('B', '"Submit a fake" page against counterfeits, refer a friend, loyalty, student discount, factory list.', ''),
'asos': ('MB', '"See my fit" on models of different sizes, a paid delivery pass, and visual "style match" search.', ''),
'skims': ('B', 'Self-serve Return Center, order & return tracking, size guides, rewards that unlock free returns.', ''),
'on': ('B', 'Membership, refer a friend, resale shop, athlete stories, supplier portal, security-report page.', ''),
'alo': ('B', 'Community: studios, events, wellness club and an ambassador "Pro Program"; reviews page.', ''),
'sephora': ('M', 'Beauty Insider tiers, virtual try-on, shade finder, reviews filtered by skin type.', ''),
'glossier': ('B', '"Authorized retailers" list (fights fakes), editorial site (Into The Gloss), events, student discount.', ''),
'fenty': ('B', 'Phone and email in the footer, sets & minis, award winners, founder\'s picks.', ''),
'rarebeauty': ('B', 'Shade finder in the main menu and a live shade-match chat; mission page (Rare Impact).', ''),
'ordinary': ('B', 'Regimen builder: answer questions, get a routine, save 10% on 3+ items.', ''),
'aesop': ('B', 'Calm editorial type, consultations and gift wrapping; very few words per screen.', ''),
'apple': ('B', 'Compare models, trade-in, monthly payments, order status; product stories told with scroll and video.', ''),
'samsung': ('B', 'Trade-in, Care+ protection, certified renewed, request and track a repair online.', ''),
'dyson': ('B', 'Product demos, register your machine, owner support hub.', ''),
'nothing': ('B', 'Bold monochrome brand, smooth scrolling (Lenis), community, beta programme, brand-assets page.', ''),
'oura': ('B', '"Not sure which one?" chooser, "Buy with confidence", sizing guide, pay later (Klarna, Affirm).', ''),
'bose': ('B', 'Protection plan on the product page, trade-in, refurbished, corporate gifting.', ''),
'xiaomi': ('B', 'Community, product review pages, flash sales and a clear price ladder.', ''),
'te': ('B', 'Tiny menu, strong identity, product guides and downloads.', ''),
'ikea': ('B', 'Shop by room, services (delivery, assembly), membership, delivery price shown up front.', ''),
'muji': ('B', 'Counterfeit notice, size & care page, catalogues, referral and rewards.', ''),
'allbirds': ('B', 'Materials story, shoe care, community offers, patents.', ''),
'bellroy': ('B', 'Extended warranty, repair programme, cleaning & care, bundles, corporate gifting, affiliates.', ''),
'ridge': ('B', 'Lifetime warranty, comparison pages and bundles.', ''),
'ourplace': ('B', 'Care & use guides that also bring search traffic; Yotpo + Trustpilot reviews.', ''),
'away': ('B', 'Compare tool, personalise your product, pre-owned shop, gift concierge, store phone numbers in the footer.', ''),
'liquiddeath': ('B', 'Personality: points club ("Earn Skulls"), a mini game, merch drops, collabs, water-quality reports.', ''),
}

def thumb(src, dst, w=560, h=350):
    try:
        im = Image.open(src).convert('RGB')
        im = im.crop((0, 0, im.width, int(im.width * h / w)))
        im = im.resize((w, h), Image.LANCZOS)
        im.save(dst, 'WEBP', quality=72)
        return True
    except Exception:
        return False

out = []
for s in sites:
    r = raw.get(s['id'], {})
    t = r.get('tech') or {}
    kind, copy, avoid = N[s['id']]
    ok = bool(r.get('ok'))
    hasShot = ok and thumb(f"{R}/shots/{s['id']}.jpg", f"{SITE}/img/{s['id']}.webp")
    platform = 'Shopify' if t.get('shopify') else 'Salesforce' if t.get('salesforce') else 'Next.js' if t.get('nextjs') else ''
    motion = []
    if t.get('autoplayVideo') or (t.get('videoCount') or 0) > 0: motion.append(f"{t.get('videoCount')} video")
    for k, lab in [('lenis', 'smooth scroll'), ('swiper', 'Swiper carousel'), ('splide', 'Splide carousel'), ('slick', 'Slick carousel'), ('webglCanvas', 'WebGL'), ('gsap', 'GSAP'), ('lottie', 'Lottie'), ('threejs', 'three.js')]:
        if t.get(k): motion.append(lab)
    m = sm.get(s['id'], {})
    out.append({
        'id': s['id'], 'name': s['name'], 'url': s['url'], 'cat': s['cat'], 'kind': kind,
        'copy': copy, 'avoid': avoid, 'ok': ok, 'shot': f"img/{s['id']}.webp" if hasShot else '',
        'features': r.get('features', []) if ok else [],
        'platform': platform, 'motion': motion,
        'reviews': t.get('reviews', []), 'bnpl': t.get('bnplVendor', []), 'search': t.get('searchVendor', []),
        'chat': t.get('chat', []),
        'nav': [l['t'] for l in (r.get('navLinks') or [])][:14] if ok else [],
        'footer': [l['t'] for l in (r.get('footer') or []) if len(l['t']) < 40 and 'opens in' not in l['t'].lower()][:30] if ok else [],
        'social': r.get('social', []),
        'load': round(r.get('loadMs', 0) / 1000, 1) if ok else None,
        'htmlKB': t.get('htmlKB') if ok else None,
        'agentsMd': any('agents.md' in p for p in m.get('infoPages', [])),
        'sitemap': bool(m.get('urlSample')),
    })

json.dump(out, open(SITE + '/sites.json', 'w'), separators=(',', ':'))

okc = [o for o in out if o['ok']]
print('crawled', len(okc), 'shots', sum(1 for o in out if o['shot']), 'agentsMd', sum(o['agentsMd'] for o in out), 'shopify', sum(o['platform'] == 'Shopify' for o in out))
print('size', sum(os.path.getsize(SITE + '/img/' + f) for f in os.listdir(SITE + '/img')) // 1024, 'KB')
