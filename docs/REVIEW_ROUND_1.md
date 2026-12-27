# Round 1 Review: MEALEA Atelier (មាលា)

- **Reviewer**: QA, Design Critique, Accessibility, Motion & Break-UI Subagent
- **Date**: 2026-12-27
- **Target**: `/home/mingstar/Documents/Mealea` (preview served from `dist/` at `http://127.0.0.1:4173`, stopped cleanly after testing)
- **Overall Verdict**: **FAIL (Not ready for sign-off)**
- **Open Defects**: **HIGH: 4**, **MEDIUM: 14**, **LOW: 6**

---

## Automated Gate Summary

| Gate | Command / Tool | Exit | Result |
| --- | --- | :---: | --- |
| TypeScript & Build | `npx tsc --noEmit && npm run build` | `0` | PASS (`dist/` emitted in 4.99s) |
| Source Anti-Slop Lint | `lint.mjs src index.html` | `1` | **FAIL**: `1 FAIL` (`divide-y` at `BagDrawer.tsx:168`), `4 WARN` (`h-screen` at `App.tsx:146`, `border: 1px solid` at `index.css:296`, `padStart` date formatting at `utils.ts:84-85`) |
| Impeccable Detector | `impeccable detect --json src index.html` | `0` | PASS (`[]`, 0 violations) |
| Browser Visual & Layout Audit | `inspect.mjs http://127.0.0.1:4173 --film` | `1` | **FAIL**: `3 FAIL` (`headline-lines` at `1440px` & `390px`; `hairline` 5x at `768px`), `7 WARN` (`hairline` at `1440px`/`390px`, `palette-cream`, `size-count` 13 sizes, `grey-body` 6.6:1, `no-footage`, `side-scroll`, `empty-middle` at `768px` 408px gap) |
| Runtime & Network | Headless Chrome CDP walkthrough (EN, KH, PDP, Bag, Portal, 320px, reduced motion) | `0` | PASS: `0` console errors, `0` warnings, `0` uncaught exceptions, `0` failed/404 requests |
| Webfonts (`document.fonts`) | Live check EN & KH | `0` | PASS: `Cormorant Garamond` (400/500/600) and `Koh Santepheap` (400) status `loaded` |
| Motion Count (`inspect.mjs`) | `report.json` | `0` | PASS: `34` animated elements (`33` scripted, `1` transition), exceeding the `16` minimum |
| Original Logo File | `logo/Gemini_Generated_Image_02967026386b5de4.png` | `0` | Untouched (2048x2048 RGBA PNG, 4.1 MB; note `logo/` is not yet tracked in git history) |

---

## Sign-Off Scoreboard (Round 1)

