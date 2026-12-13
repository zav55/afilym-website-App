"""Builds the six collection pages. Each has its own tokens, hero device and closing move.
Run: python3 app/_build/build_collections.py  (writes app/<collection>.html)"""
from pathlib import Path

APP = Path(__file__).resolve().parent.parent
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Geist:wght@400;500;600&display=swap" rel="stylesheet">'
ORDER = ['hoodies', 'shoes', 'tech', 'watches', 'skincare', 'perfume']
NAMES = {'hoodies': 'Hoodies', 'shoes': 'Shoes', 'tech': 'Tech', 'watches': 'Watches', 'skincare': 'Skincare', 'perfume': 'Perfume'}


def img(n, large=False):
    return f'img/{n}{"-l" if large else ""}.webp'


def nxt(c):
    return ORDER[(ORDER.index(c) + 1) % 6]


CURRENT = ' aria-current="page"'  # kept out of the f-string: Python before 3.12 rejects a backslash there


def foot(c):
    return f'''<footer class="cfoot">
        <a class="e-mark" href="index.html">EFILYM</a>
        <nav aria-label="All collections">{''.join(f'<a href="{k}.html"{CURRENT if k == c else ""}>{NAMES[k]}</a>' for k in ORDER)}<a href="process.html">How we work</a></nav>
        <p class="e-demo">Shahpur Sadar, Sargodha · 0326 8639654 · Example store for investors: photos are placeholders, nothing is sold.</p>
      </footer>'''


SHOP = '''<section class="shop" id="shop" aria-labelledby="shop-h">
    <div class="e-filters"><div class="sc-wrap e-filters__in">
      <h2 id="shop-h" class="e-visually-hidden">{name}: all products</h2>
      <div class="e-chips" data-e-chips role="group" aria-label="Filter by type" style="display:flex;gap:.5rem"></div>
      <span class="e-count" data-e-countlabel aria-live="polite"></span>
      <label class="e-sort">Sort <select data-e-sort><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></label>
    </div></div>
    <div class="sc-wrap"><div class="e-grid" data-e-grid></div></div>
  </section>'''

BASE_CSS = '''
  .cfoot { display: flex; flex-wrap: wrap; align-items: center; gap: .8rem 2rem; padding: 1.25rem var(--sc-gutter); font-size: .85rem; border-top: 1px solid var(--e-line); }
  .cfoot nav { display: flex; flex-wrap: wrap; gap: .3rem 1rem; }
  .cfoot nav a { text-decoration: none; opacity: .8; padding-block: .5rem; }
  .cfoot nav a:hover, .cfoot nav a[aria-current] { opacity: 1; text-decoration: underline; }
  .cfoot .e-demo { margin: 0 0 0 auto; color: inherit; opacity: .7; }
  .close { display: grid; grid-template-rows: 1fr auto; }
  .cta-row { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 1.6rem; }
'''

PAGES = {}

