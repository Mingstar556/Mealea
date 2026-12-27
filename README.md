# មាលា (MEALEA Atelier)

Bilingual (Khmer `KH` and English `EN`) static demo storefront and digital atelier for modern Khmer silk, contemporary Av Pak, and occasion wear. Built with React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, and Lucide icons.

## Features
- **Editorial Split Hero**: Warm Cream (`#F7F3EE`), Deep Silk Emerald (`#1B3B36`), Royal Maroon (`#5C1A1B`), and Muted Gold (`#C5A059`) palette matching the official brand logo in `/logo/`.
- **Bilingual EN/KH Support**: Instant language toggle switching `Cormorant Garamond` and `Koh Santepheap` typography, `document.documentElement.lang`, dates, validation, and order summaries, persisted in `localStorage`.
- **Shop by Occasion**: Filterable showcase covering ពិធីមង្គលការ (Wedding), បុណ្យប្រពៃណី (Traditional Ceremonies), and ឈុតប្រចាំថ្ងៃ (Everyday Linen), priced `$68` to `$320`.
- **Craftsmanship Showcase**: Natural-dye silk showcase with a simplified Cambodia silk-corridor SVG map (Koh Dach / Phnom Penh and Takeo) and pinned GSAP ScrollTrigger rising triptych.
- **High-Resolution Fabric Zoom**: Dedicated product pages (`#/product/:slug`) with a `2.6x` circular/square desktop hover loupe, `1x` / `2.2x` / `3.5x` zoom controls, drag-pan, keyboard navigation, and dedicated `1400x1400` macro weave plates.
- **Two Ordering Modes**: Ready-to-Wear (`មានស្រាប់`, S/M/L with `cm`/`in` size guide) and Custom Tailoring (`កាត់តាមតម្រូវការ`, Bust/Waist/Hip/Length measurement form or `កក់ពេលវាស់នៅហាង` in-store fitting calendar with Mondays and past dates disabled).
- **VIP Customer Portal & Live Order Tracking**: Lookup by phone number or Order ID (`ML-2026-0104`, `ML-2026-0118`, `ML-2026-0129`, plus any orders or bookings placed during your session) tracking `កំពុងកាត់ដេរ (Tailoring)` -> `រួចរាល់ (Ready)` -> `កំពុងដឹកជញ្ជូន (Out for Delivery)`.
- **Mobile-Native Baseline**: `100svh` hero, `100dvh` drawers, safe-area insets, `16px+` inputs, hover-capability gating, `overscroll-behavior`, and `prefers-reduced-motion` fallbacks.

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Demo Scope & Attribution
- Static client-side demo: no payment gateway, backend API, or SMS service. All bag items, measurements, bookings, and demo orders persist locally in browser `localStorage`.
- Original logo kept untouched in `/logo/Gemini_Generated_Image_02967026386b5de4.png`; derived transparent assets live in `public/assets/`.
- Archival textile and silk-craft reference photography credits and open licenses (CC0, CC BY, CC BY-SA) are documented in `public/assets/images/CREDITS.md` and inside the footer Image Credits modal.
- Fonts (`@fontsource/cormorant-garamond` and `@fontsource/koh-santepheap`) are bundled locally for offline and GitHub Pages reliability.
- Vite uses `base: './'` for subpath deployment compatibility.

## Multi-Agent QA Sign-Off
Built and verified across 3 review rounds by Manager, Marketing, Design, Coding, and Reviewer subagents. See `docs/ACCEPTANCE_RUBRIC.md`, `docs/REVIEW_ROUND_1.md`, `docs/REVIEW_ROUND_2.md`, and `docs/REVIEW_ROUND_3.md` (`10/10 PASS`, `HIGH: 0`, `MEDIUM: 0`, `LOW: 0`).