| # | Category | Score | HIGH | MEDIUM | LOW | Key Evidence / Notes |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| 1 | Brief & Functional Completeness | **6 / 10** | 0 | 2 | 0 | All core brief sections & flows exist, but Ottoman/Fatimid/Uzbek placeholder images are described as Khmer silk (`[M-4]`) and VIP order cards omit `itemsSummary`, `events`, and `deliveryAddress` (`[M-13]`). |
| 2 | Bilingual EN/KH Parity & Typography | **6 / 10** | 0 | 3 | 1 | `Koh Santepheap` renders crisply with 0 clipped diacritics & 269/269 key parity, but `"65 to 145 cm"` leaks English `"to"` in KH mode (`[M-2]`), `aria-label="Mobile menu"` is hardcoded EN (`[M-3]`), and newly created orders format dates in `en-GB` English inside KH (`[M-13]`). |
| 3 | Anti-Slop & Visual Craft | **3 / 10** | 3 | 5 | 2 | `inspect.mjs` 3 FAIL (`[H-1]`), `lint.mjs` 1 FAIL (`[H-2]`), sticky header clips top 28px of sticky footer & misaligns col headings by 50px (`[H-3]`), crude polygon Cambodia SVG map (`[M-5]`), faint `#C5A059` crest on cream (`2.22:1`, `[M-10]`), repeated photos across consecutive sections (`[M-9]`), cropped wordmark peek on short views (`[M-11]`), dead `hover-underline` (`[L-1]`), 13 font sizes / `#4A5A56` grey body (`[L-2]`). |
| 4 | Stop-Slop Editorial Copy | **6 / 10** | 0 | 2 | 0 | 0 AI cliches, 0 fake ratings/testimonials, and 0 em/en dashes in `src/` and `index.html`. Docked for 148 Unicode em/en dashes in project docs (`PRODUCT.md`: 4, `DESIGN.md`: 19, `docs/DESIGN_SPEC.md`: 125) (`[M-12]`) and inaccurate Khmer provenance labels on non-Khmer archival photos (`[M-4]`). |
| 5 | Product High-Resolution Fabric Zoom UX | **7 / 10** | 0 | 1 | 0 | `macro-emerald-gold.webp` is crisp `1400x1400` rendered sharp at `2.2x`; `1x/2.2x/3.5x` buttons & touch pan rules exist. Docked because `maxHeight: calc(100svh - 170px)` pushes all zoom controls, hint, and `Macro weave` thumbnail below the 900px desktop fold (`[M-8]`). Hover loupe requires manual pointer verification in Round 2 (synthetic CDP `mouseMoved` did not populate `pointerType: 'mouse'`). |
| 6 | Custom Tailoring & Booking Flow | **6 / 10** | 0 | 1 | 2 | Canonical `cm`/`in` round-trip shows zero drift (`88 -> 34.6 -> 88`, `68.3 -> 68.3`), all Mondays & past dates disabled, inline validation works, real booking `ML-2026-0894` persisted across full reload. Docked because `isValidPhone()` accepts `'012abc45678'` (`[M-1]`), disabled dates are very faint (`[L-5]`), and `-5` shows generic digit wording (`[L-6]`). |
| 7 | VIP Customer Portal UX | **7 / 10** | 0 | 2 | 1 | Exact 3 bilingual statuses render cleanly; case-insensitive ID, `+855` normalized phone, unknown ID `ML-9999-9999`, empty state, and post-reload session order all work. Docked for awkward wordmark peek under short `#/portal` view (`[M-11]`) and missing `events`/`itemsSummary`/`deliveryAddress` + awkward `"Live pattern summary"` label (`[M-13]`). |
| 8 | Motion & GSAP Craft | **9 / 10** | 0 | 0 | 1 | 34 animated elements detected, masked hero line reveal, smooth `200svh` Rising Triptych with zero heading collision across `desktop-film-01.jpg`, `prefers-reduced-motion: reduce` settles immediately (`opacity: 1`, `position: relative`, `hiddenCount: 0`), GPU-only properties, proper `gsap.context()` / `matchMedia` cleanup. Minor deduction for missing hover transition on desktop nav links (`[L-1]`). |
| 9 | Mobile-Native & Responsive | **4 / 10** | 1 | 2 | 1 | `viewport-fit=cover`, `100svh`/`100dvh`, `16px+` inputs, `touch-action: manipulation`, `overscroll-behavior`, and 0 horizontal overflow at `390/768/1440`. Docked because **320px EN header clips the hamburger button half off-screen** (`[H-4]`), tablet `768px` leaves a 300px empty emerald block under the SVG map (`[M-5]`) and 408px gap in Occasions, and mobile/tablet occasion cards clip `$195` (`[M-7]`). |
| 10 | Engineering, Accessibility & Repo Hygiene | **5 / 10** | 0 | 2 | 1 | Strict TS clean, prod build green, impeccable clean, zero console/network errors, strong body/accent contrast (except crest logo), crisp keyboard `:focus-visible` ring. Docked for modal/drawer/tab focus bugs (`[M-6]`), 16.4 MB stray raw `assets/` folder & uncommitted working tree (`[M-14]`), and `< 44px` secondary tap targets (`[L-3]`). |

**Overall Verdict**: `FAIL` (Pass requires 10/10 in every row, HIGH: 0, MEDIUM: 0.)

---

## Prioritized Defect List

### HIGH Severity

