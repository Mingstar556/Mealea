# DESIGN_SPEC.md: MEALEA Atelier (មាលា) Implementation Blueprint

Complete architectural, layout, responsive, motion, asset, and mobile-native specification for the bilingual React + TypeScript + Vite + Tailwind CSS + GSAP application. All colors, typography, radii, and anti-slop rules inherit strictly from [DESIGN.md](file:///home/mingstar/Documents/Mealea/DESIGN.md).

---

## 1. Application Shell, Routing & Mobile-Native HTML Head

### 1.1 Hash Routing Structure

Static client-side application using hash routes so refreshes work cleanly on GitHub Pages or any static host:

| Route | View |
| :--- | :--- |
| `#/` | Editorial Homepage (all 8 bands + sticky inverted footer) |
| `#/product/:slug` | Product Detail View (High-Res Fabric Zoom, Dual Ordering Modes, Fitting Calendar, Related Pieces) |
| `#/portal` | Full-page VIP Customer Order Tracking Portal (`កំពុងកាត់ដេរ` → `រួចរាល់` → `កំពុងដឹកជញ្ជូន`) |
| `#/craft` *(anchor)* | Smooth scrolls to `#craftsmanship` on homepage (or returns to `#/#craftsmanship`) |
| `#/bespoke` *(anchor)* | Smooth scrolls to `#bespoke` on homepage |
| `#/contact` *(anchor)* | Smooth scrolls to `#contact` on homepage |

### 1.2 Exact `<head>` & Mobile-Native Meta Spec

```html
<meta charset="UTF-8" />
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content"
/>
<meta name="theme-color" content="#F7F3EE" />
<meta name="theme-color" content="#1B3B36" media="(prefers-color-scheme: dark)" />
<link rel="icon" type="image/png" href="./assets/favicon.png" />
<title>MEALEA Atelier: មាលា | Khmer Silk &amp; Bespoke Av Pak</title>
```

> **Accessibility Gate:** **NEVER** set `maximum-scale=1` or `user-scalable=no`. Users must retain pinch-to-zoom everywhere.

### 1.3 Global Mobile-Native CSS Baseline

```css
*, *::before, *::after {
  box-sizing: border-box;
}

html {
  background-color: var(--color-cream);
  color: var(--color-emerald);
  overflow-x: clip; /* Never overflow-x: hidden on html/body: preserves position: sticky! */
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background-color: var(--color-cream);
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: 1.58;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-tap-highlight-color: transparent;
}

/* Interactive controls only: prevent accidental text highlight on rapid taps */
button, a, [role='tab'], [role='switch'], .lang-toggle, .size-option {
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
}

/* Prevent iOS Safari zoom on input focus */
input, select, textarea {
  font-family: var(--font-body);
  font-size: max(1rem, 16px);
  line-height: 1.5;
  color: var(--color-emerald);
}

/* Hover styles apply strictly on true pointer devices */
@media (hover: hover) and (pointer: fine) {
  .hover-underline:hover {
    text-decoration-color: var(--color-gold-text-hover);
    text-decoration-thickness: 1.5px;
  }
  .btn-primary:hover {
    background-color: var(--color-emerald-deep);
  }
}

/* Optical press feedback on all interactive buttons */
.btn-primary:active,
.btn-secondary:active,
.control-press:active {
  transform: scale(0.97);
  transition: transform 100ms ease-out;
}
```

> **Sticky Stacking Context Safety:** Use `overflow-x: clip` (never `overflow: hidden`) on `html`, `body`, and page wrappers so both the sticky header, the `200svh` Rising Triptych stage, and the sticky curtain footer work reliably across Safari, Chrome, and mobile WebKit.

---

## 2. Sticky Plain Header

**Anti-Slop Contract:** Zero `backdrop-filter: blur()`, zero border hairline, zero pills, zero search input bloat, zero CTA spam.

- **Layout:** `position: sticky; top: 0; z-index: 40; height: 76px` (`64px` below `768px`), `padding-inline: var(--page-margin)`, `padding-top: env(safe-area-inset-top)`.
- **Scroll Transition:** At `scrollY <= 24`: solid `background-color: #F7F3EE`. At `scrollY > 24`: transitions smoothly (`background-color 260ms ease`) to solid `background-color: #EFE9E0` (gentle tonal step: NO hairline border, NO box shadow, NO blur!).
- **Contents (3 zones, horizontal flex, vertically centered):**
  - **Left:** Brand home link combining cropped gold lotus crest (`/assets/logo-crest.png`, `height: 32px; width: auto; aspect-ratio: 264/320`, `object-fit: contain`) + compact inline wordmark `MEALEA` (`Cormorant Garamond` `500`, `19px`, tracking `0.08em`, `#1B3B36`) or `មាលា` (`Koh Santepheap` `400`, `20px`, tracking `0`, `#1B3B36`). Clicking resets to `#/` and scrolls smoothly to top.
  - **Centre (Desktop `>= 960px`):** Exactly **4** plain text links at `16px` (`font-weight: 500`, `#1B3B36`, `28px` gap, active link carries `1px` `#1B3B36` underline offset `5px`):
    1. `Collections` / `សម្លៀកបំពាក់` (`#occasions`)
    2. `Craftsmanship` / `សិប្បកម្ម` (`#craftsmanship`)
    3. `Bespoke` / `កាត់ដេរ` (`#bespoke`)
    4. `Track Order` / `តាមដាន` (`#/portal`)
  - **Right:** Two quiet utility controls separated by `20px`:
    1. Binary **`KH | EN`** toggle (`role="group"`, track `#EFE9E0` when header is `#F7F3EE` or `#E6DDD0` when scrolled, `border-radius: 9999px`, active segment fill `#1B3B36` with `#F7F3EE` text, `padding: 4px 10px`, min visual height `34px` / touch hit target `44px` via wrapper).
    2. **Bag button** (`Bag (0)` / `ថង់ (0)`: `tabular` lining numerals, opens Shopping Bag Drawer).
- **Breakpoint Adaptations:**
  - `1440px`: Full 3-zone header, `76px` tall, `48px` outer margin.
  - `768px`: Crest + `MEALEA` left; 4 links tighten to `18px` gap (`15px`) OR collapse to clean `Menu` button + `KH|EN` + `Bag (n)` depending on Khmer width check: **recommend collapsing 4 nav links into full-screen cream overlay drawer below `900px`** so Khmer labels never crowd or wrap at `768px`!
  - `390px` & `320px`: `64px` tall, `20px` outer margin. Left: crest (`26px` height) + compact `MEALEA`/`មាលា` (at `320px`, hide Latin subtitle if needed so right controls keep `>= 44px` tap targets). Right: compact `KH|EN` toggle + `Bag (0)` + minimal 2-line `Menu` trigger opening a `100dvh` solid `#F7F3EE` full-screen nav sheet (`padding: calc(env(safe-area-inset-top) + 24px) 20px calc(env(safe-area-inset-bottom) + 24px)`).

---

## 3. Homepage Blueprint (`#/`)

Main wrapper `<main id="main-content">` holds `position: relative; z-index: 1; background-color: #F7F3EE;` so the sticky emerald footer sits cleanly behind it as a curtain reveal.

### 3.1 Editorial Split Hero (`100svh`, above the fold)

**Reconciliation Note:** Adapts `direction.json`'s *stepped-title-two-photos* poise (2-line stepped display serif, masked baseline reveal, square corners, generous cream breathing room) into the brief's **Editorial Split Hero**: Warm Cream left architectural field paired with a full-bleed silk photograph on the right.

- **Exact Height:** `min-height: calc(100svh - var(--header-height))` on desktop (`min-height: 600px; max-height: 980px;` so ultra-wide 4K monitors don't dwarf the composition). Never use `100vh` (Safari address-bar clipping!).
- **Desktop (`1440px`):**
  - 2-column split: **50% / 50%** (`grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)`), zero gap, full viewport width.
  - **Left Field (`#F7F3EE`):** Padded left `var(--page-margin)` (`48px`), right `clamp(32px, 4vw, 64px)`, bottom `clamp(40px, 6vh, 72px)`. Flex column with `justify-content: space-between` / headline centered slightly below midline:
    - Upper negative space holds quiet stillness (NO eyebrow badge, NO pill, NO crest duplicate).
    - **Stepped 2-Line H1** (`var(--text-hero)` = `clamp(2.85rem, 6.2vw, 6rem)`, EN `400` leading `0.98` tracking `-0.03em`, KM `300` leading `1.32` tracking `0`):
      - Line 1 (flush left): `Woven` / `ត្បាញដោយ`
      - Line 2 (indented `clamp(24px, 4.5vw, 72px)`): `in Stillness` / `ភាពស្ងប់ស្ងាត់`
      - Verify both lines remain single unbroken lines (`<= 2` lines total) at `1440px`, `768px`, `390px`, `320px`.
    - **Supporting Sentence** (`28px` below line 2, aligned to Line 2 indent on desktop, `19px to 20px`, `#4A5A56`, `max-width: 34ch`): *"Contemporary Khmer silk, hand-beaded Av Pak, and quiet occasion wear tailored in Phnom Penh."*
    - **Dual Actions** (`32px` below sentence, `24px` gap): Primary flat button (`Explore Occasions` / `ស្វែងយល់សម្លៀកបំពាក់`, `#1B3B36` fill, `#F7F3EE` text, `0px` radius, `14px 28px`) + Inline underlined link (`Book a Fitting` / `កក់ពេលវាស់`, `#1B3B36`, `text-underline-offset: 5px`).
  - **Right Field:** Full-bleed square-cornered photograph (`/assets/images/hero-editorial-silk.webp`, `aspect-ratio` fluid filling `100%` of split height, `object-fit: cover; object-position: 50% 22%`). Zero text overlay, zero floating pills, zero scrim, zero border.
- **Tablet (`768px`):**
  - Split becomes `46%` cream / `54%` photo (`min-height: calc(100svh - 76px)` capped at `760px`). H1 steps to `54px` (`line 2` indent `28px`), supporting sentence `17px`, stacked or compact horizontal buttons.
- **Mobile (`390px` & `320px`):**
  - Single-column vertical flow respecting `100svh` first impression:
    - Top editorial cream block (`padding: 28px 20px 24px`): Stepped 2-line H1 at `clamp(2.55rem, 12.2vw, 3.2rem)` (`40 to 50px`, KM `clamp(2.05rem, 9.8vw, 2.75rem)` so neither line wraps!), Line 2 indented `14vw` (`~54px` at `390px`, `~44px` at `320px`). Supporting sentence (`16px`, `max-width: 32ch`) + primary button (`width: 100%` or comfortable `auto` `min-height: 48px`) + secondary link.
    - Immediately beneath: `4:5` photograph at `100%` bleed (`object-fit: cover; object-position: 50% 20%`), zero margins, top edge visible above the fold and gently cropped at the bottom edge of `100svh` inviting the scroll.

---

### 3.2 Shop by Occasion: Frame Run, One Lifted (`#occasions`)

Directly inherits `showcase-frame-run-one-lifted` from `direction.json`.

- **Spacing:** `padding-block: var(--gap-section-open) var(--gap-section-tight)`. Ground: `#F7F3EE`.
- **Desktop (`1440px`):**
  - 12-column `.editorial-grid` (`padding-right: 0` on the right strip wrapper so the frame run may bleed gracefully toward/off the right viewport edge).
  - **Columns 1 to 3 (Quiet Editorial Rail):**
    - Top: Heading (`Shop by Occasion` / `តាមឱកាស`, `var(--text-section-sm)` `28px`, 2 lines max).
    - Below heading (`20px`): Plain **Occasion Filter List** (vertical stack on desktop, `gap: 10px`, NO eyebrow, NO borders):
      - `All Occasions` / `ទាំងអស់`
      - `Wedding` / `អាពាហ៍ពិពាហ៍`: **Active state uses Royal Maroon `#5C1A1B` solid flat block (`padding: 4px 10px`, `#F7F3EE` text) for ceremonial distinction!**
      - `Traditional Ceremony` / `ពិធីបុណ្យប្រពៃណី`
      - `Khmer New Year` / `បុណ្យចូលឆ្នាំខ្មែរ`
      - `Everyday Linen` / `ឡេណិនប្រចាំថ្ងៃ`
    - Further down (`margin-top: auto` or ~`140px` down, aligned with frame bottoms): One or two brief `15px` notes in `#4A5A56` (`max-width: 24ch`) describing the currently highlighted textile weave (e.g., *"Hand-beaded silk satin with antique gold floral motifs."*).
  - **Columns 4 to 12 (Frame Run):**
    - Flex row, `align-items: flex-end`, `gap: 8px`, `overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity;` (horizontal bleed past right margin with gentle right-edge peek of next frame).
    - **One Lifted Hero Frame** (defaults to `Wedding` Royal Maroon Av Pak `product-avpak-maroon.webp`, OR dynamically promotes the first matching frame when a user filters!): height = `calc(30vh * 2.2)` clamped to `min(620px, 66vh)` (`~594px` at `900px` viewport height), `aspect-ratio: 3 / 4`, bottom-aligned to the row. Zero box border, zero radius (`0px`).
    - **Adjacent Frames** (4 to 5 remaining frames: `product-hol-emerald.webp`, `product-kny-gold.webp`, `product-linen-cream.webp`, `product-bridal-ivory.webp`, `macro-silk-weave.webp`): fixed height = `30vh` (`min 230px, max 280px`), natural aspect width (`3:4` or `1:1`), bottom-aligned with lifted frame, `8px` gap.
    - **Under Every Frame (outside image, `padding-top: 10px`):** Single quiet flex row at `15px`: garment name left (`#1B3B36`, `font-weight: 500`), single price fact right (`$185`, `#4A5A56`, `.tabular`). No buttons stamped over photos. Clicking any frame opens `#/product/:slug`. (Macro weave frame links to the active hero garment's zoom view or dedicated silk craft detail.)
    - Filter transitions cross-fade gently (`opacity` + `y: 12 -> 0`, `320ms` `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Tablet (`768px`):**
  - Heading + horizontal filter list sit across the top row (`flex-wrap: wrap; gap: 16px`). Below: lifted frame spans `48%` width (`aspect-ratio: 3/4`) beside horizontal scroll strip of remaining frames (`height: 240px`, bottom-aligned).
- **Mobile (`390px` & `320px`):**
  - Heading (`26px`) and horizontally scrollable single-line filter row (`padding-inline: 20px`, `gap: 16px`, `min-height: 44px` tap height, no ugly scrollbar).
  - Lifted hero frame renders **first at `100%` width** (`padding-inline: 20px`, `aspect-ratio: 3/4`, clickable to `#/product/:slug`, name + price below).
  - Remaining frames scroll sideways beneath it at fixed height **`38vw`** (`148px` at `390px`, `122px` at `320px`), `6px` gap, `scroll-snap-type: x mandatory`, bleeding off the right edge with `20px` leading inset (`padding-left: 20px; padding-right: 20px`). Contextual weave note sits beneath at `15px`.

---

### 3.3 Craftsmanship Showcase: Wide Photo, Colour Tile & Facts (`#craftsmanship`)

Directly inherits `about-photo-tile-facts` mosaic from `direction.json`.

- **Spacing:** `padding-block: var(--gap-section-open)`. Ground: `#F7F3EE`.
- **Desktop (`1440px`):**
  - **Top Block (cols 1 to 6):**
    - H2 (`Woven Along the Mekong` / `ត្បាញតាមដងទន្លេមេគង្គ`, `var(--text-section-lg)` = `clamp(2.25rem, 4vw, 3.85rem)`, 2 lines max).
    - `24px` below: 3-line lead paragraph (`21px to 22px`, `#4A5A56`, `max-width: 40ch`): *"Every length of Hol and Pidang silk passes through family looms in Takeo and Koh Dach before reaching our Phnom Penh cutting table."*
  - **Mosaic Row (`72px` below lead, `16px` gutter):**
    - **Columns 1 to 8 (`16:10` Photograph Tile):** `/assets/images/craftsmanship-loom.webp`, `0px` radius, un-scrimmed. **Flush top-right overlay note tile:** solid `#F7F3EE` block, `width: 310px` (`max-width: 58%`), `padding: 20px`, flush strictly to top edge (`top: 0`) and right edge (`right: 0`), zero shadow, zero border, holding `<= 35` words at `16px` (`#1B3B36`, leading `1.55`) detailing natural lac, indigo, and mulberry yarn dyeing.
    - **Columns 9 to 12 (Flat Emerald Region Tile + 2×2 Facts):**
      - Top: Solid `#1B3B36` rectangle, height = **`60%` of the `16:10` photo's height** (or matched cleanly via CSS grid aspect ratio `aspect-ratio: 4 / 3.3` proportional to cols 9 to 12 width), `0px` radius. Inside: a crisp, minimalist **inline SVG outline silhouette of Cambodia** (`fill="#2D524B"` or `fill="#F7F3EE"` at `14%` opacity with thin `#C5A059` `stroke-width: 1` outer contour), marking **3 silk-weaving nodes**:
        - **Koh Dach** (Silk Island): solid `#C5A059` dot (`r="4"`)
        - **Takeo** (Southern Hol weavers): solid `#C5A059` dot (`r="4"`)
        - **Phnom Penh** (MEALEA Atelier): larger pulsing-free double ring `#F7F3EE` + `#C5A059` center dot (`r="5"`), with crisp `13px` `#F7F3EE` label (`Phnom Penh · Demo Atelier`).
      - Bottom (`24px` below emerald tile): **2×2 Fact Grid** (`gap: 16px 24px`, `14px`, `#4A5A56` label / `#1B3B36` value `font-weight: 500`, `.tabular`, NO borders except optional faint `1px solid #D6CEC2` top rule per row):
        - `Silk Origin` / `ប្រភពសូត្រ` → `Takeo & Koh Dach` / `តាកែវ និងកោះដាច់`
        - `Loom Time` / `រយៈពេលត្បាញ` → `14 to 28 Days / Piece` / `១៤ to ២៨ ថ្ងៃ / មួយឈុត`
        - `Embroidery` / `ប៉ាក់ដោយដៃ` → `Hand-Beaded Av Pak` / `អាវប៉ាក់ផ្ចិតផ្ចង់`
        - `Atelier Hours` / `ម៉ោងធ្វើការ` → `Tue to Sun, 09:00 to 18:00` / `អង្គារ to អាទិត្យ ០៩:០០ to ១៨:០០`
- **Tablet (`768px`):**
  - Heading `40px`, lead `19px`. Photo cols 1 to 8 (`16:10`), overlay block narrows to `240px` (`15px`). Right emerald tile cols 9 to 12, facts stack cleanly 2×2 beneath.
- **Mobile (`390px` & `320px`):**
  - Heading `clamp(2rem, 9vw, 2.5rem)`, lead `17px`.
  - Photograph runs **full width** (`4:3` crop for tighter mobile height), and the **cream overlay note block un-overlays** to sit directly beneath the photo as normal left-aligned editorial prose (`16px`, `padding-top: 16px`, never obscuring weaver hands on small screens!).
  - Emerald Cambodia SVG tile follows at `100%` width (`aspect-ratio: 3 / 2`, `margin-top: 28px`).
  - 2×2 facts sit beneath in a crisp `2`-column grid (`gap: 16px`, `14px`).

---

### 3.4 Rising Triptych (`200svh` Scroll-Linked Showcase)

Directly inherits `gallery-rising-triptych` from `direction.json` with strict non-overlapping heading rule.

- **Wrapper:** `height: 200svh; position: relative; background-color: #F7F3EE;`
- **Sticky Stage:** `position: sticky; top: 0; height: 100svh; overflow: hidden; display: flex; flex-direction: column; align-items: center;`
- **Top Fifth (Static Heading Zone, `z-index: 3`, `padding-top: calc(var(--header-height) + 28px)`):**
  - Centered 2-line H2 (`Silk Caught` / `in Quiet Light`, `var(--text-section-md)` = `clamp(2rem, 3vw, 2.85rem)`).
  - One sentence `17px` (`#4A5A56`, `max-width: 44ch`, centered, `12px` below H2): *"Warm plaster, natural-dyed mulberry threads, and hand-worked collars shaped to outlast a single season."*
  - **Collision Hard Stop:** The rising photographs **MUST NEVER overlap or touch the heading or sentence**. Maximum upward `y` travel ends with the centre portrait's top edge **`40px` below the bottom of the sentence**.
- **Rising Photographs Row (anchored at bottom of `100svh` stage, `z-index: 2`):**
  - **Centre Portrait (`4:5`, `/assets/images/triptych-center-silk.webp`):**
    - Start (`scroll = 0%`): width `620px` (scaled via `clamp(280px, 43vw, 620px)`), pushed downward so only its top quarter peeks above the bottom viewport edge (`y: 52%`).
    - End (`scroll = 100%`): scales smoothly (`scale: 1 -> 1.18` / visual width ~`740px` without distorting aspect or pushing past viewport cap) and travels upward so its top sits cleanly **`40px` below the sentence**, gracefully cropped by the viewport bottom.
  - **Outer Left Portrait (`/assets/images/triptych-left-detail.webp`, `360 × 530px` ratio `0.68`) & Outer Right Portrait (`/assets/images/triptych-right-spools.webp`, `360 × 530px`):**
    - Flanking the centre portrait with **`10px` gaps**.
    - Vertical offset: top edges stay **`55px` lower** than the centre portrait's top edge throughout the scrub (`scrub: 0.6`).
    - As the centre rises and expands, the outer flanks drift gently outward (`x: -24px` / `+24px`) so at `100%` they bleed slightly off the left and right viewport edges.
    - Square corners (`0px`), NO captions, cohesive warm sunlit editorial grading.
- **Reduced Motion Fallback (`prefers-reduced-motion: reduce`):** Collapse wrapper height to `auto` (`padding-block: var(--gap-section-open)`), disable `position: sticky` & ScrollTrigger scrub, and display the **end state statically**: heading + sentence centered cleanly above all three photographs aligned at their final offset (`55px` lower flanks, `40px` clear gap below sentence).
- **Tablet (`768px`):** Wrapper `165svh`; centre portrait starts at `54%` width and rises to `68%` width (`max-width: 520px`); outer flanks `24%` width with `8px` gaps.
- **Mobile (`390px` & `320px`):** Wrapper `160svh`; heading & sentence occupy top third cleanly. Centre portrait starts at `60%` width and grows/rises toward `74%` width stopping `28px` below sentence; outer two peek in as **`32 to 40px` architectural slivers** bleeding cleanly off the left and right viewport edges (`8px` gap).

---

### 3.5 How Bespoke Works: Diagonal Three-Stage Stack (`#bespoke`)

Directly inherits `how-it-works-photographs-down-a-diagonal` from `direction.json`. **ZERO `01 / 02 / 03` numbering.**

- **Spacing:** `padding-block: var(--gap-section-vast) var(--gap-section-open)`. Ground: `#F7F3EE`.
- **Desktop (`1440px`, 12-column `.editorial-grid`):**
  - **Heading Zone (columns 7 to 12, Row 1, top-aligned with Stage 1 photo):**
    - H2 (`Three Days of` / `Quiet Tailoring`: `var(--text-section-lg)` = `clamp(2.25rem, 4vw, 3.85rem)`, 2 lines max, left-aligned on column 7).
  - **Stage One (columns 1 to 4, Row 1):**
    - `3:4` photograph (`/assets/images/product-bridal-ivory.webp`, `object-position: 50% 20%`).
    - Accompanying copy (`17px`, `max-width: 34ch`, placed right of photo in **columns 5 to 6** slightly below heading or directly in Row 2/sub-aligned: specifically top-aligned with midpoint of photo below the heading gap): **bold run-in phrase** (*"On the first visit,"* / *"ថ្ងៃដំបូង,"*) followed by copy describing drape selection, silhouette review, and either custom measurements or salon fitting.
  - **Stage Two (columns 6 to 8, `margin-top: 220px` relative to Stage 1 top):**
    - `1:1` square photograph (`/assets/images/macro-silk-weave.webp`).
    - Accompanying copy (`17px`, `max-width: 32ch`, **columns 9 to 11**, top-aligned with Stage 2 photo): **bold run-in phrase** (*"Along the loom,"* / *"នៅលើកីត្បាញ,"*) describing silk swatch confirmation, thread dyeing checks, and hand-embroidery tracing.
  - **Stage Three (columns 8 to 12, `margin-top: 180px` below Stage 2's bottom edge):**
    - `16:10` landscape photograph (`/assets/images/bespoke-atelier-fitting.webp`).
    - Accompanying copy (`17px`, `max-width: 34ch`, **columns 4 to 7**, top-aligned with Stage 3 photo: left side of photo for diagonal balance!): **bold run-in phrase** (*"Before hand-off,"* / *"មុនពេលប្រគល់,"*) describing basted fitting adjustments, hem poise, pressed silk wrapping, and courier hand-off.
  - Square corners (`0px`), NO arrows, NO connecting SVG dashed lines, NO step numbers. Optional inline underlined action link below Stage Three copy (`Start a Custom Piece` / `ចាប់ផ្តើមកាត់ដេរ` → `#/product/neang-sovan-wedding-av-pak`).
- **Tablet (`768px`):** Compress vertical stagger (`120px` / `96px`). Heading spans cols 6 to 12; Stage 1 cols 1 to 5 + copy cols 6 to 12; Stage 2 cols 4 to 8 + copy cols 9 to 12; Stage 3 cols 6 to 12 + copy cols 1 to 5.
- **Mobile (`390px` & `320px`: Alternating Widths preserved!):**
  - Heading (`30px`, 2 lines max) flush left (`20px` margin). `32px` gap.
  - Stage 1: **`100%` width** (`3:4`), caption paragraph directly beneath flush left (`16px`, `12px` top margin).
  - `56px` vertical gap.
  - Stage 2: **`62%` width flush RIGHT** (`1:1`), caption paragraph directly beneath aligned to **the photo's left edge** (`16px`).
  - `56px` vertical gap.
  - Stage 3: **`78%` width flush LEFT** (`16:10`), caption paragraph directly beneath aligned to left margin (`16px`).

---

### 3.6 Embedded VIP Order Tracking Band (Homepage Preview)

Ensures first-time visitors and reviewers discover live order tracking immediately on `#/` without clicking away, while offering a seamless path to the full `#/portal` console.

- **Surface:** Full-width **Tonal Cream `#EFE9E0`** band (clean hairline-free horizontal tonal shift against `#F7F3EE`!). `padding-block: clamp(64px, 8vw, 104px)`.
- **Desktop (`1440px`, 12-column `.editorial-grid`):**
  - **Columns 1 to 5:** H2 (`Follow Your Piece` / `តាមដានសម្លៀកបំពាក់`, `var(--text-section-md)` `clamp(1.9rem, 2.8vw, 2.6rem)`), 1 short sentence (`17px`, `#4A5A56`, `max-width: 36ch`): *"Enter your phone number or Order ID to check loom and tailoring progress."* Inline link to full view (`Open Full VIP Portal →` / `បើកទំព័រអតិថិជន VIP →` → `#/portal`, `#78591E` gold safe ink!).
  - **Columns 7 to 12 (Lookup Surface):**
    - Clean bottom-rule input (`Order ID or Phone`, e.g., `ML-2026-0148`, `16px+`, `#1B3B36`, `border-bottom: 1px solid #1B3B36`) + inline `#1B3B36` flat button (`Track` / `ស្វែងរក`, `0px` radius).
    - Below input (`12px`): Quiet clickable demo lookup chips (plain underlined text links in `#78591E`, clearly marked *"Demo orders:"*): `ML-2026-0148`, `ML-2026-0162`, `012 345 678`.
    - **Inline Result Card** (`margin-top: 28px`, flat `#FAF7F3` fill, zero border, zero shadow, `padding: 24px`): Garment name, Order ID (`.tabular`), target date, compact semantic status tag, and minimal **3-Stage Horizontal Progress Track** (`2px` baseline rule `#D6CEC2` with `#1B3B36` / `#5C1A1B` active bar & `8px` dots):
      1. `Tailoring` (`កំពុងកាត់ដេរ`)
      2. `Ready` (`រួចរាល់`): highlighted with Royal Maroon `#5C1A1B`
      3. `Out for Delivery` (`កំពុងដឹកជញ្ជូន`)
- **Tablet & Mobile (`768px`, `390px`, `320px`):** Columns stack cleanly (`gap: 32px`). Input and `Track` button go side-by-side at `>= 390px` or stacked full-width at `320px` (`height: 48px` minimum tap height). 3-stage progress track switches to crisp vertical list with connecting `2px` left line on `< 480px` so Khmer labels never collide horizontally!

---

### 3.7 Contact Closing Band (`#contact`)

Directly inherits `contact-sentence-portrait-links` from `direction.json`. **Zero form.**

- **Spacing:** `padding-top: clamp(96px, 12vw, 160px); padding-bottom: clamp(80px, 10vw, 120px);`. Ground: `#F7F3EE`.
- **Desktop (`1440px`, 12-column `.editorial-grid`, all items `align-items: start` hanging from the same top baseline):**
  - **Columns 1 to 5:** Editorial sentence (`12 to 18` words, `var(--text-statement)` = `clamp(1.65rem, 3vw, 2.75rem)`, leading `1.12` EN / `1.45` KM, **NO separate heading**): *"Whether dressing a wedding party or commissioning a single everyday silk shirt, write to the atelier."*
  - **Columns 6 to 7:** Intentionally empty breathing room.
  - **Columns 8 to 9:** One small square atelier portrait (`160px × 160px`, `/assets/images/bespoke-atelier-fitting.webp`, `object-position: 62% 45%`, `0px` radius).
  - **Columns 10 to 12:**
    - Short question (`18px`, `font-weight: 600` EN / `700` KM, `#1B3B36`): *"Ready for silk swatches?"* / *"ចង់ពិនិត្យក្រណាត់សូត្រទេ?"*
    - `20px` below: **Two underlined links stacked** (`18px`, `gap: 8px`, `#1B3B36`, hover `#73561E`):
      1. `atelier@mealea-demo.com` (mailto placeholder clearly demo)
      2. `Book a fitting` / `កក់ពេលវាស់នៅហាង` (routes to `#/product/neang-sovan-wedding-av-pak?mode=fitting`)
    - `16px` below: Single line `14px` in `#4A5A56`: *"Street 240, Daun Penh, Phnom Penh (demo) · Replies within one day."*
- **Tablet (`768px`):** Sentence cols 1 to 6 (`30px`); portrait cols 7 to 8 (`128px` square); links cols 9 to 12.
- **Mobile (`390px` & `320px`):** Sentence first (`clamp(1.55rem, 7.2vw, 1.95rem)`). Below (`28px`): horizontal row with **`96px × 96px` square portrait** flush left + question & 2 underlined links top-aligned in remaining width (`gap: 16px`, breaks gracefully below `330px` if Khmer wraps). City/reply line spans `100%` beneath (`14px`).

---

### 3.8 Inverted Deep Silk Emerald Footer (`100svh` Curtain Reveal)

Directly inherits `footer-columns-then-wordmark` from `direction.json`.

- **Color Field:** Solid `#1B3B36` ground, `#F7F3EE` primary ink (`11.02:1`), `#C8C0B4` secondary links (`6.75:1`), `#C5A059` gold lotus crest & active/focus rings (`4.95:1`).
- **Curtain Reveal Mechanics:**
  - Desktop (`>= 769px` AND `min-height: 640px`): `position: sticky; bottom: 0; z-index: 0; min-height: 100svh; display: grid; grid-template-rows: auto 1fr auto; padding: 48px var(--page-margin) 28px;`. As `<main>` (`z-index: 1`) scrolls away, it slides smoothly off to uncover the emerald footer monument!
  - Mobile (`<= 768px`) OR short viewports (`max-height: 639px`): **Fall back to `position: relative; z-index: 1; min-height: auto;`** so tall stacked columns never trap or clip off-screen on short phones/landscape viewports.
- **Top Row (`grid-template-columns: repeat(12, minmax(0, 1fr))`):**
  - 4 clean columns (`15 to 16px`, first line `#F7F3EE` `font-weight: 500`, remaining lines `#C8C0B4`, zero boxes):
    - **Cols 1 to 3 (Atelier + Crest):** Cropped gold `/assets/logo-crest.png` (`38px` tall) + Street 240, Daun Penh, Phnom Penh *(demo address)* + `atelier@mealea-demo.com`.
    - **Cols 4 to 6 (Explore):** Collections, Craftsmanship, Bespoke, VIP Portal.
    - **Cols 7 to 9 (Client Care):** Sizing Guide (scrolls/opens sheet), Fabric Care, Fitting Calendar, Delivery Info *(demo)*.
    - **Cols 10 to 12 (Hours & Social):** Tue to Sun · 09:00 to 18:00, Instagram, Telegram, Phone (`+855 12 345 678` demo).
- **Middle Row:** Intentionally open `#1B3B36` emerald calm (provides monument poise; `min-height: 8svh` on desktop, `16svh` on mobile).
- **Bottom Row (Full-Width Monumental Wordmark):**
  - Rendered as crisp **inline `<svg>` text with `viewBox` fitted strictly to the glyph bounds** (`width: 100%; height: auto; display: block;`) so `MEALEA` (EN mode, `Cormorant Garamond` uppercase wide serif fill `#F7F3EE`) OR `មាលា` (KM mode, `Koh Santepheap` serif fill `#F7F3EE`) spans cleanly from left margin to right margin on **one single line**, NEVER wrapping at any viewport!
  - Baseline sits `20px` above a single legal line (`13px`, `#C8C0B4`): *"© 2026 MEALEA Atelier (មាលា) · Static demonstration storefront: sample catalog, orders & bookings persist locally in your browser."*
- **Mobile (`390px` & `320px`):** Columns arrange `2 × 2` (`gap: 32px 20px`), followed by `14svh` emerald void, full-width inline SVG wordmark (`MEALEA` or `មាលា`), and `12px to 13px` legal notice beneath (`padding-bottom: calc(20px + env(safe-area-inset-bottom))`).

---

## 4. Product Detail View (`#/product/:slug`)

Dedicated editorial garment view reachable from every Shop by Occasion frame, related piece link, and fitting deep link.

### 4.1 Desktop Split Architecture (`1440px`)

- `padding-top: 28px; padding-bottom: var(--gap-section-open);`
- Quiet back link top-left (`← Back to Collections` / `← ត្រឡប់ទៅសម្លៀកបំពាក់`, `15px`, `#4A5A56`).
- 12-column grid (`gap: clamp(24px, 3vw, 48px)`):
  - **Left Gallery (columns 1 to 7, sticky `top: calc(var(--header-height) + 24px)`):**
    - Main photograph frame (`aspect-ratio: 3 / 4`, `max-height: calc(100svh - 160px)`, `background: #EFE9E0`, `0px` radius, `overflow: hidden`, `cursor: crosshair` on desktop hover zoom).
    - **Thumbnail / Mode Switcher strip (`12px` below):**
      1. `Garment View` (`រូបរាងសម្លៀកបំពាក់`): primary `product-*.webp`
      2. `Macro Weave` (`មើលសាច់ក្រណាត់ជិត`): swaps to high-res `/assets/images/macro-silk-weave.webp` so buyers inspect silk warp/weft & metallic thread detail!
      3. `Atelier Drape`: secondary angle/crop when available.
  - **Right Commerce Column (columns 8 to 12):**
    - Ceremonial tag (only for Wedding / Royal Silk pieces: flat `#F3E9E7` / `#5C1A1B`, `2px` radius, `14px`, NO eyebrow above H1!).
    - Garment **H1** (`var(--text-section-md)` = `clamp(2rem, 2.8vw, 2.75rem)`, 2 lines max, `#1B3B36`).
    - Price (`$185` `.tabular`, `22px`, `#1B3B36`) + short fabric subtitle (`15px`, `#4A5A56`, e.g., *Handwoven Hol silk satin · Takeo*).
    - Narrative description (`17px`, `#4A5A56`, `max-width: 42ch`, 2 to 3 sentences).
    - **Dual Ordering Modes** (Section 4.3 below).
    - **Garment Provenance Facts** (clean bottom-rule table, `14px`, `.tabular`): Weave Origin, Fiber Content, Care, Lead Time.

### 4.2 High-Resolution Fabric Zoom Specification

Dual-paradigm inspection designed for buyers evaluating silk weave and Av Pak beadwork online:

- **Desktop Pointer (`@media (hover: hover) and (pointer: fine)`):**
  - Moving cursor across the active image reveals a crisp **`180px` Optical Lens Loupe** (`z-index: 60`, `pointer-events: none`, `--shadow-loupe`, `1px solid #C5A059` hairline ring, tiny center cross reticle in `#C5A059` on dark weave areas).
  - User can toggle loupe shape between **Circular (`9999px`)** and **Square (`0px`)** via a quiet control under the image.
  - Background rendering uses the full-resolution source via CSS `background-size: (zoomFactor * 100)%` and exact normalized pointer offsets `(x%, y%)` clamped `[0, 100]` (`requestAnimationFrame` throttled for silky 60fps smoothness).
- **Discrete Zoom Controls (All Devices):**
  - Plain text segmented row beneath image: **`1×`** · **`2.2×`** · **`3.5×`** (`min-height: 44px` tap targets, active state `#1B3B36` underline/fill, `tabular` numerals) + `Macro Weave` toggle + `Reset` button when zoomed.
  - At `> 1×` zoom on desktop OR any touch zoom, inline **Drag-to-Pan** activates (`pointerdown` / `pointermove` / `pointerup`, `touch-action: none` ONLY while `zoom > 1`, clamped so image edges never pull inside the container leaving blank background!).
- **Keyboard Accessibility:**
  - Container carries `tabindex="0"`, `role="img"` / `aria-label` describing garment + live `aria-live="polite"` readout (`Zoom 2.2x: use arrow keys to pan, Escape to reset`).
  - `+` / `=`: step zoom up (`1× → 2.2× → 3.5×`).
  - `-`: step zoom down.
  - `Arrow` keys: pan `10%` increments when zoomed.
  - `0` / `Escape`: reset cleanly to `1×` center.
- **Mobile (`390px` & `320px`):** Hide hover loupe completely (`@media (hover: none)`). Provide **one-tap `2.2×` / `3.5×` zoom buttons** + **drag-pan** + **Macro Weave** button directly beneath the `4:5` image.

### 4.3 Dual Ordering Modes & In-Store Fitting Calendar

Clean **two-tab switcher** with animated **`2px` `#1B3B36` sliding underline** (`transform: translateX()`, `280ms cubic-bezier(0.16, 1, 0.3, 1)`):

1. **Tab A: Ready-to-Wear (`មានស្រាប់`):**
   - Plain size selector row: `S` · `M` · `L` (`0px` square flat buttons, `min-width: 56px; min-height: 48px`, active `#1B3B36` fill / `#F7F3EE` text, inactive transparent / `1px solid #D6CEC2`).
   - Quick measurement table toggle (`View Garment Measurements` / `មើលទំហំស្តង់ដារ`, displays Bust/Waist/Hip/Length in active `cm` or `in` unit).
   - Stock / shipping lead time line (`15px`, `#4A5A56`): *"Ships from Phnom Penh atelier within 2 business days."*
   - Primary button (`Add to Bag: $185`, `width: 100%; height: 52px; #1B3B36; #F7F3EE`).

2. **Tab B: Custom Tailoring (`កាត់តាមតម្រូវការ`):**
   - Nested mode switcher (plain inline underlined links):
     - **Sub-mode 1: Custom Measurements Form**
       - Instant **`cm` | `in`** unit toggle (live mathematical conversion `1 in = 2.54 cm`, rounded to `0.5 cm` / `0.2 in`, `.tabular`).
       - Clean 2-column grid of bottom-rule inputs (`font-size: 16px`, `min-height: 48px`, numeric `inputMode="decimal"`, inline validation bounds):
         - `Bust` (`ដើមទ្រូង`): default placeholder `88` cm (`34.5` in)
         - `Waist` (`ចង្កេះ`): `70` cm (`27.5` in)
         - `Hip` (`ត្រគាក`): `96` cm (`37.8` in)
         - `Length` (`ប្រវែង`): `112` cm (`44.1` in)
       - Optional note input (`Collar, sleeve, or ceremony date notes`).
       - Primary button (`Add Custom Order to Bag`, stores exact measurements + unit in `localStorage` bag item!).
     - **Sub-mode 2: In-Store Fitting Calendar (`កក់ពេលវាស់នៅហាង`)**
       - Flat `#FAF7F3` calendar panel (`padding: 20px`, zero wireframe outer box, zero shadow).
       - Month navigation header (`‹` Month Year `›`, `44px` tap arrows), 7-column weekday row (`M T W T F S S`), selectable day grid (`min-height: 44px`, past days and Mondays closed muted `#4A5A56` opacity `0.4` disabled, selected day `#5C1A1B` Royal Maroon fill with `#F7F3EE` text!).
       - Time slot selector row (flat square slots: `10:00`, `11:30`, `14:00`, `15:30`, `17:00`).
       - Client Name & Phone inputs (`16px`, bottom rule).
       - Primary button (`Reserve Fitting & Add Note` / `កក់ពេលវាស់`, persists booking to `localStorage` & displays crisp Royal Maroon/Emerald confirmation summary with booking reference ID).

### 4.4 Related Pieces Band

Below `#/product/:slug` split: `margin-top: var(--gap-section-open)`. Heading (`From Other Occasions` / `សម្លៀកបំពាក់ឱកាសផ្សេង`, `26px`, 1 line). **3 unequal frames** (`3:4` cols 1 to 4, `4:5` cols 6 to 8 offset `+48px` down, `1:1` cols 10 to 12): NEVER a boring 3-equal-card row!

---

## 5. Full VIP Customer Portal (`#/portal`)

- Ground: `#F7F3EE` header band tapering into solid `#EFE9E0` lookup workspace (`padding-block: clamp(48px, 6vw, 88px)`).
- H1 (`VIP Order Tracking` / `តាមដានការកម្ម៉ង់`, `var(--text-section-lg)`, 2 lines max).
- Plain search row (`Order ID or Phone Number`, `16px+` bottom-rule input, `#1B3B36` `Track Order` button) + sample demo lookup buttons (`ML-2026-0148`, `ML-2026-0162`, `ML-2026-0179`, `012 345 678`, `098 765 432`) clearly labeled *"Demo Orders (local browser data)"*.
- **Full Result Dossier** (`#FAF7F3`, zero box border, `padding: clamp(24px, 4vw, 40px)`):
  - Header row: Order ID (`.tabular`), Garment thumbnail (`72 × 96px`, `0px` radius) + name + ordering mode (`Ready-to-Wear · M` or `Custom Tailoring · Bust 88 / Waist 70 / Hip 96 / Length 112 cm`), estimated completion date.
  - **3-Step Ceremonial Progress Timeline:**
    1. `Tailoring` (`កំពុងកាត់ដេរ`): loom/pattern active
    2. `Ready` (`រួចរាល់`): Royal Maroon `#5C1A1B` tag & indicator
    3. `Out for Delivery` (`កំពុងដឹកជញ្ជូន`): Deep Silk Emerald `#1B3B36` active fill with `#C5A059` gold dot
  - Timestamped demo status log (bottom-rule rows, NO monospace, `.tabular` dates).
  - Also automatically lists **any newly placed demo orders or booked in-store fittings saved in `localStorage`** during the session!
- **Mobile (`390px` & `320px`):** Vertical timeline with `2px` connecting stem on left, `44px` tap demo buttons, zero horizontal overflow.

---

## 6. Shopping Bag Drawer (`100dvh`)

- Triggered from Header `Bag (n)` or automatically after clicking `Add to Bag`.
- **Backdrop Scrim:** Fixed full viewport, solid `rgba(18, 40, 36, 0.48)` (`z-index: 80`, **zero `backdrop-filter`**), click closes drawer.
- **Sheet Panel:**
  - `position: fixed; top: 0; right: 0; z-index: 90;`
  - `width: min(460px, 100vw); height: 100dvh;` (never `100vh`!)
  - `background-color: #FAF7F3; border-radius: 0; box-shadow: var(--shadow-drawer);`
  - `display: grid; grid-template-rows: auto 1fr auto;`
  - Header: `Your Bag (n)` + crisp `Close` button (`44×44px` hit target, `Esc` key supported, focus trapped inside while open).
  - Scrollable Line Items (`overflow-y: auto; overscroll-behavior: contain; padding: 20px 24px;`):
    - Square `72 × 96px` thumbnail, garment title, exact order metadata (`Ready-to-Wear · M` OR `Custom · 88/70/96/112 cm` OR `Fitting · 2027-01-12 14:00`), quantity `- / +` stepper (`40px` touch target), remove link, line subtotal (`.tabular`).
  - Footer (`padding: 20px 24px calc(20px + env(safe-area-inset-bottom)); background: #EFE9E0;`):
    - Subtotal row (`.tabular`, `19px`, `font-weight: 600`), concise demo disclaimer (*"Demo storefront: placing an order records a mock tracking ID in your browser."*).
    - Primary button (`Place Demo Order` / `បញ្ជាក់ការកម្ម៉ង់សាកល្បង`, full-width, `52px`, `#1B3B36`). Upon confirmation, generates an instant `ML-2026-XXXX` Order ID persisted in `localStorage` and links directly to `#/portal?order=...`!
- **Drawer Motion:** Slides from `translateX(100%)` to `translateX(0)` over `420ms` `cubic-bezier(0.16, 1, 0.3, 1)`; exits `280ms` `cubic-bezier(0.4, 0, 1, 1)`. Under `prefers-reduced-motion`, fades `120ms` with no translation.

---

## 7. Complete 12-Image Asset Manifest (`/public/assets/images/`)

Target art direction across ALL 12 generated images: **warm natural Phnom Penh morning/late-afternoon light, quiet museum plaster / raw cream / teak tones, zero harsh studio flash, zero watermarks, zero baked-in text, zero plastic sheen.**

| # | Filename | Target Ratio | Min Resolution | Primary Slot(s) | Secondary Reuse (`object-position`) | Visual Subject Direction |
| :-: | :--- | :---: | :---: | :--- | :--- | :--- |
| 1 | `hero-editorial-silk.webp` | `4:5` | `1200×1500` | Editorial Split Hero right bleed |: | Quiet luxury portrait of Cambodian woman in contemporary deep silk emerald Av Pak & cream silk skirt, soft window light, warm plaster wall, calm top third (`object-position: 50% 22%`) |
| 2 | `product-avpak-maroon.webp` | `3:4` | `1200×1600` | Occasion Lifted Hero Frame & `#/product/neang-sovan-wedding-av-pak` |: | Royal maroon (`#5C1A1B`) wedding silk Av Pak blouse with subtle antique gold hand-beaded floral motifs, soft warm neutral studio backdrop |
| 3 | `product-hol-emerald.webp` | `3:4` | `1200×1600` | Occasion Frame 2 & `#/product/bopha-emerald-hol-set` |: | Deep silk emerald (`#1B3B36`) contemporary Av Pak & traditional Hol Sampot wrap, museum cream backdrop, natural shadows |
| 4 | `product-kny-gold.webp` | `3:4` | `1200×1600` | Occasion Frame 3 & `#/product/chanthrea-gold-kny-blouse` |: | Warm antique gold (`#C5A059`) handwoven silk blouse for Khmer New Year, structured silk collar, sunlit limestone tone |
| 5 | `product-linen-cream.webp` | `3:4` | `1200×1600` | Occasion Frame 4 & `#/product/sreymom-cream-linen-shirt` |: | Unbleached warm cream everyday Khmer linen tunic with subtle raw silk frog closures, soft airy daylight |
| 6 | `product-bridal-ivory.webp` | `3:4` | `1200×1600` | Occasion Frame 5 & `#/product/kolab-ivory-ceremonial-dress` | Bespoke Stage 1 (`50% 20%`, drape & tailoring study) | Ivory raw silk ceremonial gown with minimal gold brocade waist sash, calm editorial studio light |
| 7 | `macro-silk-weave.webp` | `1:1` | `1600×1600` | High-Res Fabric Zoom Macro Toggle & Occasion Frame 6 | Bespoke Stage 2 (`50% 50%`, silk swatch verification) | Extreme macro photograph of handwoven Cambodian Hol mulberry silk warp/weft with antique gold metallic thread embroidery: razor sharp at `3.5×` zoom |
| 8 | `craftsmanship-loom.webp` | `16:10` | `1600×1000` | Craftsmanship Mosaic (`cols 1 to 8`) |: | Wide quiet editorial photograph of artisan hands guiding a carved wooden shuttle across emerald & gold silk threads on a traditional timber Khmer loom in sunlit pavilion |
| 9 | `triptych-center-silk.webp` | `4:5` | `1200×1500` | Rising Triptych centre portrait (`620→740px`) |: | Full-length draped emerald & warm ivory silk garment resting calmly beside sunlit warm lime-plaster archway in Phnom Penh courtyard |
| 10 | `triptych-left-detail.webp` | `3:4` | `960×1280` | Rising Triptych left flank (`360×530px`) |: | Warm sunlit close-up of wooden tambour embroidery frame stretched with cream silk, fine gold beads, and brass needle |
| 11 | `triptych-right-spools.webp` | `3:4` | `960×1280` | Rising Triptych right flank (`360×530px`) |: | Natural-dyed mulberry silk skeins in emerald, royal maroon, antique gold, and raw ivory draped neatly across aged teak table |
| 12 | `bespoke-atelier-fitting.webp` | `16:10` | `1600×1000` | How Bespoke Works Stage 3 (`cols 8 to 12`) | Contact Band square portrait (`160×160px`, `62% 45%`) | Quiet sunlit Phnom Penh atelier cutting table: ivory linen dress form, antique brass shears, rolled silk bolts, and handwritten paper pattern in warm afternoon light |

> **Contract Note for Implementation Agent:** Match exact generated filenames inside `/public/assets/images/`. Import with base-safe paths (`./assets/images/...` or `import.meta.env.BASE_URL + 'assets/images/...'`) and explicit `width` / `height` or `aspect-ratio` attributes on every `<img>` to guarantee zero CLS. Apply `loading="eager"` + `fetchpriority="high"` **only** to `hero-editorial-silk.webp`; `loading="lazy"` + `decoding="async"` to all below-the-fold images.

---

## 8. GSAP Motion Architecture (`gsap` + `ScrollTrigger`)

Install `gsap` only (zero extra `CustomEase` plugin bloat). Register `ScrollTrigger` once at app entry, wrap every animation inside `gsap.context()` per mounted view with clean `ctx.revert()` teardown on route change.

### 8.1 Core Timing & Physics Tokens

- **Primary Editorial Curve:** CSS `cubic-bezier(0.16, 1, 0.3, 1)` ↔ GSAP **`"expo.out"`** (fast decisive start, serene gallery settle).
- **Headline Masked Reveal Duration:** `0.9s` (`900ms`), second line stagger **`+0.11s` (`110ms`)**.
- **Drawer & Tab Transitions:** `0.42s` open / `0.28s` close (`expo.out` / `power2.in`).
- **Optical Press Feedback:** `transform: scale(0.97)` on `:active`, `100ms ease-out`.

### 8.2 Non-Blocking First-Paint Fallback (Zero Invisible Traps!)

- **NEVER** ship text permanently hidden at `opacity: 0` waiting for JS. Render headings visible by default in SSR/initial HTML, OR pair with an immediate `gsap.from(...)` triggered cleanly inside `useLayoutEffect` AND a CSS safety `@media (prefers-reduced-motion: reduce)` + fallback CSS timeout (`animation` / `opacity: 1` if JS fails). Using `gsap.fromTo()` inside `gsap.matchMedia()` ensures zero stranded invisible elements.

### 8.3 Complete Animated Element Inventory (`>= 20` Distinct Animated Elements)

| # | Section | Selector / Element(s) | Trigger | Recipe |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Hero | `h1 .line-inner` (2 lines) | Load | Masked baseline rise `yPercent: 110 → 0`, `0.9s`, `expo.out`, `stagger: 0.11` |
| 2 | Hero | `.hero-lead` | Load (`+0.32s`) | `opacity: 0 → 1, y: 18 → 0`, `0.65s`, `expo.out` |
| 3 | Hero | `.hero-actions` | Load (`+0.42s`) | `opacity: 0 → 1, y: 16 → 0`, `0.65s`, `expo.out` |
| 4 | Hero | `.hero-photo-img` | Load + Scroll | Gentle shutter scale `1.06 → 1`, `1.1s`, `expo.out`, plus subtle scroll scrub `yPercent: 0 → 6` |
| 5 | Header | `<header>` | Scroll `> 24px` | Solid `#F7F3EE → #EFE9E0` tonal transition `260ms` |
| 6 to 7 | Occasions | `.occasion-heading`, `.occasion-filters button` (5) | ScrollTrigger `top 85%` | `y: 22 → 0, opacity: 0 → 1`, `0.7s`, `stagger: 0.06` |
| 8 to 13 | Occasions | `.occasion-frame` (6 frames incl. lifted hero) | ScrollTrigger `top 80%` | Staggered rise `y: 36 → 0, opacity: 0 → 1`, `0.85s`, `stagger: 0.08`, `expo.out` |
| 14 | Craftsmanship | `.craft-heading`, `.craft-lead` | ScrollTrigger `top 82%` | Masked/soft rise `y: 24 → 0`, `0.75s`, `stagger: 0.1` |
| 15 | Craftsmanship | `.craft-photo-wrap`, `.craft-note-tile` | ScrollTrigger `top 78%` | Subtle shutter reveal `clipPath` or `y: 28 → 0` + parallax scrub `yPercent: -3 → 3` |
| 16 | Craftsmanship | `.craft-map-tile`, `.craft-fact` (4 items) | ScrollTrigger `top 78%` | Flat scale-settle `y: 20 → 0`, facts `stagger: 0.07` |
| 17 | Craftsmanship | SVG Cambodia map node dots (3) | ScrollTrigger `top 75%` | Scale `0 → 1`, `transformOrigin: center`, `0.5s`, `stagger: 0.12` |
| 18 | Rising Triptych | `.triptych-heading`, `.triptych-lead` | ScrollTrigger `top 85%` | Fade-rise `y: 20 → 0`, `0.7s` |
| 19 | Rising Triptych | `.triptych-center` (`4:5`) | ScrollTrigger `scrub: 0.6` | Travels upward from bottom edge to **`40px` below sentence**, scales `1 → 1.18` (desktop `620→732px`) |
| 20 to 21 | Rising Triptych | `.triptych-left`, `.triptych-right` | ScrollTrigger `scrub: 0.6` | Always `55px` lower than centre; translate outward `x: -24px / +24px` bleeding past viewport edges |
| 22 to 24 | How Bespoke Works | `.bespoke-stage` photos (3) + run-in paragraphs (3) | ScrollTrigger `top 80%` | Per-stage rise `y: 34 → 0, opacity: 0 → 1`, `0.85s`, `expo.out` + subtle scrub parallax |
| 25 | Embedded VIP | `.vip-band-inner` | ScrollTrigger `top 85%` | Soft rise `y: 20 → 0`, `0.7s` + animated active progress bar width on status change |
| 26 to 28 | Contact | `.contact-sentence`, `.contact-portrait`, `.contact-links` | ScrollTrigger `top 85%` | Horizontal-staggered rise `y: 24 → 0`, `stagger: 0.1` |
| 29 | Footer | `.footer-wordmark-svg` | ScrollTrigger / reveal | Exposed cleanly via sticky curtain reveal (`main` sliding up) |

### 8.4 `prefers-reduced-motion: reduce` Full Fallback

Use `gsap.matchMedia()`:

```ts
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: reduce)', () => {
  // Show every section in its finished resting composition immediately.
  // Rising Triptych uses static end-state CSS layout (no sticky scrub).
  gsap.set('[data-animate], .line-inner, .occasion-frame, .bespoke-stage', {
    clearProps: 'transform,opacity,clipPath',
  });
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Register load reveals, ScrollTrigger scrub triptych, and parallax.
});
```

---

## 9. Responsive Matrix Summary (`1440` · `768` · `390` · `320`)

| Band | `1440px` (Desktop) | `768px` (Tablet) | `390px` (Phone) | `320px` (Small Phone) |
| :--- | :--- | :--- | :--- | :--- |
| **Outer Margin** | `48px` equal | `30 to 32px` equal | `20px` equal | `20px` equal |
| **Header** | `76px`, crest + wordmark + 4 links + `KH\|EN` + Bag | `76px`, crest + wordmark + `Menu` + `KH\|EN` + Bag | `64px`, crest + wordmark + `KH\|EN` + Bag + `Menu` | `64px`, crest + compact toggle + Bag + `Menu` |
| **Hero** | `100svh` 50/50 split; `96px` stepped H1 | `46/54` split (`<= 760px`); `54px` stepped H1 | Stacked inside `100svh`; `~46px` stepped H1 + full-bleed `4:5` photo | Stacked; `~40px` stepped H1 (2 lines max!) + `4:5` photo |
| **Shop by Occasion** | Cols 1 to 3 rail + lifted `2.2×` frame + `30vh` strip | Top filter strip + `48%` lifted + `240px` strip | Full-width lifted hero + `38vw` snap strip bleeding right | Full-width lifted hero + `38vw` (`122px`) snap strip |
| **Craftsmanship** | Cols 1 to 8 `16:10` w/ top-right cream overlay + cols 9 to 12 emerald SVG map + 2×2 facts | Compressed 8/4 mosaic (`240px` overlay) | Full-width `4:3` photo, **note below photo**, `3:2` SVG map, 2×2 facts | Same stack, `14px` facts tight 2-col (`gap: 12px`) |
| **Rising Triptych** | `200svh` sticky; centre `620→732px` + `360×530` flanks | `165svh` sticky; centre `54→68%` + `24%` flanks | `160svh` sticky; centre `60→74%` + `36px` edge slivers | `160svh` sticky; centre `62→76%` + `28px` edge slivers |
| **How Bespoke Works** | Diagonal cols 1 to 4 (`3:4`), 6 to 8 (`1:1`, `+220px`), 8 to 12 (`16:10`, `+180px`) | Compressed diagonal across 12 cols (`120`/`96px` drop) | Alternating: `100%` → `62%` right → `78%` left (`56px` gap) | Alternating: `100%` → `66%` right → `82%` left (`48px` gap) |
| **VIP Band** | 5 / 1 / 6 split; horizontal 3-stage bar | Stacked 2-row; horizontal bar | Stacked; vertical 3-stage timeline | Stacked; input & button stacked `48px` tall, vertical timeline |
| **Contact Band** | Cols 1 to 5 sentence, 6 to 7 empty, 8 to 9 `160px` sq, 10 to 12 links | Cols 1 to 6 / 7 to 8 `128px` / 9 to 12 | Sentence → `96px` sq beside links → address line | Sentence → `84px` sq beside links (wraps cleanly if KM) |
| **Emerald Footer** | Sticky curtain `100svh`, 4 cols + inline SVG wordmark | Relative stack, `2×2` cols + SVG wordmark | Relative, `2×2` cols + `14svh` calm + SVG wordmark | Relative, `2×2` cols + `12svh` calm + SVG wordmark |
| **Product Zoom** | `180px` hover loupe (circle/square) + `1×/2.2×/3.5×` + pan + keyboard | Tap zoom `1×/2.2×/3.5×` + drag-pan + Macro toggle | Tap zoom `1×/2.2×/3.5×` + drag-pan + Macro toggle | Same, full-width tab controls `48px` tall |
| **Bag Drawer** | `460px` wide × `100dvh` | `420px` wide × `100dvh` | `100vw` × `100dvh`, `safe-area-inset-bottom` | `100vw` × `100dvh`, `safe-area-inset-bottom` |

---

## 10. Verification Checklist Before Sign-Off

1. `html[lang="km"]` renders ALL strings in `Koh Santepheap` with `letter-spacing: 0`, `line-height: 1.55 to 1.75`, zero faux-italics, and zero clipped ascenders/subscripts inside `.line-mask`.
2. Zero instances of pure `#C5A059` or `#C09C57` used for text, icons, or focus rings on light `#F7F3EE` / `#EFE9E0` grounds.
3. Zero eyebrow labels above headings, zero `01/02/03` labels, zero wireframe boxes around cards, zero resting shadows, zero gradients (except optional photo scrim if unavoidable), zero glassmorphic header blur, zero monospace outside `<code>`.
4. Every headline stays `<= 2` lines across `1440px`, `768px`, `390px`, and `320px` in BOTH `EN` and `KM`.
5. Zero horizontal page overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at all 4 breakpoints.
6. Rising Triptych centre photograph NEVER overlaps heading/sentence at any scroll position `0% to 100%`, and collapses cleanly to static end state under `prefers-reduced-motion: reduce`.
7. High-Res Fabric Zoom works via hover loupe on desktop, tap/drag-pan on touch/mobile, and keyboard `+`/`-`/`0`/`Esc`/Arrows.
8. Dual Ordering Modes (Ready-to-Wear `S/M/L`, Custom Tailoring `cm/in` conversion, In-Store Fitting calendar) + Shopping Bag Drawer (`100dvh`) + VIP Order Tracking (`ML-2026-0148` etc. and newly created session orders) persist reliably in `localStorage`.
