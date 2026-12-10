# Front page redesign: "Six worlds, one house"

## What competitor front pages do
We compared 21 fashion and lifestyle store home pages. Almost all open on one large photo or a carousel, with a headline and one button. You only see one collection at a time.

## What ours does instead
- All six collections (Hoodies, Shoes, Tech, Watches, Skincare, Perfume) are on the first screen as six windows.
- One window is open at a time. Scrolling opens the next one; hovering or tabbing to a window opens it too.
- Clicking an open window goes into that collection. The main button changes to match ("Enter Skincare").
- Headline, one sentence and the main button are visible on a 1280×800 laptop without scrolling.
- On phones the windows stack vertically and the open one grows.
- With "reduce motion" turned on, or without JavaScript, the page is a plain grid of the six collections.

## Skills used
- hallmark: design rules (colour tokens, focus states, no layout animation) and its sloplint checker.
- scroll-craft: the pinned scroll stage idea.
- choreograph and better-motion: the opening wave (windows rise one after another with uneven steps) and the easing and timing values.
- impeccable, design-taste-frontend, apple-design: one strong idea, calm easing, no decoration.

## Checks
- Screenshots at desktop, 1280×800, phone and reduced motion: no console errors.
- Full purchase test (product, bag, checkout, order page) on desktop and phone: passed.
- sloplint: our pages and styles pass. Three findings remain inside assets/scrollcraft.css, the vendored scroll engine, which we do not edit.

Photos are placeholders for the private investor demo only.