1. **`[H-1]` `inspect.mjs` fails 3 checks (`headline-lines` at 1440px/390px, `hairline` 5x at 768px)**
   - **Files**: `src/components/ContactFooter.tsx:26-31`, `src/index.css:45`, `src/components/CraftsmanshipSection.tsx:182`, `src/components/ContactFooter.tsx:201`
   - **Evidence**: `inspect.mjs` reported:
     - `[headline-lines] @1440px`: ContactBand `<p>` renders at `37.6px` (>36px threshold) across 4 lines.
     - `[headline-lines] @390px`: ContactBand `<p>` renders at `24.8px` (>24px threshold) across 4 lines.
     - `[hairline] @768px`: 5 thin rules (`4x div.pt-3` in Craftsmanship facts `<dl>` + `1x div.flex.flex-col` footer legal top rule).
   - **Fix**: Set `--text-statement: clamp(1.35rem, 2.3vw, 2.15rem)` (<= 34.4px desktop, <= 22px mobile) or trim ContactBand copy to fit cleanly; replace `borderTop: '1px solid ...'` on `CraftsmanshipSection.tsx:182` and `ContactFooter.tsx:201` with spacing or subtle surface-tone shifts.

2. **`[H-2]` `lint.mjs` fails `hairline` rule (`divide-y`)**
   - **File**: `src/components/BagDrawer.tsx:168`
   - **Evidence**: `divide-y divide-[#d6cec2]` flagged as FAIL by `lint.mjs`.
   - **Fix**: Remove `divide-y divide-[#d6cec2]` and separate bag items with vertical rhythm (`gap-6`) or tonal background separation.

3. **`[H-3]` Sticky `<header>` overlaps Sticky Emerald Footer and clips Logo Crest**
   - **Files**: `src/index.css:498-516`, `src/components/ContactFooter.tsx:123-140`
   - **Evidence**: Visually confirmed in `en-1440-footer-bottom.png`, `kh-home-1440-footer.png`, `kh-home-390-footer.png`, and `desktop-film-02.jpg`. Measured DOM rects at bottom scroll (1440px): `headerBottom: 76`, `crestTop: 48` (`28px` hidden behind sticky header), `col1HeadTop: 98` vs `col2HeadTop: 48` (`50px` misalignment between column 1 heading and columns 2 to 4 headings).
   - **Fix**: Set `.site-footer` top padding to `calc(var(--header-height) + 48px)` on desktop (`calc(var(--header-height-mobile) + 32px)` on mobile), or keep the footer cleanly un-occluded below the header; move the logo crest above the 4-column grid (or inline with the atelier name) so all 4 column headings align horizontally.

4. **`[H-4]` 320px EN Header clips Hamburger Menu button off right edge**
   - **File**: `src/components/Header.tsx:82-196`
   - **Evidence**: Visually confirmed in `en-320-fold.png` and `en-320-footer.png` (at 320px width, `"MEALEA"` + `KH/EN` toggle + Bag icon push the `☰` button halfway past the right viewport edge). Khmer `"មាលា"` is narrower so `kh-320-fold.png` fits.
   - **Fix**: Add compact `< 360px` styling on the header container/items (`padding-inline: 14px`, `gap-1`, crest `h-[24px]`, wordmark `text-[15px] tracking-[0.04em]`, language toggle buttons `px-2 text-[12px]`, bag button `px-1 gap-1`) and verify `header.scrollWidth <= 320` with comfortable right margin around `☰`.

### MEDIUM Severity

5. **`[M-1]` Phone validator accepts alphabetic characters**
   - **File**: `src/lib/utils.ts:28-31`
   - **Evidence**: Submitting `'012abc45678'` in the Fitting Calendar passed `isValidPhone()` and created booking `ML-2026-0894` (`phoneWithLettersAccepted: true`) because `raw.replace(/\D/g, '')` strips letters instead of rejecting them.
   - **Fix**: Reject strings containing disallowed characters first (`/^[+\d\s().-]+$/`), then verify stripped digit length is `8` to `12`.

6. **`[M-2]` Hardcoded English `"to"` inside Khmer Custom Tailoring form**
   - **File**: `src/components/ProductDetailView.tsx:578`
   - **Evidence**: Live KH DOM check captured `"65 to 145 cm"` under Bust input.
   - **Fix**: Move range hint string into `TRANSLATIONS[lang].pdp.custom.rangeHint(min, max, unit)` (`"${min} ដល់ ${max} ${unit}"` in KH).

7. **`[M-3]` Hardcoded English `aria-label="Mobile menu"`**
   - **File**: `src/components/Header.tsx:253`
   - **Fix**: Use `t.nav.menuOpen` (or add a dedicated translated `mobileMenuAria` key).

