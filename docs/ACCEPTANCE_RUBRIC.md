# Acceptance Rubric: MEALEA Atelier (មាលា)

## Evaluation Policy

This rubric governs release sign-off for the MEALEA Atelier bilingual static storefront (`EN` / `KH`). It is grounded in [`PRODUCT.md`](../PRODUCT.md) and [`.taste-skill/direction.json`](../.taste-skill/direction.json).

### Scoring Scale (per category, integers 0 to 10)
- **10**: Every criterion verified with direct runtime, visual, or tool evidence. Zero HIGH, MEDIUM, or unresolved blocking defects.
- **8 to 9**: Core requirement works, but minor polish or LOW defects remain. Does not pass.
- **5 to 7**: At least one MEDIUM defect, incomplete sub-requirement, or missing verification evidence.
- **0 to 4**: Any HIGH defect, missing brief requirement, broken user flow, anti-slop failure, or broken build.

### Defect Severity
- **HIGH**: Missing brief feature, broken interactive flow, console/runtime error, failed build or TypeScript check, `inspect.mjs` FAIL, missing font, unreadable contrast (<4.5:1 body), horizontal overflow, invented testimonial/stat, or modified original logo file.
- **MEDIUM**: Imperfect KH/EN parity, clipped diacritics, headline wrapping beyond 2 lines, anti-slop violation not yet caught by script, broken reduced-motion fallback, missing mobile-native safeguard, or inaccurate unit/calendar validation.
- **LOW**: Minor spacing drift, slight microcopy awkwardness, or non-blocking visual refinement.

### Pass Gate
Overall status is **PASS** only when:
1. All 10 categories score **10/10**.
2. Open defects equal **HIGH: 0** and **MEDIUM: 0**.
3. Verification covers desktop (`1440px`), tablet (`768px`), mobile (`390px`), and narrow phone (`320px`) in both `EN` and `KH`.

---

## 1. Brief & Functional Completeness (0-10)

Scope and architecture match `PRODUCT.md` and `.taste-skill/direction.json` with zero missing features and clear static-demo boundaries.

- **Editorial Split Hero**: Implements the asymmetric two-photo editorial hero aligned to `direction.json` (`stepped-title-two-photos` under `uneven-photographs`): 3-item top navigation, stepped two-line serif headline, square-cornered companion photographs, single supporting sentence, and clear primary action.
- **3 Occasions**: Dedicated browsing/presentation for Weddings, Traditional Ceremonies (Pchum Ben, Khmer New Year), and Everyday Linen & Handwoven Silk.
- **Craftsmanship Showcase**: Follows `direction.json` section cadence (`showcase-frame-run-one-lifted`, `about-photo-tile-facts`, `gallery-rising-triptych`, `how-it-works-photographs-down-a-diagonal`, `contact-sentence-portrait-links`, `footer-columns-then-wordmark`) with no two consecutive sections sharing the same layout.
- **Product Detail with High-Res Fabric Zoom**: Clicking any garment opens a full product view with garment metadata, price (`$60` to `$320` USD), fiber/weave specs, macro fabric zoom, and ordering tabs.
- **Dual Ordering Modes**: Every garment supports Ready-to-Wear (`មានស្រាប់`, sizes `S`, `M`, `L`), Custom Tailoring (`កាត់តាមតម្រូវការ`, Bust/Waist/Hip/Length inputs), and In-Store Fitting Calendar (`កក់ពេលវាស់នៅហាង`).
- **VIP Order Tracking**: Lookup by phone number or Order ID displaying the exact 3 statuses: `កំពុងកាត់ដេរ (Tailoring)`, `រួចរាល់ (Ready)`, `កំពុងដឹកជញ្ជូន (Out for Delivery)`.
- **Bilingual Support**: Complete `EN` (default on first load) and `KH` modes with one-tap persistent switch.
- **Brand Logo & Original Imagery**: Logo assets derive from `/logo/Gemini_Generated_Image_02967026386b5de4.png` (original untouched). All photographs depict Khmer silk, Av Pak, tailoring, and atelier craft (`imagery: "own"`); zero coast fallback stock photos from `direction.json`.
- **Static Demo Boundaries**: Client-side `localStorage` persistence only. No fake payment checkout, SMS dispatch, or backend claims. Atelier address (`Street 240, Daun Penh, Phnom Penh, Cambodia`) is marked clearly as demo data.

**Evidence**: Interactive Playwright walkthrough across all flows, screenshot audit of all 6 sections + modals/drawers, source/asset inventory check.