# ---------------------------------------------------------------- HOODIES
PAGES['hoodies'] = dict(
    title='Hoodies & sweats', line='Heavy fleece, cut roomy, made to be worn every day.',
    tokens='--sc-canvas:#EFEEEA;--sc-surface:#E4E2DC;--sc-ink:#161616;--sc-ink-soft:#55524C;--sc-accent:#C8452B;--sc-accent-ink:#FFFFFF;',
    grid_js="{ band: { after: 3, html: '<div class=\"e-band\"><img src=\"img/hoodies-campaign-04-l.webp\" alt=\"\" loading=\"lazy\"><div><h3 class=\"sc-display sc-display--md\">Made for the cold months.</h3><p>Brushed inside, heavy outside, cut with room to layer.</p></div></div>' } }",
    css='''
  .hh { overflow: hidden; background: #d9d7d1; }
  .hh__bg { position: absolute; inset: -8% 0 0; width: 100%; height: 116%; object-fit: cover; object-position: 50% 20%; }
  .hh__word { position: absolute; left: 0; right: 0; top: 50%; translate: 0 -62%; margin: 0; text-align: center; font-family: var(--sc-font-display); font-weight: 900; font-size: clamp(4.5rem, 21vw, 21rem); letter-spacing: -.05em; line-height: .8; color: #f6f4ef; mix-blend-mode: normal; z-index: 1; }
  .hh__front { position: absolute; z-index: 2; right: 7vw; bottom: -6vh; width: clamp(150px, 22vw, 330px); aspect-ratio: 3/4; object-fit: cover; box-shadow: 0 30px 60px -20px rgba(0,0,0,.45); }
  .hh__copy { position: absolute; z-index: 3; left: var(--sc-gutter); bottom: 9vh; max-width: 24rem; color: #fff; }
  .hh__copy p { margin: 0 0 1rem; font-size: 1.05rem; text-shadow: 0 1px 14px rgba(0,0,0,.35); }
  .hh::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(0deg, rgba(0,0,0,.42), transparent); z-index: 1; }
  .e-grid { --e-cols: 3; --e-gap: 1.5rem 1.25rem; --e-tile: #E4E2DC; }
  .duo { display: grid; grid-template-columns: 1.15fr .85fr; gap: clamp(1rem, 3vw, 3rem); align-items: end; }
  .duo figure { margin: 0; } .duo img { width: 100%; aspect-ratio: 4/5; object-fit: cover; }
  .duo figure + figure img { aspect-ratio: 3/4; }
  .duo h2 { margin-bottom: 1rem; }
  .night { background: #0b0b0b; color: #f3f1ec; }
  .night .close__in { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: clamp(1rem, 4vw, 4rem); padding: calc(var(--e-bar-h) + 2rem) var(--sc-gutter) 2rem; }
  .night img { width: 100%; max-height: 74vh; object-fit: cover; aspect-ratio: 3/4; }
  .night .sc-body { color: #c9c5bd; }
  .night .cfoot { border-color: rgba(255,255,255,.14); color: #d9d5cd; }
  @media (max-width: 860px) {
    .hh__word { top: 38%; }
    .hh__front { right: 5vw; bottom: auto; top: 50%; width: 38vw; }
    .duo, .night .close__in { grid-template-columns: 1fr; }
    .night img { max-height: 44vh; }
  }''',
    body='''
  <section data-sc-act="pin" data-sc-span="1.7" aria-label="Hoodies">
    <div data-sc-stage class="hh">
      <img class="hh__bg" src="img/hoodies-onmodel-03-l.webp" alt="A model in a green heavyweight hoodie" data-sc-parallax="-0.12">
      <h1 class="hh__word" data-sc-cue="0 0.9 0" data-sc-kinetic="chars">Hoodies</h1>
      <img class="hh__front" src="img/hoodies-studio-01.webp" alt="" data-sc-parallax="-0.5">
      <div class="hh__copy" data-sc-cue="0 0.7 0">
        <p>Heavy fleece, cut roomy, made to be worn every day.</p>
        <a class="e-btn e-btn--accent" href="#shop">Shop hoodies</a>
      </div>
    </div>
  </section>
  {SHOP}
  <section class="sc-section" data-sc-act="flow" aria-labelledby="duo-h">
    <div class="sc-wrap duo">
      <figure data-sc-reveal="up" data-sc-reveal-at="0.12 0.5"><img src="img/hoodies-campaign-01-l.webp" alt="Two people in matching sweatsuits outdoors" loading="lazy"></figure>
      <div>
        <div class="sc-stack" data-sc-in data-sc-stagger="80">
          <h2 id="duo-h" class="sc-display sc-display--lg">The set, top and bottom.</h2>
          <p class="sc-body">Every hoodie has joggers cut from the same fleece, so the colour matches.</p>
        </div>
        <figure data-sc-reveal="left" data-sc-reveal-at="0.22 0.6" style="margin-top:2rem"><img src="img/hoodies-detail-02.webp" alt="Close-up of fleece and ribbed cuff" loading="lazy"></figure>
      </div>
    </div>
  </section>
  <section data-sc-act="pin" data-sc-span="1.2" data-sc-drift="#0b0b0b" aria-labelledby="close-h">
    <div data-sc-stage class="close night" data-sc-spotlight>
      <div class="close__in">
        <img src="img/hoodies-flash-01-l.webp" alt="A model in a hoodie lit by camera flash at night" loading="lazy" data-sc-cue="0 1 0 0">
        <div>
          <h2 id="close-h" class="sc-display sc-display--lg" data-sc-cue="0 1 0.3 0" data-sc-kinetic="lines">Day to night, the same hoodie.</h2>
          <div class="cta-row"><a class="e-btn e-btn--accent" href="#shop" data-sc-magnet="0.25" data-sc-cue="0 1 0 0" data-sc-rise="0">Shop hoodies</a><a class="e-btn e-btn--ghost" style="color:#f3f1ec;border-color:#f3f1ec" href="shoes.html">Next: Shoes</a></div>
        </div>
      </div>
      {FOOT}
    </div>
  </section>''')

