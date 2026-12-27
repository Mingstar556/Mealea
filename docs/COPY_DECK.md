# MEALEA Atelier (`មាលា`) Bilingual Copy Deck & SEO Specification

Version: `1.0`
Languages: English (`EN`, default on load) and editorial Khmer (`KH`, persistent switch)
Fonts: `Cormorant Garamond` (EN display/editorial), `Koh Santepheap` (KH display/editorial)
Currency: USD (`$68` to `$320`)
Measurement default: Centimeters (`cm`) with instant inches (`in`) switch
Scope note: Static client-side showcase. All sample stock, orders, measurements, bag items, and fitting bookings save to browser `localStorage`.

---

## 0. Voice & Copy Guardrails

- Write active sentences. Name the weaver, tailor, dye, cloth, or client as the actor.
- Ban adverbs throughout the deck. Exception: the three brief-specified stage headings (`First, select silk`, `Second, record fit`, `Finally, wear or ship`).
- Ban em dashes and en dashes in UI strings and editorial text. Use periods, commas, colons, slashes, or `to`.
- Ban filler phrases and AI clichés: `timeless`, `elevate`, `seamless`, `crafted with passion`, `crafted with love`, `unlock`, `tapestry`, `whisper`, `elegance`, `curated`, `effortless`, `exquisite`, `stunning`, `journey`, `discover`, `immerse`, `heritage-rich`.
- Publish zero invented testimonials, press logos, review counts, client totals, fake percentages, or fake founding years.
- Match Khmer register to dignified Phnom Penh editorial journalism: clear, respectful, direct, zero slang. Use standard Chuon Nath spellings for traditional textiles (`ល័ក្ត`, `ត្រំ`, `មក្លឿ`, `អាវប៉ាក់`, `សំពត់ហូល`, `ស្បៃ`).
- Keep Arabic numerals for prices (`$320`), Order IDs (`ML-2026-0104`), phone numbers (`012 345 678`), measurements (`86 cm`), dates, and clock hours (`09:00`).

---

## 1. Positioning Note & SEO / Open Graph Specification

### Positioning Note (3 Sentences)

**EN:**
1. MEALEA Atelier dresses boutique buyers, wedding guests, and slow-fashion clients across Cambodia and abroad in handwoven Koh Dach silk, Takeo Hol weft ikat, and flax linen.
2. Artisans couch metallic gold Av Pak lotus motifs by hand, stain raw yarns with lac, indigo, and ebony, and close interior joints with French seams.
3. Clients order small-batch Ready-to-Wear pieces in S, M, or L, submit custom measurements in centimeters or inches, or reserve private fittings on Street 240 in Phnom Penh.

**KH:**
1. រោងកាត់ មាលា កាត់ដេរឈុតសូត្រកោះដាច់ ហូលតាកែវ និងក្រណាត់លីណេន សម្រាប់ម្ចាស់ហាងប៊ូទិក ភ្ញៀវចូលរួមពិធីមង្គលការ និងអតិថិជននិយមសម្លៀកបំពាក់ត្បាញដៃ។
2. សិប្បករប៉ាក់អំបោះមាសក្បាច់ផ្កាឈូកលើអាវប៉ាក់ ជ្រលក់ពណ៌សរសៃសូត្រដោយល័ក្ត ត្រំ និងផ្លែមក្លឿ រួចដេរលាក់ថ្នេរបែបបារាំងនៅខាងក្នុង។
3. អតិថិជនអាចជ្រើសឈុតមានស្រាប់ទំហំ S, M ឬ L បញ្ជូនទំហំកាត់ដេរផ្ទាល់ ឬកក់ពេលវាស់ខ្លួននៅហាងលើផ្លូវ 240 ក្នុងរាជធានីភ្នំពេញ។

### SEO & Open Graph Tags

| Field | English (`EN`) | Khmer (`KH`) |
| --- | --- | --- |
| `<title>` | `MEALEA Atelier \| Khmer Silk, Av Pak & Bespoke Wear` (50 chars) | `មាលា \| សូត្រខ្មែរ អាវប៉ាក់ និងសម្លៀកបំពាក់កាត់ដេរ` |
| `<meta name="description">` | `Modern Khmer silk, couched Av Pak, Takeo Hol, and everyday linen ($68 to $320). Shop ready stock, submit custom measurements, or book a Phnom Penh fitting.` (155 chars) | `ឈុតសូត្រខ្មែរ អាវប៉ាក់ ហូលតាកែវ និងលីណេនប្រចាំថ្ងៃ ($68 ដល់ $320)។ ទិញឈុតមានស្រាប់ បញ្ជូនទំហំកាត់តាមតម្រូវការ ឬកក់ពេលវាស់នៅភ្នំពេញ។` |
| `og:title` | `MEALEA Atelier (មាលា): Handwoven Khmer Silk & Av Pak` | `មាលា (MEALEA Atelier): សូត្រខ្មែរត្បាញដៃ និងអាវប៉ាក់` |
| `og:description` | `Small-batch wedding wear, ceremonial ensembles, and raw silk-linen garments from Koh Dach and Takeo looms. Custom tailoring and VIP tracking demo.` | `សម្លៀកបំពាក់ពិធីមង្គលការ បុណ្យប្រពៃណី និងឈុតលីណេនសូត្រពីកីតម្បាញកោះដាច់ និងតាកែវ។ សេវាកាត់តាមតម្រូវការ និងតាមដានការកុម្ម៉ង់។` |
| `og:type` | `website` | `website` |
| `og:locale` | `en_US` (`og:locale:alternate`: `km_KH`) | `km_KH` (`og:locale:alternate`: `en_US`) |
| `og:image:alt` | `Ivory Koh Dach mulberry silk Av Pak jacket with metallic gold lotus embroidery on warm cream linen ground` | `អាវប៉ាក់សូត្រកោះដាច់ពណ៌ភ្លុក ដេរអំបោះមាសក្បាច់ផ្កាឈូក លើផ្ទៃក្រណាត់លីណេនពណ៌ក្រែម` |
| `twitter:card` | `summary_large_image` | `summary_large_image` |

---

## 2. Navigation Labels

Keep desktop top bar minimal and scannable at 1280px+ and mobile sheet clear at 390px.

| Key | EN Label | KH Label | Aria / Note |
| --- | --- | --- | --- |
| `nav.collections` | `Collections` | `សមុច្ច័យ` | Jumps to Occasions / Catalog |
| `nav.craft` | `Craft` | `សិប្បកម្ម` | Jumps to Craftsmanship Showcase |
| `nav.bespoke` | `Bespoke` | `កាត់ផ្ទាល់` | Short nav form; PDP tab uses `កាត់តាមតម្រូវការ` |
| `nav.vip` | `VIP Portal` | `ផតថល VIP` | Jumps to or opens Live Order Tracking |
| `nav.bag` | `Bag` (`Bag ({count})`) | `កញ្ចប់` (`កញ្ចប់ ({count})`) | Opens Shopping Bag drawer |
| `nav.book` | `Book Fitting` | `កក់ពេលវាស់` | Primary quiet top-right action or mobile sheet CTA |
| `nav.langToggle` | `KH` (shows target script) / `KH \| EN` | `EN` / `ខ្មែរ \| EN` | Aria EN: `Switch language to Khmer`. Aria KH: `ប្តូរភាសាទៅជាអង់គ្លេស` |
| `nav.menuOpen` | `Menu` | `ម៉ឺនុយ` | Mobile drawer trigger |
| `nav.menuClose` | `Close` | `បិទ` | Mobile drawer / modal close |
| `nav.skip` | `Skip to content` | `រំលងទៅមាតិកា` | Keyboard accessibility link |

---

## 3. Editorial Split Hero Copy

No eyebrow label sits above `h1`. The two-line headline satisfies both the 24 to 30 character ceiling and the `stepped-title-two-photos` 9-character line cap on mobile.