---

## 2. Bilingual EN/KH Parity & Typography (0-10)

Both languages are complete, idiomatic, properly typeset, and verified in a live browser.

- **Webfont Loading**: `Koh Santepheap` (Khmer) and `Cormorant Garamond` (English display/editorial) load with zero fallback glitches and report `loaded` in `document.fonts`.
- **Zero Missing Keys**: Switching `EN` <-> `KH` translates every visible label, button, nav item, aria-label, placeholder, validation message, calendar day/month name, toast, empty state, and footer link. Zero raw key strings, zero missing translations, zero unintended English leftovers in `KH` (brand mark `MEALEA`, USD numerals, and Order IDs excepted; VIP statuses intentionally carry both languages as specified).
- **Khmer Line-Height & Metrics**: Khmer text uses generous leading (typically `1.5` to `1.8` for body and `>= 1.25` to `1.4` for display depending on glyph stack) so stacked coeng subscripts and upper vowels never collide or overlap adjacent lines.
- **No Clipped Diacritics**: Zero clipping inside buttons, masked headline wrappers (`overflow: hidden` padding tuned for Khmer ascenders/descenders), inputs, status pills, tabs, and drawers.
- **Language Persistence & Semantics**: Choice persists across reloads in `localStorage` and updates `<html lang="en">` / `<html lang="km">`.
- **Wrapping Integrity**: Khmer phrases wrap cleanly without horizontal overflow at `320px`, `390px`, `768px`, and `1440px`.

**Evidence**: `document.fonts` inspection, automated translation key parity check, side-by-side `EN` and `KH` screenshots at `1440px` and `390px` inspecting diacritics and button/heading heights.

---

## 3. Anti-Slop & Visual Craft (0-10)

Strict adherence to `design-taste-frontend`, `impeccable` craft floor, and `.taste-skill/direction.json`.

- **Automated Audits Clean**: `design-taste-frontend` `inspect.mjs` reports `0 FAIL` at `1440px`, `768px`, and `390px`. `impeccable detect` reports clean with zero violations.
- **Forbidden Slop Absent**:
  - Zero eyebrows (no tiny uppercase kickers stacked over headings).
  - Zero `01` / `02` / `03` or decorative step counters.
  - Zero thin wireframe boxes or nested 1px outlined card grids.
  - Zero resting drop shadows on cards, panels, media, or buttons.
  - Zero CSS gradients (flat solid color fills only).
  - Zero glassmorphism or blurred translucent navigation (`backdrop-filter: blur`).
- **Headline Discipline**: Every primary and section headline fits on `<= 2` lines across `1440px`, `768px`, `390px`, and `320px`.
- **Grid & Margin Balance**: Equal left and right outer margins on the 12-column grid (`5-7vw` on desktop per `direction.json`). Every image edge aligns to a grid column line; vertical offsets come from a small deliberate scale.
- **Exact Brand Palette**:
  - Warm Cream: `#F7F3EE` (primary ground)
  - Deep Silk Emerald: `#1B3B36` (primary ink, inverted sections, primary action)
  - Royal Maroon: `#5C1A1B` (ceremonial textile accent only)
  - Muted Gold: `#C5A059` (fine accent / dark-ground highlight, never low-contrast body text on cream)
- **Media Treatment**: Square corners consistent with `direction.json`, zero text captions overlaid on photographs, consistent warm editorial lighting across triptych frames, single-shape inline SVG outline only if rendering the `about-photo-tile-facts` location tile.
- **Footer Composition**: `footer-columns-then-wordmark` inverts ground and ink across a full viewport (`min-height: 100svh`), sticky reveal under the preceding section, 4 columns top desktop (2x2 mobile), single-line full-width wordmark above a single legal line.

**Evidence**: Raw output from `inspect.mjs` (1440/768/390) and `impeccable detect`, computed CSS property check (shadows, gradients, blur, borders, palette hexes), visual line-count audit of all headings and outer margins.

---

## 4. Stop-Slop Editorial Copy (0-10)

Copy reads like a calm Phnom Penh textile house, free of generic AI prose and fabricated claims.