# ---------------------------------------------------------------- SHOES
PAGES['shoes'] = dict(
    title='Shoes & activewear', line='Light runners and trainers for the city and the track.',
    tokens='--sc-canvas:#E6E8EA;--sc-surface:#D9DCDF;--sc-ink:#121417;--sc-ink-soft:#4B5058;--sc-accent:#D7FF3A;--sc-accent-ink:#121417;',
    grid_js="{ band: { after: 4, html: '<div class=\"e-band\" style=\"min-height:52vh\"><img src=\"img/shoes-onfoot-04-l.webp\" alt=\"\" loading=\"lazy\"><div><h3 class=\"sc-display sc-display--md\">Built to be run in.</h3><p>Every pair is tested on road and track before it comes to you.</p></div></div>' } }",
    css='''
  .strip { display: grid; grid-template-rows: auto 1fr; padding: calc(var(--e-bar-h) + 1rem) var(--sc-gutter) 1.5rem; gap: 1.25rem; }
  .strip__head { display: flex; align-items: end; justify-content: space-between; gap: 2rem; }
  .strip__head h1 { margin: 0; }
  .strip__head p { margin: 0; max-width: 22rem; }
  .strip__row { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; min-height: 0; }
  .strip__row figure { position: relative; margin: 0; overflow: hidden; min-height: 0; }
  .strip__row img { width: 100%; height: 100%; object-fit: cover; }
  .strip__row figcaption { position: absolute; left: .8rem; bottom: .7rem; font-size: .85rem; font-weight: 600; color: #fff; text-shadow: 0 1px 8px rgba(0,0,0,.5); }
  .e-grid { --e-cols: 4; --e-gap: 1rem; --e-tile: #D9DCDF; --e-ratio: 4/5; }
  .run { background: #121417; color: #eef0f2; }
  .run .rail { height: 100%; align-items: center; gap: 1rem; padding-inline: var(--sc-gutter); }
  .run .rail__lead { flex: none; width: min(380px, 80vw); }
  .run .rail__lead .sc-body { color: #b9bec6; }
  .run .shot { flex: none; width: min(34vw, 520px); }
  .run .shot img { width: 100%; height: 66vh; object-fit: cover; }
  .run .shot p { margin: .6rem 0 0; font-size: .9rem; color: #b9bec6; }
  .run .last { flex: none; width: min(460px, 86vw); padding-right: var(--sc-gutter); }
  .run .cfoot { border: 0; padding: 1.5rem 0 0; color: #b9bec6; }
  .run .cfoot .e-demo { margin: 0; }
  @media (max-width: 860px) {
    .strip__head { flex-direction: column; align-items: start; gap: .6rem; }
    .strip__row { grid-template-columns: repeat(2, 1fr); grid-template-rows: 1fr 1fr; }
    .run .shot { width: 74vw; } .run .shot img { height: 52vh; }
  }''',
    body='''
  <section data-sc-act="pin" data-sc-span="2.4" aria-labelledby="hero-h">
    <div data-sc-stage class="strip">
      <div class="strip__head">
        <h1 id="hero-h" class="sc-display sc-display--xl" data-sc-cue="0 0.95 0" data-sc-kinetic="words">One shoe, four lights.</h1>
        <p class="sc-body" data-sc-cue="0 0.95 0">Light runners and trainers for the city and the track. <a href="#shop">Shop shoes</a></p>
      </div>
      <div class="strip__row">
        <figure><img src="img/shoes-studio-01-l.webp" alt="A black running shoe on a grey studio floor"><figcaption>Studio</figcaption></figure>
        <figure data-sc-reveal="up" data-sc-reveal-at="0.12 0.34"><img src="img/shoes-darkhero-01-l.webp" alt="A shoe lit hard against black"><figcaption>Night</figcaption></figure>
        <figure data-sc-reveal="up" data-sc-reveal-at="0.34 0.56"><img src="img/shoes-onfoot-02-l.webp" alt="Running shoes worn on a road"><figcaption>On foot</figcaption></figure>
        <figure data-sc-reveal="up" data-sc-reveal-at="0.56 0.78"><img src="img/shoes-detail-01-l.webp" alt="Close-up of the sole and laces"><figcaption>Detail</figcaption></figure>
      </div>
    </div>
  </section>
  {SHOP}
  <section data-sc-act="pan" data-sc-span="3.2" aria-labelledby="run-h">
    <div data-sc-stage class="run">
      <div class="rail" data-sc-pan="0">
        <div class="rail__lead sc-stack" data-sc-in>
          <h2 id="run-h" class="sc-display sc-display--lg">In motion.</h2>
          <p class="sc-body">Tested on road and track before they come to you.</p>
        </div>
        <figure class="shot"><div data-sc-tilt="5"><img src="img/shoes-motion-01-l.webp" alt="A runner mid-stride on a track" loading="lazy"></div><p>Track</p></figure>
        <figure class="shot"><div data-sc-tilt="5"><img src="img/shoes-motion-02-l.webp" alt="A runner on a city street" loading="lazy"></div><p>City</p></figure>
        <figure class="shot"><div data-sc-tilt="5"><img src="img/shoes-motion-05-l.webp" alt="A jump caught mid-air" loading="lazy"></div><p>Training</p></figure>
        <figure class="shot"><div data-sc-tilt="5"><img src="img/shoes-activewear-01-l.webp" alt="Activewear on a model" loading="lazy"></div><p>Activewear</p></figure>
        <div class="last">
          <h2 class="sc-display sc-display--md">Find your pair.</h2>
          <div class="cta-row"><a class="e-btn e-btn--accent" href="#shop" data-sc-magnet="0.25">Shop shoes</a><a class="e-btn e-btn--ghost" style="color:#eef0f2;border-color:#eef0f2" href="tech.html">Next: Tech</a></div>
          {FOOT}
        </div>
      </div>
    </div>
  </section>''')

