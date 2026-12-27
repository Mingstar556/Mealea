# Round 2 Re-Verification: MEALEA Atelier (មាលា)

- **Reviewer**: QA, Design Critique, Accessibility, Motion & Break-UI Subagent
- **Date**: 2026-12-27
- **Target**: `/home/mingstar/Documents/Mealea` (preview served from `dist/` at `http://127.0.0.1:4173`, stopped cleanly after testing)
- **Overall Verdict**: **FAIL (Very close: 1 HIGH, 2 MEDIUM, 3 LOW remaining)**
- **Round 1 Progress**: Resolved **all 4** Round 1 HIGH defects (`[H-1..4]`), **13/14** MEDIUM defects (and partially fixed `[M-13]`), and **all 6** LOW defects (`[L-1..6]`).

---

## Automated Gate Summary (Round 2)

| Gate | Command / Tool | Exit | Result |
| --- | --- | :---: | --- |
| TypeScript & Build | `npx tsc --noEmit && npm run build` | `0` | PASS (`dist/` built in 8.55s) |
| Source Anti-Slop Lint | `lint.mjs src index.html` | `0` | **PASS (`0 FAIL, 0 WARN`)** |
| Impeccable Detector | `impeccable detect --json src index.html` | `0` | **PASS (`[]`, 0 violations)** |
| Browser Audit | `inspect.mjs http://127.0.0.1:4173 --film` | `0` | **PASS (`0 FAIL, 4 WARN`)**: remaining 4 WARNs are defensible (`palette-cream`, `size-count` 11, `no-footage`, `side-scroll @390px` per `direction.json` mobile) |
| Runtime & Network | Headless Chrome CDP (EN, KH, 1440/768/390/320, PDP, Bag, Portal, Reduced Motion) | `0` | **PASS**: `0` console errors, `0` warnings, `0` uncaught exceptions, `0` failed/404 requests |
| Repo Hygiene & Dashes | Repo-wide scan (`.ts/.tsx/.css/.html/.md`) | `0` | **PASS**: `0` Unicode em/en dashes across the entire repo; raw 16.4 MB `assets/` deleted; `logo/` original untouched (`2048x2048`, 4.1 MB) |
| Homepage Duplicate Srcs | `main img` audit after scroll | `0` | **PASS**: `duplicateHomeSrcs: []`, `broken: []` across all 16 homepage images |
| Webfonts (`document.fonts`) | Live check EN & KH | `0` | **PASS**: `Cormorant Garamond` (400/500/600) and `Koh Santepheap` (400) `loaded` |

*(Note: Uncommitted/unpushed git state is explicitly excluded pending Final Pack/Push phase after Round 3 passes.)*

---

## Round 1 Defect Verification Table