| Slot | EN | Char Count | KH |
| --- | --- | --- | --- |
| `hero.h1.line1` | `Silk, cut` | 9 chars | `សូត្រខ្មែរ` |
| `hero.h1.line2` | `by hand.` | 8 chars (18 total incl. break) | `កាត់ដោយដៃ` |
| `hero.support` | `Handwoven silk and couched Av Pak, tailored in Phnom Penh.` | 58 chars | `សូត្រត្បាញដៃ និងអាវប៉ាក់អំបោះមាស កាត់ដេរតាមទំហំនៅភ្នំពេញ។` |
| `hero.ctaPrimary` | `Explore collection` | 18 chars | `ទស្សនាសមុច្ច័យ` |
| `hero.ctaSecondary` | `Book fitting` | 12 chars | `កក់ពេលវាស់` |
| `hero.photo1.alt` | `Close frame of ivory Koh Dach mulberry silk embroidered with metallic gold Av Pak lotus buds` | - | `រូបថតជិតនៃសូត្រមនកោះដាច់ពណ៌ភ្លុក ប៉ាក់អំបោះមាសក្បាច់ផ្កាឈូក` |
| `hero.photo2.alt` | `Tailored Khmer silk ceremonial jacket draped beside warm cream walls and Takeo Hol cloth` | - | `អាវសូត្រខ្មែរកាត់ដេរផ្ទាល់ ដាក់ក្បែរក្រណាត់ហូលតាកែវលើជញ្ជាំងពណ៌ក្រែម` |
| `hero.caption` | `Champa Av Pak Jacket in ivory mulberry silk.` | 44 chars | `អាវប៉ាក់ផ្កាចំប៉ា សូត្រមនពណ៌ភ្លុក។` |

Alternative hero pair (reserved for client review; meets <= 24 chars total):
- EN: `Khmer silk` / `to order.` (10 + 9 chars)
- KH: `សូត្រខ្មែរ` / `កាត់តាមខ្លួន`

---

## 4. Shop by Occasion

Three primary occasions using the exact brief labels.

| Key | Slot | EN | KH |
| --- | --- | --- | --- |
| `occasions.heading` | Section Heading | `Shop by occasion` | `ជ្រើសតាមឱកាស` |
| `occasions.all` | Filter Reset | `All pieces` (`6 pieces`) | `គ្រប់ម៉ូដ` (`6 ម៉ូដ`) |
| `occasions.cardCta` | Card Link | `View garments` | `មើលម៉ូដ` |
| `occasion.wedding` | Exact Name | `Wedding` | `ពិធីមង្គលការ` |
| `occasion.wedding` | Supporting Line | `Structured Av Pak jackets and Takeo Hol silk sets dyed in lac and gold.` | `អាវប៉ាក់ និងឈុតសំពត់ហូលតាកែវ ជ្រលក់ល័ក្ត និងអំបោះមាស។` |
| `occasion.wedding` | Count Badge | `2 pieces` | `2 ម៉ូដ` |
| `occasion.ceremonies` | Exact Name | `Traditional Ceremonies` | `បុណ្យប្រពៃណី` |
| `occasion.ceremonies` | Context Label | `Pchum Ben & Khmer New Year` | `ភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរ` |
| `occasion.ceremonies` | Supporting Line | `Temple-ready raw silk blouses and indigo wrap layers for Pchum Ben and Khmer New Year.` | `អាវប៉ាក់សូត្រឆៅ និងអាវក្រៅជ្រលក់ត្រំ សមរម្យសម្រាប់ភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរ។` |
| `occasion.ceremonies` | Count Badge | `2 pieces` | `2 ម៉ូដ` |
| `occasion.everyday` | Exact Name | `Everyday Linen & Raw Silk` | `ឈុតប្រចាំថ្ងៃ` |
| `occasion.everyday` | Supporting Line | `Breathable flax linen and slubbed raw silk cut for humid Phnom Penh afternoons.` | `ក្រណាត់លីណេនលាយសូត្រឆៅ ស្រាលត្រជាក់សម្រាប់អាកាសធាតុភ្នំពេញ។` |
| `occasion.everyday` | Count Badge | `2 pieces` | `2 ម៉ូដ` |

---

## 5. Product Catalog Copy (6 Garments, $68 to $320)

Two garments per occasion. Stock counts denote small-batch demo inventory (`S`, `M`, `L`). Tailoring hours reflect realistic atelier labor for each piece.

### 5.1 `champa-av-pak-jacket` ($320, Wedding)

| Field | EN | KH |
| --- | --- | --- |
| Slug | `champa-av-pak-jacket` | `champa-av-pak-jacket` |
| Name | `Champa Av Pak Jacket` | `អាវប៉ាក់ផ្កាចំប៉ា` |
| Occasion | `Wedding` | `ពិធីមង្គលការ` |
| Price (USD) | `$320` | `$320` |
| Colorway | `Ivory / Royal Maroon Lining` | `ពណ៌ភ្លុក / ទ្រនាប់ក្រហមឈាមជ្រូក` |
| Short Editorial Line | `Standing-collar mulberry silk jacket lined in royal maroon with couched gold lotus buds.` | `អាវប៉ាក់សូត្រមនកត្រង់ ទ្រនាប់ក្រហមឈាមជ្រូក ប៉ាក់អំបោះមាសក្បាច់ផ្កាឈូក។` |
| Full Fabric Provenance | `Weavers on Koh Dach shuttle this ivory mulberry silk on wooden frame looms. Embroidery artisans couch metallic gold thread by hand over silk organdy pads, charting Champa petals and lotus buds across collar, cuffs, and center placket. Our tailors attach royal maroon habotai lining, cover brass buttons in silk cord, and close every internal seam with French binding.` | `សិប្បករនៅកោះដាច់ត្បាញសូត្រមនពណ៌ភ្លុកនេះលើកីឈើ។ ជាងប៉ាក់ដេរភ្ជាប់អំបោះមាសដោយដៃ លើផ្ទៃសូត្រស្តើង ចេញជាក្បាច់ផ្កាចំប៉ា និងផ្កាឈូក លើកអាវ ចុងដៃ និងស្នូលកណ្តាល។ ជាងកាត់ដេរដាក់ទ្រនាប់សូត្រពណ៌ក្រហមឈាមជ្រូក ខ្ចប់ឡេវដោយខ្សែសូត្រ និងដេរលាក់ថ្នេរបែបបារាំងនៅខាងក្នុង។` |
| Care Instructions | `Spot clean sweat areas with cool water. Request silk specialist dry cleaning. Store flat inside unbleached muslin out of direct sun and mothballs. Steam from the reverse side using a thin cotton press cloth.` | `ជូតសម្អាតស្នាមញើសថ្មមៗដោយទឹកត្រជាក់។ ផ្ញើបោកស្ងួតជាមួយហាងជំនាញសូត្រ។ រក្សាទុកដាក់រាបក្នុងថង់ក្រណាត់កប្បាសមិនលាបពណ៌ ឱ្យឆ្ងាយពីពន្លឺថ្ងៃ។ អ៊ុតចំហាយទឹកពីខាងក្នុងដោយដាក់ក្រណាត់កប្បាសស្តើងទ្រាប់។` |
| Ready-to-Wear Stock (Demo) | `S: 2, M: 3, L: 1` | `S: 2, M: 3, L: 1` |
| Custom Lead Time | `21 days` | `21 ថ្ងៃ` |
| Tailoring Hours | `42 hours` | `42 ម៉ោង` |
| Macro Swatch Caption | `Couched metallic gold thread over textured Koh Dach mulberry weft; visible hand stitches anchor each lotus curve.` | `អំបោះមាសប៉ាក់លើសរសៃទទឹងសូត្រមនកោះដាច់ ឃើញស្នាមម្ជុលដេរដៃភ្ជាប់រាងក្បាច់ផ្កាឈូក។` |

### 5.2 `takeo-hol-sampot-set` ($245, Wedding)

