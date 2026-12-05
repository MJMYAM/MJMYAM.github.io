# piperef.net/pipe.html: review, documentation and technical analysis

Page reviewed: <https://piperef.net/pipe.html> ("Pipe Dimensions & Weights – ASME B36.10M / B36.19M | Pipe Ref")
Tested 5 December 2026 with headless Chromium 158 from a cloud datacentre in the US, at 1366×900 (desktop) and 390×844 (phone). The asset version was `20261205c`.

**Verdict.** The engineering content is accurate and the tool is pleasant to use. The page is held back by its delivery. Every page of the site loads and builds the whole app. The data a search engine should index is not in the HTML. A handful of accessibility and privacy details need fixing. None of the fixes needs a redesign.

---

## 1. Priority fix list

| # | Fix | Area | Effort | Impact |
|---|---|---|---|---|
| 1 | Pre-render the pipe panel and the full B36.10M/B36.19M table into `pipe.html` at build time, so crawlers and link previews see the data | SEO | Medium | High |
| 2 | Build only the active panel. 8,932 elements and 20 tables are built on load, though only one panel is visible | Performance | Medium | High |
| 3 | Split `app.js` (368 KB raw / 121 KB gzip, every tool's data and code) into a shared core plus one small module per tool | Performance | Medium | High |
| 4 | Ask for consent before Google Analytics runs (it sets `_ga` cookies on first visit, with no prompt), and reword the footer claim about inputs and tracking | Privacy | Low | High (EU/UK) |
| 5 | Give the NPS `<select id="pvN">` an accessible name. Its `<label>` also wraps the ‹ button, so the label points at the button and the select is unnamed | Accessibility | Low | Medium |
| 6 | Make table rows keyboard-operable (`tabindex="0"` and Enter/Space). Right now "tap a row to select" works by mouse only | Accessibility | Low | Medium |
| 7 | Add 40S / 80S schedules or a warning. At NPS 12, stainless 40S = 9.53 mm but Sch 40 = 10.31 mm, and 80S = 12.70 mm but Sch 80 = 17.48 mm | Data | Low | Medium |
| 8 | Check NPS 34 Sch 10. The site has 0.312″ (7.92 mm). B36.10M lists 0.344″ (8.74 mm) | Data | Low | Low |
| 9 | Remove the unrelated "Contact & corrections" form and "Isometric revision compare" section from this page's static HTML (they are its only `<h2>`s) and add real H2s inside the tool | SEO / a11y | Low | Medium |
| 10 | Add security headers through Cloudflare (HSTS, CSP, X-Content-Type-Options, Referrer-Policy, frame-ancestors) | Security | Low | Low |
| 11 | Give the "—" (not listed) cells text a screen reader can say, and raise their 1.5:1 contrast | Accessibility | Low | Low |
| 12 | The header's global NPS picker is clipped at 390 px ("2″ (DN 50)" is cut off) and repeats the panel's own NPS picker | Mobile UX | Low | Low |

---

## 2. Audit

### Performance (good in practice, heavy by design)

| Measure | Desktop | Phone viewport |
|---|---|---|
| First contentful paint | 0.24 s | 0.18 s |
| DOMContentLoaded | 0.42 s | 0.41 s |
| Load event | 0.56 s | 0.53 s |
| Requests | 16 | 16 |
| DOM elements after load | 8,932 | 8,932 |
| Console errors | 0 | 0 |

These timings come from a fast datacentre connection. On a mid-range phone on 4G, the 121 KB gzip `app.js` (368 KB to parse) is the main cost.

| File | Raw | Over the wire |
|---|---|---|
| `pipe.html` | 39.7 KB | 12 KB (zstd) |
| `assets/app.js` | 368 KB | 121 KB (gzip) |
| `assets/app.css` | 111 KB | 24 KB |
| `assets/ui.js` | 42 KB | 18 KB |
| `assets/fonts/Geist-Variable.woff2` | 69 KB | 70 KB |
| `assets/challenges.js` | 30 KB | 10 KB |
| `assets/news.js` | 13 KB | 5 KB |
| `assets/daily.js` | 3 KB | 2 KB |

What is already right:
- Assets are versioned (`?v=20261205c`) and the service worker caches them cache-first.
- The font is preloaded.
- HTML is cached for 10 minutes.
- No console errors.

To fix:
- `app.js` holds the data and render functions for every tool on the site (`renderPipe`, `renderFlange`, `renderBW`, `renderSW`, `renderGasket`, `renderPT`, `renderSpan`, and others), and every page loads all of it.
- At load the script also fills hidden panels. The flange, butt-weld, socket-weld and gasket pickers (`#fvN`, `#bwN`, `#swN`, `#gkN`) exist in the DOM of the pipe page, and so do 20 tables.
- `challenges.js`, `daily.js` and `news.js` (the daily challenge and news widgets) load on a reference page that does not show them.

### SEO

Good:
- Unique title and description, and a canonical URL.
- Open Graph and Twitter cards with a 1200×630 image.
- JSON-LD `WebPage` with `BreadcrumbList`.
- `sitemap.xml` (91 URLs) and a permissive `robots.txt`.
- `lang="en"` and a sensible URL.

Problems:
- **The content is not in the HTML.** The static file has 91 empty `<section class="panel">` placeholders. The table of 36 sizes × 15 schedules, the values and the drawing are all injected by JavaScript. Google renders JavaScript, but later and less reliably. Most other crawlers, AI answer engines and chat link previews do not.
- The only text in the static HTML is the navigation, a contact form, the iso-compare section and the footer. The only `<h2>`s are "Contact & corrections" and "Isometric revision compare", which are off-topic for this URL.
- After rendering, the outline is one H1 and then nothing until the footer's H3s. "Dimensions" and "All sizes & schedules table" are not headings.
- Opportunity: pre-rendering the table also allows `Dataset` or table markup in JSON-LD, and "NPS 6 schedule 40 dimensions"-style anchors that could rank on their own.

### Accessibility

Good:
- Skip link and a solid focus outline.
- The SVG drawing has `role="img"` and a full description ("Pipe cross-section NPS 2 schedule STD: OD 60.3 mm, wall 3.91 mm, ID 52.5 mm").
- Schedule chips and view toggles use `aria-pressed`.
- The filter box is labelled, and the column heads are buttons.

Problems:
- `#pvN` (the NPS select) has no accessible name. Its `<label class="ctrl">` wraps the ‹ button, the select and the › button. A label names only its first labelable descendant, which is the ‹ button (and that already has `aria-label`).
- Table rows can be selected only with a mouse or touch (`<tr data-nps>` with no `tabindex` or key handler).
- The table has no `<caption>`, and its header cells have no `scope`.
- The "—" cells for schedules that are not listed are 1.5:1 contrast and read as "em dash".
- 37 sidebar links come before the content (the skip link mitigates this). Footer links are about 17 px tall, which is small on a phone.

### Data accuracy

All 283 wall-thickness cells (36 sizes, NPS 1/8 to 48) were compared with ASME B36.10M / B36.19M.

- **282 match.** NPS 34 Sch 10 is stored as 0.312″ (7.92 mm). B36.10M lists 0.344″ (8.74 mm). Check it against your edition.
- The derived values for NPS 2 STD check out: weight 5.44 kg/m (B36.10M formula), flow area 21.6 cm², outside surface 0.190 m²/m, D/t 15.4.
- Water-filled weight is 7.61 kg/m on the site and 7.60 kg/m unrounded. The site seems to add rounded parts. This is negligible.
- **Gap:** there are no 40S/80S schedules, although the page cites B36.19M. Up to NPS 10 they equal STD/XS, but at NPS 12 they do not (see fix 7). Someone sizing a stainless line who picks "40" gets 10.31 mm, not 9.53 mm.

### Privacy and security

- Google Tag Manager and GA4 run on the first visit and set `_ga` and `_ga_HPZW05GS2D` cookies. No consent prompt appeared. Under GDPR/ePrivacy, EU and UK visitors normally have to opt in first. The footer says "no ads" and "your inputs are not uploaded". Both are true, but readers may take them to mean "no tracking".
- Other third parties: Cloudflare Web Analytics beacon, Cloudflare email obfuscation, the postyourstartup.com badge image, and `shop.piperef.net/api/news` and `/api/versions`.
- The contact form posts to Web3Forms with a client-side access key. That is normal for that service, and it has a honeypot field.
- Response headers: no `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` or `frame-ancestors`. GitHub Pages cannot set them, but Cloudflare (already in front) can, with a Transform Rule.

### Mobile UX

- The layout is responsive with no sideways scroll at 390 px. The drawing and schedule chips stack well.
- The header's global NPS picker is truncated, and the page shows two NPS pickers (header and panel). That is confusing on a small screen.

---

## 3. Documentation: what the page does

**Purpose:** a quick reference for pipe dimensions and weights to ASME B36.10M (carbon/alloy) and B36.19M (stainless), NPS 1/8 to 48 (DN 6 to 1200).

**Controls**
- NPS picker with ‹ / › steppers, plus a global NPS picker in the header that is shared across tools.
- Schedule picker (dropdown and chips under the drawing). Each chip shows its wall thickness.
- Units: mm or inch (global). Language switch (EN). Light or dark theme.
- Ctrl+K search palette for sizes, standards and tools (e.g. "6 sch 40", "4 cl300 flange").

**Outputs for the selected pipe**
- To-scale cross-section with OD, ID and wall callouts. Click a dimension to highlight it.
- OD, wall (T), ID = OD − 2T, DN/NPS, schedule equivalence (e.g. "STD = 40").
- Weight empty (carbon steel) and water-filled, flow area, internal volume per metre, outside surface per metre, wall less 12.5% mill tolerance, and D/t.

**Full table**
- All sizes × schedules 5S, 10S, 10, 20, 30, STD, 40, 60, XS, 80, 100, 120, 140, 160, XXS.
- Switch between wall, bore (ID) and weight. Filter rows. Sortable columns. Tap a row to select it. Double-click a value to copy it.
- "Copy 2″ for chat" and "Copy table" buttons.

**Other parts of the page:** a correction/contact form, an embedded isometric revision compare tool (loaded lazily in an iframe), a "report a value" input per table row, a "What's new" feed, and the install-app (PWA) prompt.

**Data basis:** see the footer "Data basis". Pipe data is ASME B36.10M and B36.19M. Weights use the B36.10M plain-end formula, 0.0246615 (D − t) t kg/m.

---

## 4. How it works (technical analysis)

**Hosting:** GitHub Pages behind Cloudflare (with Fastly/Varnish at the GitHub edge). It is a static site with no server code. Dynamic bits (news, versions) come from `shop.piperef.net/api/*`.

**Architecture: one shell, many pages.**
- Every HTML page (`pipe.html`, `flanges.html`, …) is the same shell, with `<body data-page="pipe">` and 91 empty `<section class="panel" data-tab="…" hidden>` placeholders.
- `assets/app.js` (2,844 lines) is the engine. Data tables come first (`DN`, `SCH`, `PIPE`, `FL` flanges, `BW` butt-weld, `SW` socket-weld, `PT` pressure–temperature ratings, `SPAN` support spans, …). Then come the helpers (`L()`, `wt()`, `ul()`, unit conversion), `TABS` / `PAGE` maps from tab id to file name, and one `render*()` function per tool (`renderPipe`, `renderFlange`, `renderBW`, …). `goTab()` shows the panel for the current page.
- `assets/ui.js` is the interface layer. It runs after `app.js`, reads its globals (`PIPEMAP`, `FL`, `TABS`, `PAGE`, `store`, …), and adds the Ctrl+K command palette, menus and search answers. By its own header comment, it computes no engineering values of its own.
- `assets/app.css` holds every style for every tool.

**Data model (pipe):** an array of `[NPS, OD_inch, {schedule: wall_inch}]`. For example:

```js
['2', 2.375, {'5S':.065,'10S':.109,STD:.154,'40':.154,XS:.218,'80':.218,'160':.344,XXS:.436}]
```

Metric values are converted at render time. DN comes from a separate `DN` map.

**State and storage:**
- localStorage keys use the prefix `piperef_` (`piperef_theme`, `piperef_visits`, `piperef_last_seen`, and the panel-open states `piperef_pvopen`, `piperef_fvopen`, `piperef_bwopen`, `piperef_swopen`, `piperef_gkopen`).
- `piperef-news-follow` stores the news feed follow setting, and `pr_api` (in `ui.js`) stores an API setting.
- The theme is applied before first paint by an inline script, which avoids a flash.

**Service worker (`/sw.js`):**
- Cache `piperef-20261205c`.
- Pages are network-first, with the cached copy or a built-in offline page as fallback.
- Versioned assets are cache-first. Unversioned assets are stale-while-revalidate. `.json` files are not cached.
- Old caches are removed on activate.
- The manifest (`manifest.webmanifest`) makes the site installable, with shortcuts to Flanges, Pipe, Cut length and Glossary.

**Requests on load (16):** document, CSS, font, `ui.js`, `app.js`, `daily.js`, `challenges.js`, `news.js`, Cloudflare email-decode, Cloudflare Insights beacon and RUM, GTM, GA4 collect, postyourstartup badge, and `shop.piperef.net/api/news` and `/api/versions`.

---

## 5. The rebuild in this repo

[`index.html`](index.html) in this folder is **Bore & Wall**, an independent pipe-schedule tool written from scratch with its own code and design. It applies the fixes above:

- No trackers and no cookies.
- One small file, about 30 KB.
- Labelled controls, keyboard-selectable table rows, and a captioned table with scoped headers.
- 40S/80S guidance, and NPS 34 Sch 10 = 0.344″.
- Extras: material density, moment of inertia, section modulus, radius of gyration, metal area, length weight, and shareable links.

See [`README.md`](README.md).
