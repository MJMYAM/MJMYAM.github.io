# piperef.net/pipe.html: review, documentation and technical analysis

Page reviewed: <https://piperef.net/pipe.html> ("Pipe Dimensions & Weights – ASME B36.10M / B36.19M | Pipe Ref")

| | First review | Refresh |
|---|---|---|
| Date | 5 December 2026 | 6 December 2026 |
| Asset version | `20261205c` | `20261206p` (HTML last modified 6 Dec, 14:13 UTC) |
| Method | Headless Chromium 158, US datacentre, 1366×900 and 390×844 | Same scripts, same viewports; timings are the median of three runs |

**Verdict (refresh).** The site shipped a large update between the two visits. The biggest performance problem in the first review is mostly fixed: the page now builds only the tool on screen, so it has 76% fewer elements and 1 table instead of 20. The site also added a paid **Pipe Ref Pro** tier, a "Smart tools" group and a new logo. The pipe tool itself, and its data, did not change. Every accessibility, data, SEO, consent and header fix from the first review is still open. A new gap: the privacy policy does not mention Google Analytics.

---

## 0. What changed since 5 December

### Status of the first review's fix list

| # | Fix | Status on 6 Dec | Evidence |
|---|---|---|---|
| 1 | Pre-render the pipe panel and table into the HTML | Open | Static HTML still has only empty `<section class="panel">` placeholders (93 now, was 91) |
| 2 | Build only the active panel | **Done** | New `coreRender()` with a `STALE` set: "Build only the tool on screen; hidden ones are built when first shown." DOM: 8,932 → 2,168 elements; tables 20 → 1 |
| 3 | Split `app.js` per tool | Open | 374 KB raw / 123 KB gzip (+1.5%). Still one file with every tool's data |
| 3b | Stop loading unrelated widgets | **Mostly done** | `daily.js` and `challenges.js` no longer load on this page. `news.js` still loads at idle time |
| 4 | Consent before Google Analytics; reword footer claim | **Partly** | Footer now says "your files are not uploaded" (narrower, and true). GA4 still sets `_ga` and `_ga_HPZW05GS2D` on first visit with no prompt |
| 5 | Accessible name for `<select id="pvN">` | Open | Same markup: the `<label>` still wraps the ‹ button first |
| 6 | Keyboard-operable table rows | Open | `<tr data-nps>` still has no `tabindex` or key handler |
| 7 | 40S / 80S schedules | Open | Still absent. NPS 12 row unchanged (Sch 40 = 0.406″, no 40S = 0.375″) |
| 8 | NPS 34 Sch 10 | Open | Still 0.312″; B36.10M lists 0.344″ |
| 9 | Remove off-topic H2s, add real ones | Open | The only `<h2>`s are still "Contact & corrections" and "Isometric revision compare" |
| 10 | Security headers | Open | No HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy` or `frame-ancestors` |
| 11 | "—" cells: speakable text and contrast | Open | Still 1.51:1 at 13 px, read as "em dash" |
| 12 | Clipped header NPS picker on phones | **Done** | At 390 px the header picker is hidden; the header now shows search, units, language, theme and "Go Pro". Desktop still shows two NPS pickers |

### New in this release

- **Pipe Ref Pro**, a paid tier at ₹199 a month or ₹1,499 a year, paid through Razorpay (UPI or card). A "Go Pro" button sits in the header, a "Download calculator / Download CAD symbols" button is added to calculator pages, and there is a new `pro.html` page. All on-screen tools stay free. Pro adds Excel downloads with live formulas, DXF CAD symbols and saved workspaces.
- The "Buy me a coffee" links in the sidebar and footer are gone; the footer now links to Pro.
- **Smart tools**, a new navigation group: Iso compare, Iso MTO extractor (new page `iso-mto.html`, PDF/PCF), P&ID take-off, Spec assistant and MTO calculator. The home page lists it first.
- **"Your daily tools"** on the home page, ranked by how often this browser opens each tool, with a 30-day half-life. Stored in a new localStorage key `piperef-use`.
- A new SVG logo in the header, and a button that collapses the sidebar.
- Two new sitemap URLs (`iso-mto.html`, `pro.html`), 93 in total.
- The embedded iso-compare tool grew from 59 KB to 87 KB. Its text now says "single-page PDFs".

### New findings

| # | Finding | Area | Effort | Impact |
|---|---|---|---|---|
| 13 | The privacy policy names Razorpay, Cloudflare and an email service as processors, but not Google (Tag Manager and GA4 load on every page and set cookies). Add it, along with what GA collects and how to opt out | Privacy | Low | Medium |
| 14 | Console warning on every load: "Allow attribute will take precedence over 'allowfullscreen'". The iso iframe has both `allow="fullscreen"` and `allowfullscreen`; drop the second | Hygiene | Low | Low |
| 15 | Pro state is read from localStorage (`piperef-pro`: key, expiry, revoked) to decide what the UI shows. That is fine: downloads are only issued after the server checks the key (`POST shop.piperef.net/api/pro/link`). Keep it that way. Any check that stays client-only can be bypassed by editing localStorage | Security | — | Note |

---

## 1. Priority fix list (still open)

Renumbered from the first review. The fixes marked done above are removed.

| # | Fix | Area | Effort | Impact |
|---|---|---|---|---|
| 1 | Pre-render the pipe panel and the full B36.10M/B36.19M table into `pipe.html` at build time, so crawlers and link previews see the data | SEO | Medium | High |
| 2 | Split `app.js` (374 KB raw / 123 KB gzip) into a shared core plus one module per tool. The lazy build fixed the CPU cost; the download and parse cost is still there | Performance | Medium | High |
| 3 | Ask for consent before Google Analytics runs, and name Google in the privacy policy (new finding 13) | Privacy | Low | High (EU/UK) |
| 4 | Give `<select id="pvN">` an accessible name | Accessibility | Low | Medium |
| 5 | Make table rows keyboard-operable (`tabindex="0"` and Enter/Space) | Accessibility | Low | Medium |
| 6 | Add 40S / 80S schedules, or a warning. At NPS 12, 40S = 9.53 mm vs Sch 40 = 10.31 mm, and 80S = 12.70 mm vs Sch 80 = 17.48 mm | Data | Low | Medium |
| 7 | Check NPS 34 Sch 10: 0.312″ on the site, 0.344″ in B36.10M | Data | Low | Low |
| 8 | Move the contact form and iso-compare section off this page, and add real H2s inside the tool | SEO / a11y | Low | Medium |
| 9 | Add security headers through a Cloudflare Transform Rule | Security | Low | Low |
| 10 | Give the "—" cells speakable text and stronger contrast | Accessibility | Low | Low |
| 11 | Remove the duplicate `allowfullscreen` attribute (finding 14) | Hygiene | Low | Low |
| 12 | Desktop still shows two NPS pickers (header and panel) | UX | Low | Low |

---

## 2. Audit

### Performance (much lighter at runtime, same download)

| Measure | Desktop 5 Dec | Desktop 6 Dec | Phone 5 Dec | Phone 6 Dec |
|---|---|---|---|---|
| First contentful paint | 0.24 s | 0.43 s | 0.18 s | 0.17 s |
| DOMContentLoaded | 0.42 s | 0.72 s | 0.41 s | 0.23 s |
| Load event | 0.56 s | 0.82 s | 0.53 s | 0.36 s |
| Requests | 16 | 13 | 16 | 13 |
| DOM elements after load | 8,932 | **2,168** | 8,932 | **2,168** |
| Tables in the DOM | 20 | **1** | 20 | **1** |
| Console messages | 0 | 1 warning | 0 | 1 warning |

These are fast-datacentre numbers, and desktop timings varied from run to run (FCP 0.16–0.64 s on 6 Dec). The phone viewport, with steadier runs, is now about 40% faster to DOMContentLoaded. Building 1 panel instead of 20 is the cause. On a real mid-range phone the gain is larger, because building the DOM costs more there.

| File | 5 Dec raw | 6 Dec raw | 6 Dec gzip |
|---|---|---|---|
| `pipe.html` | 39.7 KB | 40.9 KB | 12 KB |
| `assets/app.js` | 368 KB | 374 KB | 123 KB |
| `assets/app.css` | 111 KB | 116 KB | 24 KB |
| `assets/ui.js` | 42 KB | 43 KB | 18 KB |
| `assets/fonts/Geist-Variable.woff2` | 69 KB | 69 KB | (already compressed) |
| `assets/news.js` | 13 KB | 14 KB | 5 KB |
| `assets/challenges.js`, `daily.js` | loaded | **not loaded** | — |
| `assets/pro.js` | — | 22 KB, loaded only on click | — |

Still right: versioned assets, cache-first service worker (cache `piperef-20261206p`), preloaded font, 10-minute HTML cache.

### SEO

Unchanged. Title, description, canonical, Open Graph/Twitter, JSON-LD and sitemap are all good. The data is still not in the HTML. The only static `<h2>`s are off-topic. After rendering, the visible outline is one H1 ("Pipe dimensions & weights") and then the footer's H3s.

### Accessibility

Unchanged. Fixes 4, 5 and 10 above still apply. There is still no table `<caption>` or `scope`. The footer links are still about 17 px tall on a phone. The new header logo has `aria-label="Pipe Ref home"`, and the new sidebar button has `aria-label="Close menu"`, which is good.

### Data accuracy

The `PIPE` array is byte-for-byte the same as on 5 December: 282 of 283 wall-thickness cells match B36.10M/B36.19M, and NPS 34 Sch 10 is still the outlier. The derived values for NPS 2 STD are unchanged (5.44 kg/m, water-filled 7.61 kg/m, flow area 21.6 cm², D/t 15.4).

### Privacy and security

- GA4 cookies `_ga` and `_ga_HPZW05GS2D` are still set on the first visit, with no consent prompt.
- The privacy policy now covers Pro and Razorpay well. It says card and UPI details go to Razorpay only, and saved workspaces stay in the browser. But it does not mention Google Analytics (finding 13).
- Pro flow:
  - Razorpay checkout script (`checkout.razorpay.com/v1/checkout.js`) loads only when the buyer starts a purchase.
  - Order, verify, resend and download-link calls go to `shop.piperef.net/api/pro/*`. The buyer's email is sent there to deliver the key.
- Third parties on load (6 Dec): Cloudflare Insights beacon and RUM, Cloudflare email-decode, Google Tag Manager, GA4 collect, the postyourstartup badge image, and `shop.piperef.net/api/versions`. The `/api/news` call no longer happens on load.
- Response headers: still no security headers.

### Mobile UX

No sideways scroll at 390 px. The clipped duplicate NPS picker is gone from the phone header. "Go Pro" takes its place, as a dark button on the right.

---

## 3. Documentation: what the page does

**Purpose:** a quick reference for pipe dimensions and weights to ASME B36.10M (carbon/alloy) and B36.19M (stainless), NPS 1/8 to 48 (DN 6 to 1200).

**Controls**
- NPS picker with ‹ / › steppers. On desktop there is also a global NPS picker in the header, shared across tools.
- Schedule picker (dropdown and chips under the drawing). Each chip shows its wall thickness.
- Units: mm or inch (global). Language switch (EN). Light or dark theme.
- Ctrl+K search palette for sizes, standards and tools (e.g. "6 sch 40", "4 cl300 flange").
- "Ask a question" button. "Go Pro" button (opens the Pro sheet). A button to collapse the sidebar.

**Outputs for the selected pipe** (unchanged)
- To-scale cross-section with OD, ID and wall callouts. Click a dimension to highlight it.
- OD, wall (T), ID = OD − 2T, DN/NPS, schedule equivalence (e.g. "STD = 40").
- Weight empty (carbon steel) and water-filled, flow area, internal volume per metre, outside surface per metre, wall less 12.5% mill tolerance, and D/t.

**Full table** (unchanged)
- All sizes × schedules 5S, 10S, 10, 20, 30, STD, 40, 60, XS, 80, 100, 120, 140, 160, XXS.
- Wall, bore (ID) or weight view. Filter rows. Sortable columns. Tap a row to select it. Double-click a value to copy it.
- "Copy 2″ for chat" and "Copy table" buttons.

**Other parts of the page:**
- the correction/contact form
- the embedded isometric revision compare tool (loaded lazily in an iframe)
- a "report a value" input per table row
- the "What's new" feed
- the install-app (PWA) prompt
- the footer link to Pipe Ref Pro

**Data basis:** ASME B36.10M and B36.19M. Weights use the B36.10M plain-end formula, 0.0246615 (D − t) t kg/m.

---

## 4. How it works (technical analysis)

**Hosting:** GitHub Pages behind Cloudflare, with Fastly/Varnish at the GitHub edge. The site itself is static. Its dynamic parts are on `shop.piperef.net/api/*`: versions, news, and now Pro (`/api/pro/plans`, `/order`, `/verify`, `/link`, `/resend`).

**Architecture: one shell, many pages.**
- Every HTML page is the same shell, with `<body data-page="…">` and 93 empty `<section class="panel" data-tab="…" hidden>` placeholders. The two new ones are `imto` and `pro`.
- `assets/app.js` (2,877 lines) holds:
  - the data tables (`DN`, `SCH`, `PIPE`, `FL`, `BW`, `SW`, `PT`, `SPAN`, …)
  - the helpers
  - the `TABS`, `PAGE` and `NAV_GROUPS` maps (which now include a "Smart tools" group)
  - one `render*()` function per tool
- `assets/ui.js` (315 lines) adds the Ctrl+K palette, menus and the new sidebar-collapse button.

**New lazy build (fix 2 of the first review):**

```js
var CORE={size:()=>renderSize(),pipe:()=>renderPipe(),flange:()=>renderFlange(), /* … 13 tools */};
function coreRender(){if(STALE&&STALE.has(TAB)){STALE.delete(TAB);CORE[TAB]();}}
```

- On start-up only the current tab is rendered. The other core tools are marked stale.
- `goTab()` calls `coreRender()`, so a tool is built the first time it is shown.
- Tools that are not core (`valve`, `shoe`, `eqck`, `calc`) are now rendered only when they are the current tab.

**Pro module:**
- At the end of `app.js`, an inline module paints the "Go Pro" button.
- A MutationObserver on `#main` adds a "Download" button to each visible calculator page that has a Pro file (`wt`, `hydro`, `lsz`, `npsh`, `span`, `bt`, `pid`, …).
- `assets/pro.js` loads on demand. It draws the plan sheet and loads Razorpay checkout, and `download()` asks the server for a signed link.