| Field | EN | KH |
| --- | --- | --- |
| Slug | `takeo-hol-sampot-set` | `takeo-hol-sampot-set` |
| Name | `Takeo Sampot Hol & Sbai` | `សំពត់ហូលតាកែវ និងស្បៃ` |
| Occasion | `Wedding` | `ពិធីមង្គលការ` |
| Price (USD) | `$245` | `$245` |
| Colorway | `Royal Maroon / Muted Gold` | `ក្រហមឈាមជ្រូក / មាសចាស់` |
| Short Editorial Line | `Two-piece ceremonial wrap pairing Takeo weft-ikat silk with a rolled-hem Koh Dach sbai.` | `ឈុតសំពត់ហូលតាកែវចងគោម និងស្បៃសូត្រកោះដាច់ ដេរគែមរមូរដៃ។` |
| Full Fabric Provenance | `Takeo weaving families tie-resist silk weft bundles before dipping yarns into natural lac resin and ebony berry vats, yielding deep maroon and muted gold geometry across the Sampot Hol. A matching emerald-edged Koh Dach silk sbai drapes across the left shoulder with hand-rolled hems and hidden weighted corners.` | `គ្រួសារត្បាញនៅខេត្តតាកែវចងគោមអំបោះទទឹងសូត្រ មុនជ្រលក់ក្នុងទឹកល័ក្ត និងផ្លែមក្លឿ បង្កើតជាពណ៌ក្រហមឈាមជ្រូក និងក្បាច់មាសចាស់លើសំពត់ហូល។ ស្បៃសូត្រកោះដាច់គែមបៃតងត្បូងមរកត សម្រាប់ពាក់លើស្មាឆ្វេង ដេរគែមរមូរដោយដៃ និងដាក់ទម្ងន់តូចនៅជ្រុង។` |
| Care Instructions | `Air the set in shade after each ceremony. Dry clean with petroleum solvent silk care. Fold along alternate creases each month so ikat weft threads keep tension. Avoid perfume spray on dyed maroon silk.` | `ហាលបន្ថយសំណើមនៅម្លប់ក្រោយពិធីនីមួយៗ។ បោកស្ងួតតាមក្បួនថែទាំសូត្រ។ បត់ផ្លាស់ប្តូរស្នាមផ្នត់រៀងរាល់ខែ ដើម្បីកុំឱ្យដាច់សរសៃហូល។ ជៀសវាងបាញ់ទឹកអប់ចំសាច់សូត្រពណ៌ក្រហម។` |
| Ready-to-Wear Stock (Demo) | `S: 1, M: 2, L: 2` | `S: 1, M: 2, L: 2` |
| Custom Lead Time | `18 days` | `18 ថ្ងៃ` |
| Tailoring Hours | `28 hours` | `28 ម៉ោង` |
| Macro Swatch Caption | `Feather-edged Takeo Hol weft ikat showing slight dye bleed where tied silk skeins meet lac and ebony baths.` | `សាច់ហូលតាកែវចងគោម បង្ហាញស្នាមពណ៌ល័ក្ត និងផ្លែមក្លឿជ្រាបចូលគ្នាតាមដំណើរត្បាញ។` |

### 5.3 `romduol-av-pak-blouse` ($195, Traditional Ceremonies)

| Field | EN | KH |
| --- | --- | --- |
| Slug | `romduol-av-pak-blouse` | `romduol-av-pak-blouse` |
| Name | `Romduol Av Pak Blouse` | `អាវប៉ាក់ផ្ការំដួល` |
| Occasion | `Traditional Ceremonies` | `បុណ្យប្រពៃណី` |
| Price (USD) | `$195` | `$195` |
| Colorway | `Warm Cream / Tonal Gold` | `ពណ៌ក្រែមភ្លុក / មាសស្រាល` |
| Short Editorial Line | `Modest raw-silk temple blouse trimmed with tonal Romduol embroidery at collar and sleeve.` | `អាវសូត្រឆៅសមរម្យសម្រាប់ចូលវត្ត ប៉ាក់ក្បាច់ផ្ការំដួលពណ៌មាសស្រាលនៅក និងចុងដៃ។` |
| Full Fabric Provenance | `Koh Dach weavers loom unbleached raw mulberry silk with a crisp matte face suited to Pchum Ben and Khmer New Year mornings. Artisans work tonal three-petal Romduol motifs along the high boat neck and bracelet-length cuffs. Tailors conceal mother-of-pearl buttons beneath a narrow placket and bind interior seams in matching silk.` | `ត្បាញនៅកោះដាច់ពីសូត្រមនឆៅមិនទាន់លាបពណ៌ មានផ្ទៃស្រាលមិនភ្លឺខ្លាំង សមរម្យសម្រាប់ពិធីភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរពេលព្រឹក។ ជាងប៉ាក់ដេរក្បាច់ផ្ការំដួលបីស្រទាប់ពណ៌មាសស្រាលតាមកអាវ និងចុងដៃ។ ជាងកាត់ដេរលាក់ឡេវខ្យងក្រោមផ្នត់កណ្តាល និងដេរលាក់ថ្នេរខាងក្នុងដោយសូត្រ។` |
| Care Instructions | `Dry clean after heavy wear, or hand wash cool in pH-neutral silk soap without wringing. Press flat inside a towel and hang on a padded hanger in shade. Iron reverse on low silk heat.` | `បោកស្ងួតក្រោយស្លៀកច្រើនដង ឬបោកដៃក្នុងទឹកត្រជាក់ជាមួយសាប៊ូសូត្រដោយកុំពួត។ សង្កត់ចេញទឹកលើកន្សែង រួចព្យួរលើទំពក់ទន់នៅម្លប់។ អ៊ុតខាងក្នុងដោយកម្តៅសូត្រទាប។` |
| Ready-to-Wear Stock (Demo) | `S: 3, M: 4, L: 2` | `S: 3, M: 4, L: 2` |
| Custom Lead Time | `14 days` | `14 ថ្ងៃ` |
| Tailoring Hours | `24 hours` | `24 ម៉ោង` |
| Macro Swatch Caption | `Slubbed ivory raw silk paired with matte tonal gold Romduol stitch lines at 1:1 macro magnification.` | `សរសៃសូត្រឆៅពណ៌ភ្លុក ផ្គូផ្គងនឹងថ្នេរប៉ាក់ផ្ការំដួលពណ៌មាសស្រាល ក្នុងកម្រិតពង្រីកជិត។` |

### 5.4 `prek-leap-silk-wrap-jacket` ($168, Traditional Ceremonies)

| Field | EN | KH |
| --- | --- | --- |
| Slug | `prek-leap-silk-wrap-jacket` | `prek-leap-silk-wrap-jacket` |
| Name | `Prek Leap Silk Wrap Jacket` | `អាវក្រៅសូត្ររុំព្រែកលៀប` |
| Occasion | `Traditional Ceremonies` | `បុណ្យប្រពៃណី` |
| Price (USD) | `$168` | `$168` |
| Colorway | `Deep Silk Emerald / Indigo` | `បៃតងត្បូងមរកត / ត្រំចាស់` |
| Short Editorial Line | `Indigo-and-emerald silk twill wrap jacket cut with gusset sleeves and internal waist tie.` | `អាវក្រៅសូត្ររុំពណ៌បៃតងលាយត្រំ ដេរដៃទូលាយ និងខ្សែចងចង្កេះខាងក្នុង។` |
| Full Fabric Provenance | `Weavers along the Prek Leap and Koh Dach Mekong stretch dip mulberry yarn through fermented indigo leaf vats, building dark emerald-blue twill. The unlined wrap closes with an interior cotton cord and outer horn toggle. Cut with generous armhole gussets, the jacket layers over ceremonial Sampot Hol or wide linen trousers.` | `សិប្បករតាមដងទន្លេមេគង្គតំបន់ព្រែកលៀប និងកោះដាច់ ជ្រលក់សរសៃសូត្រក្នុងទឹកស្លឹកត្រំ ត្បាញចេញជាក្រណាត់សូត្រពណ៌បៃតងលាយខៀវចាស់។ អាវក្រៅគ្មានទ្រនាប់នេះ ចងដោយខ្សែអំបោះខាងក្នុង និងឡេវស្នែងខាងក្រៅ។ កាត់ដៃទូលាយ ងាយស្រួលពាក់ពីលើសំពត់ហូល ឬខោលីណេនជើងធំ។` |
| Care Instructions | `Wash indigo pieces separate from light clothes during the first two cleanings. Cold gentle hand wash or silk dry clean. Dry flat out of sunlight to preserve natural indigo leaf dye.` | `បោកអាវពណ៌ត្រំដោយឡែកពីខោអាវពណ៌ស្រាលនៅពីរលើកដំបូង។ បោកដៃថ្នមៗក្នុងទឹកត្រជាក់ ឬបោកស្ងួត។ ហាលដាក់រាបនៅម្លប់ ដើម្បីរក្សាពណ៌ស្លឹកត្រំធម្មជាតិ។` |
| Ready-to-Wear Stock (Demo) | `S: 2, M: 3, L: 2` | `S: 2, M: 3, L: 2` |
| Custom Lead Time | `12 days` | `12 ថ្ងៃ` |
| Tailoring Hours | `16 hours` | `16 ម៉ោង` |
| Macro Swatch Caption | `Diagonal mulberry twill warp crossed with deep indigo-dipped weft yarns catching low studio light.` | `សរសៃបណ្តោយសូត្រមនឆ្លាស់នឹងសរសៃទទឹងជ្រលក់ត្រំចាស់ ដេញពន្លឺលើផ្ទៃក្រណាត់។` |