| ID | Round 1 Defect | R2 Status | Verification Evidence |
| --- | --- | :---: | --- |
| `H-1` | `inspect.mjs` 3 FAILs (`headline-lines`, `hairline`) | **RESOLVED** | `inspect.mjs` exits `0` with `0 FAIL, 4 WARN`. Fact tiles & footer legal use tonal bands; ContactBand statement fits cleanly. |
| `H-2` | `lint.mjs` `divide-y` FAIL (`BagDrawer.tsx:168`) | **RESOLVED** | `lint.mjs` exits `0` with `0 FAIL, 0 WARN`. `bag-multi-item-1440.png` shows clean tonal item cards. |
| `H-3` | Sticky header clips footer crest & misaligns headings | **RESOLVED (EN)** / **NEW EDGE (KH)** | EN 1440px: `headerBottom: 76`, `crestTop: 124` (`+48px` clearance), all 4 headings at `top: 196` (`sameY: true`). **However**, see **`[R2-H1]`** for KH 1440px footer height overflow! |
| `H-4` | 320px EN header clips `☰` hamburger button | **RESOLVED** | Both EN & KH 320px: `headerScrollW: 320`, `menuBtnRight: 312`, `menuBtnMarginRight: 8` (`en-320-fold.png`, `kh-320-fold.png`). |
| `M-1` | Phone validator accepts letters (`'012abc45678'`) | **RESOLVED** | `badPhoneRejected: true`, inline alert `"Enter 8 to 12 phone digits (example: 012 345 678)."` (`utils.ts:31-36`). |
| `M-2` | Hardcoded English `"to"` in KH custom form | **RESOLVED** | Live KH check: `hasEnglishTo: false`, sample `"65 ដល់ 145 cm"`. |
| `M-3` | Hardcoded English `aria-label="Mobile menu"` | **RESOLVED** | Fixed to localized `aria-label` in `Header.tsx`. |
| `M-4` | Image provenance mismatch (`CREDITS.md` / alt) | **RESOLVED** | `public/assets/images/CREDITS.md` accurately separates Cambodian plates from Ottoman, Fatimid, and Uzbek reference plates; hero caption uses `"concept plate"`. |
| `M-5` | Crude Cambodia polygon & 300px tablet dead space | **RESOLVED** | `en-1440-craft.png`, `kh-1440-craft.png`, `en-768-craft-map.png`: recognizable silhouette with Tonle Sap & Mekong; tablet fill ratio `0.86`. Tiny text/river touch noted as `[R2-L2]`. |
| `M-6` | Modal/drawer/tab keyboard focus bugs | **RESOLVED** | `creditsFocusInside: true`, `creditsFocusReturned: true`, `bagEscFocusReturned: true`, `tabArrowFocusId: "tab-custom"`. |
| `M-7` | Occasion titles truncated, prices clipped, tablet gap | **RESOLVED** (polish remains) | Zero clipped titles/prices in EN/KH 1440 & 768 (`en-1440-occasions.png`, `en-768-occasions-fixed.png`); `[empty-middle]` gone. Remaining ragged `items-end` & lazy flash noted as `[R2-M2]`. |
| `M-8` | Fabric zoom controls & Macro plate below 900px fold | **RESOLVED** | `pdp-default-1440.png`: vertical thumbnail rail + `1x/2.2x/3.5x` (`bottom: 780px`) + `Macro weave` (`bottom: 582px`) all clearly above 900px fold. |
| `M-9` | Repeated photos across consecutive homepage sections | **RESOLVED** | `duplicateHomeSrcs: []` across all 16 homepage images. |
| `M-10` | Faint `#C5A059` header crest on cream (`2.22:1`) | **RESOLVED** | `logo-crest-emerald.png` renders crisply on `#F7F3EE` cream across all viewports; gold crest retained on dark Emerald footer. |
| `M-11` | Short `#/portal` wordmark peek & Contact portrait crop | **RESOLVED** | `portal-not-found-1440.png`: `mainBottom: 900`, `footerPosition: relative`, `footerTop: 900`, `peeksAboveFold: false`. Contact portrait clean. |
| `M-12` | 148 Unicode em/en dashes in project docs | **RESOLVED** | Repo-wide scan confirmed **`0`** em/en dashes across all `.ts/.tsx/.css/.html/.md` files. |
| `M-13` | VIP missing `itemsSummary`/`events`/`deliveryAddress`, EN months in KH | **PARTIAL** | `hasChampa`, `hasRomduol`, `hasAddress`, `hasProgressLog`, `hasMeasurementsLabel`, and Khmer dates (`27 ធ្នូ 2026`, `17 មករា 2027`) ALL pass. Remaining: `itemsSummary` stays in English inside KH mode (`[R2-M1]`). |
| `M-14` | Stray 16.4 MB raw `assets/` folder | **RESOLVED** (1 orphan) | Raw `assets/` removed; `source-credits.json` preserved cleanly. One unused webp remains (`[R2-L1]`). |
| `L-1..6` | Dead `hover-underline`, `grey-body`, tap targets, unused keys, faint disabled dates, `-5` error | **RESOLVED** | `hoverRuleExists: true`; `grey-body` WARN gone; `mailto:` in footer; `negativeWaistError: "Enter a positive number..."`; struck-through disabled dates crisp in `pdp-calendar-1440.png`. |

---

## Sign-Off Scoreboard (Round 2)