**Data model (pipe):** unchanged, e.g.

```js
['2', 2.375, {'5S':.065,'10S':.109,STD:.154,'40':.154,XS:.218,'80':.218,'160':.344,XXS:.436}]
```

**State and storage (localStorage):**
- unchanged: `piperef_theme`, `piperef_visits`, `piperef_last_seen`, the panel-open states (`piperef_pvopen`, …), `piperef-news-follow` and `pr_api`
- new: `piperef-use` (per-tool open count and last-used time, for "Your daily tools") and `piperef-pro` (key, plan, expiry, revoked)

**Service worker (`/sw.js`):** the same code, with the cache renamed to `piperef-20261206p`. Pages are network-first with an offline fallback. Versioned assets are cache-first. Other assets are stale-while-revalidate. `.json` is not cached.

**Requests on load (13, was 16):**
- the document, CSS, font, `app.js`, `ui.js` and `news.js` (at idle time)
- Cloudflare email-decode, the Insights beacon and RUM
- GTM and GA4 collect
- the postyourstartup badge
- `shop.piperef.net/api/versions`

---

## 5. The rebuild in this repo

[`index.html`](index.html) in this folder is **Bore & Wall**, an independent pipe tool written from scratch with its own code and design. Since the first review it has grown from a dimensions table into a small shop tool. It still applies every open fix above:

- No trackers, no cookies, and no outside network calls. Fonts are self-hosted.
- The whole tool is one file: 80 KB raw, about 28 KB gzip.
- Labelled controls, keyboard-selectable table rows, and a captioned table with scoped headers.
- 40S/80S guidance, and NPS 34 Sch 10 = 0.344″.
- Section properties, material density, length weight and shareable links.
- An ASME B31.3 pressure check.
- A butt-weld time estimator for joining pipes of different schedules, with a pass-by-pass animation, a joint list and CSV export.
- Installable as a PWA, and packaged as Android and iOS apps (see [`../mobile/README.md`](../mobile/README.md)).

What piperef.net has that Bore & Wall does not: the wider site (flanges, fittings, valves, 90-odd pages), Ctrl+K search, the iso-compare and MTO tools, and the new Pro downloads. Bore & Wall stays focused on one job.

See [`README.md`](README.md).