8. **`[M-4]` Image provenance mismatch on hero/ivory/cocoons plates**
   - **Files**: `assets/credits.json:138,170`, `public/assets/images/CREDITS.md`, `src/data/catalog.ts:35,261,296-306`, `src/i18n/translations.ts:293`
   - **Evidence**: `hero-editorial-silk.webp` (`1916.1288`) is "Turkey, Ottoman period" embroidery, `product-bridal-ivory.webp` (`1965.313`) is "Egypt, Fatimid period" tiraz cloth, and `triptych-center-silk.webp` (`Silk Cocoons in Hand - Yodgorlik`) is from Uzbekistan, yet UI alt text describes them as "Khmer silk" and `CREDITS.md` / Credits Modal omit the Ottoman, Fatimid, and Uzbek origins.
   - **Fix**: Replace Ottoman/Fatimid hero and product plates with authentic Cambodian textile photographs from open-license archives, or accurately label their museum origin in `CREDITS.md`, `IMAGE_CREDITS`, and alt descriptions so the site remains 100% factually honest.

9. **`[M-5]` Crude Cambodia SVG polygon & massive empty tablet emerald block**
   - **File**: `src/components/CraftsmanshipSection.tsx:130-175`
   - **Evidence**: Visually confirmed in `kh-home-1440-craft.png`, `desktop-page-01.jpg`, `mobile-page-01.jpg`, and `tablet-page-01.jpg`. The 14-point straight-segment polygon does not resemble Cambodia's contour, and on `768px` tablet `max-h-[175px]` inside an `aspect-ratio: 4/3` container leaves ~300px of blank emerald void.
   - **Fix**: Replace with an accurate simplified single-shape Cambodia silhouette SVG path (smooth contour with Tonle Sap/Mekong), drop `max-h-[175px]` so it scales proportionally on tablet (or cap tablet tile height), and verify Khmer city labels have ample margin.

10. **`[M-6]` Modal, Drawer & Tab keyboard focus gaps**
    - **Files**: `src/components/ContactFooter.tsx:215-254`, `src/components/BagDrawer.tsx:45-59`, `src/components/ProductDetailView.tsx:193-198`
    - **Evidence**: Live CDP audit showed `creditsFocusInside: false` (Image Credits modal does not focus inside dialog on open), `bagFocusReturned: false` (closing BagDrawer via `Escape` drops focus instead of returning to the Bag trigger button), and `handleTabKeyDown` changes `activeTab` without moving DOM focus to the newly active tab.
    - **Fix**: Capture `document.activeElement` before opening `BagDrawer` and Credits modal, focus the Close button on open, restore focus on close, and focus the active tab button ref on ArrowLeft/ArrowRight.

11. **`[M-7]` Occasion horizontal frame strip truncates titles, clips `$195`/`$168` prices & creates tablet empty middle**
    - **File**: `src/components/OccasionShowcase.tsx:83-233`
    - **Evidence**: Confirmed visually in `desktop-page-01.jpg`, `kh-home-1440-occasions.png`, `tablet-page-01.jpg`, `mobile-page-01.jpg`, and `inspect.mjs` (`[side-scroll]`, `[empty-middle] @768px` 408px gap): `"Takeo Sampot Hol & S... $245"`, `"Prek Leap Silk Wrap Ja..."` (price hidden), `"Romduol Av Pak Blo... $19"` (price clipped).
    - **Fix**: Allow 2-line wrapping on frame titles (`line-clamp-2` instead of `truncate`) or stack title over price so prices are never clipped; tighten tablet (`768px`) layout so the filter rail sits cleanly above or closer without a 408px gap.

12. **`[M-8]` Fabric Zoom controls & `Macro weave` plate hidden below 900px desktop fold**
    - **File**: `src/components/FabricZoomViewer.tsx:203-204`
    - **Evidence**: Confirmed in `pdp-default-1440.png`: `maxHeight: calc(100svh - 170px)` (730px) pushes `1x/2.2x/3.5x` zoom buttons, desktop loupe hint, and all 3 plate thumbnails below the fold on `1440x900`.
    - **Fix**: Constrain stage height to `min(62svh, 540px)` or lay thumbnails vertically beside the main viewer on `lg:` so zoom controls and the Macro Weave selector are immediately visible above the fold.

