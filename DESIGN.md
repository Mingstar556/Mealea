# DESIGN.md: MEALEA Atelier (មាលា)

Quiet-luxury visual design system for **MEALEA Atelier (`មាលា`)**, a bilingual Khmer (`KH`) and English (`EN`) digital atelier for handwoven Khmer silk, contemporary Av Pak, and ceremonial occasion wear.

**Creative Direction Anchor:** Inherits the *uneven-photographs* editorial magazine direction from [direction.json](file:///home/mingstar/Documents/Mealea/.taste-skill/direction.json) (12-column grid, square-cornered photographs of differing ratios, wide margins, quiet text placed in negative space, sticky curtain footer) while fulfilling every brand and commerce requirement in [PRODUCT.md](file:///home/mingstar/Documents/Mealea/PRODUCT.md).

---

## 1. Brand Assets & Sampled Palette Alignment

Official brand artwork lives in `/public/assets/`:

| Asset | Dimensions | Usage |
| :--- | :--- | :--- |
| `/public/assets/logo-full.png` | `420 × 640px` | Reference lockup (crest + `មាលា` + `MEALEA ATELIER`). Never distort or recolor. |
| `/public/assets/logo-crest.png` | `264 × 320px` | Cropped lotus crest in header (`32px` height desktop / `26px` mobile) and emerald footer. |
| `/public/assets/logo-wordmark.png` | `480 × 230px` | Standalone wordmark reference (`មាលា` / `MEALEA ATELIER`). Note: dark emerald ink: use only on light cream grounds; footer uses inline SVG in cream/gold. |
| `/public/assets/favicon.png` | `256 × 256px` | Browser tab icon and touch icon reference. |

**Exact Logo Color Sampling vs. Brief Tokens:**
- Sampled logo emerald: `#1B3934` → pinned system token **Deep Silk Emerald `#1B3B36`** (visually indistinguishable; `ΔE < 1`).
- Sampled logo gold: `#C09C57` → pinned system token **Muted Gold `#C5A059`** (visually indistinguishable; reserved strictly for non-text ornament on light grounds and text/indicators on dark grounds).

---

## 2. Color Tokens & Verified WCAG 2.1 Contrast Matrix

### 2.1 CSS Custom Properties

```css
:root {
  /* ── Ground & Paper Surfaces (Warm Cream Family) ── */
  --color-cream: #f7f3ee;          /* Primary page ground (matches brief) */
  --color-cream-elevated: #faf7f3; /* Subtle tonal lift: active inputs, loupe card, floating sheet */
  --color-cream-tonal: #efe9e0;    /* Scrolled header, embedded VIP band, quiet alternating field */
  --color-cream-deep: #e6ddd0;     /* Table hover, disabled surface, skeleton base */

  /* ── Ink & Inverted Surfaces (Deep Silk Emerald Family) ── */
  --color-emerald: #1b3b36;        /* Primary ink, primary buttons, inverted footer & map tile */
  --color-emerald-logo: #1b3934;   /* Exact sampled logo emerald (reference/crest lockups) */
  --color-emerald-deep: #122824;   /* Primary button :hover/:active, deep footer sub-strip */
  --color-emerald-muted: #2d524b;  /* Secondary dark fill, map hover highlight */
  --color-ink-soft: #4a5a56;       /* Secondary captions, metadata, inactive links on light grounds */
  --color-ink-on-dark-soft: #c8c0b4; /* Secondary footer/maroon links and fine print */

  /* ── Accent Gold Family (Contrast-Safe Split) ── */
  --color-gold: #c5a059;           /* Crest/ornament fills, focus ring on dark, text ONLY on dark */
  --color-gold-logo: #c09c57;      /* Exact sampled logo gold (reference only) */
  --color-gold-bright: #d4b475;    /* Small gold text/links on #1B3B36 or #5C1A1B */
  --color-gold-text: #8a6826;      /* Antique gold text/UI strictly on #F7F3EE / #FAF7F3 */
  --color-gold-text-safe: #78591e; /* Safe antique gold on ALL light surfaces incl. #EFE9E0 / #E6DDD0 */
  --color-gold-text-hover: #73561e;/* Hover state for antique gold links on light grounds */

  /* ── Ceremonial Textile Accent (Royal Maroon Family) ── */
  --color-maroon: #5c1a1b;         /* Wedding filter highlight, ceremonial textile band, VIP status */
  --color-maroon-hover: #461314;   /* Hover/active on maroon buttons */
  --color-maroon-tint: #f3e9e7;    /* Subtle ceremonial tag/notice surface on light grounds */

  /* ── Semantic Form / Table Borders ONLY ── */
  --color-rule-light: #d6cec2;     /* Bottom borders on inputs & table rows on cream */
  --color-rule-dark: #33544e;      /* Bottom borders on inputs & table rows on emerald */
  --color-scrim: rgba(18, 40, 36, 0.48); /* Drawer backdrop scrim (no blur) */
  --color-photo-scrim: rgba(18, 40, 36, 0.42); /* Optional scrim ONLY when text must sit on photo */

  /* ── Semantic Text Mapping ── */
  --color-bg: var(--color-cream);
  --color-surface: var(--color-cream-tonal);
  --color-ink: var(--color-emerald);
  --color-accent: var(--color-gold-text-safe);
  --color-focus-light: var(--color-emerald);
  --color-focus-dark: var(--color-gold);

  /* ── Corner Radii (Strict Editorial Poise) ── */
  --radius-none: 0px;              /* Photos, buttons, cards, mosaic tiles, drawers, modals */
  --radius-control: 4px;           /* Form inputs (subtle only, or 0px bottom-rule inputs) */
  --radius-tag: 2px;               /* Compact semantic order-status tags */
  --radius-pill: 9999px;           /* EXCLUSIVELY KH|EN toggle thumb, status dot, circular loupe */

  /* ── Elevation (Zero Shadows at Rest) ── */
  --shadow-none: none;
  --shadow-loupe: 0 12px 32px rgba(18, 40, 36, 0.22); /* Floating optical lens only */
  --shadow-drawer: -12px 0 40px rgba(18, 40, 36, 0.16); /* Open bag drawer edge only */
}
```

### 2.2 Mathematically Verified Contrast Ratios (WCAG 2.1)

Every pair below was computed using the relative luminance formula `(L1 + 0.05) / (L2 + 0.05)`:

| Foreground | Background | Ratio | Rating | Permitted Usage |
| :--- | :--- | :---: | :---: | :--- |
| `#1B3B36` (Emerald) | `#F7F3EE` (Cream) | **11.02:1** | AAA | Body copy, headings, nav links, focus ring on light |
| `#1B3934` (Logo Emerald) | `#F7F3EE` (Cream) | **11.31:1** | AAA | Brand wordmark artwork on light header |
| `#1B3B36` (Emerald) | `#EFE9E0` (Tonal Cream) | **10.09:1** | AAA | Text/links in scrolled header & VIP band |
| `#1B3B36` (Emerald) | `#FAF7F3` (Elevated Cream) | **11.40:1** | AAA | Text inside form inputs, loupe readout, drawers |
| `#4A5A56` (Soft Ink) | `#F7F3EE` (Cream) | **6.58:1** | AA | Secondary captions, metadata, inactive nav |
| `#4A5A56` (Soft Ink) | `#EFE9E0` (Tonal Cream) | **6.03:1** | AA | Secondary text in tonal bands |
| `#4A5A56` (Soft Ink) | `#E6DDD0` (Deep Cream) | **5.41:1** | AA | Secondary text in hover/table bands |
| `#C5A059` (Muted Gold) | `#F7F3EE` (Cream) | **2.22:1** | **FAIL** | **NEVER** use for text, links, icons, or focus rings on light |
| `#C09C57` (Logo Gold) | `#F7F3EE` (Cream) | **2.34:1** | **FAIL** | Decorative lotus crest artwork **ONLY** |
| `#8A6826` (Antique Gold) | `#F7F3EE` (Cream) | **4.65:1** | AA | Small gold text/links **ONLY** on `#F7F3EE` (NOT on `#EFE9E0` where it drops to 4.26:1!) |
| `#8A6826` (Antique Gold) | `#FAF7F3` (Elevated Cream) | **4.81:1** | AA | Small gold text/links on elevated cream |
| `#78591E` (Deep Antique Gold) | `#F7F3EE` (Cream) | **5.86:1** | AA | **Default safe antique gold text** on all light grounds |
| `#78591E` (Deep Antique Gold) | `#EFE9E0` (Tonal Cream) | **5.36:1** | AA | Safe antique gold text on tonal bands |
| `#78591E` (Deep Antique Gold) | `#E6DDD0` (Deep Cream) | **4.81:1** | AA | Safe antique gold text on deep tonal surfaces |
| `#73561E` (Gold Hover) | `#F7F3EE` (Cream) | **6.17:1** | AA | Hover state for antique gold links |
| `#C5A059` (Muted Gold) | `#1B3B36` (Emerald) | **4.95:1** | AA | Active indicators, text, icons, focus rings on dark emerald |
| `#C09C57` (Logo Gold) | `#1B3B36` (Emerald) | **4.71:1** | AA | Logo crest ornament on inverted emerald footer |
| `#D4B475` (Gold Bright) | `#1B3B36` (Emerald) | **6.13:1** | AA | Fine-weight gold links on emerald footer |
| `#C5A059` (Muted Gold) | `#122824` (Emerald Deep) | **6.31:1** | AA | Indicators/text on deep emerald hover states |
| `#F7F3EE` (Cream) | `#1B3B36` (Emerald) | **11.02:1** | AAA | Primary text, SVG wordmark, buttons on emerald |
| `#EFE9E0` (Tonal Cream) | `#1B3B36` (Emerald) | **10.09:1** | AAA | Subtle button hover text on emerald |
| `#C8C0B4` (Soft On Dark) | `#1B3B36` (Emerald) | **6.75:1** | AA | Footer secondary links and legal line |
| `#F7F3EE` (Cream) | `#5C1A1B` (Royal Maroon) | **11.74:1** | AAA | Wedding filter active text, ceremonial button text |
| `#C5A059` (Muted Gold) | `#5C1A1B` (Royal Maroon) | **5.28:1** | AA | Gold accent text/lines on ceremonial maroon surface |
| `#D4B475` (Gold Bright) | `#5C1A1B` (Royal Maroon) | **6.54:1** | AA | Fine links on maroon surface |
| `#5C1A1B` (Royal Maroon) | `#F7F3EE` (Cream) | **11.74:1** | AAA | Ceremonial callouts & active wedding filter text |
| `#5C1A1B` (Royal Maroon) | `#EFE9E0` (Tonal Cream) | **10.75:1** | AAA | Ceremonial status label in VIP band |
| `#5C1A1B` (Royal Maroon) | `#F3E9E7` (Maroon Tint) | **10.89:1** | AAA | Ceremonial status tag |
| `#F7F3EE` (Cream) | `#2D524B` (Muted Emerald) | **7.85:1** | AAA | Text on muted emerald map/UI states |
| `#C8C0B4` (Soft On Dark) | `#5C1A1B` (Royal Maroon) | **7.20:1** | AA | Secondary caption on maroon surface |

> **Rule of Thumb (Hard Gate):** Non-text focus indicators require ≥ 3:1 (WCAG 1.4.11). Therefore `:focus-visible` outlines use **`2px solid #1B3B36`** (`offset: 3px`) on light grounds (`11.02:1` / `10.09:1`) and **`2px solid #C5A059`** (`offset: 3px`) on emerald/maroon grounds (`4.95:1` / `5.28:1`). Never place `#C5A059` focus rings on cream.

### 2.3 Color Field Assignments

- **Warm Cream (`#F7F3EE`):** Primary full-page canvas (hero left split, Shop by Occasion, Craftsmanship mosaic, Rising Triptych stage, How Bespoke Works diagonal stack, Product Detail gallery, Contact band).
- **Tonal Cream (`#EFE9E0`):** Gentle hairline-free tonal plane for the scrolled header, the embedded homepage VIP Order Tracking band, the `#/portal` lookup console container, and subtle garment-spec rows.
- **Elevated Cream (`#FAF7F3`):** Input interiors (optional), floating optical loupe readout strip, open Shopping Bag Drawer, and In-Store Fitting calendar active month surface.
- **Deep Silk Emerald (`#1B3B36`):** Primary ink across all light surfaces; solid primary CTA button fill (cream text); Craftsmanship Cambodia silk-region SVG map tile; active tab underline; full-viewport sticky inverted footer (`#1B3B36` ground, `#F7F3EE` wordmark & primary links, `#C8C0B4` secondary links, `#C5A059` crest/active highlights).
- **Royal Maroon (`#5C1A1B`):** Used intentionally and sparingly so it retains ceremonial gravity:
  1. Active filter chip/underline when **Wedding (`អាពាហ៍ពិពាហ៍`)** occasion is selected.
  2. One subtle ceremonial note/status tag (e.g., *Bridal Heirloom* / *Royal Silk*) where appropriate: flat fill `#5C1A1B` with `#F7F3EE` text, or `#F3E9E7` tint with `#5C1A1B` text.
  3. Custom Tailoring *Book Fitting* confirmation highlight or Order status stage accent for `Ready (រួចរាល់)`.
- **Antique Gold (`#78591E` / `#8A6826` on light; `#C5A059` / `#D4B475` on dark):** Active language toggle accent indicator, lotus crest artwork, delicate active underlines on dark surfaces, active order timeline connector dot on emerald/maroon, and macro loupe hairline reticle.

---

## 3. Typography System

### 3.1 Font Pairing & Verified Weights

Load from Google Fonts with `display=swap`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Koh+Santepheap:wght@300;400;700&display=swap"
  rel="stylesheet"
/>
```

- **English Editorial (`html[lang="en"]`):** `Cormorant Garamond`: verified weights `400`, `500`, `600`, `700` plus italics `400`, `500`. Weight `300` is **omitted below 48px** because Cormorant's hairlines thin excessively on mobile displays and high-DPI cream grounds.
- **Khmer Editorial (`html[lang="km"]`):** `Koh Santepheap` by Danh Hong: verified static weights `300` (large display only), `400` (body/UI), `700` (run-in emphasis/strong). **Koh Santepheap has NO italic face**: enforce `font-synthesis-style: none` so browsers never faux-slant Khmer script.
- **Zero Monospace Outside `<code>`:** Never use `ui-monospace`, `SFMono-Regular`, or `JetBrains Mono` for Order IDs, prices, SKU codes, measurements, nav links, or dates. Use the active serif family with lining tabular numerals:

```css
:root {
  --font-en: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --font-km: 'Koh Santepheap', 'Khmer OS Siemreap', 'Noto Serif Khmer', Georgia, serif;
  --font-display: var(--font-en);
  --font-body: var(--font-en);
}

html[lang='km'] {
  --font-display: var(--font-km);
  --font-body: var(--font-km);
  font-synthesis-style: none;
}

.tabular {
  font-variant-numeric: lining-nums tabular-nums;
}
```

> **Cormorant Garamond Numeral Note:** By default, Cormorant Garamond renders oldstyle (hanging) numerals. Applying `font-variant-numeric: lining-nums tabular-nums` forces baseline-aligned, fixed-width figures for prices (`$185`), Order IDs (`ML-2026-0148`), dates, phone numbers, and measurements (`88.0 cm`). Always tag pure numeric/code strings in `lang="km"` pages with `.tabular` and `lang="en"` fallback if needed so spacing stays razor-even.

### 3.2 Fluid Type Scale, Tracking & Line-Height

**Headlines stay `<= 2 lines` at ALL widths (1440px, 768px, 390px, 320px).**

| Token | Role | Fluid Size (`clamp()`) | Weight (EN / KM) | Line-Height (EN / KM) | Letter-Spacing (EN / KM) |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `--text-hero` | Hero Display H1 (2 lines max) | `clamp(2.85rem, 6.2vw, 6.0rem)` (`45.6 to 96px`) | `400` / `300` | `0.98` / `1.32` | `-0.03em` / `0` |
| `--text-section-lg` | Craftsmanship & Bespoke H2 | `clamp(2.25rem, 4vw, 3.85rem)` (`36 to 61.6px`) | `400` / `400` | `1.04` / `1.36` | `-0.025em` / `0` |
| `--text-section-md` | Rising Triptych H2 | `clamp(2.0rem, 3vw, 2.85rem)` (`32 to 45.6px`) | `400` / `400` | `1.08` / `1.38` | `-0.02em` / `0` |
| `--text-statement` | Contact Closing Sentence | `clamp(1.65rem, 3vw, 2.75rem)` (`26.4 to 44px`) | `400` / `400` | `1.12` / `1.45` | `-0.02em` / `0` |
| `--text-section-sm` | Occasion Strip Heading / Product H2 | `clamp(1.5rem, 2.1vw, 1.85rem)` (`24 to 29.6px`) | `500` / `400` | `1.18` / `1.45` | `-0.015em` / `0` |
| `--text-lead` | Section Lead Paragraph | `clamp(1.18rem, 1.6vw, 1.375rem)` (`19 to 22px`) | `400` / `400` | `1.48` / `1.68` | `-0.005em` / `0` |
| `--text-body` | Primary Editorial & UI Body | `clamp(1.0625rem, 1.15vw, 1.125rem)` (`17 to 18px`) | `400` / `400` | `1.58` / `1.70` | `0` / `0` |
| `--text-ui` | Nav, Buttons, Filter Links, Inputs | `1rem` (`16px` min on inputs!) | `500` / `400` | `1.35` / `1.55` | `0.01em` / `0` |
| `--text-meta` | Product Labels, Facts, Captions | `0.9375rem` (`15px`) | `500` / `400` | `1.45` / `1.62` | `0` / `0` |
| `--text-detail` | 2×2 Facts, Footer Legal Notice | `0.875rem` (`14px`) / legal `0.8125rem` (`13px`) | `500` / `400` | `1.45` / `1.60` | `0.01em` / `0` |

> **Khmer Script Safeguards (Critical):**
> 1. `html[lang="km"] * { letter-spacing: 0 !important; }`: negative tracking breaks Khmer stacked consonants (`ជើងអក្សរ`) and attached vowel signs (`ា ិ ី ុ ូ េ ែ ោះ`).
> 2. Body/UI line-height in Khmer stays strictly between **`1.55` and `1.75`** (`1.70` default for paragraphs, `1.55` for buttons/controls) so diacritics above and below the baseline never collide.
> 3. **Masked reveal clipping guard:** Inside `.line-mask { overflow: hidden; }`, add `padding-block: 0.08em; margin-block: -0.08em;` for EN and `padding-block: 0.18em; margin-block: -0.18em;` for KM so tall Khmer subscripts and vowel ascenders are never sliced cleanly off.
> 4. **Readable minimum:** No text smaller than `13px` anywhere on the site (legal line = `13px`, body = `17 to 18px`, `<input>` / `<select>` / `<textarea>` = `>= 16px` to block iOS auto-zoom).

---

## 4. Grid, Margins & Vertical Rhythm

```css
:root {
  /* ── Equal Outer Margins ── */
  --page-margin: clamp(20px, 4vw, 48px);
  --grid-columns: 12;
  --grid-gutter: clamp(12px, 1.4vw, 24px);
  --container-max: 1600px;

  /* ── Baseline Spacing Scale (4px unit) ── */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-18: 72px;
  --space-24: 96px;
  --space-30: 120px;
  --space-40: 160px;
  --space-48: 192px;

  /* ── Irregular Editorial Section Pacing (Desktop) ── */
  --gap-section-tight: clamp(72px, 9vw, 120px);
  --gap-section-open: clamp(96px, 12vw, 168px);
  --gap-section-vast: clamp(120px, 15vw, 220px);

  /* ── Header Height ── */
  --header-height: 76px;
  --header-height-mobile: 64px;

  /* ── Z-Index Layers ── */
  --z-footer: 0;
  --z-main: 1;
  --z-header: 40;
  --z-loupe: 60;
  --z-scrim: 80;
  --z-drawer: 90;
  --z-modal: 100;
}
```

**12-Column Editorial Container:**
```css
.editorial-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--grid-gutter);
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--page-margin);
}
```

- On **Tablet (`768px`)**, maintain a `8`-column or `12`-column compressed editorial grid with `32px` equal outer margins (`--page-margin` resolves to `30.72px` at `768px`).
- On **Mobile (`390px` & `320px`)**, use a `4`-column grid with `20px` equal outer margins: **preserving uneven widths** (`100%`, `72%` flush left, `62%` flush right, `78%` flush left) so mobile never flattens into a repetitive full-width feed.
- **Alignment Discipline:** Uneven never means random. Every photograph edge lands on a column track line, and vertical offsets come from a fixed token set (`55px`, `72px`, `120px`, `180px`, `220px`).
- **Paragraph Measure:** Cap all narrative copy at `max-width: 36ch` to `42ch` (`<= 48ch` for Khmer where characters are denser in visual width).

---

## 5. Interactive Controls & Surface Grammar

| Element | Ground / Ink | Border | Radius | States |
| :--- | :--- | :--- | :---: | :--- |
| **Primary Button** (`Add to Bag`, `Book Fitting`, `Track Order`) | `#1B3B36` / `#F7F3EE` | None | `0px` | Hover: `#122824` · Active: `scale(0.97)` 100ms · Focus: `2px solid #1B3B36` outline, `3px` offset |
| **Secondary Button** (`View Garment`, `Explore Craft`) | Transparent / `#1B3B36` | `1px solid #1B3B36` (only semantic button border) | `0px` | Hover: fill `#1B3B36`, text `#F7F3EE` · Active: `scale(0.97)` 100ms |
| **Inline Editorial Link** | Transparent / `#1B3B36` (or `#78591E` gold accent) | `1px` bottom underline (`text-underline-offset: 4px`) | `0px` | Hover: `#73561E` (`text-decoration-thickness: 1.5px`) |
| **Occasion Filter Link** | Default: transparent / `#4A5A56` · Active: `#1B3B36` + bottom rule · **Wedding Active**: `#5C1A1B` solid fill / `#F7F3EE` text | None | `0px` | Transitions `background-color` & `color` `200ms ease` |
| **KH \| EN Language Toggle** | Track `#EFE9E0` / active segment `#1B3B36` with `#F7F3EE` text (`#C5A059` optional active dot) | None | `9999px` (pill allowed strictly here) | Min tap height `36px` (hit target `44px` via vertical padding); `user-select: none` |
| **Form Inputs** (`Bust`, `Waist`, `Order ID`, `Phone`) | `#FAF7F3` or transparent | `1px solid #D6CEC2` bottom rule ONLY (`border: 0; border-bottom: 1px solid`) | `0px` | Focus: `border-bottom-color: #1B3B36` + `:focus-visible` `2px solid #1B3B36` (`offset: 2px`) |
| **Order Status Tag** | Tailoring: `#EFE9E0` / `#1B3B36` · Ready: `#F3E9E7` / `#5C1A1B` · Out for Delivery: `#1B3B36` / `#F7F3EE` | None | `2px` | `6px` circular dot (`9999px`) inside tag: `#78591E` / `#5C1A1B` / `#C5A059` |
| **Footer Links** | `#F7F3EE` (column head) / `#C8C0B4` (links) | None | `0px` | Hover: `#D4B475` underline · Focus: `2px solid #C5A059` outline, `3px` offset |

