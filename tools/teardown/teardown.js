// Public-only teardown of a marketplace site. Usage: node teardown.js <key>
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const SHOTS = '/home/user/efilym-research/screenshots';
const OUT = path.join(__dirname, 'results');
const FULL = path.join(__dirname, 'full');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(FULL, { recursive: true });

const SITES = {
  daraz: { home: 'https://www.daraz.pk/', robots: 'www.daraz.pk.txt',
    prod: /daraz\.pk\/products\/[^?#]*-i\d+[^?#]*\.html/, cat: /^https:\/\/www\.daraz\.pk\/(?!products|wow|helpcenter|customer|cart|checkout|catalog|shop)[a-z0-9-]+\/?$/ },
  aliexpress: { home: 'https://www.aliexpress.com/', robots: 'www.aliexpress.com.txt',
    prod: /aliexpress\.[a-z.]+\/item\/\d+\.html/, cat: /aliexpress\.[a-z.]+\/category\/\d+\/[^?#]*/ },
  temu: { home: 'https://www.temu.com/', robots: 'www.temu.com.txt', ua: 'claude-user',
    prod: /temu\.com\/[^?#]*-g-\d+\.html/, cat: /temu\.com\/[^?#]*-o3-\d+\.html|temu\.com\/channel\/[^?#]+\.html/ },
  flipkart: { home: 'https://www.flipkart.com/', robots: 'www.flipkart.com.txt',
    prod: /flipkart\.com\/[^?#]+\/p\/itm[a-z0-9]+/, cat: /flipkart\.com\/[^?#]*\/pr\?sid=[^&#]+|flipkart\.com\/[a-z0-9-]+-store$/ },
  shopee: { home: 'https://shopee.ph/', robots: 'shopee.ph.txt',
    prod: /shopee\.ph\/[^?#]*-i\.\d+\.\d+/, cat: /shopee\.ph\/[^?#\/]*-cat\.\d+/ },
  noon: { home: 'https://www.noon.com/uae-en/', robots: 'www.noon.com.txt',
    prod: /noon\.com\/uae-en\/[^?#]+\/p\//, cat: /noon\.com\/uae-en\/[a-z0-9-]+(\/[a-z0-9-]+)?\/?$/ },
  etsy: { home: 'https://www.etsy.com/', robots: 'www.etsy.com.txt',
    prod: /etsy\.com\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?listing\/\d+/, cat: /etsy\.com\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?c\/[a-z0-9-\/]+$/ },
  priceoye: { home: 'https://priceoye.pk/', robots: 'priceoye.pk.txt',
    prod: /^https:\/\/priceoye\.pk\/(mobiles|smart-watches|wireless-earbuds|tablets|laptops)\/[a-z0-9-]+\/[a-z0-9-]+$/, cat: /^https:\/\/priceoye\.pk\/(mobiles|smart-watches|wireless-earbuds|tablets|laptops)$/ },
  ebay: { home: 'https://www.ebay.com/', robots: 'www.ebay.com.txt', ua: 'claude-user', stripQuery: true,
    prod: /ebay\.com\/itm\/\d+/, cat: /ebay\.com\/b\/[^?#]+\/\d+\/bn_\d+|ebay\.com\/b\/[^?#]+\/\d+$/ },
};

// ---------- robots ----------
function parseRobots(file, ua) {
  const txt = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const groups = []; let cur = null, lastUA = false;
  for (let l of txt.split(/\r?\n/)) {
    l = l.split('#')[0].trim(); if (!l.includes(':')) continue;
    const i = l.indexOf(':'); const k = l.slice(0, i).trim().toLowerCase(); const v = l.slice(i + 1).trim();
    if (k === 'user-agent') { if (!lastUA) { cur = { ua: [], r: [] }; groups.push(cur); } cur.ua.push(v.toLowerCase()); lastUA = true; }
    else { lastUA = false; if (cur && (k === 'allow' || k === 'disallow') && v) cur.r.push([k, v]); }
  }
  let g = ua ? groups.filter(x => x.ua.includes(ua)) : [];
  if (!g.length) g = groups.filter(x => x.ua.includes('*'));
  return g.flatMap(x => x.r);
}
function allowed(rules, url) {
  const u = new URL(url); const p = u.pathname + u.search;
  let best = null;
  for (const [k, v] of rules) {
    const re = new RegExp('^' + v.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(p) && (!best || v.length > best[1].length || (v.length === best[1].length && k === 'allow'))) best = [k, v];
  }
  return { ok: !best || best[0] === 'allow', rule: best };
}

// ---------- in-page instrumentation ----------
const INIT = () => {
  window.__perf = { lcp: 0, lcpEl: '', cls: 0 };
  try {
    new PerformanceObserver(l => { for (const e of l.getEntries()) { window.__perf.lcp = e.startTime; window.__perf.lcpEl = (e.element && (e.element.tagName + '.' + (e.element.className || '').toString().slice(0, 60))) || e.url || ''; } }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  } catch (e) {}
};

const ANALYZE = () => {
  const W = window, D = document;
  const g = (k) => { try { return typeof W[k] !== 'undefined'; } catch (e) { return false; } };
  const tech = [];
  const add = (c, n) => { if (c) tech.push(n); };
  add(g('__NEXT_DATA__') || D.getElementById('__NEXT_DATA__') || g('next') || !!D.querySelector('script[src*="/_next/"]'), 'Next.js');
  add(!!W.self && Array.isArray(W.self.__next_f), 'Next.js App Router (RSC)');
  add(g('__NUXT__') || g('$nuxt') || !!D.querySelector('#__nuxt'), 'Nuxt');
  add(g('__VUE__') || !!D.querySelector('[data-v-app]') || [...D.querySelectorAll('*')].slice(0, 3000).some(e => e.__vue__ || e.__vue_app__), 'Vue');
  const reactish = [...D.querySelectorAll('body *')].slice(0, 3000).some(e => Object.keys(e).some(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance') || k.startsWith('__reactContainer'))) || g('React') || !!D.querySelector('[data-reactroot]');
  add(reactish, 'React');
  add(!!D.querySelector('[ng-version]') || g('ng') || g('getAllAngularRootElements'), 'Angular' + ((D.querySelector('[ng-version]') || {}).getAttribute ? ' ' + D.querySelector('[ng-version]').getAttribute('ng-version') : ''));
  add(g('__remixContext'), 'Remix');
  add(g('$MC') || g('$marko') || !!D.querySelector('script[src*="marko"]') || Object.keys(W).some(k => /^\$C_|^\$MC/.test(k)), 'Marko (eBay)');
  add(g('jQuery'), 'jQuery ' + (W.jQuery && W.jQuery.fn && W.jQuery.fn.jquery || ''));
  add(g('__APOLLO_STATE__') || g('__APOLLO_CLIENT__'), 'Apollo GraphQL');
  add(g('__INITIAL_STATE__') || g('__INIT_DATA__') || g('__PRELOADED_STATE__') || g('rawData') || g('__STATE__'), 'SSR state blob');
  add(g('__webpack_require__') || Object.keys(W).some(k => /^webpackChunk/.test(k) || k === 'webpackJsonp'), 'Webpack');
  add(Object.keys(W).some(k => /^__LOADABLE/.test(k)), 'Loadable components');
  add(g('Alpine'), 'Alpine.js'); add(g('Shopify'), 'Shopify'); add(g('Stimulus') || !!D.querySelector('[data-controller]'), 'Stimulus/Hotwire?');
  add(g('lib') && W.lib && W.lib.mtop, 'Alibaba mtop'); add(g('goldlog') || g('aplus') || g('aplus_queue'), 'Alibaba Aplus analytics');
  add(g('dataLayer'), 'GTM dataLayer'); add(g('gtag'), 'gtag (GA4)'); add(g('ga'), 'Universal Analytics ga()');
  add(g('fbq'), 'Meta Pixel'); add(g('ttq'), 'TikTok Pixel'); add(g('_satellite'), 'Adobe Launch'); add(g('s_c_il') || g('AppMeasurement'), 'Adobe Analytics');
  add(g('NREUM') || g('newrelic'), 'New Relic'); add(g('DD_RUM') || g('DD_LOGS'), 'Datadog RUM'); add(g('Sentry') || g('__SENTRY__'), 'Sentry');
  add(g('hj'), 'Hotjar'); add(g('clarity'), 'MS Clarity'); add(g('analytics') && W.analytics && W.analytics.track, 'Segment'); add(g('mParticle'), 'mParticle');
  add(g('snowplow') || g('GlobalSnowplowNamespace'), 'Snowplow'); add(g('branch'), 'Branch.io'); add(g('AF'), 'AppsFlyer'); add(g('pintrk'), 'Pinterest tag'); add(g('snaptr'), 'Snap Pixel');
  add(g('OneTrust') || g('OptanonWrapper'), 'OneTrust CMP'); add(g('_cc') || g('Cookiebot'), 'Cookie CMP'); add(g('grecaptcha'), 'reCAPTCHA');
  add(g('bmak') || g('_abck'), 'Akamai Bot Manager'); add(g('_pxAppId') || Object.keys(W).some(k => /^_px/.test(k)), 'PerimeterX/HUMAN');
  add(g('dtrum') || g('dT_'), 'Dynatrace'); add(g('mixpanel'), 'Mixpanel'); add(g('amplitude'), 'Amplitude'); add(g('optimizely'), 'Optimizely'); add(g('braze') || g('appboy'), 'Braze'); add(g('MoEngage') || g('Moengage'), 'MoEngage'); add(g('webengage'), 'WebEngage'); add(g('clevertap'), 'CleverTap'); add(g('Intercom'), 'Intercom');
  add(g('workbox') || (navigator.serviceWorker && navigator.serviceWorker.controller), 'Service worker');
  add(!!D.querySelector('link[rel=manifest]'), 'Web app manifest');
  const scripts = [...D.scripts].map(s => s.src).filter(Boolean);
  const hosts = {}; scripts.forEach(s => { try { const h = new URL(s).host; hosts[h] = (hosts[h] || 0) + 1; } catch (e) {} });
  const meta = {};
  D.querySelectorAll('meta[name=generator],meta[name=viewport],meta[name=theme-color],meta[name=description],meta[property="og:site_name"]').forEach(m => meta[m.getAttribute('name') || m.getAttribute('property')] = (m.content || '').slice(0, 160));
  const ldjson = [...D.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { const j = JSON.parse(s.textContent); return [].concat(j['@graph'] || j).map(x => x['@type']).join(','); } catch (e) { return 'invalid'; } });
  const preconnect = [...D.querySelectorAll('link[rel=preconnect],link[rel=dns-prefetch]')].map(l => { try { return new URL(l.href).host; } catch (e) { return l.href; } }).slice(0, 15);
  const preload = [...D.querySelectorAll('link[rel=preload],link[rel=modulepreload]')].map(l => l.as + ':' + (l.href || '').split('/').pop().slice(0, 40)).slice(0, 12);

  // fonts (weighted by visible text length)
  const fonts = {}, textColors = {}, bgColors = {}, btn = [];
  const vh = innerHeight, vw = innerWidth;
  const walker = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT);
  let n, cnt = 0;
  while ((n = walker.nextNode()) && cnt < 8000) {
    const t = n.textContent.trim(); if (!t) continue; cnt++;
    const el = n.parentElement; if (!el) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el);
    const ff = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    fonts[ff] = (fonts[ff] || 0) + t.length;
    textColors[cs.color] = (textColors[cs.color] || 0) + t.length;
  }
  // background colours weighted by visible area in first 3 viewports
  const all = [...D.querySelectorAll('body *')].slice(0, 15000);
  for (const el of all) {
    const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.top > vh * 3 || r.bottom < 0) continue;
    const cs = getComputedStyle(el); const bg = cs.backgroundColor;
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
      const area = Math.min(r.width, vw) * Math.min(r.height, vh); bgColors[bg] = (bgColors[bg] || 0) + area;
    }
  }
  // CTAs: buttons & button-like links above the fold
  const cands = [...D.querySelectorAll('button, a[role=button], input[type=submit], [class*="btn" i], [class*="button" i]')];
  for (const el of cands) {
    const r = el.getBoundingClientRect(); if (r.width < 30 || r.height < 18 || r.top > vh * 1.5 || r.bottom < 0) continue;
    const cs = getComputedStyle(el); const t = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    if (cs.backgroundColor === 'rgba(0, 0, 0, 0)' && cs.borderStyle === 'none') continue;
    btn.push({ t, bg: cs.backgroundColor, c: cs.color, radius: cs.borderRadius, h: Math.round(r.height), fw: cs.fontWeight, border: cs.borderWidth !== '0px' ? cs.borderWidth + ' ' + cs.borderColor : '' });
    if (btn.length > 14) break;
  }
  // search bar
  const inputs = [...D.querySelectorAll('input[type=search], input[name*=q i], input[placeholder*="search" i], input[aria-label*="search" i], input[name*=keyword i], input[id*=search i], input[class*=search i]')];
  const search = inputs.filter(i => i.getBoundingClientRect().width > 80).slice(0, 2).map(i => {
    const r = i.getBoundingClientRect(); const f = i.closest('form');
    return { placeholder: i.placeholder, name: i.name, w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), hasForm: !!f, selects: f ? [...f.querySelectorAll('select')].map(s => s.options.length + ' opts') : [], radius: getComputedStyle(i).borderRadius, bg: getComputedStyle(i).backgroundColor, border: getComputedStyle(i).borderColor, autocomplete: i.getAttribute('autocomplete'), camera: !!(f || i.parentElement.parentElement || i).querySelector('[class*=camera i],[class*=image-search i],[class*=imagesearch i],[aria-label*=image i],[class*=lens i],[class*=photo i]') };
  });
  // header nav
  const header = D.querySelector('header') || D.querySelector('[class*=header i]');
  const navLinks = header ? [...header.querySelectorAll('a')].map(a => (a.innerText || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ')).filter(t => t && t.length < 40).slice(0, 40) : [];
  // section outline: big blocks ordered by top (after scroll)
  const sections = [];
  const seen = new Set();
  const blocks = [...D.querySelectorAll('header, nav, main > *, section, footer, body > div > div, [class*=module i], [class*=section i], [class*=card-jfy i], [data-spm], [data-component], [class*=floor i]')];
  for (const el of blocks) {
    const r = el.getBoundingClientRect(); const top = r.top + scrollY;
    if (r.height < 60 || r.width < vw * 0.5) continue;
    const key = Math.round(top / 40);
    if (seen.has(key)) continue; seen.add(key);
    const h = el.querySelector('h1,h2,h3,[class*=title i]');
    sections.push({ top: Math.round(top), h: Math.round(r.height), tag: el.tagName.toLowerCase(), cls: ((el.id ? '#' + el.id + ' ' : '') + (el.className || '').toString()).slice(0, 70), title: h ? (h.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60) : '', imgs: el.querySelectorAll('img').length, links: el.querySelectorAll('a').length });
    if (sections.length > 60) break;
  }
  sections.sort((a, b) => a.top - b.top);
  const links = [...D.querySelectorAll('a[href]')].map(a => a.href);
  const top = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k);
  const loadedFonts = [...(D.fonts || [])].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '') + ' ' + f.weight);
  return { title: D.title, url: location.href, lang: D.documentElement.lang, dir: D.documentElement.dir, tech, scriptHosts: top(hosts, 15), meta, ldjson, preconnect, preload,
    fonts: top(fonts, 6), loadedFonts: [...new Set(loadedFonts)].slice(0, 15), textColors: top(textColors, 6), bgColors: top(bgColors, 10).map(([c, a]) => [c, Math.round(a / 1000)]),
    ctas: btn, search, navLinks, sections, docHeight: D.documentElement.scrollHeight, links,
    domNodes: D.getElementsByTagName('*').length, imgCount: D.images.length, lazyImgs: [...D.images].filter(i => i.loading === 'lazy').length,
    bodyTextSample: (D.body.innerText || '').replace(/\s+/g, ' ').slice(0, 600) };
};

const PERF = () => {
  const nav = performance.getEntriesByType('navigation')[0] || {};
  const fcp = (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime;
  const res = performance.getEntriesByType('resource');
  const byType = {}; res.forEach(r => byType[r.initiatorType] = (byType[r.initiatorType] || 0) + 1);
  return { ttfb: Math.round(nav.responseStart || 0), dcl: Math.round(nav.domContentLoadedEventEnd || 0), load: Math.round(nav.loadEventEnd || 0), fcp: Math.round(fcp || 0),
    lcp: Math.round(window.__perf ? window.__perf.lcp : 0), lcpEl: window.__perf ? window.__perf.lcpEl : '', cls: window.__perf ? +window.__perf.cls.toFixed(3) : null,
    htmlTransfer: nav.transferSize, htmlDecoded: nav.decodedBodySize, resByInitiator: byType, protocol: nav.nextHopProtocol };
};

async function visit(browser, url, ctxOpts, label, opts = {}) {
  const ctx = await browser.newContext(ctxOpts);
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  const net = { reqs: 0, bytes: 0, byType: {}, bytesByType: {}, thirdPartyHosts: {}, failed: 0 };
  const types = {}, urls = {}; net.big = []; let host = new URL(url).host.split('.').slice(-2).join('.');
  cdp.on('Network.requestWillBeSent', e => { net.reqs++; try { const h = new URL(e.request.url).host; if (!h.endsWith(host) && !e.request.url.startsWith('data:')) net.thirdPartyHosts[h] = (net.thirdPartyHosts[h] || 0) + 1; } catch (x) {} });
  cdp.on('Network.responseReceived', e => { types[e.requestId] = e.type; urls[e.requestId] = e.response.url + ' [' + e.response.mimeType + ']'; });
  cdp.on('Network.loadingFinished', e => { net.bytes += e.encodedDataLength; net.big.push([Math.round(e.encodedDataLength/1024), (urls[e.requestId]||'').slice(0,160)]); const t = types[e.requestId] || 'Other'; net.byType[t] = (net.byType[t] || 0) + 1; net.bytesByType[t] = (net.bytesByType[t] || 0) + e.encodedDataLength; });
  cdp.on('Network.loadingFailed', () => net.failed++);
  const r = { label, url, ok: false };
  const t0 = Date.now();
  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    r.status = resp ? resp.status() : null;
    const h = resp ? await resp.allHeaders() : {};
    r.headers = Object.fromEntries(Object.entries(h).filter(([k]) => /^(server|x-powered-by|via|x-cache|cf-ray|cf-cache-status|x-amz-cf-|x-served-by|x-akamai|akamai|x-cdn|x-edge|x-fastly|age|cache-control|content-encoding|strict-transport|x-envoy|x-tengine|eagleid|x-swift|x-frame|content-security-policy$|x-request|x-xss|alt-svc|x-nextjs|x-vercel|x-response|set-cookie)/i.test(k)).map(([k, v]) => [k, k === 'set-cookie' ? v.split('\n').map(c => c.split('=')[0]).join(',') : k === 'content-security-policy' ? v.slice(0, 120) : v.slice(0, 200)]));
    r.wallLoadMs = Date.now() - t0;
    await page.waitForTimeout(6000);
    r.finalUrl = page.url();
    r.perf = await page.evaluate(PERF);
    r.netAtLoad = { reqs: net.reqs, kb: Math.round(net.bytes / 1024) };
    if (opts.shot) await page.screenshot({ path: opts.shot, type: 'png' });
    r.shot = opts.shot ? path.basename(opts.shot) : null;
    r.aboveFold = await page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 400));
    if (opts.analyze) {
      // gentle scroll to reveal lazy sections (5 steps)
      const dh = await page.evaluate(() => document.documentElement.scrollHeight);
      const steps = Math.min(8, Math.ceil(dh / 900));
      for (let i = 1; i <= steps; i++) { await page.evaluate(y => window.scrollTo(0, y), i * 900); await page.waitForTimeout(700); }
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(800);
      r.analysis = await page.evaluate(ANALYZE);
      if (opts.full) { try { await page.screenshot({ path: opts.full, fullPage: true, type: 'jpeg', quality: 45 }); } catch (e) { r.fullErr = e.message; } }
    } else if (opts.light) {
      r.analysis = await page.evaluate(ANALYZE);
      delete r.analysis.links;
      if (opts.full) { try { await page.screenshot({ path: opts.full, fullPage: true, type: 'jpeg', quality: 40 }); } catch (e) {} }
    }
    r.netTotal = { reqs: net.reqs, kb: Math.round(net.bytes / 1024), byType: net.byType, kbByType: Object.fromEntries(Object.entries(net.bytesByType).map(([k, v]) => [k, Math.round(v / 1024)])), failed: net.failed, biggest: net.big.sort((a,b)=>b[0]-a[0]).slice(0,10), thirdPartyHosts: Object.entries(net.thirdPartyHosts).sort((a, b) => b[1] - a[1]).slice(0, 15) };
    r.ok = true;
  } catch (e) {
    r.error = e.message.split('\n')[0];
    try { if (opts.shot) { await page.screenshot({ path: opts.shot }); r.shot = path.basename(opts.shot); } r.finalUrl = page.url(); r.aboveFold = await page.evaluate(() => (document.body && document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 400)); } catch (x) {}
  }
  await ctx.close();
  return r;
}

(async () => {
  if (process.env.FIX) { const [k, label, u] = process.argv.slice(2); const browser = await chromium.launch(); const f = path.join(OUT, k + '.json'); const R = JSON.parse(fs.readFileSync(f)); const desktop = { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US' }; const rules = parseRobots(path.join(__dirname, 'robots', SITES[k].robots), SITES[k].ua); if (!allowed(rules, u).ok) { console.log('robots disallows', u); process.exit(); } R[label] = await visit(browser, u, desktop, label, { shot: `${SHOTS}/${k}-${label}-desktop.png`, light: true, full: `${FULL}/${k}-${label}-full.jpg` }); fs.writeFileSync(f, JSON.stringify(R, null, 1)); console.log(k, label, R[label].status, R[label].finalUrl, R[label].netTotal && R[label].netTotal.biggest.slice(0,5)); await browser.close(); return; }
  const key = process.argv[2]; const S = SITES[key];
  const rules = parseRobots(path.join(__dirname, 'robots', S.robots), S.ua);
  const browser = await chromium.launch();
  const desktop = { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US' };
  const mobile = { ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, locale: 'en-US' };
  const result = { key, robotsGroup: S.ua || '*', when: new Date().toISOString() };
  const homeCheck = allowed(rules, S.home);
  result.homeAllowed = homeCheck;
  if (!homeCheck.ok) { result.skipped = 'robots disallows homepage'; fs.writeFileSync(path.join(OUT, key + '.json'), JSON.stringify(result, null, 1)); await browser.close(); return; }
  result.desktop = await visit(browser, S.home, desktop, 'home-desktop', { shot: `${SHOTS}/${key}-home-desktop.png`, analyze: true, full: `${FULL}/${key}-home-desktop-full.jpg` });
  const links = (result.desktop.analysis && result.desktop.analysis.links) || [];
  if (result.desktop.analysis) delete result.desktop.analysis.links;
  result.mobile = await visit(browser, S.home, mobile, 'home-mobile', { shot: `${SHOTS}/${key}-home-mobile.png`, analyze: true, full: `${FULL}/${key}-home-mobile-full.jpg` });
  const mlinks = (result.mobile.analysis && result.mobile.analysis.links) || [];
  if (result.mobile.analysis) delete result.mobile.analysis.links;
  const pool = [...new Set([...links, ...mlinks].map(l => S.stripQuery ? l.split('?')[0] : l))];
  const pick = (re) => pool.filter(l => re.test(l)).find(l => allowed(rules, l).ok);
  result.candidates = { cat: pool.filter(l => S.cat.test(l)).slice(0, 8), prod: pool.filter(l => S.prod.test(l)).slice(0, 8) };
  const catUrl = process.argv[3] || pick(S.cat); const prodUrl = process.argv[4] || pick(S.prod);
  if (catUrl) result.category = await visit(browser, catUrl, desktop, 'category', { shot: `${SHOTS}/${key}-category-desktop.png`, light: true });
  else result.category = { skipped: 'no robots-allowed category link found on homepage' };
  if (prodUrl) result.product = await visit(browser, prodUrl, desktop, 'product', { shot: `${SHOTS}/${key}-product-desktop.png`, light: true, full: `${FULL}/${key}-product-full.jpg` });
  else result.product = { skipped: 'no robots-allowed product link found on homepage' };
  if (prodUrl && result.product.ok) {
    // product anatomy: full page jpeg for analysis (re-using light analysis); no extra load
  }
  fs.writeFileSync(path.join(OUT, key + '.json'), JSON.stringify(result, null, 1));
  await browser.close();
  console.log(key, 'done', result.desktop.status, result.desktop.finalUrl, 'cat:', catUrl, 'prod:', prodUrl);
})();