13. **`[M-9]` Repeated photographs across adjacent homepage sections**
    - **Files**: `Hero.tsx:174,195`, `OccasionShowcase.tsx:163,213`, `RisingTriptych.tsx:114`, `BespokeSteps.tsx:82,114,168`, `ContactFooter.tsx:37`
    - **Evidence**: `duplicateHomeSrcs` confirmed 5 content images duplicated on the homepage: `hero-editorial-silk.webp` and `product-avpak-maroon.webp` repeat immediately in Hero -> Occasions; `triptych-left-detail.webp` repeats immediately in Rising Triptych -> Bespoke Stage 1; `bespoke-atelier-fitting.webp` repeats in Bespoke Stage 2 -> ContactBand.
    - **Fix**: Use distinct crops or distinct photographs from the archival set across consecutive sections so every scroll frame feels fresh.

14. **`[M-10]` Faint low-contrast gold logo crest on Warm Cream header**
    - **File**: `src/components/Header.tsx:92-99` (`public/assets/logo-crest.png`)
    - **Evidence**: Visually faint in all EN/KH screenshots on `#F7F3EE` cream; measured gold `#C5A059` on `#F7F3EE` = **`2.22:1`**.
    - **Fix**: Generate a Deep Silk Emerald (`#1B3B36`) tinted crest PNG derived from `/logo/Gemini_Generated_Image_02967026386b5de4.png` for the light header (`11:1` contrast) while retaining the gold crest on the dark Emerald footer.