### 5.5 `mandarin-silk-linen-tunic` ($96, Everyday Linen & Raw Silk)

| Field | EN | KH |
| --- | --- | --- |
| Slug | `mandarin-silk-linen-tunic` | `mandarin-silk-linen-tunic` |
| Name | `Mandarin Silk-Linen Tunic` | `អាវកចិនសូត្រលាយលីណេន` |
| Occasion | `Everyday Linen & Raw Silk` | `ឈុតប្រចាំថ្ងៃ` |
| Price (USD) | `$96` | `$96` |
| Colorway | `Unbleached Oat` | `ពណ៌ស្រូវសាលីធម្មជាតិ` |
| Short Editorial Line | `Straight-cut Mandarin tunic blending breathable flax linen warp with raw Khmer silk weft.` | `អាវកចិនរាងត្រង់ លាយក្រណាត់លីណេនជាមួយសូត្រខ្មែរឆៅ មានរន្ធចំហៀងវែង។` |
| Full Fabric Provenance | `For humid tropical heat, weavers pair unbleached flax linen warp with slubbed Cambodian raw silk weft for airflow and dry drape. The silhouette carries a crisp Mandarin collar, deep side vents for movement, one welted breast pocket, and clean French seams across shoulders and sides.` | `ផលិតសម្រាប់អាកាសធាតុក្តៅសើម សាច់ក្រណាត់នេះផ្គុំសរសៃបណ្តោយលីណេនមិនលាបពណ៌ ជាមួយសរសៃទទឹងសូត្រឆៅខ្មែរ។ ម៉ូដកចិនមានរន្ធចំហៀងងាយស្រួលដើរ ហោប៉ៅទ្រូងមួយ និងដេរលាក់ថ្នេរបែបបារាំងនៅស្មា និងចំហៀង។` |
| Care Instructions | `Hand wash cold or machine wash on delicate inside a mesh bag with mild soap. Reshape while damp and line dry in shade. Warm steam relaxes flax creases while keeping natural weave texture.` | `បោកដៃទឹកត្រជាក់ ឬដាក់ថង់បោកម៉ាស៊ីនកម្មវិធីថ្នម ជាមួយសាប៊ូស្រាល។ តម្រង់រាងពេលនៅសើម និងហាលនៅម្លប់។ អ៊ុតចំហាយទឹកក្តៅល្មមដើម្បីបំបាត់ផ្នត់លីណេន ដោយរក្សាសភាពក្រណាត់ធម្មជាតិ។` |
| Ready-to-Wear Stock (Demo) | `S: 4, M: 5, L: 3` | `S: 4, M: 5, L: 3` |
| Custom Lead Time | `8 days` | `8 ថ្ងៃ` |
| Tailoring Hours | `9 hours` | `9 ម៉ោង` |
| Macro Swatch Caption | `Open-plain flax warp intersecting irregular raw silk slubs across unbleached oat cloth.` | `សរសៃលីណេនកាត់ខ្វែងនឹងសរសៃសូត្រឆៅមិនស្មើគ្នា លើផ្ទៃក្រណាត់ពណ៌ស្រូវសាលី។` |

### 5.6 `tonle-linen-silk-top` ($68, Everyday Linen & Raw Silk)

| Field | EN | KH |
| --- | --- | --- |
| Slug | `tonle-linen-silk-top` | `tonle-linen-silk-top` |
| Name | `Tonle Silk-Linen Wrap Top` | `អាវរុំលីណេនលាយសូត្រ` |
| Occasion | `Everyday Linen & Raw Silk` | `ឈុតប្រចាំថ្ងៃ` |
| Price (USD) | `$68` | `$68` |
| Colorway | `Ebony Charcoal / Oat` | `ខ្មៅផ្លែមក្លឿ / ពណ៌ស្រូវសាលី` |
| Short Editorial Line | `Sleeveless ebony-dyed linen-silk wrap top with wide inner facing and squared side ties.` | `អាវរុំឥតដៃលីណេនលាយសូត្រ ជ្រលក់ពណ៌ខ្មៅផ្លែមក្លឿ មានខ្សែចងចំហៀងរាងជ្រុង។` |
| Full Fabric Provenance | `Artisans dye this lightweight raw silk and flax weave matte charcoal in crushed ebony berry (មក្លឿ) baths for warm studio days and boutique layering. Self-fabric squared ties adjust across the waist. Tailors finish wide neckline facings and mitered hem corners with tight topstitching and French seams.` | `ជ្រលក់ពណ៌ខ្មៅស្រអាប់ដោយផ្លែមក្លឿ លើក្រណាត់លីណេនលាយសូត្រឆៅស្រាល អាវឥតដៃនេះសមរម្យសម្រាប់ថ្ងៃក្តៅ និងពាក់គូជាមួយអាវក្រៅ។ ខ្សែចងរាងជ្រុងអាចសារ៉េតាមចង្កេះបាន។ ជាងកាត់ដេរបញ្ចប់គែមក និងជាយអាវជ្រុងដោយថ្នេរផ្អឹប និងថ្នេរពីរជាន់បែបបារាំង។` |
| Care Instructions | `Cold hand wash inside out using gentle neutral detergent. Do not soak ebony-dyed fabric. Dry flat in shade and press on warm reverse setting.` | `បោកដៃទឹកត្រជាក់ត្រឡប់ខាងក្នុង ជាមួយសាប៊ូស្រាល។ កុំត្រាំក្រណាត់ជ្រលក់ផ្លែមក្លឿយូរ។ ហាលដាក់រាបនៅម្លប់ និងអ៊ុតពីខាងក្នុងដោយកម្តៅល្មម។` |
| Ready-to-Wear Stock (Demo) | `S: 4, M: 4, L: 3` | `S: 4, M: 4, L: 3` |
| Custom Lead Time | `7 days` | `7 ថ្ងៃ` |
| Tailoring Hours | `6 hours` | `6 ម៉ោង` |
| Macro Swatch Caption | `Matte ebony-berry charcoal pooling around raw silk knots inside a breathable linen plain weave.` | `ពណ៌ខ្មៅផ្លែមក្លឿជ្រាបតាមគន្លាក់សរសៃសូត្រឆៅ លើក្រណាត់លីណេនស្រាលមានខ្យល់ចេញចូល។` |

---

## 6. Craftsmanship Showcase (Mosaic Section)

- Heading limit: 4 words max (`Loom, dye, needle` = 3 words).
- Overlay note limit: exact 35-word count (verified below).
- Zero fake percentages. Zero fake founded years.

| Slot | EN | KH |
| --- | --- | --- |
| `craft.heading` | `Loom, dye, needle` | `កីតម្បាញ ពណ៌ និងម្ជុល` |
| `craft.lead` (3 lines) | `Koh Dach and Takeo weavers shuttle each yard on wooden frame looms. Natural lac, indigo, and ebony stain the raw skeins. Our Phnom Penh tailors finish every seam by hand.` | `សិប្បករនៅកោះដាច់ និងតាកែវ ត្បាញសូត្រមួយម៉ែត្រម្តងៗលើកីឈើ។ ជ័រល័ក្ត ត្រំ និងផ្លែមក្លឿ ជ្រលក់សរសៃសូត្រឱ្យបានពណ៌ធម្មជាតិ។ ជាងកាត់ដេរនៅភ្នំពេញ បញ្ចប់គ្រប់ថ្នេរដោយដៃ។` |
| `craft.overlayNote` (35 words) | `Av Pak artisans couch metallic gold thread over mulberry silk, fixing lotus buds stitch by stitch. Inside each jacket, tailors encase raw edges in French seams and wrap every finished garment inside unbleached muslin cloth.` | `ជាងប៉ាក់ដេរភ្ជាប់អំបោះមាសលើសូត្រមន ចេញជាក្បាច់ផ្កាឈូកមួយម្ជុលម្តងៗ។ នៅខាងក្នុងអាវ ជាងកាត់ដេរលាក់គែមក្រណាត់ដោយថ្នេរបែបបារាំង រួចរុំឈុតដែលរួចរាល់ក្នុងក្រណាត់កប្បាសមិនលាបពណ៌។` |
| `craft.fact1.label` | `Loom Region` | `តំបន់តម្បាញ` |
| `craft.fact1.value` | `Koh Dach and Takeo Province, Cambodia` | `កោះដាច់ និងខេត្តតាកែវ ប្រទេសកម្ពុជា` |
| `craft.fact2.label` | `Fiber` | `សរសៃវត្ថុធាតុដើម` |
| `craft.fact2.value` | `Mulberry silk, raw silk, and flax linen` | `សូត្រមន សូត្រឆៅ និងក្រណាត់លីណេន` |
| `craft.fact3.label` | `Natural Dyes` | `ល័ក្តពណ៌ធម្មជាតិ` |
| `craft.fact3.value` | `Lac resin, indigo leaf, and ebony berry` | `ជ័រល័ក្ត ស្លឹកត្រំ និងផ្លែមក្លឿ` |
| `craft.fact4.label` | `Tailoring Hours` | `ម៉ោងកាត់ដេរ` |
| `craft.fact4.value` | `6 to 42 hours per garment, varying by embroidery` | `6 ដល់ 42 ម៉ោងក្នុងមួយឈុត តាមកម្រិតក្បាច់ប៉ាក់` |