# ---------------------------------------------------------------- TECH
PAGES['tech'] = dict(
    title='Tech', line='Watches, earbuds, headphones and power that keep up.',
    tokens='--sc-canvas:#0E0E0E;--sc-surface:#171717;--sc-ink:#F2F2F2;--sc-ink-soft:#A6A6A6;--sc-accent:#5CE1E6;--sc-accent-ink:#0E0E0E;',
    grid_js="{ sub: 'spec' }",
    css='''
  .field { display: grid; grid-template-rows: 1fr auto; padding: calc(var(--e-bar-h) + 1rem) var(--sc-gutter) 2rem; }
  .field__row { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 1rem; align-items: center; }
  .field__row img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 6px; }
  .field__row img:nth-child(2) { transform: translateY(-3vh); }
  .field__copy { display: flex; justify-content: space-between; align-items: end; gap: 2rem; }
  .field__copy h1 { margin: 0; }
  .field__copy p { margin: 0; max-width: 22rem; }
  [data-sc-spotlight]::after { background: radial-gradient(520px circle at var(--sc-mx) var(--sc-my), rgba(92,225,230,.16), transparent 60%); }
  .e-grid { --e-cols: 4; --e-gap: 1rem; --e-tile: #171717; --e-ratio: 1/1; --e-card-r: 8px; }
  .e-filters { background: #0E0E0E; }
  .e-chip { border-color: #333; }
  .e-quick { background: var(--sc-accent); color: var(--sc-accent-ink); }
  .why { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
  .why h3 { font-family: var(--sc-font-display); font-size: 1.25rem; margin: 0 0 .5rem; }
  .why p { margin: 0; color: var(--sc-ink-soft); }
  .tail { background: #070707; }
  .tail .rail { height: 100%; align-items: center; gap: 1.25rem; padding-inline: var(--sc-gutter); }
  .tail .rail__lead { flex: none; width: min(360px, 80vw); }
  .tail .pc { flex: none; width: min(28vw, 400px); text-decoration: none; }
  .tail .pc img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; }
  .tail .pc span { display: flex; justify-content: space-between; margin-top: .6rem; font-size: .95rem; }
  .tail .last { flex: none; width: min(460px, 86vw); padding-right: var(--sc-gutter); }
  .tail .cfoot { border: 0; padding: 1.5rem 0 0; color: var(--sc-ink-soft); }
  .tail .cfoot .e-demo { margin: 0; }
  @media (max-width: 860px) {
    .field__row { grid-template-columns: 1fr 1fr; } .field__row img:nth-child(3) { display: none; }
    .field__copy { flex-direction: column; align-items: start; gap: .6rem; }
    .why { grid-template-columns: 1fr; }
    .tail .pc { width: 66vw; }
  }''',
    body='''
  <section data-sc-act="pin" data-sc-span="1.4" aria-labelledby="hero-h">
    <div data-sc-stage class="field" data-sc-spotlight>
      <div class="field__row">
        <img src="img/tech-dark-01-l.webp" alt="Earbuds and case on black" data-sc-cue="0 0.9 0">
        <img src="img/tech-dark-02-l.webp" alt="A smartwatch on black" data-sc-cue="0 0.9 0">
        <img src="img/tech-dark-03-l.webp" alt="Headphones on black" data-sc-cue="0 0.9 0">
      </div>
      <div class="field__copy">
        <h1 id="hero-h" class="sc-display sc-display--xl" data-sc-cue="0 0.9 0" data-sc-kinetic="words">Tech that keeps up.</h1>
        <p class="sc-body" data-sc-cue="0 0.9 0">Watches, earbuds, headphones and power.</p>
      </div>
    </div>
  </section>
  {SHOP}
  <section class="sc-section" data-sc-act="flow" aria-labelledby="why-h">
    <div class="sc-wrap sc-stack">
      <h2 id="why-h" class="sc-display sc-display--lg" data-sc-in>What every device comes with.</h2>
      <div class="why" data-sc-in data-sc-stagger="90">
        <div><h3>Local warranty</h3><p>Claims handled in Pakistan, not shipped abroad.</p></div>
        <div><h3>Pakistani plugs</h3><p>Chargers that fit the sockets you have at home.</p></div>
        <div><h3>Set up help</h3><p>Message us on WhatsApp and we walk you through pairing.</p></div>
      </div>
    </div>
  </section>
  <section data-sc-act="pan" data-sc-span="3" aria-labelledby="tail-h">
    <div data-sc-stage class="tail">
      <div class="rail" data-sc-pan="0" data-tech-rail>
        <div class="rail__lead sc-stack">
          <h2 id="tail-h" class="sc-display sc-display--lg">The full line.</h2>
          <p class="sc-body">Seven devices, one charger habit.</p>
        </div>
        <!-- products injected -->
        <div class="last">
          <h2 class="sc-display sc-display--md">Pick yours.</h2>
          <div class="cta-row"><a class="e-btn e-btn--accent" href="#shop" data-sc-magnet="0.25">Shop tech</a><a class="e-btn e-btn--ghost" href="watches.html">Next: Watches</a></div>
          {FOOT}
        </div>
      </div>
    </div>
  </section>''',
    extra_js='''
  var rail = document.querySelector('[data-tech-rail]'), last = rail.querySelector('.last');
  S.E.products.filter(function (p) { return p.c === 'tech'; }).forEach(function (p) {
    last.insertAdjacentHTML('beforebegin', '<a class="pc" href="product.html#' + p.id + '"><div data-sc-tilt="7"><img src="' + S.img(p.img[1] || p.img[0]) + '" alt="' + S.esc(p.t) + '" loading="lazy"></div><span><b>' + S.esc(p.t) + '</b><span>' + S.rs(p.p) + '</span></span></a>');
  });''')

