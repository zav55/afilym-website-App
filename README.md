# EFILYM: website and brand workspace

Everything for the EFILYM website (Pakistan) lives in this repo: research, photo direction, Google Flow prompts, site code, design previews and the tools used to build them. New work gets saved here as it happens.

- **CEO:** Ali Raza Jon · **Developer:** Zaviyar Asghar
- **Contact:** 03268639654 · 03226388281 · khanefilym@gmail.com · Shahpur Sadar, Sargodha
- **Whiteboard (visual version of this research):** https://claude.ai/artifact/8JHi7Hn6bVstFED9viJ9kY

## Make images

**[FLOW-PROMPTS.md](FLOW-PROMPTS.md)** has all 24 Google Flow prompts (4 per collection), each with the reference photos to upload. Save finished images in `generated/<collection>/`.

## Where things are

| Folder | What's in it |
|---|---|
| [`research/v2/`](research/v2/README.md) | **Start here for photography.** The 6 collections (hoodies, shoes, tech, watches, skincare + perfume in `beauty/`). Each has `report.md` with 4 photo styles and a Google Flow prompt per style, `refs/` reference photos, `shots/` brand-site screenshots, and a preview sheet. |
| `research/00-MASTER-PLAN.md` … `07-*.md` | First research round: marketplace teardown, South Asia market data, UX/CRO, tech stack, design and motion resources, live-site teardown, features and growth. |
| `research/inspo/`, `research/top50/`, `research/board/`, `research/screenshots*/` | Inspiration sites, the top-50 store crawl, earlier board assets and marketplace screenshots. |
| `research/v2-working-files/` | The research agents' notes, scripts and URL lists (raw candidate downloads left out). |
| `site/` | Current site build: `index.html`, `products.json`, product catalogue and image prompts (`IMAGE-PROMPTS*.md`), images in `img/`. |
| `design-previews/` | Screenshots of each site version (v2 to v5, desktop 1366/1440 and mobile 390), `index-v2.html`, and the renders in `render/`. |
| `whiteboard/` | Data behind the whiteboard: `els.json` (every element), `blobmap.json` (image → board id), the write batches and the uploaded reference images. |
| `tools/` | Scripts used for crawling, screenshots, teardowns and building the board, plus market PDFs as text. |

## Direction (current)

- Homepage shows only the category images: no footer, no other sections.
- Each collection has its own look inside the brand: hoodies, shoes/sportswear, tech (Zero Lifestyle product images only), watches, skincare, perfume.
- 4 distinct real-life photo styles per collection, so lighting is not the same everywhere.

## Next

1. Check the Flow images made from the earlier prompts.
2. Add the next batches of images and videos.
3. Rebuild the site to the new concept.
