import type { GarmentRecord, GarmentSize, OccasionSlug } from '../types';

export const GARMENTS: GarmentRecord[] = [
  {
    slug: 'champa-av-pak-jacket',
    name: { en: 'Champa Av Pak Jacket', kh: 'អាវប៉ាក់ផ្កាចំប៉ា' },
    occasion: 'wedding',
    priceUsd: 320,
    isCeremonial: true,
    colorway: {
      en: 'Emerald / Antique Gold',
      kh: 'បៃតងត្បូងមរកត / មាសចាស់',
    },
    shortLine: {
      en: 'Standing-collar mulberry silk jacket lined in royal maroon with couched gold lotus buds.',
      kh: 'អាវប៉ាក់សូត្រមនកត្រង់ ទ្រនាប់ក្រហមឈាមជ្រូក ប៉ាក់អំបោះមាសក្បាច់ផ្កាឈូក។',
    },
    provenance: {
      en: 'Weavers on Koh Dach shuttle this mulberry silk on wooden frame looms. Embroidery artisans couch metallic gold thread by hand over silk organdy pads, charting Champa petals and lotus buds across collar, cuffs, and center placket. Our tailors attach royal maroon habotai lining, cover brass buttons in silk cord, and close every internal seam with French binding.',
      kh: 'សិប្បករនៅកោះដាច់ត្បាញសូត្រមននេះលើកីឈើ។ ជាងប៉ាក់ដេរភ្ជាប់អំបោះមាសដោយដៃ លើផ្ទៃសូត្រស្តើង ចេញជាក្បាច់ផ្កាចំប៉ា និងផ្កាឈូក លើកអាវ ចុងដៃ និងស្នូលកណ្តាល។ ជាងកាត់ដេរដាក់ទ្រនាប់សូត្រពណ៌ក្រហមឈាមជ្រូក ខ្ចប់ឡេវដោយខ្សែសូត្រ និងដេរលាក់ថ្នេរបែបបារាំងនៅខាងក្នុង។',
    },
    care: {
      en: 'Spot clean sweat areas with cool water. Request silk specialist dry cleaning. Store flat inside unbleached muslin out of direct sun and mothballs. Steam from the reverse side using a thin cotton press cloth.',
      kh: 'ជូតសម្អាតស្នាមញើសថ្មមៗដោយទឹកត្រជាក់។ ផ្ញើបោកស្ងួតជាមួយហាងជំនាញសូត្រ។ រក្សាទុកដាក់រាបក្នុងថង់ក្រណាត់កប្បាសមិនលាបពណ៌ ឱ្យឆ្ងាយពីពន្លឺថ្ងៃ។ អ៊ុតចំហាយទឹកពីខាងក្នុងដោយដាក់ក្រណាត់កប្បាសស្តើងទ្រាប់។',
    },
    stock: { S: 2, M: 3, L: 1 },
    leadTimeDays: 21,
    tailoringHours: 42,
    macroCaption: {
      en: 'Couched metallic gold thread over emerald mulberry silk weft; visible hand stitches anchor each lotus curve.',
      kh: 'អំបោះមាសប៉ាក់លើសរសៃទទឹងសូត្រមនពណ៌បៃតង ឃើញស្នាមម្ជុលដេរដៃភ្ជាប់រាងក្បាច់ផ្កាឈូក។',
    },
    primaryImage: 'assets/images/hero-gold-border.webp',
    primaryAlt: {
      en: 'Emerald silk embroidered with metallic gold floral borders (Cleveland Museum of Art, Ottoman reference plate)',
      kh: 'សូត្រពណ៌បៃតងប៉ាក់អំបោះមាស (រូបភាពយោងសារមន្ទីរ Cleveland សម័យ Ottoman)',
    },
    macroImage: 'assets/images/macro-emerald-gold.webp',
    macroAlt: {
      en: 'Macro close-up of metallic gold-thread embroidery on emerald silk (Ottoman archival reference plate)',
      kh: 'រូបថតជិតនៃអំបោះមាសប៉ាក់លើផ្ទៃសូត្រពណ៌បៃតង (រូបភាពយោងសារមន្ទីរ)',
    },
    detailImage: 'assets/images/macro-pidan-temple.webp',
    detailAlt: {
      en: 'Traditional Khmer silk pidan detail with maroon ground and ceremonial temple motifs',
      kh: 'សាច់សូត្រពិដានខ្មែរពណ៌ក្រហមចាស់ និងក្បាច់ប្រាសាទ',
    },
    detailLabel: { en: 'Motif archive', kh: 'ក្បាច់គំរូ' },
  },
  {
    slug: 'takeo-hol-sampot-set',
    name: { en: 'Takeo Sampot Hol & Sbai', kh: 'សំពត់ហូលតាកែវ និងស្បៃ' },
    occasion: 'wedding',
    priceUsd: 245,
    isCeremonial: true,
    colorway: {
      en: 'Royal Maroon / Muted Gold',
      kh: 'ក្រហមឈាមជ្រូក / មាសចាស់',
    },
    shortLine: {
      en: 'Two-piece ceremonial wrap pairing Takeo weft-ikat silk with a rolled-hem Koh Dach sbai.',
      kh: 'ឈុតសំពត់ហូលតាកែវចងគោម និងស្បៃសូត្រកោះដាច់ ដេរគែមរមូរដៃ។',
    },
    provenance: {
      en: 'Takeo weaving families tie-resist silk weft bundles before dipping yarns into natural lac resin and ebony berry vats, yielding deep maroon and muted gold geometry across the Sampot Hol. A matching emerald-edged Koh Dach silk sbai drapes across the left shoulder with hand-rolled hems and hidden weighted corners.',
      kh: 'គ្រួសារត្បាញនៅខេត្តតាកែវចងគោមអំបោះទទឹងសូត្រ មុនជ្រលក់ក្នុងទឹកល័ក្ត និងផ្លែមក្លឿ បង្កើតជាពណ៌ក្រហមឈាមជ្រូក និងក្បាច់មាសចាស់លើសំពត់ហូល។ ស្បៃសូត្រកោះដាច់គែមបៃតងត្បូងមរកត សម្រាប់ពាក់លើស្មាឆ្វេង ដេរគែមរមូរដោយដៃ និងដាក់ទម្ងន់តូចនៅជ្រុង។',
    },
    care: {
      en: 'Air the set in shade after each ceremony. Dry clean with petroleum solvent silk care. Fold along alternate creases each month so ikat weft threads keep tension. Avoid perfume spray on dyed maroon silk.',
      kh: 'ហាលបន្ថយសំណើមនៅម្លប់ក្រោយពិធីនីមួយៗ។ បោកស្ងួតតាមក្បួនថែទាំសូត្រ។ បត់ផ្លាស់ប្តូរស្នាមផ្នត់រៀងរាល់ខែ ដើម្បីកុំឱ្យដាច់សរសៃហូល។ ជៀសវាងបាញ់ទឹកអប់ចំសាច់សូត្រពណ៌ក្រហម។',
    },
    stock: { S: 1, M: 2, L: 2 },
    leadTimeDays: 18,
    tailoringHours: 28,
    macroCaption: {
      en: 'Feather-edged Takeo Hol weft ikat showing slight dye bleed where tied silk skeins meet lac and ebony baths.',
      kh: 'សាច់ហូលតាកែវចងគោម បង្ហាញស្នាមពណ៌ល័ក្ត និងផ្លែមក្លឿជ្រាបចូលគ្នាតាមដំណើរត្បាញ។',
    },
    primaryImage: 'assets/images/product-avpak-maroon.webp',
    primaryAlt: {
      en: 'Folded maroon, gold, and charcoal Cambodian weft ikat silk hip wrapper',
      kh: 'សំពត់ហូលខ្មែរពណ៌ក្រហមឈាមជ្រូក មាស និងខ្មៅផ្លែមក្លឿ',
    },
    macroImage: 'assets/images/macro-maroon-hol.webp',
    macroAlt: {
      en: 'Macro weave view of Takeo maroon and gold geometric Hol ikat threads',
      kh: 'រូបថតជិតនៃសរសៃហូលតាកែវពណ៌ក្រហម និងមាស',
    },
    detailImage: 'assets/images/triptych-left-detail.webp',
    detailAlt: {
      en: 'Khmer ceremonial silk pidan weaving with ivory elephant and temple architecture motifs',
      kh: 'សូត្រពិដានខ្មែរក្បាច់ដំរី និងប្រាសាទ',
    },
    detailLabel: { en: 'Loom study', kh: 'សិក្សាក្បាច់' },
  },
  {
    slug: 'romduol-av-pak-blouse',
    name: { en: 'Romduol Av Pak Blouse', kh: 'អាវប៉ាក់ផ្ការំដួល' },
    occasion: 'ceremonies',
    priceUsd: 195,
    colorway: {
      en: 'Teal Peacock / Lac Red',
      kh: 'បៃតងខៀវ / ក្រហមល័ក្ត',
    },
    shortLine: {
      en: 'Modest temple blouse woven in bright ikat diamond bands with fine peacock borders.',
      kh: 'អាវសូត្រសមរម្យសម្រាប់ចូលវត្ត ត្បាញក្បាច់ពេជ្រ និងសត្វក្ងោក។',
    },
    provenance: {
      en: 'Koh Dach weavers tie bright peacock and diamond bands across raw mulberry weft suited to Pchum Ben and Khmer New Year mornings. Artisans balance deep charcoal, lac red, and emerald green yarn baths to build high-contrast ceremonial rhythm. Tailors conceal mother-of-pearl buttons beneath a narrow placket and bind interior seams in matching silk.',
      kh: 'ត្បាញនៅកោះដាច់ពីសូត្រមនឆៅ ជាក្បាច់សត្វក្ងោក និងពេជ្រ សមរម្យសម្រាប់ពិធីភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរពេលព្រឹក។ ជាងត្បាញផ្គុំពណ៌ខ្មៅមក្លឿ ក្រហមល័ក្ត និងបៃតងត្បូងមរកត។ ជាងកាត់ដេរលាក់ឡេវខ្យងក្រោមផ្នត់កណ្តាល និងដេរលាក់ថ្នេរខាងក្នុងដោយសូត្រ។',
    },
    care: {
      en: 'Dry clean after heavy wear, or hand wash cool in pH-neutral silk soap without wringing. Press flat inside a towel and hang on a padded hanger in shade. Iron reverse on low silk heat.',
      kh: 'បោកស្ងួតក្រោយស្លៀកច្រើនដង ឬបោកដៃក្នុងទឹកត្រជាក់ជាមួយសាប៊ូសូត្រដោយកុំពួត។ សង្កត់ចេញទឹកលើកន្សែង រួចព្យួរលើទំពក់ទន់នៅម្លប់។ អ៊ុតខាងក្នុងដោយកម្តៅសូត្រទាប។',
    },
    stock: { S: 3, M: 4, L: 2 },
    leadTimeDays: 14,
    tailoringHours: 24,
    macroCaption: {
      en: 'Contrast-dyed mulberry weft showing stepped ikat edges across peacock green, lac red, and gold.',
      kh: 'សរសៃសូត្រមនជ្រលក់ពណ៌ឆ្លាស់គ្នា បង្ហាញគែមចងគោមពណ៌បៃតង ក្រហមល័ក្ត និងមាស។',
    },
    primaryImage: 'assets/images/product-hol-emerald.webp',
    primaryAlt: {
      en: 'Khmer Hol silk fabric displaying emerald peacock bands and red-gold diamond motifs',
      kh: 'សាច់សូត្រហូលខ្មែរក្បាច់ក្ងោកពណ៌បៃតង និងពេជ្រក្រហមមាស',
    },
    macroImage: 'assets/images/macro-peacock-hol.webp',
    macroAlt: {
      en: 'Macro close-up of emerald green and lac red Hol silk threads',
      kh: 'រូបថតជិតនៃសរសៃហូលពណ៌បៃតង និងក្រហមល័ក្ត',
    },
    detailImage: 'assets/images/triptych-right-spools.webp',
    detailAlt: {
      en: 'Golden raw Khmer silk yarn draped over a wooden reel above warm dyeing pot',
      kh: 'សរសៃសូត្រមាសឆៅព្យួរលើរហាត់ឈើនៅកោះដាច់',
    },
    detailLabel: { en: 'Golden yarn', kh: 'សរសៃសូត្រមាស' },
  },
  {
    slug: 'prek-leap-silk-wrap-jacket',
    name: { en: 'Prek Leap Silk Wrap Jacket', kh: 'អាវក្រៅសូត្ររុំព្រែកលៀប' },
    occasion: 'ceremonies',
    priceUsd: 168,
    colorway: {
      en: 'Lac Crimson / Ebony Twill',
      kh: 'ក្រហមល័ក្ត / ខ្មៅផ្លែមក្លឿ',
    },
    shortLine: {
      en: 'Crimson lac and ebony silk twill wrap jacket cut with gusset sleeves and internal waist tie.',
      kh: 'អាវក្រៅសូត្ររុំពណ៌ក្រហមល័ក្តលាយខ្មៅមក្លឿ ដេរដៃទូលាយ និងខ្សែចងចង្កេះខាងក្នុង។',
    },
    provenance: {
      en: 'Weavers along the Prek Leap and Koh Dach Mekong stretch dip mulberry yarn through lac resin and ebony berry vats, building structured ceremonial twill. The unlined wrap closes with an interior cotton cord and outer horn toggle. Cut with generous armhole gussets, the jacket layers over Sampot Hol or wide linen trousers.',
      kh: 'សិប្បករតាមដងទន្លេមេគង្គតំបន់ព្រែកលៀប និងកោះដាច់ ជ្រលក់សរសៃសូត្រក្នុងទឹកល័ក្ត និងផ្លែមក្លឿ ត្បាញចេញជាក្រណាត់សូត្រមានទម្ងន់។ អាវក្រៅគ្មានទ្រនាប់នេះ ចងដោយខ្សែអំបោះខាងក្នុង និងឡេវស្នែងខាងក្រៅ។ កាត់ដៃទូលាយ ងាយស្រួលពាក់ពីលើសំពត់ហូល ឬខោលីណេនជើងធំ។',
    },
    care: {
      en: 'Wash natural-dyed pieces separate from light clothes during the first two cleanings. Cold gentle hand wash or silk dry clean. Dry flat out of sunlight to preserve lac dye depth.',
      kh: 'បោកអាវជ្រលក់ពណ៌ធម្មជាតិដោយឡែកពីខោអាវពណ៌ស្រាលនៅពីរលើកដំបូង។ បោកដៃថ្នមៗក្នុងទឹកត្រជាក់ ឬបោកស្ងួត។ ហាលដាក់រាបនៅម្លប់ ដើម្បីរក្សាពណ៌ល័ក្តធម្មជាតិ។',
    },
    stock: { S: 2, M: 3, L: 2 },
    leadTimeDays: 12,
    tailoringHours: 16,
    macroCaption: {
      en: 'Diagonal mulberry twill warp crossed with deep lac and ebony weft yarns catching low studio light.',
      kh: 'សរសៃបណ្តោយសូត្រមនឆ្លាស់នឹងសរសៃទទឹងជ្រលក់ល័ក្ត និងផ្លែមក្លឿ ដេញពន្លឺលើផ្ទៃក្រណាត់។',
    },
    primaryImage: 'assets/images/product-kny-gold.webp',
    primaryAlt: {
      en: 'Early twentieth-century Cambodian red and ochre silk sampot textile pattern',
      kh: 'ក្រណាត់សំពត់សូត្រខ្មែរពណ៌ក្រហមល័ក្ត និងមាសចាស់',
    },
    macroImage: 'assets/images/macro-silk-weave.webp',
    macroAlt: {
      en: 'High-resolution macro view of handwoven Cambodian weft ikat silk threads',
      kh: 'រូបថតជិតកម្រិតខ្ពស់នៃសាច់សូត្រចងគោមខ្មែរ',
    },
    detailImage: 'assets/images/macro-pidan-temple.webp',
    detailAlt: {
      en: 'Ceremonial maroon and ivory silk weft ikat panel detail',
      kh: 'សាច់សូត្រពិដានពណ៌ក្រហមចាស់ និងពណ៌ភ្លុក',
    },
    detailLabel: { en: 'Weft pattern', kh: 'ក្បាច់ទទឹង' },
  },
  {
    slug: 'mandarin-silk-linen-tunic',
    name: { en: 'Mandarin Silk-Linen Tunic', kh: 'អាវកចិនសូត្រលាយលីណេន' },
    occasion: 'everyday',
    priceUsd: 96,
    colorway: {
      en: 'Unbleached Oat / Sage Stitch',
      kh: 'ពណ៌ស្រូវសាលី / ដេរបៃតងស្រាល',
    },
    shortLine: {
      en: 'Straight-cut Mandarin tunic blending breathable flax linen warp with raw Khmer silk weft.',
      kh: 'អាវកចិនរាងត្រង់ លាយក្រណាត់លីណេនជាមួយសូត្រខ្មែរឆៅ មានរន្ធចំហៀងវែង។',
    },
    provenance: {
      en: 'For humid tropical heat, weavers pair unbleached flax linen warp with slubbed Cambodian raw silk weft for airflow and dry drape. The silhouette carries a crisp Mandarin collar, deep side vents for movement, one welted breast pocket, and clean French seams across shoulders and sides.',
      kh: 'ផលិតសម្រាប់អាកាសធាតុក្តៅសើម សាច់ក្រណាត់នេះផ្គុំសរសៃបណ្តោយលីណេនមិនលាបពណ៌ ជាមួយសរសៃទទឹងសូត្រឆៅខ្មែរ។ ម៉ូដកចិនមានរន្ធចំហៀងងាយស្រួលដើរ ហោប៉ៅទ្រូងមួយ និងដេរលាក់ថ្នេរបែបបារាំងនៅស្មា និងចំហៀង។',
    },
    care: {
      en: 'Hand wash cold or machine wash on delicate inside a mesh bag with mild soap. Reshape while damp and line dry in shade. Warm steam relaxes flax creases while keeping natural weave texture.',
      kh: 'បោកដៃទឹកត្រជាក់ ឬដាក់ថង់បោកម៉ាស៊ីនកម្មវិធីថ្នម ជាមួយសាប៊ូស្រាល។ តម្រង់រាងពេលនៅសើម និងហាលនៅម្លប់។ អ៊ុតចំហាយទឹកក្តៅល្មមដើម្បីបំបាត់ផ្នត់លីណេន ដោយរក្សាសភាពក្រណាត់ធម្មជាតិ។',
    },
    stock: { S: 4, M: 5, L: 3 },
    leadTimeDays: 8,
    tailoringHours: 9,
    macroCaption: {
      en: 'Open-weave unbleached cloth crossed with soft sage silk embroidery stitches.',
      kh: 'ក្រណាត់លីណេនស្តើងមិនលាបពណ៌ ប៉ាក់ដោយសរសៃសូត្រពណ៌បៃតងស្រាល។',
    },
    primaryImage: 'assets/images/product-linen-cream.webp',
    primaryAlt: {
      en: 'Open-weave cream linen cloth with soft green silk botanical embroidery',
      kh: 'ក្រណាត់លីណេនពណ៌ក្រែម ប៉ាក់ក្បាច់ស្លឹកឈើពណ៌បៃតងស្រាល',
    },
    macroImage: 'assets/images/macro-linen-weave.webp',
    macroAlt: {
      en: 'Macro close-up of open-plain flax threads and green silk embroidery stitches',
      kh: 'រូបថតជិតនៃសរសៃលីណេន និងថ្នេរប៉ាក់សូត្រពណ៌បៃតង',
    },
    detailImage: 'assets/images/triptych-center-silk.webp',
    detailAlt: {
      en: 'Raw white mulberry silk cocoons gathered by hand (Yodgorlik workshop, Uzbekistan archival reference)',
      kh: 'រូបភាពគំរូសំបុកដង្កូវសូត្រមនពណ៌ស (រោងសិប្បកម្ម Yodgorlik អ៊ូសបេគីស្ថាន)',
    },
    detailLabel: { en: 'Raw cocoons', kh: 'សំបុកដង្កូវសូត្រ' },
  },
  {
    slug: 'tonle-linen-silk-top',
    name: { en: 'Tonle Silk-Linen Wrap Top', kh: 'អាវរុំលីណេនលាយសូត្រ' },
    occasion: 'everyday',
    priceUsd: 68,
    colorway: {
      en: 'Warm Sand / Border Band',
      kh: 'ពណ៌ខ្សាច់កក់ក្តៅ / ខ្សែគែមត្បាញ',
    },
    shortLine: {
      en: 'Sleeveless warm sand linen-silk wrap top with woven border bands and squared side ties.',
      kh: 'អាវរុំឥតដៃលីណេនលាយសូត្រ ពណ៌ខ្សាច់កក់ក្តៅ មានខ្សែចងចំហៀងរាងជ្រុង។',
    },
    provenance: {
      en: 'Artisans weave this lightweight raw silk and flax cloth in warm sand tones crossed with narrow ornamental bands for warm studio days and boutique layering. Self-fabric squared ties adjust across the waist. Tailors finish wide neckline facings and mitered hem corners with tight topstitching and French seams.',
      kh: 'ត្បាញពីសូត្រឆៅ និងលីណេនស្រាល ពណ៌ខ្សាច់កក់ក្តៅ ឆ្លាស់ខ្សែគែមត្បាញល្អិត សមរម្យសម្រាប់ថ្ងៃក្តៅ និងពាក់គូជាមួយអាវក្រៅ។ ខ្សែចងរាងជ្រុងអាចសារ៉េតាមចង្កេះបាន។ ជាងកាត់ដេរបញ្ចប់គែមក និងជាយអាវជ្រុងដោយថ្នេរផ្អឹប និងថ្នេរពីរជាន់បែបបារាំង។',
    },
    care: {
      en: 'Cold hand wash inside out using gentle neutral detergent. Dry flat in shade and press on warm reverse setting.',
      kh: 'បោកដៃទឹកត្រជាក់ត្រឡប់ខាងក្នុង ជាមួយសាប៊ូស្រាល។ ហាលដាក់រាបនៅម្លប់ និងអ៊ុតពីខាងក្នុងដោយកម្តៅល្មម។',
    },
    stock: { S: 4, M: 4, L: 3 },
    leadTimeDays: 7,
    tailoringHours: 6,
    macroCaption: {
      en: 'Fine sand linen ground paired with tightly woven ornamental border bands.',
      kh: 'ផ្ទៃក្រណាត់លីណេនពណ៌ខ្សាច់ ផ្គូផ្គងនឹងខ្សែក្បាច់ត្បាញល្អិត។',
    },
    primaryImage: 'assets/images/product-bridal-ivory.webp',
    primaryAlt: {
      en: 'Warm ivory and sand linen cloth with woven border bands (Cleveland Museum of Art, Fatimid reference plate)',
      kh: 'ក្រណាត់លីណេនពណ៌ភ្លុក និងខ្សាច់មានឆ្នូតត្បាញ (រូបភាពយោងសារមន្ទីរ Cleveland សម័យ Fatimid)',
    },
    macroImage: 'assets/images/macro-ivory-tiraz.webp',
    macroAlt: {
      en: 'Macro close-up of gold-woven tiraz border threads on sand linen (Fatimid archival reference plate)',
      kh: 'រូបថតជិតនៃខ្សែត្បាញពណ៌មាសលើក្រណាត់លីណេន (រូបភាពយោងសារមន្ទីរ)',
    },
    detailImage: 'assets/images/craftsmanship-loom.webp',
    detailAlt: {
      en: 'Naturally dyed silk yarn skeins hanging inside a Cambodian weaving pavilion',
      kh: 'សរសៃសូត្រជ្រលក់ពណ៌ធម្មជាតិព្យួរក្នុងរោងតម្បាញនៅកម្ពុជា',
    },
    detailLabel: { en: 'Natural skeins', kh: 'សរសៃពណ៌ធម្មជាតិ' },
  },
];