# ---------------------------------------------------------------- WATCHES
PAGES['watches'] = dict(
    title='Watches', line='Steel, sapphire and quiet dials.',
    tokens='--sc-canvas:#F1F1EF;--sc-surface:#E6E6E3;--sc-ink:#151515;--sc-ink-soft:#56565A;--sc-accent:#1F3A5F;--sc-accent-ink:#FFFFFF;',
    grid_js="{ band: { after: 2, html: '<div class=\"e-band\" style=\"grid-column: span 2; min-height: 100%\"><img src=\"img/watches-wrist-03-l.webp\" alt=\"\" loading=\"lazy\"><div><h3 class=\"sc-display sc-display--md\">Worn, not kept in a box.</h3><p>Sapphire on every model in this line.</p></div></div>' } }",
    css='''
  .e-bar:not(.is-solid) { color: #fff; }
  .dial { overflow: hidden; background: #0f1012; }
  .dial__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: 52% 48%; transform: scale(calc(1 + var(--sc-p, 0) * 1.5)); }
  .dial::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(8,10,14,.55), transparent 55%), rgba(8,10,14, calc(.12 + var(--sc-p, 0) * .5)); }
  .dial__a, .dial__b { position: absolute; z-index: 1; color: #fff; }
  .dial__a { left: var(--sc-gutter); bottom: 10vh; max-width: 30rem; }
  .dial__a p { color: rgba(255,255,255,.85); margin: .8rem 0 0; }
  .dial__b { right: var(--sc-gutter); bottom: 10vh; max-width: 28rem; text-align: right; }
  .dial__b .sc-body { color: rgba(255,255,255,.85); margin-left: auto; }
  .e-grid { --e-cols: 3; --e-gap: 1.25rem; --e-tile: #E6E6E3; --e-ratio: 4/5; }
  .e-band { grid-column: span 2 !important; }
  .twoup { display: grid; grid-template-rows: 1fr auto; }
  .twoup__in { display: grid; grid-template-columns: 1fr 1fr; }
  .twoup a { position: relative; overflow: hidden; color: #fff; text-decoration: none; }
  .twoup a img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 1s cubic-bezier(.2,.7,.2,1); }
  .twoup a:hover img { transform: scale(1.04); }
  .twoup a::after { content: ""; position: absolute; inset: 40% 0 0; background: linear-gradient(0deg, rgba(0,0,0,.6), transparent); }
  .twoup a div { position: absolute; z-index: 1; left: 2rem; bottom: 2rem; }
  .twoup a p { margin: .4rem 0 0; color: rgba(255,255,255,.86); }
  .twoup .cfoot { background: var(--sc-canvas); }
  @media (max-width: 860px) {
    .dial__b { left: var(--sc-gutter); text-align: left; } .dial__b .sc-body { margin-left: 0; }
    .twoup__in { grid-template-columns: 1fr; }
    .e-band { grid-column: 1 / -1 !important; min-height: 46vh !important; }
  }''',
    body='''
  <section data-sc-act="pin" data-sc-span="2.2" aria-labelledby="hero-h">
    <div data-sc-stage class="dial">
      <img class="dial__img" src="img/watches-macro-01-l.webp" alt="Macro photo of a watch dial">
      <div class="dial__a" data-sc-cue="0 0.4 0">
        <h1 id="hero-h" class="sc-display sc-display--xl" data-sc-kinetic="words">Quiet dials.</h1>
        <p>Steel, sapphire and nothing extra.</p>
      </div>
      <div class="dial__b" data-sc-cue="0.5">
        <h2 class="sc-display sc-display--lg" data-sc-kinetic="lines">Closer than a shop window.</h2>
        <p class="sc-body">Every watch photographed this close before it is listed.</p>
        <div class="cta-row" style="justify-content:inherit"><a class="e-btn e-btn--accent" href="#shop">Shop watches</a></div>
      </div>
    </div>
  </section>
  {SHOP}
  <section data-sc-act="pin" data-sc-span="1.2" aria-labelledby="close-h">
    <div data-sc-stage class="twoup">
      <h2 id="close-h" class="e-visually-hidden">Dress or sport</h2>
      <div class="twoup__in">
        <a href="#shop" data-watch-type="Dress" data-sc-reveal="right" data-sc-reveal-at="0 0.35"><img src="img/watches-stilllife-02-l.webp" alt="" loading="lazy"><div><h3 class="sc-display sc-display--lg">Dress</h3><p>Thin cases, leather and quiet dials.</p></div></a>
        <a href="#shop" data-watch-type="Sport" data-sc-reveal="left" data-sc-reveal-at="0.08 0.42"><img src="img/watches-nature-04-l.webp" alt="" loading="lazy"><div><h3 class="sc-display sc-display--lg">Sport</h3><p>Steel bracelets and water resistance.</p></div></a>
      </div>
      {FOOT}
    </div>
  </section>''',
    extra_js='''
  document.querySelectorAll('[data-watch-type]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = a.getAttribute('data-watch-type');
      setTimeout(function () { var b = document.querySelector('[data-e-chips] [data-t="' + t + '"]'); b && b.click(); }, 50);
    });
  });''')