| # | Category | Score | HIGH | MEDIUM | LOW | Key Evidence / Notes |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| 1 | Brief & Functional Completeness | **8 / 10** | 0 | 1 | 1 | Complete flows & honest provenance; minor points for non-localized `itemsSummary` (`[R2-M1]`) and orphan `bespoke-atelier-fitting.webp` (`[R2-L1]`). |
| 2 | Bilingual EN/KH Parity & Typography | **7 / 10** | 0 | 1 | 0 | Gorgeous `Koh Santepheap` shaping, localized dates (`27 ធ្នូ 2026`), zero `"to"` leak, localized mobile nav; docked for English `itemsSummary` string in KH VIP Portal (`[R2-M1]`). |
| 3 | Anti-Slop & Visual Craft | **4 / 10** | 1 | 1 | 1 | `lint.mjs` `0/0`, `impeccable` `[]`, `inspect.mjs` `0 FAIL`. Docked for KH 1440px footer clipping all 4 headings & crest behind sticky header (`[R2-H1]`), ragged Occasion `items-end` alignment (`[R2-M2]`), and `Takeo` river stroke touch (`[R2-L2]`). |
| 4 | Stop-Slop Editorial Copy | **10 / 10** | 0 | 0 | 0 | 0 AI cliches, 0 fake ratings, 0 em/en dashes across entire repo, 100% honest `CREDITS.md` provenance. |
| 5 | Product High-Resolution Fabric Zoom UX | **9 / 10** | 0 | 0 | 0 | Vertical thumbnail rail, `1x/2.2x/3.5x`, hint, and `Macro weave` plate cleanly above 900px fold; `1400x1400` sharp macro plate. *(Honest note: hover loupe could not be rendered in headless Linux Chrome because `matchMedia('(hover: hover) and (pointer: fine)')` evaluates `false`; verify with a real fine-pointer desktop browser or CDP pointer media override in R3.)* |
| 6 | Custom Tailoring & Booking Flow | **10 / 10** | 0 | 0 | 0 | Zero-drift `cm`/`in`, `'012abc45678'` rejected, clear `-5` error wording, readable struck-through disabled dates, reload persistence verified. |
| 7 | VIP Customer Portal UX | **8 / 10** | 0 | 1 | 0 | Zero wordmark peek, full `Progress log`, `Handover`, `Measurements`, and Khmer dates; docked for English `itemsSummary` in KH mode (`[R2-M1]`). |
| 8 | Motion & GSAP Craft | **10 / 10** | 0 | 0 | 0 | `34` animated elements, clean Rising Triptych hold, `hover-underline` defined, `prefers-reduced-motion` clean (`opacity: 1`, `position: relative`, `hiddenCount: 0`). |
| 9 | Mobile-Native & Responsive | **7 / 10** | 0 | 1 | 0 | 320px EN & KH header completely fixed (`8px` right margin); tablet map tile ratio `0.86`; zero horizontal overflow. Docked for Occasion ragged alignment & clipped 4th KH filter pill at 390px (`[R2-M2]`). |
| 10 | Engineering, Accessibility & Repo Hygiene | **9 / 10** | 0 | 0 | 1 | `tsc`, `build`, `lint`, `impeccable`, `inspect` all exit 0; 0 console/network errors; full modal/drawer/tab focus return verified; raw `assets/` deleted; `logo/` untouched. Tiny orphan file `bespoke-atelier-fitting.webp` (`[R2-L1]`). |

**Overall Verdict**: `FAIL` (**HIGH: 1**, **MEDIUM: 2**, **LOW: 3** remaining). These fixes are small and surgical.

---

## Remaining Defects to Fix Before Round 3 Sign-Off

### HIGH (1)
1. **`[R2-H1]` KH 1440px Sticky Footer taller than 900px clips crest & all 4 headings behind sticky header**
   - **File**: `src/components/ContactFooter.tsx:141-228`
   - **Evidence**: Visually confirmed in `kh-1440-footer.png`. The Khmer SVG wordmark (`viewBox="0 0 600 185"`) expands to ~`402px` tall at desktop width (vs ~`262px` for EN `0 0 920 185`). Combined with Khmer `line-height: 1.7` and `min-h-[44px]` nav links, total footer height exceeds `900px`, pushing the gold crest completely behind the sticky header and slicing through the middle of all 4 column headings (`អាសយដ្ឋានហាង`, `តំណភ្ជាប់`, `ទំនាក់ទំនង`, `ម៉ោងបើកទ្វារ`).
   - **Fix**: Give the footer wordmark `<svg>` a bounded desktop height (e.g. `max-h-[210px] lg:max-h-[230px]` with `viewBox="0 0 920 185"` centered for KH too, or `preserveAspectRatio="xMidYMid meet"`), tighten crest bottom margin (`mb-5`), and reduce footer link padding slightly on desktop (`lg:min-h-[36px]`) so total KH footer height stays `<= 860px` at `1440x900`. Verify `khFooter1440.crestTop >= headerBottom + 16`.

