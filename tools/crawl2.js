const { chromium } = require('playwright');
const fs = require('fs');
const OUT = '/home/user/efilym-research/top50/pdp';
fs.mkdirSync(OUT + '/shots', { recursive: true });
const sites = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const only = process.argv[3] ? process.argv[3].split(',') : null;

const FEAT = {
  wishlist: /wish ?list|favou?rites|saved items/i,
  storeLocator: /store locator|find a store|our stores|store finder|stores near/i,
  giftCard: /gift ?card/i,
  trackOrder: /track (your )?order|order status|order tracking/i,
  sizeGuide: /size (guide|chart)/i,
  loyalty: /rewards|loyalty|membership|members|points|club/i,
  app: /download (the|our)? ?app|get the app|app store|google play/i,
  returns: /returns?|exchange/i,
  shipping: /shipping|delivery/i,
  faq: /faq|help cent|customer service|support/i,
  blog: /blog|journal|stories|magazine|editorial/i,
  sustainability: /sustainab|impact|responsib|planet/i,
  careers: /careers|jobs/i,
  affiliate: /affiliate|ambassador|creator|influencer|partner/i,
  student: /student|military|teacher|discount program/i,
  sale: /\bsale\b|outlet|clearance|deals/i,
  newIn: /new (in|arrivals)|just in|latest/i,
  corporate: /corporate|b2b|wholesale|bulk|business/i,
  referral: /refer a friend|referral|give \$|get \$/i,
  privacy: /privacy/i,
  terms: /terms/i,
  accessibility: /accessibility/i,
  contact: /contact/i,
  about: /about|our story|who we are/i,
  press: /press|media/i,
  investors: /investor/i,
  repair: /repair|warranty|register (your )?product/i,
  compare: /compare/i,
  quiz: /quiz|find your|routine finder|shade finder/i,
  bnpl: /klarna|afterpay|clearpay|affirm|tabby|tamara|baadmay|installment|instalment|pay later/i,
  cod: /cash on delivery|\bcod\b/i,
  pdp: /add to (bag|cart|basket)/i,
  stickyAtc: /add to (bag|cart)/i,
  reviewsOnPage: /reviews?\b|ratings?\b|\d\.\d out of 5|stars?/i,
  deliveryEstimate: /(arrives|get it by|delivery by|ships (in|by)|estimated delivery|free delivery|free shipping)/i,
  stockUrgency: /(only \d+ left|low stock|selling fast|almost gone)/i,
  completeLook: /(complete the look|pairs well|wear it with|you may also like|frequently bought|goes well with|recommended)/i,
  recentlyViewed: /recently viewed/i,
  ar: /view in (your room|ar|3d)|\bAR\b|augmented/i,
  view360: /360/i,
  qna: /questions? (&|and) answers|ask a question|q&a/i,
  shadeFinder: /shade (finder|match)|find your (shade|size|fit)|fit finder|true fit/i,
  compareModels: /compare (all )?models|which .* is right for you/i,
  tradeIn: /trade ?in/i,
  financing: /per month|\/mo\.|monthly|financing/i,

  whatsapp: /whatsapp/i,
};