# ---------------------------------------------------------------- SKINCARE
PAGES['skincare'] = dict(
    title='Skincare', line='Simple routines for our heat and our water.',
    tokens='--sc-canvas:#FAFAF8;--sc-surface:#F1F1EE;--sc-ink:#1B1B1B;--sc-ink-soft:#585854;--sc-accent:#2F6B5A;--sc-accent-ink:#FFFFFF;',
    grid_js="{ band: { after: 1, html: '<div class=\"e-band\" style=\"grid-column: span 1; min-height: 0; aspect-ratio: 3/4\"><img src=\"img/skincare-skinclose-01-l.webp\" alt=\"\" loading=\"lazy\"><div><h3 style=\"font-family:var(--sc-font-display);margin:0\">Light on skin.</h3><p>Textures that sink in fast in humid weather.</p></div></div>' } }",
    css='''
  .bars { display: grid; grid-template-rows: auto 1fr; gap: 1.25rem; padding: calc(var(--e-bar-h) + 1rem) var(--sc-gutter) 1.5rem; }
  .bars__head { display: flex; justify-content: space-between; align-items: end; gap: 2rem; }
  .bars__head h1 { margin: 0; } .bars__head p { margin: 0; max-width: 22rem; }
  .bars__row { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; min-height: 0; }
  .bar { position: relative; display: flex; flex-direction: column; justify-content: end; padding: 1.25rem; text-decoration: none; color: #1b1b1b; overflow: hidden; }
  .bar img { position: absolute; left: 50%; top: 8%; width: 70%; aspect-ratio: 1; object-fit: cover; translate: -50% 0; border-radius: 50%; mix-blend-mode: multiply; }
  .bar h2 { position: relative; font-family: var(--sc-font-display); font-weight: 800; font-size: clamp(1.4rem, 2.4vw, 2.2rem); margin: 0; letter-spacing: -.02em; }
  .bar p { position: relative; margin: .4rem 0 0; font-size: .92rem; color: #3b3b38; }
  .bar:hover h2 { text-decoration: underline; }
  .e-grid { --e-cols: 4; --e-gap: 1rem; --e-tile: #F1F1EE; --e-ratio: 3/4; }
  .lab { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(1rem, 4vw, 4rem); align-items: center; }
  .lab__img { overflow: hidden; } .lab__img img { width: 100%; aspect-ratio: 1; object-fit: cover; }
  .kin { display: grid; grid-template-rows: 1fr auto; background: #2F6B5A; color: #F4F7F5; }
  .kin__in { align-self: center; padding: calc(var(--e-bar-h) + 1rem) var(--sc-gutter) 2rem; max-width: 70rem; }
  .kin h2 { font-size: clamp(2.6rem, 7.4vw, 7rem); margin: 0; }
  .kin .cfoot { border-color: rgba(255,255,255,.2); }
  @media (max-width: 860px) {
    .bars__head { flex-direction: column; align-items: start; gap: .5rem; }
    .bars__row { grid-template-columns: 1fr 1fr; } .bar { padding: .9rem; } .bar img { width: 56%; top: 6%; }
    .lab { grid-template-columns: 1fr; }
    .e-band { grid-column: 1/-1 !important; aspect-ratio: auto !important; min-height: 46vh !important; }
  }''',
    body='''
  <section data-sc-act="pin" data-sc-span="2.2" aria-labelledby="hero-h">
    <div data-sc-stage class="bars">
      <div class="bars__head">
        <h1 id="hero-h" class="sc-display sc-display--xl" data-sc-cue="0 0.95 0" data-sc-kinetic="words">Start with your skin.</h1>
        <p class="sc-body" data-sc-cue="0 0.95 0">Pick what bothers you most. Simple routines for our heat and our water.</p>
      </div>
      <div class="bars__row">
        <a class="bar" href="product.html#k-barrier" style="background:#E9D8C4"><img src="img/skincare-clinicwhite-03.webp" alt=""><h2>Dry and tight</h2><p>Barrier cream</p></a>
        <a class="bar" href="product.html#k-cleanser" style="background:#CFE3D6" data-sc-reveal="up" data-sc-reveal-at="0.14 0.34"><img src="img/skincare-clinicwhite-01.webp" alt=""><h2>Oily by noon</h2><p>Gel cleanser</p></a>
        <a class="bar" href="product.html#k-serum" style="background:#F2E2A8" data-sc-reveal="up" data-sc-reveal-at="0.34 0.54"><img src="img/skincare-liquidmacro-01.webp" alt=""><h2>Dull and tired</h2><p>Brightening serum</p></a>
        <a class="bar" href="product.html#k-peptide" style="background:#EBCFCF" data-sc-reveal="up" data-sc-reveal-at="0.54 0.74"><img src="img/skincare-colorblock-03.webp" alt=""><h2>Red and sensitive</h2><p>Calming peptide cream</p></a>
      </div>
    </div>
  </section>
  {SHOP}
  <section class="sc-section" data-sc-act="flow" aria-labelledby="lab-h">
    <div class="sc-wrap lab">
      <div class="lab__img"><img src="img/skincare-liquidmacro-02-l.webp" alt="A drop of serum close up" loading="lazy" data-sc-parallax="-0.08"></div>
      <div class="sc-stack" data-sc-in data-sc-stagger="80">
        <h2 id="lab-h" class="sc-display sc-display--lg">Three steps. That is the routine.</h2>
        <p class="sc-body">Cleanse, treat, moisturise. Morning and night. Every product lists what is inside on the front, in plain words.</p>
        <p><a class="e-btn" href="product.html#k-duo">See the starter set</a></p>
      </div>
    </div>
  </section>
  <section data-sc-act="pin" data-sc-span="1.15" aria-labelledby="close-h">
    <div data-sc-stage class="kin">
      <div class="kin__in">
        <h2 id="close-h" class="sc-display" data-sc-cue="0 1 0.3 0" data-sc-kinetic="words">Less on the shelf. More on your skin.</h2>
        <div class="cta-row"><a class="e-btn" style="background:#F4F7F5;color:#1b1b1b;border-color:#F4F7F5" href="#shop" data-sc-magnet="0.25" data-sc-cue="0 1 0 0" data-sc-rise="0">Shop skincare</a><a class="e-btn e-btn--ghost" style="color:#F4F7F5;border-color:#F4F7F5" href="perfume.html">Next: Perfume</a></div>
      </div>
      {FOOT}
    </div>
  </section>''')