15. **`[M-11]` Short views (`#/portal`) expose cropped footer wordmark feet; `ContactBand` portrait top-clips head**
    - **Files**: `src/index.css:506-516`, `src/components/ContactFooter.tsx:36-48`
    - **Evidence**: Confirmed in `portal-not-found-1440.png` (white bottom serifs of `"MEALEA"` peek beneath cream `<main>` edge, looking broken) and `en-1440-contact-band.png` (artisan's head cropped near top with `objectPosition: '24% 20%'`).
    - **Fix**: Set `<main>` `min-height: calc(100svh - var(--header-height))` on short routes (or restrict sticky reveal to homepage), and change `ContactBand` portrait `objectPosition` to `'24% 6%'`.

16. **`[M-12]` Unicode em/en dashes remain in project documentation**
    - **Files**: `PRODUCT.md` (4), `DESIGN.md` (19), `docs/DESIGN_SPEC.md` (125)
    - **Evidence**: Rubric #4 prohibits U+2014 / U+2013 in project docs as well as UI copy (`src/` and `index.html` already have **0**).
    - **Fix**: Replace em/en dashes in `PRODUCT.md`, `DESIGN.md`, and `docs/DESIGN_SPEC.md` with plain colons, parentheses, commas, or `"to"`.

17. **`[M-13]` VIP Portal omits `events` timeline, `itemsSummary`, & `deliveryAddress` + English dates in KH**
    - **Files**: `src/components/VipPortalSection.tsx:386-428`, `src/data/orders.ts:189-206,279-283`
    - **Evidence**: Multi-item bag orders only show the first garment name; courier addresses and `events` logs never display; VIP measurements reuse `"Live pattern summary"` (`t.pdp.custom.summaryHeading`); newly created orders call `toLocaleDateString('en-GB')` (English months in KH mode).
    - **Fix**: Render `itemsSummary`, `deliveryAddress` (when present), and `events` log; use a dedicated `"Measurements"` label; localize order dates using `formatReadableDate` / Khmer months.

18. **`[M-14]` Stray 16.4 MB raw source `assets/` folder & uncommitted working tree**
    - **Repo root**: `assets/` (8.4 MB) and `assets/extra/` (8.0 MB) untracked alongside `public/assets/images/`; all application files remain untracked since `e77a56a first commit`.
    - **Fix**: Remove or `.gitignore` raw `assets/` after ensuring all provenance notes live in `public/assets/images/CREDITS.md` (and verify `logo/` stays untouched), then commit and push cleanly to `origin main` when Round 2 passes.

### LOW Severity

19. **`[L-1]` Dead `hover-underline` class on desktop header nav links** (`src/components/Header.tsx:123`): undefined in `src/index.css`; add a proper `@media (hover: hover) and (pointer: fine)` rule.
20. **`[L-2]` `inspect.mjs` WARNs: 13 font sizes & `#4A5A56` running-text contrast (`6.58:1`)** (`src/index.css`): tighten fluid font sizes toward a concise 5-to-6 step scale and optionally darken `--color-ink-soft` to `#374542` (>9:1).
21. **`[L-3]` Secondary controls under `44px` tap target height** (`Header.tsx:148,162` 34px, `BagDrawer.tsx:221,233` 36px, `ContactFooter.tsx:152,207` links/credits, `VipPortalSection.tsx:191,206` where `p-0` overrides `py-1`).
22. **`[L-4]` Unused i18n dictionary keys** (`src/i18n/translations.ts`: `occasions.piecesCount`, `occasions.viewGarment`, `occasions.contextLabels`, `vip.timelineLabel`).
23. **`[L-5]` Disabled calendar dates very faint** (`src/components/FittingCalendar.tsx:220`): `opacity: 0.35` makes past/Monday dates hard to scan in `pdp-calendar-1440.png`; try `opacity: 0.5` with subtle `line-through`.
24. **`[L-6]` Negative measurement error wording** (`src/components/ProductDetailView.tsx:158-161`): `-5` displays `"Enter digits for Waist (example: 88 or 88.5)."` instead of clarifying positive numbers; also footer Contact email is a plain span rather than a `mailto:` link.

---

## Contrast Ratio Audit (Computed Values)

| Foreground / Background Pair | Ratio | WCAG AA (4.5:1) |
| --- | :---: | :---: |
| Emerald `#1B3B36` on Cream `#F7F3EE` | `11.02:1` | PASS |
| Ink Soft `#4A5A56` on Cream `#F7F3EE` | `6.58:1` | PASS (`inspect.mjs` warns <7:1 for body) |
| Ink Soft `#4A5A56` on Tonal `#EFE9E0` | `6.03:1` | PASS |
| Gold Safe `#78591E` on Cream `#F7F3EE` | `5.86:1` | PASS |
| Gold Safe `#78591E` on Tonal `#EFE9E0` | `5.36:1` | PASS |
| Gold `#C5A059` on Cream `#F7F3EE` *(header crest)* | `2.22:1` | **LOW** (`[M-10]`) |
| Gold `#C5A059` on Emerald `#1B3B36` | `4.95:1` | PASS |
| Gold Bright `#D4B475` on Emerald `#1B3B36` | `6.13:1` | PASS |
| Soft-on-Dark `#C8C0B4` on Emerald `#1B3B36` | `6.75:1` | PASS |
| Cream `#F7F3EE` on Map Tile `#2D524B` | `7.85:1` | PASS |
| Maroon `#5C1A1B` on Maroon Tint `#F3E9E7` | `10.89:1` | PASS |

---

## Screenshot Inventory Inspected

- `.taste-skill/inspect/`: `desktop-fold.jpg`, `desktop-page-01.jpg`, `desktop-page-02.jpg`, `desktop-page-03.jpg`, `desktop-film-01.jpg`, `desktop-film-02.jpg`, `tablet-fold.jpg`, `tablet-page-01.jpg`, `tablet-page-02.jpg`, `mobile-fold.jpg`, `mobile-page-01.jpg`, `mobile-page-02.jpg`.
- `review-r1/`: `en-1440-contact-band.png`, `en-1440-footer-bottom.png`, `en-focus-visible-1440.png`, `en-320-fold.png`, `en-320-footer.png`, `kh-home-1440-fold.png`, `kh-home-1440-occasions.png`, `kh-home-1440-craft.png`, `kh-home-1440-triptych.png`, `kh-home-1440-bespoke.png`, `kh-home-1440-vip.png`, `kh-home-1440-footer.png`, `kh-home-390-fold.png`, `kh-home-390-craft.png`, `kh-home-390-footer.png`, `kh-320-fold.png`, `kh-320-footer.png`, `kh-pdp-calendar-390.png`, `pdp-default-1440.png`, `pdp-loupe-1440.png`, `pdp-macro-zoom-1440.png`, `pdp-custom-form-1440.png`, `pdp-custom-errors-1440.png`, `pdp-calendar-1440.png`, `pdp-booking-confirm-1440.png`, `bag-empty-1440.png`, `bag-with-item-1440.png`, `bag-checkout-1440.png`, `credits-modal-1440.png`, `portal-ml-0104-1440.png`, `portal-delivery-1440.png`, `portal-not-found-1440.png`, `portal-after-booking-1440.png`, `reduced-motion-hero-1440.png`, `reduced-motion-triptych-1440.png`.