---

## 7. Rising Triptych Copy

2-line max heading paired with 1 crisp supporting sentence.

| Slot | EN | KH |
| --- | --- | --- |
| `triptych.heading.line1` | `Silk shaped for` | `សូត្រមួយផ្ទាំង` |
| `triptych.heading.line2` | `three occasions.` | `សម្រាប់បីឱកាស` |
| `triptych.support` | `From morning temple visits and wedding courtyards to humid afternoons in Phnom Penh, each weave fits the room.` | `ពីការចូលវត្តពេលព្រឹក និងពិធីមង្គលការ ដល់ថ្ងៃក្តៅនៅភ្នំពេញ រាល់សាច់សូត្រស័ក្តិសមនឹងទីកន្លែង។` |
| `triptych.panel1.caption` | `Wedding Av Pak & Hol` | `អាវប៉ាក់ និងហូលមង្គលការ` |
| `triptych.panel2.caption` | `Pchum Ben & New Year` | `ភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរ` |
| `triptych.panel3.caption` | `Daily Flax & Raw Silk` | `លីណេន និងសូត្រប្រចាំថ្ងៃ` |

---

## 8. How Bespoke Works (3 Diagonal Stages)

Brief-mandated stage titles (`First, select silk`, `Second, record fit`, `Finally, wear or ship`) preserved verbatim.

| Stage | EN Title | EN Body | KH Title | KH Body |
| --- | --- | --- | --- | --- |
| `01` | `First, select silk` | `Inspect macro weave photos and pick Koh Dach mulberry, Takeo Hol ikat, or raw silk-linen.` | `ទីមួយ ជ្រើសរើសសាច់សូត្រ` | `ពិនិត្យរូបភាពសាច់ក្រណាត់កម្រិតច្បាស់ រួចជ្រើសសូត្រកោះដាច់ ហូលតាកែវ ឬសូត្រលាយលីណេន។` |
| `02` | `Second, record fit` | `Enter bust, waist, hip, and length in cm or inches, or reserve an in-store fitting on Street 240.` | `ទីពីរ កត់ត្រាទំហំខ្លួន` | `បញ្ចូលទំហំដើមទ្រូង ចង្កេះ ត្រគាក និងប្រវែង ជាសង់ទីម៉ែត្រ ឬអ៊ីញ ឬកក់ពេលវាស់នៅហាងលើផ្លូវ 240។` |
| `03` | `Finally, wear or ship` | `Track sewing stages in the VIP Portal, try the garment in Phnom Penh, or request courier dispatch.` | `ចុងក្រោយ ទទួលឈុត ឬដឹកជញ្ជូន` | `តាមដានដំណើរការកាត់ដេរក្នុងផតថល VIP មកល្បងនៅភ្នំពេញ ឬជ្រើសសេវាដឹកជញ្ជូន។` |

---

## 9. Product Detail Page (PDP) Copy

### 9.1 High-Res Fabric Zoom UI Labels & Hints

| Key | EN | KH |
| --- | --- | --- |
| `zoom.openBtn` | `Inspect weave` | `ពិនិត្យសាច់ក្រណាត់` |
| `zoom.closeBtn` | `Close zoom` | `បិទផ្ទាំងពង្រីក` |
| `zoom.badge` | `Macro Loupe` | `កញ្ចក់ពង្រីក` |
| `zoom.zoomIn` | `Zoom in` | `ពង្រីក` |
| `zoom.zoomOut` | `Zoom out` | `បង្រួម` |
| `zoom.reset` | `Reset 1x` | `ត្រឡប់ 1x` |
| `zoom.hintDesktop` | `Hover or drag to inspect threads and embroidery. Press Esc to close.` | `ដាក់ទស្សន៍ទ្រនិច ឬទាញដើម្បីពិនិត្យសរសៃអំបោះ និងក្បាច់ប៉ាក់។ ចុច Esc ដើម្បីបិទ។` |
| `zoom.hintTouch` | `Pinch or drag across the cloth to examine stitch detail.` | `ប្រើម្រាមដៃពង្រីក ឬអូសលើក្រណាត់ដើម្បីពិនិត្យថ្នេរ។` |
| `zoom.swatchLabel` | `Fabric macro note` | `កំណត់សម្គាល់សាច់ក្រណាត់` |
| `zoom.provenanceTitle` | `Fabric provenance` | `ប្រភពសាច់ក្រណាត់` |
| `zoom.careTitle` | `Care instructions` | `ការថែទាំ` |
| `zoom.leadTimeLabel` | `Custom lead time` | `រយៈពេលកាត់ដេរ` |
| `zoom.hoursLabel` | `Atelier labor` | `ម៉ោងការងារ` |

### 9.2 Ready-to-Wear Tab (`មានស្រាប់`) & Size Guide

| Key | EN | KH |
| --- | --- | --- |
| `pdp.tab.rtw` | `Ready-to-Wear` | `មានស្រាប់` |
| `pdp.rtw.selectSize` | `Select size` | `ជ្រើសទំហំ` |
| `pdp.rtw.inStock` | `{count} left in atelier batch` | `នៅសល់ {count} ឈុត` |
| `pdp.rtw.lowStock` | `Low batch: {count} remaining` | `សល់តិច: {count} ឈុត` |
| `pdp.rtw.outOfStock` | `Sold out. Switch to Custom Tailoring.` | `អស់ស្តុក។ សូមជ្រើសរើសការកាត់តាមតម្រូវការ។` |
| `pdp.rtw.addCta` | `Add to bag` | `បញ្ចូលទៅកញ្ចប់` |
| `pdp.rtw.addedConfirm` | `Added to your bag.` | `បានបញ្ចូលទៅកញ្ចប់។` |
| `pdp.sizeGuide.title` | `Size guide` | `តារាងទំហំ` |
| `pdp.sizeGuide.unitCm` | `cm` | `សង់ទីម៉ែត្រ (cm)` |
| `pdp.sizeGuide.unitIn` | `in` | `អ៊ីញ (in)` |
| `pdp.sizeGuide.colSize` | `Size` | `ទំហំ` |
| `pdp.sizeGuide.colBust` | `Bust` | `ទំហំដើមទ្រូង` |
| `pdp.sizeGuide.colWaist` | `Waist` | `ចង្កេះ` |
| `pdp.sizeGuide.colHip` | `Hip` | `ត្រគាក` |
| `pdp.sizeGuide.colLength` | `Length` | `ប្រវែង` |
| `pdp.sizeGuide.note` | `Measurements reflect finished garment fit in cm unless toggled to inches.` | `តួលេខបង្ហាញពីទំហំអាវរួចរាល់ជាសង់ទីម៉ែត្រ លើកលែងប្តូរទៅជាអ៊ីញ។` |

Reference table values (garment fit guide, demo atelier block):

| Size | Bust (`cm` / `in`) | Waist (`cm` / `in`) | Hip (`cm` / `in`) | Length (`cm` / `in`) |
| --- | --- | --- | --- | --- |
| `S` | `84` / `33.1` | `66` / `26.0` | `90` / `35.4` | `58` / `22.8` |
| `M` | `90` / `35.4` | `72` / `28.3` | `96` / `37.8` | `60` / `23.6` |
| `L` | `96` / `37.8` | `78` / `30.7` | `102` / `40.2` | `62` / `24.4` |

### 9.3 Custom Tailoring Tab (`កាត់តាមតម្រូវការ`) & Measurement Form