- **Zero AI Cliches**: No filler buzzwords or hollow marketing formulas (such as "elevate", "timeless elegance", "where tradition meets modernity", "crafted with passion", "unparalleled", "bespoke journey", "seamlessly", "tapestry", "curated experience", or "testament to").
- **Zero Em Dashes**: No Unicode em dash (U+2014) or en dash (U+2013) characters anywhere in rendered UI copy, metadata, or project docs.
- **Zero Fabricated Proof**: No invented testimonials, fake press logos/quotes, star ratings, review counts, client totals, or fake atelier founding metrics.
- **Authentic Khmer Silk Vocabulary**: Accurate garment and craft terminology (e.g., Av Pak, Hol, Phamung, golden silk, handloom weaving, silk twill, linen weave, natural dye) matching what is shown in the photographs.
- **Editorial Discipline**: Body paragraphs remain short (`<= 40ch` in editorial gaps, `<= 36ch` in hero and diagonal process stages per `direction.json`). Product facts stay concrete (fiber, weave, construction, care, origin, sizing).
- **Clear Microcopy**: Error states, empty states, confirmations, and static-demo notices are plain, direct, and idiomatic in both `EN` and `KH`.

**Evidence**: Repo-wide string/regex scan (em dashes, banned cliche terms, ratings/testimonials patterns) and editorial review of both `EN` and `KH` copy decks.

---

## 5. Product High-Resolution Fabric Zoom UX (0-10)

Online buyers can inspect silk weave density and embroidery detail smoothly across mouse, touch, and keyboard.

- **Desktop Hover Magnifier**: On fine-pointer hover-capable devices (`@media (hover: hover) and (pointer: fine)`), hovering over the fabric viewer displays an accurate tracking loupe or magnified viewport showing high-resolution detail with zero stutter.
- **Discrete Zoom Controls**: Click/tap/keyboard buttons toggle explicit zoom levels (at minimum `1x`, `2x`, and `3x` or equivalent macro magnification steps) with active state indicated clearly in both `EN` and `KH`.
- **Mobile Pan & Drag**: On touch screens, dragging pans smoothly across the zoomed fabric inside bounded limits. At `1x`, normal vertical page/drawer scrolling is never trapped.
- **Keyboard Support & Reset**: Keyboard users can cycle zoom levels and reset to `1x` (e.g., `Escape` or dedicated Reset control). Controls show visible focus indicators and descriptive ARIA labels.
- **Authentic Macro Photography**: Dedicated high-resolution close-up weave/embroidery images load sharply at zoom magnification (not blurred upscaling of small thumbnails).
- **Layout Stability**: Opening the viewer or changing zoom levels produces zero container jump or horizontal drawer overflow.

**Evidence**: Desktop pointer-move/click zoom test screenshots, mobile touch-pan interaction test in Playwright, keyboard focus/reset verification, natural pixel dimension check on macro weave assets.

---

## 6. Custom Tailoring & Booking Flow (0-10)

Dual ordering and in-store appointment scheduling work end-to-end with real client-side state.

- **Mode Switch & RTW Sizing**: Clear switch between Ready-to-Wear (`មានស្រាប់`) with `S` / `M` / `L` selection and measurement reference, and Custom Tailoring (`កាត់តាមតម្រូវការ`).
- **Live Unit Conversion (`cm` / `in`)**: Default unit is `cm` with one-tap toggle to `in`. Existing entered values convert accurately between `cm` and `in` without compounding drift when toggling back and forth, and labels/ranges update immediately.
- **Real Inline Validation**: Required fields (Bust, Waist, Hip, Length, customer name, phone) enforce realistic numeric bounds per active unit and valid phone format. Errors render inline next to the offending field in the active language (`EN`/`KH`); zero browser `alert()` dialogs.
- **In-Store Fitting Calendar (`កក់ពេលវាស់នៅហាង`)**: Interactive monthly calendar with Mondays and all past dates strictly disabled and visually muted. Supports navigating valid months, selecting an open date, picking an available time slot, and inline validation before submission.
- **Trackable Order ID Generation**: Submitting an RTW order, custom tailoring request, or fitting booking creates a unique Order ID saved to `localStorage`. Confirmation displays the Order ID, summary, demo notice, and a one-tap link/button to inspect it in the VIP Portal.
- **Reload Persistence**: Generated orders and bookings remain stored and retrievable after full browser reload.

**Evidence**: Automated Playwright tests covering RTW add/checkout, cm/in round-trip conversion, invalid input inline errors, Monday/past-date disabled assertions, booking submission, reload persistence, and confirmation handoff to VIP Portal.

---

## 7. VIP Customer Portal UX (0-10)

Clients and reviewers can look up sample or newly created orders effortlessly with exact bilingual statuses.

