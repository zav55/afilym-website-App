# Research brief: EFILYM collection references

EFILYM is a Pakistani online brand. The new homepage will be nothing but large category images. Each collection page gets its own look that stays inside the EFILYM brand. The owner wants **real-looking reference photography** to feed into Google Flow as reference images. Flow will then generate new, original EFILYM images. This is a private test, so we are only gathering references, not republishing anyone's photos.

The last round of generated images failed because every image used the same lighting and the same colours. Your main job is to capture **how each brand photographs**: lighting, colour, backgrounds, crops, poses and texture. Give that in concrete, repeatable terms.

## Tools
- Playwright and Chromium are pre-installed. `require('playwright')` works from any directory, and `chromium.launch()` needs no options.
- Use a real desktop user agent and viewport 1440x900. Wait for network idle, scroll the page to trigger lazy images, and dismiss cookie banners if they block the view.
- For mobile screenshots use viewport 390x844.
- Screenshots go at deviceScaleFactor 1, saved as JPEG at quality 70 to keep files small.
- Put scripts in /tmp/claude-0/s/774926767513/scratchpad/research/<your-slug>/, never inside the output folder.
- If a site blocks you (403, captcha), try once more with a different user agent. If still blocked, use an alternative brand from your list and say so.

## Output (folder: /home/user/efilym-research/v2/<your-slug>/)
1. `shots/`: screenshots of the homepage and one collection or listing page, at desktop and mobile, and one product page at desktop, for each site. Full-page screenshots are fine but cap them at 6000px tall.
2. `refs/`: download the **12 to 20 best reference images** across your sites.
   - Prefer a large size: use the CDN's width parameter (for example `?width=1600` on Shopify, `w_1600` on Nike's Cloudinary) when it is obvious.
   - Name them `<slug>-<style>-<nn>.jpg`, for example `hoodies-studio-01.jpg`.
   - Convert to JPEG with PIL (run python with `-I`), longest side at most 1600px.
   - Cover a mix of: clean product shot, close detail or texture, on-model, and lifestyle or campaign.
3. `report.md` containing:
   - **Per site, 4 to 6 lines** on its photography style: background colours (with hex guesses), light type (hard flash, soft window, overcast, studio strobe and so on), camera angle and lens feel, crop, model styling and pose, retouching or grain, and how product shots differ from campaign shots.
   - **Image links table**: 20 to 40 direct image URLs. Every one must return HTTP 200 when you test it with curl. Columns: what it shows | style category | URL. Also add the page URL each image came from.
   - **Four distinct real-life photo styles for this EFILYM collection**, built from what you saw. They must truly differ from each other in light, colour palette, setting and mood. For example, do not make all four warm beige studio shots. For each style give:
     - a name
     - the look in 2 lines
     - which of your `refs/` files to use as the Flow reference
     - one ready-to-paste Google Flow prompt of 60 to 110 words written as a real photograph: camera, lens, light, setting, colour, styling, film or grain, aspect ratio
   - The products in the prompts must be generic EFILYM products: no other brand's logos, names or signature designs. A watch must not be a Rolex lookalike (no crown, no fluted bezel, no Oyster bracelet copy). A shoe must have no swoosh.
   - **What to borrow for the collection page design** (layout only, 4 to 6 bullets).
4. Keep the report under 250 lines. In your final message, return a 10-line summary and the path to report.md.

Do not edit anything in /home/user/efilym-site.