# ---------------------------------------------------------------- PERFUME
PAGES['perfume'] = dict(
    title='Perfume', line='Scents built from oud, rose, citrus and wood.',
    tokens='--sc-canvas:#FFFFFF;--sc-surface:#F4F2EF;--sc-ink:#171512;--sc-ink-soft:#5A554E;--sc-accent:#7A1F2B;--sc-accent-ink:#FFFFFF;',
    grid_js="{}",
    css='''
  .ed { min-height: 100svh; display: grid; grid-template-columns: 1fr 1fr; align-items: stretch; padding-top: var(--e-bar-h); }
  .ed__copy { display: flex; flex-direction: column; justify-content: end; padding: 3rem var(--sc-gutter) 10vh; }
  .ed__copy h1 { margin: 0 0 1.2rem; }
  .ed__copy .sc-body { margin-bottom: 1.6rem; }
  .ed__img { position: relative; overflow: hidden; animation: ed-wipe 1.3s cubic-bezier(.7,0,.2,1) .15s both; }
  .ed__img img { position: absolute; inset: -6% 0; width: 100%; height: 112%; object-fit: cover; }
  @keyframes ed-wipe { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0 0 0 0); } }
  .e-grid { --e-cols: 3; --e-gap: 2.5rem 1.5rem; --e-tile: #F4F2EF; --e-ratio: 4/5; --e-card-r: 0; }
  .scents { display: grid; grid-template-rows: auto 1fr auto; background: #15110F; color: #F1EAE2; padding-top: var(--e-bar-h); }
  .scents__head { padding: 1.5rem var(--sc-gutter) 1rem; display: flex; justify-content: space-between; align-items: end; gap: 2rem; }
  .scents__head h2 { margin: 0; }
  .scents__list { display: grid; grid-template-rows: repeat(3, 1fr); min-height: 0; }
  .scent { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0 var(--sc-gutter); overflow: hidden; color: #F1EAE2; text-decoration: none; border-top: 1px solid rgba(255,255,255,.12); }
  .scent img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .38; transition: opacity .5s, transform 1s cubic-bezier(.2,.7,.2,1); }
  .scent:hover img { opacity: .6; transform: scale(1.03); }
  .scent h3 { position: relative; margin: 0; font-family: var(--sc-font-display); font-weight: 800; font-size: clamp(1.8rem, 4.6vw, 4rem); letter-spacing: -.03em; }
  .scent p { position: relative; margin: 0; max-width: 20rem; text-align: right; color: #d9d0c5; }
  .scents .cfoot { border-color: rgba(255,255,255,.14); color: #d9d0c5; }
  @media (max-width: 860px) {
    .ed { grid-template-columns: 1fr; grid-template-rows: 56svh auto; }
    .ed__img { order: -1; } .ed__copy { padding: 1.5rem var(--sc-gutter) 2.5rem; }
    .scent { flex-direction: column; align-items: start; justify-content: center; } .scent p { text-align: left; }
    .scents__head { flex-direction: column; align-items: start; gap: .5rem; }
  }
  @media (prefers-reduced-motion: reduce) { .ed__img { animation: none; } }''',
    body='''
  <section class="ed" data-sc-act="flow" aria-labelledby="hero-h">
    <div class="ed__copy">
      <h1 id="hero-h" class="sc-display sc-display--xl">Perfume, worn close.</h1>
      <p class="sc-body">Scents built from oud, rose, citrus and wood, blended for long days in warm weather.</p>
      <p><a class="e-btn" href="#shop">Shop perfume</a></p>
    </div>
    <div class="ed__img"><img src="img/perfume-gallerywhite-02-l.webp" alt="A perfume bottle on a white plinth" data-sc-parallax="-0.1"></div>
  </section>
  {SHOP}
  <section data-sc-act="pin" data-sc-span="1.5" data-sc-drift="#15110F" aria-labelledby="close-h">
    <div data-sc-stage class="scents">
      <div class="scents__head">
        <h2 id="close-h" class="sc-display sc-display--lg" data-sc-cue="0 1 0.3 0" data-sc-kinetic="lines">Find it by what it smells like.</h2>
      </div>
      <div class="scents__list">
        <a class="scent" href="product.html#f-santal" data-sc-cue="0 1 0 0"><img src="img/perfume-apothecary-03-l.webp" alt="" loading="lazy"><h3>Oud and wood</h3><p>Warm, smoky, lasts into the night.</p></a>
        <a class="scent" href="product.html#f-rose" data-sc-cue="0 1 0 0"><img src="img/perfume-botanical-01-l.webp" alt="" loading="lazy"><h3>Rose</h3><p>Soft and bright, for every day.</p></a>
        <a class="scent" href="product.html#f-fig" data-sc-cue="0 1 0 0"><img src="img/perfume-outdoor-02-l.webp" alt="" loading="lazy"><h3>Fresh and green</h3><p>Fig, citrus and cut grass for the heat.</p></a>
      </div>
      {FOOT}
    </div>
  </section>''')


