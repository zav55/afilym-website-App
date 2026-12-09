# EFILYM watches: reference photography research

Slug: `watches` · Captured 2026-12-09 · Output: `shots/` (27 screenshots), `refs/` (20 images), this report.

**Access notes.** rolex.com and tudorwatch.com return Akamai "Access Denied" (403) to Playwright with both a desktop Chrome UA and an iPhone Safari UA, so neither is covered. I used Omega, Longines and Tissot from the brief's list, plus Grand Seiko (best macro dial and nature still-life work) and Oris (wrist and dial details). Omega's and Longines' image CDNs drop curl connections (bot filtering), so their images are in `refs/` and described below but **not** in the link table. Every URL in the link table is from Grand Seiko, Tissot or Oris and returned HTTP 200 with curl.

## 1. How each brand photographs

**Omega** (omegawatches.com)
- Packshots: dead-frontal, 12 o'clock up, on pure white #FFFFFF with no shadow. Lighting is even softbox strobe with long specular strips down the bracelet.
- Hero and campaign: saturated solid colour fields (festive crimson #8E1630, navy wave pattern #1B2A4A) with the watch tight-cropped so the dial fills the frame. The homepage hero crops the case at the bottom edge.
- Macro: dial-only crops at 3000px+, a slight 10-15° tilt, and a hard key light that makes the applied indices glint. Grain is zero and retouching heavy, so it reads almost CGI.
- Lifestyle: anonymous hands (hand in trouser pocket on black, fingers holding the case on grey) and a vintage paper flat-lay with a 45° top light. Models are cropped at the wrist or chest, with no face.
- Product shots are clinical and white. Campaign shots are one bold colour plus one prop, such as a bauble or ribbon.

**Longines** (longines.com)
- Packshots: 3/4 view rotated about 25° with the crown towards the camera. The background is a soft grey-to-white vertical gradient (#D9DADC to #F6F6F6) with a gentle shadow under the case. The image is tall (1662x2000) and the watch fills about 80% of it.
- Campaign "Home of Elegance": warm tungsten interiors with walnut panelling, cream sofas and shelves of ceramics. The palette is amber #B8743E, cream #EFE6D8 and taupe suiting. Light is soft and large from window-left, with a slightly lifted film-like contrast.
- Models (celebrity ambassadors) hold the wrist near the chin or chest so the watch sits by the face. Poses are calm and seated, and crops run from mid-thigh to head.
- Still life: the watch lies flat on travertine in hard low sun, with a long diagonal shadow on a warm stone wall (#C9A27A).
- Product shots are cool and neutral grey. Campaign shots are warm and interior-led.

**Tissot** (tissotwatches.com)
- Packshots: square, light grey #EEEEEE card tiles. The watch is frontal and upright with a soft drop shadow, and the PLP also shows a "WRIST" render.
- Campaign: cinematic night and dusk landscapes (alpine peaks under stars, red-orange horizon #C8462B fading to navy #0C1426). The watch stands on a red-and-black plinth or a black mirror floor that reflects it.
- On-model: tight wrist crops on women with lips and hair in frame, shot against a bright sky with wind-blown hair. Men are lifestyle subjects (train seat, gift box, mountain window) in natural daylight with a warm key.
- Macro: frontal moonphase dial macros with sunray guilloché catching a broad soft light. 3/4 studio crops sit on single-hue gradients (pale blue #BFD4E3, deep red #7A0E14).
- The look is more saturated and commercial than the others, with crisp digital sharpness and almost no grain.

**Grand Seiko** (grand-seiko.com)
- Its signature is the watch standing upright in nature at macro scale: snow crust, rippled water, cherry petals, ice, birch logs, waterfalls and mountain rock.
- The lens feel is a macro or 100mm from ground level with very shallow depth of field, so the background melts into texture. The palette is mostly cool: snow white #EEF1F5, ice blue #9FC0D9, water navy #1D3A5C. Accents are blush pink #E7C6D3 or gold dusk #E0A452.
- Light is soft overcast or backlit, with a low sun used for rim light. Reflections are kept clean, with a subtle bloom.
- Detail shots: textured dial macros against black with a single raking light, and a bare dial held in tweezers on pale grey.
- Product pages use a white or grey seamless 3/4 view and case-side profiles. Campaign and product images share the same cool, quiet restraint.

**Oris** (oris.ch)
- Packshots: a 3/4 view from about 30° above on pure white #FFFFFF with a tight contact shadow. The format is a wide 710x471 crop.
- Detail and lifestyle: macro dial crops that are almost abstract (blue diver bezel, black dial printing), and a casual on-wrist shot with a cream knit sleeve in soft window light.
- Architecture and brutalist dusk city scenes (teal-black #12221F) are used for collection banners.
- The look is less glossy than the others: natural daylight, mild contrast and a documentary feel.

## 2. Image links (all tested: HTTP 200 with curl)