### MEDIUM (2)
2. **`[R2-M1]` Multi-item `itemsSummary` renders English garment names in KH VIP Portal**
   - **Files**: `src/types.ts`, `src/data/orders.ts:208-214`, `src/components/VipPortalSection.tsx`
   - **Evidence**: Visually confirmed in `portal-multi-item-kh-1440.png` under `មុខទំនិញ`: `"Champa Av Pak Jacket (Custom) x1, Romduol Av Pak Blouse (M) x1"` renders in English even though the active UI language is Khmer.
   - **Fix**: Store structured line items (or `itemsSummary: LocalizedText`) on `DemoOrder` in `createOrderFromBag` and render localized garment names + mode (`Custom` -> `កាត់តាមតម្រូវការ`) for the active `lang`.

3. **`[R2-M2]` Occasion grid ragged `items-end` alignment, 390px clipped 4th KH filter pill, & lazy-load flash**
   - **File**: `src/components/OccasionShowcase.tsx:90-100,184,207`
   - **Evidence**:
     - `en-768-occasions.png`: `items-end` on the 3-column inner grid offsets top edges of photos vertically whenever a title wraps to 2 lines next to a 1-line title.
     - `en-390-occasions.png`: The 4th filter pill `ឈុតប្រចាំថ្ងៃ` is clipped horizontally mid-word (`ឈុតប្រច`).
     - `desktop-page-01.jpg`, `tablet-page-01.jpg`, `en-768-occasions.png`: 3 cards flashed blank cream rectangles during scroll due to `loading="lazy"` + `decoding="async"`.
   - **Fix**: Change inner grid line 184 from `items-end` to `items-start`; change mobile filter container to `flex-wrap` so all 4 pills wrap cleanly without clipping; set `loading="eager"` and `decoding="sync"` on the 6 Occasion cards.

### LOW (3)
4. **`[R2-L1]` Orphaned unused asset `public/assets/images/bespoke-atelier-fitting.webp` (131 KB)**
   - **Files**: `public/assets/images/bespoke-atelier-fitting.webp`, `public/assets/images/CREDITS.md:12`
   - **Fix**: Remove the unused file and drop its filename from `CREDITS.md`.
5. **`[R2-L2]` `Takeo` label slightly crosses subtle Mekong river line in Cambodia SVG**
   - **File**: `src/components/CraftsmanshipSection.tsx`
   - **Evidence**: `en-1440-craft.png`, `en-768-craft-map.png`. Shift `Takeo` label x-offset slightly to sit cleanly inside open ground away from the river path.
6. **`[R2-L3]` Note on headless hover loupe verification**
   - `FabricZoomViewer.tsx:69-130` logic is clean, and `pdp-default-1440.png` shows all controls above the fold. In Round 3, add a brief verification note using CDP/Playwright fine-pointer emulation (`Emulation.setEmulatedMedia` / mouse override) or manual desktop check to confirm the rendered loupe lens visually.

---

## Screenshots Inspected (Round 2)

- `.taste-skill/inspect/`: `desktop-fold.jpg`, `desktop-page-01.jpg`, `desktop-page-02.jpg`, `desktop-page-03.jpg`, `tablet-page-01.jpg`, `tablet-page-02.jpg`, `mobile-page-01.jpg`, `mobile-page-02.jpg`.
- `review-r2/`: `en-1440-occasions.png`, `en-1440-craft.png`, `en-1440-footer.png`, `kh-1440-craft.png`, `kh-1440-footer.png`, `en-768-occasions.png`, `en-768-occasions-fixed.png`, `en-768-craft.png`, `en-768-craft-map.png`, `en-390-occasions.png`, `en-390-footer.png`, `kh-390-footer.png`, `en-320-fold.png`, `kh-320-fold.png`, `pdp-default-1440.png`, `pdp-loupe-1440.png`, `pdp-calendar-1440.png`, `bag-multi-item-1440.png`, `portal-multi-item-en-1440.png`, `portal-multi-item-kh-1440.png`, `portal-not-found-1440.png`.
