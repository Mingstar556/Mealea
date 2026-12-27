# PRODUCT.md: មាលា (MEALEA Atelier)

## Overview
MEALEA Atelier (`មាលា`) is a bilingual (Khmer `KH` and English `EN`) static demo storefront and digital atelier for modern Khmer silk, contemporary Av Pak, and occasion wear. Built as a mockup and demo site in React, TypeScript, Vite, Tailwind CSS, and GSAP.

## Target Audience
- High-end boutique owners and buyers sourcing contemporary Cambodian silk garments.
- Custom tailoring clients preparing for weddings, Pchum Ben, Khmer New Year, and ceremonial gatherings.
- Luxury slow-fashion shoppers seeking refined everyday linen and handwoven silk pieces ($60 to $300+).

## Core Value & Differentiators
- Quiet luxury editorial experience pairing museum-grade handwoven silk photography with direct atelier commerce.
- Authentic Khmer (`Koh Santepheap`) and English (`Cormorant Garamond`) typography matched to the official brand logo colors: Warm Cream (`#F7F3EE`), Deep Silk Emerald (`#1B3B36`), Muted Gold (`#C5A059`), with Royal Maroon (`#5C1A1B`) reserved for ceremonial textile accents.
- High-resolution fabric weave inspection (interactive macro loupe and pan-zoom) so buyers can verify weaving texture and embroidery detail online.
- Dual ordering modes per garment: Ready-to-Wear (`មានស្រាប់`, S/M/L) and Custom Tailoring (`កាត់តាមតម្រូវការ`, custom Bust/Waist/Hip/Length form or `កក់ពេលវាស់នៅហាង` in-store fitting calendar).
- VIP Customer Portal for live order status lookup by phone number or Order ID: `កំពុងកាត់ដេរ (Tailoring)` -> `រួចរាល់ (Ready)` -> `កំពុងដឹកជញ្ជូន (Out for Delivery)`.

## Scope & Demo Boundaries
- Static client-side application. No real payment processing, backend API, or SMS gateway.
- Sample catalog items, demo orders, fitting bookings, and local bag state persist in `localStorage` inside the browser only.
- Logo assets derive directly from `/logo/Gemini_Generated_Image_02967026386b5de4.png` (kept unmodified in `/logo/`).
- No invented testimonials, fake press quotes, fabricated review ratings, or artificial business statistics.

## Assumptions (from explicit brief, no interactive interview)
- Default language on first load: English (`EN`) with one-tap persistent switch to Khmer (`KH`): both languages carry complete, idiomatic translations with proper Khmer line heights.
- Currency: USD (`$60` to `$320`), matching the brief's `$60 to $300+` price range.
- Atelier location copy (marked clearly as demo data for client confirmation): Street 240, Daun Penh, Phnom Penh, Cambodia.
- Measurement units: centimeters (`cm`) default with instant inches (`in`) toggle.
- Primary repository target: `https://github.com/Mingstar556/Mealea.git` (`origin` on `main`).