const TECH = `(() => {
  const w = window, d = document, html = d.documentElement.outerHTML;
  const scripts = [...d.scripts].map(s => s.src).filter(Boolean).join(' ');
  const has = re => re.test(scripts) || re.test(html.slice(0, 400000));
  const t = {};
  t.shopify = !!w.Shopify || /cdn\\.shopify|myshopify/.test(scripts);
  t.nextjs = !!w.__NEXT_DATA__ || !!d.querySelector('script[src*="/_next/"]');
  t.nuxt = !!w.__NUXT__;
  t.salesforce = /demandware|sfcc|salesforce/i.test(scripts);
  t.magento = /mage\\/|magento|requirejs-config/i.test(html.slice(0,300000));
  t.react = !!d.querySelector('[data-reactroot]') || !!w.React || t.nextjs;
  t.threejs = !!w.THREE || /three(\\.module)?(\\.min)?\\.js|threejs/i.test(scripts);
  t.webglCanvas = [...d.querySelectorAll('canvas')].some(c => { try { return !!(c.getContext('webgl2')||c.getContext('webgl')); } catch(e){ return false; } });
  t.canvasCount = d.querySelectorAll('canvas').length;
  t.gsap = !!w.gsap || !!w.TweenMax || /gsap|greensock|ScrollTrigger/i.test(scripts);
  t.lottie = !!w.lottie || !!w.bodymovin || !!d.querySelector('lottie-player,dotlottie-player') || /lottie/i.test(scripts);
  t.framerMotion = /framer-motion|motion\\.dev/i.test(scripts);
  t.lenis = !!w.lenis || /lenis/i.test(scripts) || d.documentElement.classList.contains('lenis');
  t.swiper = !!w.Swiper || !!d.querySelector('.swiper,.swiper-container');
  t.splide = !!d.querySelector('.splide');
  t.slick = !!d.querySelector('.slick-slider');
  t.spline = /spline/i.test(scripts) || !!d.querySelector('spline-viewer');
  t.modelViewer = !!d.querySelector('model-viewer');
  t.videoCount = d.querySelectorAll('video').length;
  t.autoplayVideo = !!d.querySelector('video[autoplay]');
  t.chat = ['intercom','zendesk','zopim','gorgias','tidio','freshchat','livechat','drift','crisp','tawk','salesforce-chat','liveperson','kustomer','ada.support','helpshift'].filter(k => has(new RegExp(k,'i')));
  t.reviews = ['yotpo','okendo','judge\\\\.me','bazaarvoice','trustpilot','stamped','reviews\\\\.io','powerreviews','loox','feefo'].filter(k => has(new RegExp(k,'i'))).map(s=>s.replace(/\\\\/g,''));
  t.searchVendor = ['algolia','klevu','searchspring','constructor','bloomreach','boost-commerce','searchanise','nosto','coveo'].filter(k => has(new RegExp(k,'i')));
  t.analytics = ['googletagmanager','gtag','facebook\\\\.net','tiktok','klaviyo','hotjar','clarity\\\\.ms','segment','snapchat','pinterest','attentive','postscript'].filter(k => has(new RegExp(k,'i'))).map(s=>s.replace(/\\\\/g,''));
  t.bnplVendor = ['klarna','afterpay','affirm','tabby','tamara','sezzle','shop pay','shopify-pay','zip\\\\.co','clearpay','baadmay','qisstpay'].filter(k => has(new RegExp(k,'i'))).map(s=>s.replace(/\\\\/g,''));
  t.searchBox = !!d.querySelector('input[type=search],input[name=q],input[name=search],input[placeholder*="earch" i],[role=search]');
  t.newsletter = !!d.querySelector('footer input[type=email], input[type=email][name*="mail" i], form[action*="subscribe" i], form[action*="newsletter" i]');
  t.langSwitch = !!d.querySelector('[hreflang], select[name*="lang" i], [aria-label*="language" i], [class*="locale" i], [class*="country" i]');
  t.jsonLd = [...d.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { const j = JSON.parse(s.textContent); return [].concat(j).map(x => x['@type']).join('/'); } catch(e){ return 'bad'; } });
  t.fonts = [...new Set([...d.querySelectorAll('h1,h2,body,nav a,button')].slice(0,40).map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g,'').trim()))].slice(0,5);
  t.stickyHeader = [...d.querySelectorAll('header, [class*="header" i]')].slice(0,6).some(e => ['sticky','fixed'].includes(getComputedStyle(e).position));
  t.announcementBar = !!d.querySelector('[class*="announcement" i],[class*="promo-bar" i],[class*="top-bar" i],[id*="announcement" i]');
  t.megaMenu = !!d.querySelector('[class*="mega" i]');
  t.htmlKB = Math.round(html.length/1024);
  return t;
})()`;