- **Dual Lookup**: Accepts phone number (normalized for spaces, hyphens, `+855`, or leading `0`) or Order ID (trimmed, case-insensitive).
- **Exact 3 Statuses**: Progress indicator and active status badge display the exact strings:
  1. `កំពុងកាត់ដេរ (Tailoring)`
  2. `រួចរាល់ (Ready)`
  3. `កំពុងដឹកជញ្ជូន (Out for Delivery)`
- **Quick-Fill Demo Pills**: One-tap sample pills populate and run lookups demonstrating all 3 order statuses.
- **Empty & Not-Found States**: Initial empty view clearly prompts phone/ID entry alongside demo pills. Unmatched queries display a polite bilingual not-found message with clear recovery actions and zero raw errors.
- **Live Session Orders**: Any order or fitting booking created in Section 6 appears immediately in VIP lookup using either its generated Order ID or the submitted phone number, including after page reload.
- **Honest Demo Display**: Clearly shows static-demo note alongside summary details (Order ID, garment/service, mode, status, fitting date or timeline note) with no fake GPS maps or SMS assertions.

**Evidence**: Playwright assertions testing all 3 quick-fill demo pills, normalized phone lookup, case-insensitive Order ID lookup, empty state, not-found state, and newly booked order retrieval post-reload.

---

## 8. Motion & GSAP Craft (0-10)

Motion feels poised, intentional, scroll-linked, and accessible with zero jank.

- **Masked Headline Reveal**: Hero headline lines rise from behind their own baselines (~900ms, strong ease-out, ~110ms stagger between lines), followed by supporting sentence and action fading up together. Mask padding prevents clipping of Khmer diacritics.
- **ScrollTrigger Rising Triptych**: `gallery-rising-triptych` uses a ~`200svh` wrapper and `100svh` sticky stage. Three photographs rise and scale on scroll at distinct rates; center portrait stops cleanly below the sentence and never collides with the heading.
- **Staggered Section Entrances**: Showcase frame run, about photo/tile, diagonal process stages, and contact band enter smoothly without trapping elements at `opacity: 0`.
- **Interactive Feedback**: Crisp, restrained press and hover transitions on buttons, links, cards, tabs, and drawers using GPU-composited `transform` and `opacity`.
- **Inspect Motion Threshold**: At least `16` animated elements registered and detected cleanly by `inspect.mjs`.
- **Reduced Motion Support**: Under `prefers-reduced-motion: reduce`, hero settles immediately, rising triptych renders its completed end state with heading cleanly above all three photographs, and zero content remains hidden.
- **Performance & Cleanup**: Zero scroll-bound layout property thrashing (`top`, `left`, `width`, `height`). Proper `gsap.context()` / ScrollTrigger cleanup on component unmount and language switch.

**Evidence**: `inspect.mjs` animation count output, reduced-motion Chromium screenshot audit, scroll-progression screenshots of hero and rising triptych, source check for `gsap.context()` and GPU-only animated properties.

---

## 9. Mobile-Native & Responsive (0-10)

Mobile feels native across iOS/Android viewports rather than a shrunken desktop page.

- **Viewport Units**: Hero uses `100svh` (not `100vh`). Full-height drawers and modals use `100dvh` with internal scroll and background scroll lock.
- **Safe-Area Handling**: `index.html` includes `viewport-fit=cover`; fixed headers, sticky action bars, drawers, and footer apply `env(safe-area-inset-*)` padding properly.
- **Input Sizing**: All `<input>`, `<select>`, and `<textarea>` elements compute to `>= 16px` font-size on mobile to prevent iOS auto-zoom.
- **Hover Gating**: Hover transforms and magnifier triggers are wrapped inside `@media (hover: hover)` / `@media (hover: hover) and (pointer: fine)`. Touch taps never stick in hover state.
- **Touch & Overscroll Behavior**: Interactive controls declare `touch-action: manipulation`. Drawers, modals, and horizontal frame strips apply `overscroll-behavior: contain` (or `none`) to stop scroll chaining.
- **Multi-Viewport Composition**: Verified at `320px`, `390px`, `768px`, and `1440px` with zero horizontal overflow:
  - Mobile hero preserves the indented stepped title and asymmetric two-photo rhythm.
  - Showcase frame run shows lifted frame first, horizontal scroll-snap strip beneath.
  - Diagonal process stages alternate widths (`100%`, ~`62%` right, ~`78%` left) per `direction.json`.
  - Rising triptych displays center portrait with outer edge slivers per `direction.json`.
  - Footer columns collapse to 2x2 above the full-width wordmark.

