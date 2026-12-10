# EFILYM example website: page plan

**What this build is for:** a private demo for investors. It shows how EFILYM will look and work, and how the team gets from research to a finished site.

**What it is not:** a live shop. The product photos are the reference photos from our research (other brands' pictures). They are placeholders only, so the demo stays unlisted (`noindex`) and is shared by private link until our own photos replace them.

**Thesis (one sentence):** EFILYM is one Pakistani store for six things people buy for themselves (hoodies, shoes, tech, watches, skincare, perfume), and each one gets its own world instead of one template.

## Skills used

| Skill | From | Used for |
|---|---|---|
| **scroll-craft** | nateherkai/scroll-craft | Scroll engine (`scrollcraft.js/.css`), the device kit (pin, pan, reveal, parallax, kinetic type, tilt, magnet, spotlight), the taste floor and the "one peak, one signature move" rule. Used on the homepage, all 6 collection pages, the product page, cart and checkout. |
| **impeccable** | skills-and-repos-data | Design direction and the craft floor: contrast, states, focus rings, selection colour, no eyebrows, no gradient text, no section numbers. |
| **design-taste-frontend** | skills-and-repos-data | Copy voice and anti-template rules. |
| **emil-design-eng / apple-design** | skills-and-repos-data | Motion feel: spring-damped tilt, drawer easing `cubic-bezier(0.32,0.72,0,1)`, toasts, the cart count bump, no motion on repeated actions. |
| **gsap-scrolltrigger** (reference) | skills-and-repos-data | Pin and scrub patterns. The scroll-craft engine does the same job with no dependency, so GSAP isn't loaded. |
| **threejs / 3D scroll** (reference) | skills-and-repos-data | The homepage 3D ring uses CSS 3D transforms instead of WebGL: no 3D models exist yet, it costs nothing to load, and it works on phones. |

## Site map

| # | Page | File | Job (one sentence) | Mode | Next step |
|---|---|---|---|---|---|
| 1 | **Home** | `index.html` | Show the six worlds and let a visitor pick one in one move. | Experience | A collection |
| 2–7 | **Collections** (Hoodies, Shoes, Tech, Watches, Skincare, Perfume) | `hoodies.html` … `perfume.html` | Set the collection's mood, then let people browse and filter its products. | Persuade then Operate | Product page |
| 8 | **Product** | `product.html#<id>` | Answer "is this right for me, what will it cost, when will it arrive" and add it to the bag. | Operate with one scroll moment | Bag or Buy now |
| 9 | **Bag** | slide-out drawer on every page + `cart.html` | Show the full cost before checkout: items, delivery, total. | Operate | Checkout |
| 10 | **Checkout** | `checkout.html` | Take the order in about 8 fields with cash on delivery first. | Operate | Confirmation |
| 11 | **Order confirmed + tracking** | `order.html` | Confirm the order, show the delivery date, and offer account creation here (not before). | Operate | Keep shopping |
| 12 | **How we work** | `process.html` | Show investors the pipeline: research → photo styles → Flow images → site. | Read | Back to the shop |
| later | Search, Account, Wishlist, Returns, Track order, Help | — | Planned, not in this demo. | | |

**Most-used pages** (from the research: listing → product → bag → checkout is where shops win or lose): **Collections, Product, Bag, Checkout.** These get the most care.

## How the top pages work

### 1. Home
- Only the six category images, as the brief says. No footer, no other sections.
- **Signature move: the six-door ring.** On desktop the six collections hang on a 3D ring. Scrolling turns it, the door facing you comes forward, and its name sets in large type. Click a door or press Enter on it to go in. The pointer tilts the ring slightly.
- Phone: the ring becomes six full-height doors with snap scrolling (3D off). Under reduced motion, a plain grid.
- One header: EFILYM wordmark, bag.

### 2. Collection pages: one world each
Shared parts: header, a sticky filter row (type chips, sort), a product grid with hover image swap, one editorial band in the grid, the bag drawer and a closing block. Each page has its own theme tokens, hero device and closing move, so no two read as the same template (scroll-craft rule: at least 4 of 6 fingerprint dimensions differ).

| Collection | World (from the research styles) | Hero device | Grid | Signature / close |
|---|---|---|---|---|
| Hoodies | Grey seamless studio by day, night flash street at the end | Parallax: on-model photo, big wordmark between layers | 3-col tall 3:4 cards, off-white `#EFEEEA`, on-model swaps to flat lay | Ends on the night-flash image, the page drifts to black |
| Shoes | Cool cyclorama, then motion | Pinned **4-light strip**: one shoe in 4 lights (styles A–D) opens panel by panel | Uniform grey tiles, chips Running / Training / Lifestyle | Sideways pan of motion photos |
| Tech | Obsidian, dark page `#0E0E0E` | Pointer **spotlight** across a black product field | Spec-first cards (one key spec + price) | Pan rail of products |
| Watches | Cool and quiet | Pinned **dial zoom**: the watch scales until the dial fills the screen, then the copy | Same light-grey card per watch, one double-width campaign tile | Two-up split (Dress / Sport) |
| Skincare | Clinic white plus colour blocks | **Concern bars**: coloured bars, one per skin concern, reveal in turn | One shelf colour `#F4F4F4`, in-use tile in the first row | Kinetic type close |
| Perfume | Gallery white, then apothecary dark | **Editorial split**: title left, tall image right revealed by a wipe | White grid, then full-width dark scent banners | Dark banners as sub-collection doors |

### 3. Product page
- 60/40 split: a sticky gallery on the left (packshot, then in-use, then detail, each revealed with a wipe on scroll), buying box on the right.
- Price in rupees, an honest "was" price only where it's real (none in this demo).
- Size or colour as buttons, not dropdowns. If no size is picked, Add to bag scrolls to the sizes and highlights them.
- **Delivery date for the city** ("Arrives Thu 12 – Sat 14 Dec in Lahore"), the delivery fee, a cash-on-delivery badge, "7-day free return".
- Key facts as a short list, then the description.
- Sticky bottom bar on phones: price, Add to bag, Buy now (straight to checkout).
- Add to bag opens the bag drawer, and the count in the header bumps once.
- "Pairs well with": 3 items from the same collection, below the buying area.

### 4. Bag
- Drawer from the right on every page, plus a full `cart.html`.
- −/+ quantity steppers, remove with Undo.
- Free-delivery progress ("Add Rs 1,250 more for free delivery", over Rs 5,000).
- Full cost: subtotal, delivery, total. No new costs appear later.

### 5. Checkout (from the CRO research)
- One page, three short sections: **Contact & address → Delivery → Payment**. The order summary is sticky on desktop and folds on phones.
- No account needed. Phone number is the identity ("The courier calls this number before delivery").
- Pakistani address: Full name, Mobile (`03XX-XXXXXXX`, formatted as you type), City (search list), Area, House / street, Landmark (optional, recommended). 8 fields.
- Delivery shown as **dates**: Standard Rs 200 or free over Rs 5,000; Express in Lahore, Karachi and Islamabad.
- Payment order: **Cash on delivery** (first), JazzCash, Easypaisa, Card. A gentle note: "Pay online and delivery is free". Optional, no guilt.
- Inline validation after each field, plain error text ("Enter an 11-digit number starting with 03").
- The button names the action and amount: "Place order · Rs 8,450".
- Confirmation: order number, delivery dates, "We'll WhatsApp you to confirm" (cuts fake COD orders), then the account offer.
- Demo only: nothing is charged or sent.

## Rules held across the site
- Real HTML text. Never text baked into images.
- Mobile first: separate phone composition for every hero.
- `prefers-reduced-motion`: motion becomes simple fades, and the ring becomes a grid.
- WCAG 2.2 AA: 4.5:1 contrast, visible focus, 44px targets, labels on every field.
- No eyebrows above headings, no 01/02/03 counters, no "scroll" arrows, no em dashes, no invented numbers or reviews.
- Prices in rupees (`Rs 4,990`).