const COLLECT = `(() => {
  const d = document;
  const txt = e => (e.innerText || e.getAttribute('aria-label') || e.title || '').replace(/\\s+/g,' ').trim().slice(0,60);
  const linkList = root => root ? [...root.querySelectorAll('a[href]')].map(a => ({t: txt(a), h: a.getAttribute('href')})).filter(l => l.t && !/^javascript/.test(l.h)) : [];
  const header = d.querySelector('header') || d.querySelector('nav') || d.querySelector('[class*="header" i]');
  const navs = [...d.querySelectorAll('header nav, nav, [role=navigation]')];
  let navLinks = []; navs.slice(0,6).forEach(n => navLinks.push(...linkList(n)));
  if (header) navLinks.push(...linkList(header));
  const footers = [...d.querySelectorAll('footer, [role=contentinfo], [class*="footer" i]')];
  let footer = []; footers.slice(0,4).forEach(f => footer.push(...linkList(f)));
  const footerHeads = footers.length ? [...footers[0].querySelectorAll('h2,h3,h4,h5,h6,strong,[class*="title" i],[class*="heading" i],summary,button')].map(txt).filter(s => s && s.length < 40).slice(0,30) : [];
  const footerText = footers.map(f => f.innerText).join(' ').replace(/\\s+/g,' ').slice(0,3000);
  const sections = [...d.querySelectorAll('main section, main > div > section, [class*="section" i] h2, main h2')].map(e => txt(e.querySelector ? (e.querySelector('h1,h2,h3') || e) : e)).filter(Boolean).slice(0,40);
  const h1 = [...d.querySelectorAll('h1')].map(txt).slice(0,3);
  const social = [...new Set([...d.querySelectorAll('a[href]')].map(a => a.href).filter(h => /instagram|facebook|tiktok|youtube|twitter|x\\.com|pinterest|linkedin|snapchat|threads/.test(h)).map(h => { try { return new URL(h).hostname.replace('www.',''); } catch(e){ return h; } }))];
  const bodyText = d.body ? d.body.innerText.slice(0, 20000) : '';
  return { title: d.title, h1, navLinks, footer, footerHeads, footerText, sections, social, bodyText, linkCount: d.querySelectorAll('a').length };
})()`;

(async () => {
  const browser = await chromium.launch();
  const results = fs.existsSync(OUT + '/raw.json') ? JSON.parse(fs.readFileSync(OUT + '/raw.json', 'utf8')) : {};
  const list = only ? sites.filter(s => only.includes(s.id)) : sites;
  const queue = [...list];
  async function worker() {
    while (queue.length) {
      const s = queue.shift();
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US',
        
      });
      const page = await ctx.newPage();
      const r = { id: s.id, url: s.url, ok: false };
      const t0 = Date.now();
      try {
        const resp = await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        r.status = resp && resp.status();
        await page.waitForTimeout(6000);
        // close common popups
        for (const sel of ['#onetrust-accept-btn-handler', 'button:has-text("Accept")', 'button:has-text("Accept All")', '[aria-label="Close"]', 'button:has-text("No thanks")']) {
          try { await page.locator(sel).first().click({ timeout: 800 }); } catch (e) {}
        }
        r.finalUrl = page.url();
        r.loadMs = Date.now() - t0;
        await page.screenshot({ path: `${OUT}/shots/${s.id}.jpg`, type: 'jpeg', quality: 60 });
        // scroll to trigger lazy content + footer
        for (let i = 0; i < 14; i++) { await page.mouse.wheel(0, 1400); await page.waitForTimeout(350); }
        await page.waitForTimeout(1500);
        r.tech = await page.evaluate(TECH);
        const c = await page.evaluate(COLLECT);
        const allText = [c.navLinks.map(l => l.t).join(' | '), c.footer.map(l => l.t).join(' | '), c.footerText, c.bodyText].join(' \n ');
        r.features = Object.keys(FEAT).filter(k => FEAT[k].test(allText));
        delete c.bodyText;
        Object.assign(r, c);
        const dedupe = arr => { const seen = new Set(); return arr.filter(l => { const k = l.t.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); };
        r.navLinks = dedupe(r.navLinks).slice(0, 80);
        r.footer = dedupe(r.footer).slice(0, 120);
        r.ok = r.footer.length + r.navLinks.length > 5;
        await page.screenshot({ path: `${OUT}/shots/${s.id}-footer.jpg`, type: 'jpeg', quality: 55 });
      } catch (e) { r.error = String(e.message).slice(0, 200); }
      results[s.id] = r;
      console.log(s.id, r.status, r.ok ? 'OK' : 'BLOCKED/THIN', (r.navLinks || []).length, (r.footer || []).length, r.error || '');
      fs.writeFileSync(OUT + '/raw.json', JSON.stringify(results, null, 1));
      await ctx.close();
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  await browser.close();
})();