def build(c):
    d = PAGES[c]
    body = d['body'].replace('{SHOP}', SHOP.replace('{name}', NAMES[c])).replace('{FOOT}', foot(c))
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{d['title']} · EFILYM</title>
<meta name="description" content="{d['line']}">
<meta name="robots" content="noindex, nofollow">
<meta name="claude:search" content="EFILYM example store, {d['title']} collection page with filters, product grid and bag. Private investor demo.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%23141210'/><text x='16' y='22' font-size='16' text-anchor='middle' fill='%23F3EFE8' font-family='Arial' font-weight='700'>E</text></svg>">
{FONTS}
<link rel="stylesheet" href="assets/scrollcraft.css">
<link rel="stylesheet" href="assets/efilym.css">
<style>
  :root {{ {d['tokens']} }}
{BASE_CSS}{d['css']}
</style>
</head>
<body class="c-{c}">
<span data-sc-progress></span>
<header class="e-bar" data-e-bar></header>
<main id="main">
{body}
</main>
<script src="assets/catalog.js"></script>
<script src="assets/store.js"></script>
<script>
(function () {{
  var S = window.EStore;
  S.grid(document.querySelector('#shop'), '{c}', {d['grid_js']});
{d.get('extra_js', '')}
}})();
</script>
<script src="assets/scrollcraft.js"></script>
<script>ScrollCraft.mount(document.body);</script>
</body>
</html>
'''
    (APP / f'{c}.html').write_text(html)


for c in ORDER:
    build(c)
print('built', ', '.join(ORDER))