| Key | EN | KH |
| --- | --- | --- |
| `pdp.tab.custom` | `Custom Tailoring` | `កាត់តាមតម្រូវការ` |
| `pdp.custom.leadNote` | `Tailors cut to your specs in {days} days from order confirmation.` | `ជាងកាត់ដេរតាមទំហំរបស់អ្នកក្នុងរយៈពេល {days} ថ្ងៃ ក្រោយបញ្ជាក់ការកុម្ម៉ង់។` |
| `pdp.custom.unitToggle` | `Measurement unit` | `ខ្នាតរង្វាស់` |
| `pdp.custom.bust` | `Bust` | `ទំហំដើមទ្រូង` |
| `pdp.custom.waist` | `Waist` | `ចង្កេះ` |
| `pdp.custom.hip` | `Hip` | `ត្រគាក` |
| `pdp.custom.length` | `Length` | `ប្រវែង` |
| `pdp.custom.notes` | `Fit notes (optional)` | `កំណត់សម្គាល់បន្ថែម (មិនបង្ខំ)` |
| `pdp.custom.notesPlaceholder` | `Example: leave extra shoulder ease for temple layering` | `ឧទាហរណ៍: ទុកស្មាធំបន្តិចសម្រាប់ពាក់ចូលវត្ត` |
| `pdp.custom.bustPlaceholder` | `e.g. 88 cm` | `ឧ. 88 cm` |
| `pdp.custom.waistPlaceholder` | `e.g. 70 cm` | `ឧ. 70 cm` |
| `pdp.custom.hipPlaceholder` | `e.g. 94 cm` | `ឧ. 94 cm` |
| `pdp.custom.lengthPlaceholder` | `e.g. 60 cm` | `ឧ. 60 cm` |
| `pdp.custom.submit` | `Add custom order to bag` | `បញ្ចូលការកាត់តាមតម្រូវការទៅកញ្ចប់` |
| `pdp.custom.fittingShortcut` | `Unsure about measuring? Book an in-store fitting.` | `មិនប្រាកដពីរបៀបវាស់? កក់ពេលវាស់នៅហាង។` |

#### Measurement Validation Errors (Problem + Recovery)

| Case | EN Error String | KH Error String |
| --- | --- | --- |
| Missing required field | `Enter a {field} measurement before adding this custom order.` | `សូមបញ្ចូលតួលេខ{field} មុនបញ្ចូលការកាត់តាមតម្រូវការទៅកញ្ចប់។` |
| Non-numeric input | `Enter digits for {field} (example: 88 or 88.5).` | `សូមបញ្ចូលតែលេខសម្រាប់{field} (ឧទាហរណ៍: 88 ឬ 88.5)។` |
| Bust out of range (`65 to 145 cm` / `25.5 to 57 in`) | `Bust falls outside our pattern range ({min} to {max} {unit}). Check the tape reading or switch to an in-store fitting.` | `ទំហំដើមទ្រូងហួសកម្រិតពុម្ព ({min} ដល់ {max} {unit})។ សូមពិនិត្យខ្សែម៉ែត្រម្តងទៀត ឬកក់ពេលវាស់នៅហាង។` |
| Waist out of range (`50 to 130 cm` / `19.5 to 51 in`) | `Waist falls outside our pattern range ({min} to {max} {unit}). Confirm the number or book a Phnom Penh fitting.` | `ទំហំចង្កេះហួសកម្រិតពុម្ព ({min} ដល់ {max} {unit})។ សូមផ្ទៀងផ្ទាត់តួលេខ ឬកក់ពេលវាស់នៅភ្នំពេញ។` |
| Hip out of range (`70 to 155 cm` / `27.5 to 61 in`) | `Hip falls outside our pattern range ({min} to {max} {unit}). Measure around the fullest point or book a fitting.` | `ទំហំត្រគាកហួសកម្រិតពុម្ព ({min} ដល់ {max} {unit})។ សូមវាស់ជុំវិញចំណុចធំបំផុត ឬកក់ពេលវាស់នៅហាង។` |
| Length out of range (`40 to 170 cm` / `15.5 to 67 in`) | `Length falls outside garment limits ({min} to {max} {unit}). Measure from shoulder seam to hem and re-enter.` | `ប្រវែងហួសកម្រិតឈុត ({min} ដល់ {max} {unit})។ សូមវាស់ពីថ្នេរស្មាដល់ជាយ រួចបញ្ចូលម្តងទៀត។` |

### 9.4 In-Store Fitting Calendar (`កក់ពេលវាស់នៅហាង`)

| Key | EN | KH |
| --- | --- | --- |
| `fitting.tab` | `Book In-Store Fitting` | `កក់ពេលវាស់នៅហាង` |
| `fitting.heading` | `Reserve a private fitting` | `កក់ពេលវាស់ខ្លួនផ្ទាល់` |
| `fitting.intro` | `Meet a MEALEA tailor on Street 240 (demo address) to review silk bolts and record measurements.` | `ជួបជាងកាត់ដេរមាលានៅផ្លូវ 240 (អាសយដ្ឋានសាកល្បង) ដើម្បីពិនិត្យដុំសូត្រ និងកត់ត្រាទំហំខ្លួន។` |
| `fitting.dateLabel` | `Choose date` | `ជ្រើសថ្ងៃខែ` |
| `fitting.closedHint` | `Atelier closes Mondays. Choose Tuesday through Sunday.` | `ហាងបិទរៀងរាល់ថ្ងៃចន្ទ។ សូមជ្រើសពីថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ។` |
| `fitting.slotLabel` | `Select time slot` | `ជ្រើសម៉ោងណាត់` |
| `fitting.slots` | `09:30` / `11:00` / `14:00` / `15:30` / `17:00` | `09:30` / `11:00` / `14:00` / `15:30` / `17:00` |
| `fitting.garmentLabel` | `Garment of interest` | `ម៉ូដដែលចង់ល្បង` |
| `fitting.nameLabel` | `Full name` | `ឈ្មោះពេញ` |
| `fitting.phoneLabel` | `Phone number` | `លេខទូរស័ព្ទ` |
| `fitting.phonePlaceholder` | `012 345 678` | `012 345 678` |
| `fitting.noteLabel` | `Notes (optional)` | `កំណត់សម្គាល់ (មិនបង្ខំ)` |
| `fitting.submit` | `Confirm demo booking` | `បញ្ជាក់ការកក់សាកល្បង` |
| `fitting.errDate` | `Select a fitting date from Tuesday to Sunday.` | `សូមជ្រើសថ្ងៃណាត់ពីថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ។` |
| `fitting.errSlot` | `Choose one time slot before submitting.` | `សូមជ្រើសម៉ោងណាត់មួយ មុនចុចបញ្ជាក់។` |
| `fitting.errName` | `Enter your name so our tailor knows whom to greet.` | `សូមបញ្ចូលឈ្មោះរបស់អ្នក ដើម្បីឱ្យជាងកាត់ដេរងាយស្រួលទទួល។` |
| `fitting.errPhone` | `Enter a valid phone number (8 to 12 digits, e.g. 012 345 678).` | `សូមបញ្ចូលលេខទូរស័ព្ទត្រឹមត្រូវ (8 ដល់ 12 ខ្ទង់ ឧ. 012 345 678)។` |
| `fitting.confirmTitle` | `Fitting reserved (demo)` | `បានកក់ពេលវាស់រួចរាល់ (សាកល្បង)` |
| `fitting.confirmBody` | `Reference {ref}: {date} at {time} for {garment}. This browser stores your demo booking; no SMS leaves this site.` | `លេខយោង {ref}: ថ្ងៃទី {date} ម៉ោង {time} សម្រាប់ {garment}។ ការកក់សាកល្បងនេះរក្សាទុកក្នុងកម្មវិធីរុករកតែប៉ុណ្ណោះ គ្មានសារ SMS ផ្ញើចេញទេ។` |
| `fitting.changeBtn` | `Change time` | `ប្តូរម៉ោង` |

---

## 10. VIP Customer Portal & Live Order Tracking

Exact 3 brief-mandated statuses: `កំពុងកាត់ដេរ` / `Tailoring`, `រួចរាល់` / `Ready`, `កំពុងដឹកជញ្ជូន` / `Out for Delivery`.

### 10.1 Portal UI Copy