export const OCCASION_ORDER: OccasionSlug[] = ['wedding', 'ceremonies', 'everyday'];

export const SIZE_GUIDE_ROWS: Array<{
  size: GarmentSize;
  bustCm: number;
  waistCm: number;
  hipCm: number;
  lengthCm: number;
}> = [
  { size: 'S', bustCm: 84, waistCm: 66, hipCm: 90, lengthCm: 58 },
  { size: 'M', bustCm: 90, waistCm: 72, hipCm: 96, lengthCm: 60 },
  { size: 'L', bustCm: 96, waistCm: 78, hipCm: 102, lengthCm: 62 },
];

export function getGarmentBySlug(slug: string): GarmentRecord | undefined {
  return GARMENTS.find((g) => g.slug === slug);
}

export const IMAGE_CREDITS = [
  'Woman hip wrapper from Cambodia (11104.1) by Hiart, Honolulu Museum of Art, CC0.',
  'Khmer Hol Silk Fabric, Wikimedia Commons, CC BY-SA 4.0.',
  'Half of a Sampot (1925.120), Cambodia, Cleveland Museum of Art, CC0.',
  'Green silk embroidery on ro-weave fabric, Wikimedia Commons, CC BY-SA 4.0.',
  'Stock of silk fibers in Cambodia, Wikimedia Commons, CC BY-SA 2.0.',
  'Khmer silk chong kiet pidan & early 1900s weft ikat sampot, Wikimedia Commons, CC0.',
  'Khmer silk weaving golden by MoonsMoon (Silk Island / Koh Dach), Wikimedia Commons, CC BY 4.0.',
  'Reference plate: Gold-Thread Embroidered Cover, Turkey, Ottoman period (1916.1288), Cleveland Museum of Art, CC0.',
  'Reference plate: Turban or shawl end with tiraz and gold, Egypt, Fatimid period (1965.313), Cleveland Museum of Art, CC0.',
  'Reference plate: Silk Cocoons in Hand (Yodgorlik workshop, Uzbekistan), Wikimedia Commons, CC BY-SA 2.0.',
];