**Evidence**: Computed style audit for `font-size`, `touch-action`, `overscroll-behavior`, and media-gated hover rules; `index.html` meta check; Chromium screenshots and `scrollWidth <= innerWidth` checks at `320px`, `390px`, `768px`, and `1440px`.

---

## 10. Engineering, Accessibility & Repo Hygiene (0-10)

Codebase is clean, accessible, strictly typed, build-green, and properly committed to GitHub.

- **TypeScript Strictness**: `strict: true` enabled; `npx tsc --noEmit` exits 0 with zero errors and no unsafe `any` suppressions masking bugs.
- **Runtime Cleanliness**: Zero console errors, zero uncaught exceptions, zero failed network requests or missing image/font 404s across full `EN` and `KH` walkthroughs.
- **Production Build**: `npm run build` exits 0 and emits a clean production `dist/` bundle.
- **Accessibility & Semantics**: Proper `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` landmarks; single logical `<h1>`; descriptive `alt` text on content photos; associated `<label>` / `aria-label` on controls; `role="dialog"` + Escape close + focus return on drawers/modals; `aria-live` feedback for validation/lookups/toasts; visible keyboard focus states.
- **Color Contrast**: WCAG AA compliance (`>= 4.5:1` normal text, `>= 3:1` large text) checked for every foreground/background combination across `#F7F3EE`, `#1B3B36`, `#5C1A1B`, and `#C5A059`.
- **Original Logo Untouched**: `/logo/Gemini_Generated_Image_02967026386b5de4.png` remains identical and unmodified in git history/working tree.
- **Git & Repo Hygiene**: Clean, scoped commits pushed to `origin main` (`https://github.com/Mingstar556/Mealea.git`). No temporary QA scripts, screenshots, secrets, `node_modules`, or stray artifacts committed.

**Evidence**: `tsc --noEmit` and `npm run build` exit logs, Playwright console/network listener log, keyboard/ARIA/contrast audit output, `git status`, `git diff logo/`, and `git log -n 5` / remote push check.

---

## Sign-Off Scoreboard

| # | Category | Score | HIGH | MEDIUM | LOW | Evidence / Notes |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| 1 | Brief & Functional Completeness | 10 / 10 | 0 | 0 | 0 | Verified in `docs/REVIEW_ROUND_3.md`: all sections, flows, localized items, 23/23 assets used |
| 2 | Bilingual EN/KH Parity & Typography | 10 / 10 | 0 | 0 | 0 | `Cormorant Garamond` & `Koh Santepheap` loaded; zero English leaks in KH mode; localized dates |
| 3 | Anti-Slop & Visual Craft | 10 / 10 | 0 | 0 | 0 | `lint.mjs 0/0`, `impeccable []`, `inspect.mjs 0 FAIL`; KH/EN footer clearance +40px, aligned headings |
| 4 | Stop-Slop Editorial Copy | 10 / 10 | 0 | 0 | 0 | Zero AI cliches, zero fake reviews/stats, zero em/en dashes repo-wide, honest archival provenance |
| 5 | Product High-Resolution Fabric Zoom UX | 10 / 10 | 0 | 0 | 0 | `180px` circular gold-rimmed `2.6x` hover loupe verified live; `1x/2.2x/3.5x` & macro plate above fold |
| 6 | Custom Tailoring & Booking Flow | 10 / 10 | 0 | 0 | 0 | Zero-drift `cm`/`in`, strict phone regex, readable disabled Mondays/past dates, `localStorage` booking |
| 7 | VIP Customer Portal UX | 10 / 10 | 0 | 0 | 0 | Multi-item localized KH/EN `itemsSummary`, `events` log, `deliveryAddress`, exact 3 statuses, zero peek |
| 8 | Motion & GSAP Craft | 10 / 10 | 0 | 0 | 0 | 34 animated elements, ScrollTrigger rising triptych, masked hero reveal, `prefers-reduced-motion` clean |
| 9 | Mobile-Native & Responsive | 10 / 10 | 0 | 0 | 0 | `320/390/768/1440` crisp, zero clipping, wrapped KH filter pills, `100svh`/`100dvh`, safe-area insets |
| 10 | Engineering, Accessibility & Repo Hygiene | 10 / 10 | 0 | 0 | 0 | `tsc` & `build` exit 0, zero console/404 errors, modal/drawer/tab focus return, `logo/` untouched |

**Overall Verdict**: `10/10 PASS` (Round 3 verified in `docs/REVIEW_ROUND_3.md`; HIGH: 0, MEDIUM: 0, LOW: 0.)