| Key | EN | KH |
| --- | --- | --- |
| `vip.heading` | `VIP order tracking` | `តាមដានការកុម្ម៉ង់ VIP` |
| `vip.disclaimer` | `Demo showcase data` | `ទិន្នន័យបង្ហាញសាកល្បង` |
| `vip.prompt` | `Enter your phone number or Order ID to view atelier progress.` | `បញ្ចូលលេខទូរស័ព្ទ ឬលេខកុម្ម៉ង់ ដើម្បីពិនិត្យដំណើរការកាត់ដេរ។` |
| `vip.placeholder` | `e.g. 012 345 678 or ML-2026-0104` | `ឧ. 012 345 678 ឬ ML-2026-0104` |
| `vip.submit` | `Check status` | `ពិនិត្យស្ថានភាព` |
| `vip.clear` | `Clear search` | `សម្អាត` |
| `vip.demoHintsLabel` | `Try a demo record:` | `សាកល្បងលេខកុម្ម៉ង់គំរូ:` |
| `vip.emptyTitle` | `No order selected` | `មិនទាន់មានលទ្ធផល` |
| `vip.emptyBody` | `Enter a phone number or Order ID above, or tap one of the sample records to preview live status updates.` | `បញ្ចូលលេខទូរស័ព្ទ ឬលេខកុម្ម៉ង់ខាងលើ ឬចុចលេខគំរូណាមួយ ដើម្បីមើលស្ថានភាពកាត់ដេរ។` |
| `vip.notFoundTitle` | `No matching order found` | `រកមិនឃើញការកុម្ម៉ង់នេះទេ` |
| `vip.notFoundBody` | `Check digits and try the full Order ID format (ML-2026-XXXX) or phone number without country code, or click a demo record above.` | `សូមពិនិត្យលេខឡើងវិញ ហើយសាកល្បងទម្រង់ពេញ ML-2026-XXXX ឬលេខទូរស័ព្ទគ្មានលេខកូដប្រទេស ឬចុចលេខគំរូខាងលើ។` |
| `vip.localNote` | `Demo orders placed in your Shopping Bag appear in this portal during the current browser session.` | `ការកុម្ម៉ង់សាកល្បងពីកញ្ចប់ទំនិញ ក៏បង្ហាញនៅទីនេះក្នុងកម្មវិធីរុករករបស់អ្នកដែរ។` |

### 10.2 Exact 3 Order Statuses

| Key | Khmer Label | English Label | Status Description (EN) | Status Description (KH) |
| --- | --- | --- | --- | --- |
| `tailoring` | `កំពុងកាត់ដេរ` | `Tailoring` | `Tailors cut, baste, and stitch your silk panels in Phnom Penh.` | `ជាងកាត់ដេរកំពុងកាត់ និងដេរសាច់សូត្ររបស់អ្នកនៅភ្នំពេញ។` |
| `ready` | `រួចរាល់` | `Ready` | `Garment passed final press and rests in muslin for pickup or dispatch.` | `ឈុតអ៊ុតរួចរាល់ និងរក្សាក្នុងក្រណាត់កប្បាស រង់ចាំការមកទទួល ឬដឹកជញ្ជូន។` |
| `delivery` | `កំពុងដឹកជញ្ជូន` | `Out for Delivery` | `Phnom Penh courier carries your wrapped parcel toward your address.` | `អ្នកដឹកជញ្ជូននៅភ្នំពេញកំពុងនាំយកកញ្ចប់អាវទៅកាន់អាសយដ្ឋានរបស់អ្នក។` |

### 10.3 Seeded Demo Orders (Demo Showcase Records)

All three entries are fictional demo showcase records for client review.

| Order ID | Label | Client (EN / KH) | Phone | Garment | Mode | Status | Progress Note (EN / KH) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ML-2026-0104` | `Demo record` | `Chantha Sok` / `សុខ ចន្ថា` | `012 345 678` | `Champa Av Pak Jacket` (`អាវប៉ាក់ផ្កាចំប៉ា`) | `Custom Tailoring` (`កាត់តាមតម្រូវការ`) | `កំពុងកាត់ដេរ` (`Tailoring`) | EN: `Gold couching finished on collar; French side seams scheduled next.` / KH: `ប៉ាក់អំបោះមាសលើកអាវរួចរាល់ កំពុងបន្តដេរលាក់ថ្នេរចំហៀង។` |
| `ML-2026-0118` | `Demo record` | `Vicheka Heng` / `ហេង វិច្ឆិកា` | `092 481 205` | `Takeo Sampot Hol & Sbai` (`សំពត់ហូលតាកែវ និងស្បៃ`) | `Custom Tailoring` (`កាត់តាមតម្រូវការ`) | `រួចរាល់` (`Ready`) | EN: `Rolled sbai hems complete. Packed inside unbleached muslin for Street 240 pickup.` / KH: `ដេរគែមរមូរស្បៃរួចរាល់។ វេចខ្ចប់ក្នុងក្រណាត់កប្បាស រង់ចាំមកទទួលនៅផ្លូវ 240។` |
| `ML-2026-0129` | `Demo record` | `Sopheaktra Meas` / `មាស សុភ័ក្ត្រា` | `017 609 342` | `Prek Leap Silk Wrap Jacket` (`អាវក្រៅសូត្ររុំព្រែកលៀប`) | `Ready-to-Wear (M)` (`មានស្រាប់ ទំហំ M`) | `កំពុងដឹកជញ្ជូន` (`Out for Delivery`) | EN: `Dispatched from Daun Penh atelier by local courier. Call 017 609 342 on arrival.` / KH: `ចេញពីរោងកាត់ដូនពេញតាមអ្នកដឹកជញ្ជូន។ ទូរស័ព្ទទៅ 017 609 342 ពេលដល់ទីតាំង។` |

Card field labels:
- `Order ID` / `លេខកុម្ម៉ង់`
- `Client (Demo)` / `អតិថិជន (គំរូ)`
- `Garment` / `ម៉ូដឈុត`
- `Order mode` / `ប្រភេទកុម្ម៉ង់`
- `Updated` / `ធ្វើបច្ចុប្បន្នភាព`
- `Estimated completion` / `ថ្ងៃបញ្ចប់ប៉ាន់ស្មាន`

---

## 11. Contact Closing Band & Inverted Emerald Footer

### 11.1 Contact Closing Band (Warm Cream `#F7F3EE`)

| Slot | EN | KH |
| --- | --- | --- |
| `contact.heading` | `Visit the fitting room` | `អញ្ជើញមកបន្ទប់វាស់ខ្លួន` |
| `contact.body` | `Boutique buyers, wedding parties, and private clients can inspect raw silk bolts in Daun Penh before cutting begins.` | `ម្ចាស់ហាងប៊ូទិក គ្រួសាររៀបមង្គលការ និងអតិថិជនផ្ទាល់ខ្លួន អាចមកពិនិត្យដុំសូត្រនៅខណ្ឌដូនពេញ មុនចាប់ផ្តើមកាត់ដេរ។` |
| `contact.primaryCta` | `Book fitting` | `កក់ពេលវាស់` |
| `contact.secondaryCta` | `Track an order` | `តាមដានការកុម្ម៉ង់` |

### 11.2 Inverted Emerald Footer (`#1B3B36` ground, `#F7F3EE` ink, `#C5A059` accents)

| Column | Header (EN / KH) | Lines (EN) | Lines (KH) |
| --- | --- | --- | --- |
| Col 1: Brand & Address | `Atelier Address (Demo)` / `អាសយដ្ឋានហាង (គំរូ)` | `MEALEA Atelier (មាលា)` / `Street 240, Daun Penh` / `Phnom Penh, Cambodia` / `Demo location for client confirmation` | `រោងកាត់ មាលា` / `ផ្លូវ 240 ខណ្ឌដូនពេញ` / `រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា` / `អាសយដ្ឋានគំរូសម្រាប់បញ្ជាក់` |
| Col 2: Navigation | `Navigation` / `តំណភ្ជាប់` | `Collections` / `Wedding` / `Traditional Ceremonies` / `Everyday Linen` / `Craft` / `VIP Portal` | `សមុច្ច័យ` / `ពិធីមង្គលការ` / `បុណ្យប្រពៃណី` / `ឈុតប្រចាំថ្ងៃ` / `សិប្បកម្ម` / `ផតថល VIP` |
| Col 3: Contact & Social | `Contact (Demo)` / `ទំនាក់ទំនង (គំរូ)` | `+855 23 000 000 (Demo)` / `atelier@mealea-demo.example` / `Telegram: @mealea.demo` / `Instagram: @mealea.atelier.demo` | `+855 23 000 000 (គំរូ)` / `atelier@mealea-demo.example` / `Telegram: @mealea.demo` / `Instagram: @mealea.atelier.demo` |
| Col 4: Hours | `Hours` / `ម៉ោងបើកទ្វារ` | `Tuesday to Sunday: 09:00 to 19:00` / `Monday: Closed` / `Private fittings by booking` | `អង្គារ ដល់ អាទិត្យ: 09:00 ដល់ 19:00` / `ថ្ងៃចន្ទ: បិទទ្វារ` / `វាស់ខ្លួនផ្ទាល់តាមការកក់` |