---

## 6. Strict Anti-Slop Rules (Hard Prohibitions)

Every PR, component, and page MUST satisfy every rule below without exception:

1. **NO eyebrow labels above headings.** Never place small uppercase kickers (`OUR COLLECTION`, `CRAFT HERITAGE`, `ABOUT US`, `BESPOKE PROCESS`) above `<h1>`, `<h2>`, or `<h3>`. The heading itself carries the statement.
2. **NO `01 / 02 / 03` index numbering.** Do not prefix process steps, hero slides, filter buttons, or sections with `01.`, `02.`, `(01)`, or Roman numerals. Carry order through prose run-ins (*"On the first visit"*, *"Along the loom"*, *"Before final hand-off"*).
3. **NO thin `1px` wireframe box borders** around cards, product frames, mosaic tiles, feature blocks, or testimonial wrappers. Borders are permitted **solely** on form inputs (prefer bottom-rule), data table rows, and the secondary outlined button. Separate everything else using open cream ground, tonal plane shifts (`#EFE9E0`), and crisp alignment.
4. **NO resting box shadows.** Zero `box-shadow` on cards, photos, header, tiles, or buttons at rest. Only two transient overlays may carry subtle depth shadows: the floating `180px` optical fabric zoom loupe and the open Shopping Bag Drawer.
5. **NO gradients.** Zero linear/radial/conic gradients for backgrounds, buttons, hero dividers, or text fills. Exception: optional subtle flat/scrim dark wash (`--color-photo-scrim`) strictly if text ever has to sit across an uncontrolled photograph area: hero, showcase, and triptych images stand un-scrimmed.
6. **NO hero pill badges or floating KPI chips.** Never overlay status pills, ratings, star counts, or rounded badges onto hero or showcase photographs.
7. **NO glassmorphic navigation bar.** Zero `backdrop-filter: blur(...)` anywhere on the header or sticky overlays. Use solid `#F7F3EE` transitioning smoothly on scroll to solid `#EFE9E0` with zero bottom hairline.
8. **NO rounded cards or soft blobs.** All photographs, mosaic tiles, drawers, modals, and primary/secondary buttons strictly use `border-radius: 0px`. Reserve `9999px` pill radius strictly for the binary `KH | EN` switcher, status indicator dot, and circular optical loupe option.
9. **NO monospace outside `<code>`.** Zero monospace fonts on prices, IDs, dates, nav, labels, or buttons.
10. **NO fake testimonials, press logos, star ratings, or fabricated business KPIs.** Demo orders, phone numbers, and showroom addresses are explicitly labeled as demo atelier data.
11. **NO headline wrapping past 2 lines** at `1440px`, `768px`, `390px`, or `320px`. Author explicit line breaks for `<h1>` / `<h2>` and verify Khmer translations stay `<= 2` lines too.
12. **NO pure `#C5A059` text/icons/focus rings on light cream grounds.** Use `#78591E` (or `#8A6826` exclusively on `#F7F3EE`/`#FAF7F3`) or `#1B3B36`.