Legal Line:
- EN: `© 2026 MEALEA Atelier (មាលា). Static demo storefront. Orders, measurements, and bookings persist in browser storage.`
- KH: `© 2026 មាលា (MEALEA Atelier)។ វេបសាយបង្ហាញសាកល្បង។ ការកុម្ម៉ង់ ទំហំខ្លួន និងការកក់ រក្សាទុកក្នុងកម្មវិធីរុករកតែប៉ុណ្ណោះ។`

---

## 12. Shopping Bag Drawer & Demo Order Confirmation

### 12.1 Shopping Bag Drawer

| Key | EN | KH |
| --- | --- | --- |
| `bag.title` | `Shopping bag` | `កញ្ចប់ទំនិញ` |
| `bag.count` | `{count} item(s)` | `{count} មុខ` |
| `bag.close` | `Close bag` | `បិទកញ្ចប់` |
| `bag.emptyTitle` | `Your bag is empty` | `កញ្ចប់ទំនិញទទេ` |
| `bag.emptyBody` | `Add a Ready-to-Wear piece or enter custom measurements from any garment page.` | `បញ្ចូលឈុតមានស្រាប់ ឬកត់ត្រាទំហំកាត់តាមតម្រូវការ ពីទំព័រម៉ូដណាមួយ។` |
| `bag.emptyCta` | `Explore collection` | `ទស្សនាសមុច្ច័យ` |
| `bag.modeRtw` | `Ready-to-Wear, Size {size}` | `មានស្រាប់ ទំហំ {size}` |
| `bag.modeCustom` | `Custom Tailoring ({lead} days)` | `កាត់តាមតម្រូវការ ({lead} ថ្ងៃ)` |
| `bag.measureSummary` | `B {b} / W {w} / H {h} / L {l} {unit}` | `ទ្រូង {b} / ចង្កេះ {w} / ត្រគាក {h} / ប្រវែង {l} {unit}` |
| `bag.remove` | `Remove` | `ដកចេញ` |
| `bag.qtyLimit` | `Demo batch cap reached ({max} available). Switch to Custom Tailoring for additional units.` | `ដល់ចំនួនស្តុកគំរូ ({max} ឈុត)។ ជ្រើសកាត់តាមតម្រូវការសម្រាប់ចំនួនបន្ថែម។` |
| `bag.subtotal` | `Subtotal` | `សរុបបឋម` |
| `bag.deliveryNote` | `Courier or pickup details confirm after fitting review. Demo mode charges $0.` | `សេវាដឹកជញ្ជូន ឬការមកទទួល បញ្ជាក់ក្រោយពិនិត្យការកក់។ របៀបសាកល្បងមិនគិតប្រាក់ទេ។` |
| `bag.checkoutCta` | `Proceed to demo checkout` | `បន្តទៅទូទាត់សាកល្បង` |

### 12.2 Demo Checkout Form & Validation

| Key | EN | KH |
| --- | --- | --- |
| `checkout.title` | `Demo order details` | `ព័ត៌មានការកុម្ម៉ង់សាកល្បង` |
| `checkout.back` | `Return to bag` | `ត្រឡប់ទៅកញ្ចប់` |
| `checkout.name` | `Full name` | `ឈ្មោះពេញ` |
| `checkout.phone` | `Phone number` | `លេខទូរស័ព្ទ` |
| `checkout.method` | `Handover method` | `វិធីទទួលឈុត` |
| `checkout.pickup` | `Street 240 pickup (demo)` | `មកទទួលនៅផ្លូវ 240 (គំរូ)` |
| `checkout.delivery` | `Phnom Penh courier` | `ដឹកជញ្ជូនក្នុងភ្នំពេញ` |
| `checkout.address` | `Delivery address` | `អាសយដ្ឋានដឹកជញ្ជូន` |
| `checkout.errName` | `Enter your name to generate the demo Order ID.` | `សូមបញ្ចូលឈ្មោះដើម្បីបង្កើតលេខកុម្ម៉ង់គំរូ។` |
| `checkout.errPhone` | `Enter 8 to 12 phone digits (e.g. 012 345 678) to look up this order in the VIP Portal.` | `សូមបញ្ចូលលេខទូរស័ព្ទ 8 ដល់ 12 ខ្ទង់ (ឧ. 012 345 678) ដើម្បីតាមដានការកុម្ម៉ង់។` |
| `checkout.errAddress` | `Enter a street and district for courier delivery, or select Street 240 pickup.` | `សូមបញ្ចូលផ្លូវ និងខណ្ឌសម្រាប់ការដឹកជញ្ជូន ឬជ្រើសមកទទួលនៅផ្លូវ 240។` |
| `checkout.submit` | `Confirm demo order` | `បញ្ជាក់ការកុម្ម៉ង់សាកល្បង` |

### 12.3 Demo Order Confirmation View

| Key | EN | KH |
| --- | --- | --- |
| `confirm.heading` | `Demo order recorded` | `បានកត់ត្រាការកុម្ម៉ង់សាកល្បង` |
| `confirm.orderIdLabel` | `Order ID` | `លេខកុម្ម៉ង់` |
| `confirm.statusLabel` | `Current status` | `ស្ថានភាពបច្ចុប្បន្ន` |
| `confirm.assignedCustom` | `Tailoring (កំពុងកាត់ដេរ)` | `កំពុងកាត់ដេរ` |
| `confirm.assignedRtw` | `Ready (រួចរាល់)` | `រួចរាល់` |
| `confirm.body` | `Your browser saved this demo order under {orderId}. No payment ran and no SMS left this page. Look up {orderId} or {phone} in the VIP Portal.` | `កម្មវិធីរុករករបស់អ្នកបានរក្សាទុកការកុម្ម៉ង់គំរូលេខ {orderId}។ គ្មានការកាត់ប្រាក់ និងគ្មានសារ SMS ផ្ញើចេញទេ។ អ្នកអាចពិនិត្យលេខ {orderId} ឬ {phone} ក្នុងផតថល VIP។` |
| `confirm.trackBtn` | `Track in VIP Portal` | `តាមដានក្នុងផតថល VIP` |
| `confirm.continueBtn` | `Continue browsing` | `បន្តទស្សនា` |

---

## Appendix: `src/data/seed` TypeScript Schema Guidance

Use these minimal interfaces so every string in this deck maps 1:1 into code without inline hardcoding:

```ts
export type Lang = 'en' | 'kh';

export interface LocalizedText {
  en: string;
  kh: string;
}

export type OccasionSlug = 'wedding' | 'ceremonies' | 'everyday';
export type GarmentSize = 'S' | 'M' | 'L';
export type OrderStatus = 'tailoring' | 'ready' | 'delivery';
export type MeasureUnit = 'cm' | 'in';

export interface GarmentRecord {
  slug: string;
  name: LocalizedText;
  occasion: OccasionSlug;
  priceUsd: number;
  colorway: LocalizedText;
  shortLine: LocalizedText;
  provenance: LocalizedText;
  care: LocalizedText;
  stock: Record<GarmentSize, number>; // demo batch quantities
  leadTimeDays: number;
  tailoringHours: number;
  macroCaption: LocalizedText;
}

export interface CustomMeasurements {
  unit: MeasureUnit;
  bust: number;
  waist: number;
  hip: number;
  length: number;
  notes?: string;
}

export interface DemoOrder {
  orderId: string; // e.g. ML-2026-0104
  isDemo: true;
  clientName: LocalizedText;
  phone: string; // store normalized digits alongside display string
  garmentSlug: string;
  mode: 'rtw' | 'custom';
  size?: GarmentSize;
  measurements?: CustomMeasurements;
  status: OrderStatus;
  progressNote: LocalizedText;
  updatedLabel: LocalizedText;
}

export const MEASURE_LIMITS_CM = {
  bust: { min: 65, max: 145 },
  waist: { min: 50, max: 130 },
  hip: { min: 70, max: 155 },
  length: { min: 40, max: 170 },
} as const;
```
