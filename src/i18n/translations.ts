import type { Lang, OccasionSlug, OrderStatus } from '../types';

export interface Dictionary {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    collections: string;
    craft: string;
    bespoke: string;
    vip: string;
    book: string;
    bag: string;
    langToggleAria: string;
    menuOpen: string;
    menuClose: string;
    mobileMenuAria: string;
    skip: string;
    homeAria: string;
  };
  hero: {
    line1: string;
    line2: string;
    support: string;
    ctaPrimary: string;
    ctaSecondary: string;
    photo1Alt: string;
    photo2Alt: string;
    photoCaption: string;
  };
  occasions: {
    heading: string;
    all: string;
    viewAll: string;
    featuredNote: string;
    labels: Record<OccasionSlug, string>;
    descriptions: Record<OccasionSlug, string>;
  };
  collectionsPage: {
    heading: string;
    intro: string;
    backHome: string;
    showingCount: (count: number) => string;
  };
  craft: {
    heading: string;
    lead: string;
    overlayNote: string;
    mapTitle: string;
    mapCaption: string;
    mapNodes: {
      kohDach: string;
      takeo: string;
      phnomPenh: string;
    };
    facts: Array<{ label: string; value: string }>;
  };
  triptych: {
    line1: string;
    line2: string;
    support: string;
    panel1Alt: string;
    panel2Alt: string;
    panel3Alt: string;
  };
  bespoke: {
    headingLine1: string;
    headingLine2: string;
    stages: Array<{ title: string; body: string }>;
    cta: string;
    img1Alt: string;
    img2Alt: string;
    img3Alt: string;
  };
  vip: {
    heading: string;
    headingShort: string;
    disclaimer: string;
    prompt: string;
    placeholder: string;
    inputLabel: string;
    submit: string;
    clear: string;
    demoHintsLabel: string;
    sessionOrdersLabel: string;
    openFullPortal: string;
    emptyTitle: string;
    emptyBody: string;
    notFoundTitle: string;
    notFoundBody: string;
    localNote: string;
    orderIdLabel: string;
    clientLabel: string;
    garmentLabel: string;
    modeLabel: string;
    updatedLabel: string;
    etaLabel: string;
    timelineLabel: string;
    itemsLabel: string;
    measurementsHeading: string;
    addressLabel: string;
    totalLabel: string;
    backHome: string;
    modeRtw: (size: string) => string;
    modeCustom: string;
    modeFitting: string;
    statusLabels: Record<OrderStatus, { kh: string; en: string; desc: string }>;
  };
  pdp: {
    backCollections: string;
    ceremonialTag: string;
    provenanceTitle: string;
    careTitle: string;
    leadTimeLabel: string;
    hoursLabel: string;
    daysSuffix: (n: number) => string;
    hoursSuffix: (n: number) => string;
    colorwayLabel: string;
    relatedHeading: string;
    galleryLabel: string;
    plateGarment: string;
    plateMacro: string;
    macroNoteLabel: string;
    zoom: {
      loupeLabel: string;
      loupeCircle: string;
      loupeSquare: string;
      reset: string;
      zoomLevel: (level: string) => string;
      hintDesktop: string;
      hintTouch: string;
      ariaLive: (level: string) => string;
      ariaContainer: string;
    };
    tabRtw: string;
    tabCustom: string;
    rtw: {
      selectSize: string;
      inStock: (count: number) => string;
      lowStock: (count: number) => string;
      outOfStock: string;
      shippingNote: string;
      addCta: string;
      addedConfirm: string;
      openBag: string;
      sizeGuideToggle: string;
      sizeGuideTitle: string;
      colSize: string;
      colBust: string;
      colWaist: string;
      colHip: string;
      colLength: string;
      sizeGuideNote: string;
    };
    custom: {
      subMeasure: string;
      subFitting: string;
      leadNote: (days: number) => string;
      unitToggle: string;
      bust: string;
      waist: string;
      hip: string;
      length: string;
      notes: string;
      notesPlaceholder: string;
      submit: string;
      fittingShortcut: string;
      addedConfirm: string;
      rangeHint: (min: number, max: number, unit: string) => string;
      errRequired: (field: string) => string;
      errNumeric: (field: string) => string;
      errPositive: (field: string) => string;
      errRange: (field: string, min: number, max: number, unit: string) => string;
      summaryHeading: string;
    };
    fitting: {
      heading: string;
      intro: string;
      dateLabel: string;
      closedHint: string;
      slotLabel: string;
      prevMonth: string;
      nextMonth: string;
      weekdays: string[];
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      noteLabel: string;
      notePlaceholder: string;
      submit: string;
      errDate: string;
      errSlot: string;
      errName: string;
      errPhone: string;
      confirmTitle: string;
      confirmBody: (ref: string, date: string, slot: string, garment: string) => string;
      trackBtn: string;
      changeBtn: string;
    };
  };
  contact: {
    statement: string;
    portraitAlt: string;
    question: string;
    emailLabel: string;
    bookLink: string;
    trackLink: string;
    addressLine: string;
  };
  footer: {
    addressHead: string;
    addressLines: string[];
    navHead: string;
    contactHead: string;
    contactLines: string[];
    contactEmail: string;
    hoursHead: string;
    hoursLines: string[];
    legal: string;
    creditsToggle: string;
    creditsTitle: string;
    creditsIntro: string;
    creditsClose: string;
    wordmarkText: string;
  };
  bag: {
    title: string;
    count: (n: number) => string;
    close: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    modeRtw: (size: string) => string;
    modeCustom: (days: number) => string;
    measureSummary: (b: number, w: number, h: number, l: number, unit: string) => string;
    remove: string;
    decreaseQty: string;
    increaseQty: string;
    qtyLimit: (max: number) => string;
    subtotal: string;
    deliveryNote: string;
    checkoutCta: string;
    checkoutTitle: string;
    checkoutBack: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    handoverLabel: string;
    pickupOption: string;
    deliveryOption: string;
    addressLabel: string;
    addressPlaceholder: string;
    errName: string;
    errPhone: string;
    errAddress: string;
    confirmOrderCta: string;
    confirmHeading: string;
    orderIdLabel: string;
    statusLabel: string;
    confirmBody: (orderId: string, phone: string) => string;
    trackBtn: string;
    continueBtn: string;
  };
}

export const TRANSLATIONS: Record<Lang, Dictionary> = {
  en: {
    seo: {
      title: 'MEALEA Atelier | Khmer Silk, Av Pak & Bespoke Wear',
      description:
        'Modern Khmer silk, couched Av Pak, Takeo Hol, and everyday linen ($68 to $320). Shop ready stock, submit custom measurements, or book a Phnom Penh fitting.',
    },
    nav: {
      collections: 'Collections',
      craft: 'Craft',
      bespoke: 'Bespoke',
      vip: 'VIP Portal',
      book: 'Book Fitting',
      bag: 'Bag',
      langToggleAria: 'Switch language to Khmer',
      menuOpen: 'Menu',
      menuClose: 'Close',
      mobileMenuAria: 'Mobile menu',
      skip: 'Skip to content',
      homeAria: 'MEALEA Atelier home',
    },
    hero: {
      line1: 'Silk, cut',
      line2: 'by hand.',
      support: 'Handwoven silk and couched Av Pak, tailored in Phnom Penh.',
      ctaPrimary: 'Explore collection',
      ctaSecondary: 'Book fitting',
      photo1Alt:
        'Archival metallic gold-thread embroidery on deep emerald silk (Cleveland Museum of Art, Ottoman reference plate)',
      photo2Alt:
        'Fine weft weave from a Cambodian maroon and gold silk hip wrapper (Honolulu Museum of Art)',
      photoCaption: 'Champa Av Pak concept plate in emerald and antique gold.',
    },
    occasions: {
      heading: 'Shop by occasion',
      all: 'All pieces',
      viewAll: 'View full collection',
      featuredNote: 'Archival weaving plates paired with small-batch tailoring at Street 240.',
      labels: {
        wedding: 'Wedding',
        ceremonies: 'Traditional Ceremonies',
        everyday: 'Everyday Linen',
      },
      descriptions: {
        wedding: 'Structured Av Pak jackets and Takeo Hol silk sets dyed in lac and gold.',
        ceremonies:
          'Temple-ready raw silk blouses and wrap layers for Pchum Ben and Khmer New Year.',
        everyday:
          'Breathable flax linen and slubbed raw silk cut for humid Phnom Penh afternoons.',
      },
    },
    collectionsPage: {
      heading: 'Atelier collection',
      intro: 'Six small-batch garments woven in Koh Dach and Takeo, cut to order in Phnom Penh.',
      backHome: 'Back to home',
      showingCount: (count) => `Showing ${count} ${count === 1 ? 'garment' : 'garments'}`,
    },
    craft: {
      heading: 'Loom, dye, needle',
      lead: 'Koh Dach and Takeo weavers shuttle each yard on wooden frame looms. Natural lac, indigo, and ebony stain the raw skeins. Our Phnom Penh tailors finish every seam by hand.',
      overlayNote:
        'Av Pak artisans couch metallic gold thread over mulberry silk, fixing lotus buds stitch by stitch. Inside each jacket, tailors encase raw edges in French seams and wrap every finished garment inside unbleached muslin cloth.',
      mapTitle: 'Silk corridor in Cambodia',
      mapCaption: 'Takeo, Koh Dach, and Phnom Penh atelier (demo location).',
      mapNodes: {
        kohDach: 'Koh Dach',
        takeo: 'Takeo',
        phnomPenh: 'Phnom Penh',
      },
      facts: [
        { label: 'Loom Region', value: 'Koh Dach and Takeo Province' },
        { label: 'Fiber', value: 'Mulberry silk, raw silk, flax linen' },
        { label: 'Natural Dyes', value: 'Lac resin, indigo leaf, ebony berry' },
        { label: 'Tailoring Hours', value: '6 to 42 hours per garment' },
      ],
    },
    triptych: {
      line1: 'Silk shaped for',
      line2: 'three occasions.',
      support:
        'From morning temple visits and wedding courtyards to humid afternoons in Phnom Penh, each weave fits the room.',
      panel1Alt:
        'Archival raw mulberry silk cocoons gathered by hand over muted sage cloth (Yodgorlik workshop, Uzbekistan)',
      panel2Alt: 'Khmer silk chong kiet pidan detail displaying temple towers and ivory elephants',
      panel3Alt: 'Golden Cambodian mulberry silk skeins tensioned across a wooden reel on Koh Dach',
    },
    bespoke: {
      headingLine1: 'Three stages of',
      headingLine2: 'custom fitting',
      stages: [
        {
          title: 'First, select silk.',
          body: 'Inspect macro weave photos and pick Koh Dach mulberry, Takeo Hol ikat, or raw silk-linen.',
        },
        {
          title: 'Second, record fit.',
          body: 'Enter bust, waist, hip, and length in cm or inches, or reserve an in-store fitting on Street 240.',
        },
        {
          title: 'Finally, wear or ship.',
          body: 'Track sewing stages in the VIP Portal, try the garment in Phnom Penh, or request courier dispatch.',
        },
      ],
      cta: 'Start a custom piece',
      img1Alt: 'Cambodian crimson and ochre silk sampot diamond ikat textile (Cleveland Museum of Art)',
      img2Alt: 'Cambodian silk weaver reeling golden mulberry silk cocoons beside a wooden loom on Silk Island',
      img3Alt: 'Khmer silk chong kiet pidan weaving with ivory elephants and ceremonial temple towers',
    },
    vip: {
      heading: 'VIP order tracking',
      headingShort: 'Follow your piece',
      disclaimer: 'Demo showcase data stored locally in this browser.',
      prompt: 'Enter your phone number or Order ID to view atelier progress.',
      placeholder: '012 345 678 or ML-2026-0104',
      inputLabel: 'Phone number or Order ID',
      submit: 'Check status',
      clear: 'Clear',
      demoHintsLabel: 'Demo records:',
      sessionOrdersLabel: 'Your saved orders:',
      openFullPortal: 'Open full VIP Portal',
      emptyTitle: 'No order selected',
      emptyBody:
        'Enter a phone number or Order ID above, or select one of the demo records to inspect live tailoring progress.',
      notFoundTitle: 'No matching order found',
      notFoundBody:
        'Check digits and try the full Order ID format (ML-2026-XXXX) or a local phone number, or select a demo record above.',
      localNote:
        'Orders and fitting bookings placed in this browser appear immediately in this lookup.',
      orderIdLabel: 'Order ID',
      clientLabel: 'Client (Demo)',
      garmentLabel: 'Garment',
      modeLabel: 'Order mode',
      updatedLabel: 'Updated',
      etaLabel: 'Estimated date',
      timelineLabel: 'Progress log',
      itemsLabel: 'Items',
      measurementsHeading: 'Measurements',
      addressLabel: 'Handover',
      totalLabel: 'Demo total',
      backHome: 'Back to home',
      modeRtw: (size) => `Ready-to-Wear, Size ${size}`,
      modeCustom: 'Custom Tailoring',
      modeFitting: 'In-Store Fitting',
      statusLabels: {
        tailoring: {
          kh: 'កំពុងកាត់ដេរ',
          en: 'Tailoring',
          desc: 'Tailors cut, baste, and stitch your silk panels in Phnom Penh.',
        },
        ready: {
          kh: 'រួចរាល់',
          en: 'Ready',
          desc: 'Garment passed final press and rests in muslin for pickup or dispatch.',
        },
        delivery: {
          kh: 'កំពុងដឹកជញ្ជូន',
          en: 'Out for Delivery',
          desc: 'Phnom Penh courier carries your wrapped parcel toward your address.',
        },
      },
    },
    pdp: {
      backCollections: 'Back to collections',
      ceremonialTag: 'Wedding Heirloom',
      provenanceTitle: 'Fabric provenance',
      careTitle: 'Care instructions',
      leadTimeLabel: 'Custom lead time',
      hoursLabel: 'Atelier labor',
      daysSuffix: (n) => `${n} days`,
      hoursSuffix: (n) => `${n} hours`,
      colorwayLabel: 'Colorway',
      relatedHeading: 'From other occasions',
      galleryLabel: 'Garment plates',
      plateGarment: 'Garment plate',
      plateMacro: 'Macro weave',
      macroNoteLabel: 'Fabric macro note',
      zoom: {
        loupeLabel: 'Hover loupe',
        loupeCircle: 'Round lens',
        loupeSquare: 'Square lens',
        reset: 'Reset',
        zoomLevel: (level) => `${level}x`,
        hintDesktop:
          'Hover for optical loupe or pick 2.2x / 3.5x and drag to pan. Arrow keys pan, Esc resets.',
        hintTouch: 'Choose 2.2x or 3.5x, then drag across the cloth to inspect thread detail.',
        ariaLive: (level) => `Fabric view zoom ${level}x.`,
        ariaContainer: 'Interactive high-resolution silk weave viewer',
      },
      tabRtw: 'Ready-to-Wear',
      tabCustom: 'Custom Tailoring',
      rtw: {
        selectSize: 'Select size',
        inStock: (count) => `${count} left in atelier batch`,
        lowStock: (count) => `Low batch: ${count} remaining`,
        outOfStock: 'Sold out. Switch to Custom Tailoring.',
        shippingNote: 'Ships from Street 240 atelier within 2 business days (demo stock).',
        addCta: 'Add to bag',
        addedConfirm: 'Added to your bag.',
        openBag: 'Open bag',
        sizeGuideToggle: 'Size guide',
        sizeGuideTitle: 'Finished garment measurements',
        colSize: 'Size',
        colBust: 'Bust',
        colWaist: 'Waist',
        colHip: 'Hip',
        colLength: 'Length',
        sizeGuideNote: 'Toggle cm or in above to convert finished garment reference values.',
      },
      custom: {
        subMeasure: 'Enter measurements',
        subFitting: 'Book in-store fitting',
        leadNote: (days) => `Tailors cut to your specs in ${days} days from confirmation.`,
        unitToggle: 'Measurement unit',
        bust: 'Bust',
        waist: 'Waist',
        hip: 'Hip',
        length: 'Length',
        notes: 'Fit notes (optional)',
        notesPlaceholder: 'Example: leave extra shoulder ease for temple layering',
        submit: 'Add custom order to bag',
        fittingShortcut: 'Unsure about measuring? Book an in-store fitting.',
        addedConfirm: 'Custom tailored item added to your bag.',
        rangeHint: (min, max, unit) => `${min} to ${max} ${unit}`,
        errRequired: (field) => `Enter a ${field} measurement before adding this custom order.`,
        errNumeric: (field) => `Enter digits for ${field} (example: 88 or 88.5).`,
        errPositive: (field) => `Enter a positive number for ${field} (example: 88 or 88.5).`,
        errRange: (field, min, max, unit) =>
          `${field} falls outside our pattern range (${min} to ${max} ${unit}). Check the tape or book a fitting.`,
        summaryHeading: 'Live pattern summary',
      },
      fitting: {
        heading: 'Reserve a private fitting',
        intro:
          'Meet a MEALEA tailor on Street 240 (demo address) to review silk bolts and record measurements.',
        dateLabel: 'Choose date',
        closedHint: 'Atelier closes Mondays and past dates are disabled.',
        slotLabel: 'Select time slot',
        prevMonth: 'Previous month',
        nextMonth: 'Next month',
        weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
        nameLabel: 'Full name',
        namePlaceholder: 'Your name',
        phoneLabel: 'Phone number',
        phonePlaceholder: '012 345 678',
        noteLabel: 'Notes (optional)',
        notePlaceholder: 'Ceremony date or preferred color notes',
        submit: 'Confirm demo booking',
        errDate: 'Select an open date from Tuesday to Sunday.',
        errSlot: 'Choose one time slot before submitting.',
        errName: 'Enter your name so our tailor knows whom to greet.',
        errPhone: 'Enter 8 to 12 phone digits (example: 012 345 678).',
        confirmTitle: 'Fitting reserved (demo)',
        confirmBody: (ref, date, slot, garment) =>
          `Order ID ${ref}: ${date} at ${slot} for ${garment}. Saved locally in your browser; no SMS leaves this site.`,
        trackBtn: 'Track in VIP Portal',
        changeBtn: 'Book another slot',
      },
    },
    contact: {
      statement:
        'Visit Daun Penh to inspect raw silk bolts for weddings, ceremonies, or everyday tailoring.',
      portraitAlt: 'Cambodian silk sampot cloth woven in geometric crimson, gold, and charcoal diamonds',
      question: 'Ready for silk swatches?',
      emailLabel: 'atelier@mealea-demo.example',
      bookLink: 'Book fitting',
      trackLink: 'Track an order',
      addressLine: 'Street 240, Daun Penh, Phnom Penh (demo). Replies within one day.',
    },
    footer: {
      addressHead: 'Atelier Address (Demo)',
      addressLines: [
        'MEALEA Atelier',
        'Street 240, Daun Penh',
        'Phnom Penh, Cambodia',
        'Demo location for client review',
      ],
      navHead: 'Navigation',
      contactHead: 'Contact (Demo)',
      contactLines: [
        '+855 23 000 000 (Demo)',
        'Telegram: @mealea.demo',
        'Instagram: @mealea.atelier.demo',
      ],
      contactEmail: 'atelier@mealea-demo.example',
      hoursHead: 'Hours',
      hoursLines: [
        'Tuesday to Sunday: 09:00 to 19:00',
        'Monday: Closed',
        'Private fittings by booking',
      ],
      legal:
        '© 2026 MEALEA Atelier (មាលា). Static demo storefront. Orders, measurements, and bookings persist in browser storage.',
      creditsToggle: 'Image credits',
      creditsTitle: 'Archival image provenance',
      creditsIntro:
        'Demonstration photographs come from open-license collections (CC0, CC BY, CC BY-SA) via Wikimedia Commons, the Cleveland Museum of Art, and the Honolulu Museum of Art. Non-Cambodian museum pieces serve as embroidery, border-weave, and cocoon reference plates.',
      creditsClose: 'Close credits',
      wordmarkText: 'MEALEA',
    },
    bag: {
      title: 'Shopping bag',
      count: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
      close: 'Close bag',
      emptyTitle: 'Your bag is empty',
      emptyBody: 'Add a Ready-to-Wear piece or enter custom measurements from any garment page.',
      emptyCta: 'Explore collection',
      modeRtw: (size) => `Ready-to-Wear, Size ${size}`,
      modeCustom: (days) => `Custom Tailoring (${days} days)`,
      measureSummary: (b, w, h, l, unit) => `B ${b} / W ${w} / H ${h} / L ${l} ${unit}`,
      remove: 'Remove',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      qtyLimit: (max) =>
        `Demo batch cap reached (${max} available). Switch to Custom Tailoring for additional units.`,
      subtotal: 'Subtotal',
      deliveryNote: 'Courier or pickup details confirm after fitting review. Demo mode charges $0.',
      checkoutCta: 'Proceed to demo checkout',
      checkoutTitle: 'Demo order details',
      checkoutBack: 'Return to bag',
      nameLabel: 'Full name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '012 345 678',
      handoverLabel: 'Handover method',
      pickupOption: 'Street 240 pickup (demo)',
      deliveryOption: 'Phnom Penh courier',
      addressLabel: 'Delivery address',
      addressPlaceholder: 'Street and district in Phnom Penh',
      errName: 'Enter your name to generate the demo Order ID.',
      errPhone: 'Enter 8 to 12 phone digits (example: 012 345 678) to look up this order later.',
      errAddress: 'Enter a street and district for courier delivery, or select Street 240 pickup.',
      confirmOrderCta: 'Confirm demo order',
      confirmHeading: 'Demo order recorded',
      orderIdLabel: 'Order ID',
      statusLabel: 'Current status',
      confirmBody: (orderId, phone) =>
        `Your browser saved this demo order under ${orderId}. No payment ran and no SMS left this page. Look up ${orderId} or ${phone} in the VIP Portal.`,
      trackBtn: 'Track in VIP Portal',
      continueBtn: 'Continue browsing',
    },
  },
  kh: {
    seo: {
      title: 'មាលា | សូត្រខ្មែរ អាវប៉ាក់ និងសម្លៀកបំពាក់កាត់ដេរ',
      description:
        'ឈុតសូត្រខ្មែរ អាវប៉ាក់ ហូលតាកែវ និងលីណេនប្រចាំថ្ងៃ ($68 ដល់ $320)។ ទិញឈុតមានស្រាប់ បញ្ជូនទំហំកាត់តាមតម្រូវការ ឬកក់ពេលវាស់នៅភ្នំពេញ។',
    },
    nav: {
      collections: 'សមុច្ច័យ',
      craft: 'សិប្បកម្ម',
      bespoke: 'កាត់ផ្ទាល់',
      vip: 'ផតថល VIP',
      book: 'កក់ពេលវាស់',
      bag: 'កញ្ចប់',
      langToggleAria: 'ប្តូរភាសាទៅជាអង់គ្លេស',
      menuOpen: 'ម៉ឺនុយ',
      menuClose: 'បិទ',
      mobileMenuAria: 'ម៉ឺនុយទូរស័ព្ទ',
      skip: 'រំលងទៅមាតិកា',
      homeAria: 'ទំព័រដើម មាលា',
    },
    hero: {
      line1: 'សូត្រខ្មែរ',
      line2: 'កាត់ដោយដៃ',
      support: 'សូត្រត្បាញដៃ និងអាវប៉ាក់អំបោះមាស កាត់ដេរតាមទំហំនៅភ្នំពេញ។',
      ctaPrimary: 'ទស្សនាសមុច្ច័យ',
      ctaSecondary: 'កក់ពេលវាស់',
      photo1Alt: 'រូបភាពគំរូប៉ាក់អំបោះមាសលើសូត្រពណ៌បៃតង (បណ្តុំសារមន្ទីរ Cleveland សម័យ Ottoman)',
      photo2Alt: 'សាច់សូត្រចងគោមខ្មែរពណ៌ក្រហមឈាមជ្រូក និងមាស (សារមន្ទីរ Honolulu)',
      photoCaption: 'រូបភាពគំរូអាវប៉ាក់ផ្កាចំប៉ា ពណ៌បៃតង និងមាសចាស់។',
    },
    occasions: {
      heading: 'ជ្រើសតាមឱកាស',
      all: 'គ្រប់ម៉ូដ',
      viewAll: 'មើលសមុច្ច័យទាំងអស់',
      featuredNote: 'រូបភាពសាច់សូត្រគំរូ និងការកាត់ដេរចំនួនកំណត់នៅផ្លូវ 240។',
      labels: {
        wedding: 'ពិធីមង្គលការ',
        ceremonies: 'បុណ្យប្រពៃណី',
        everyday: 'ឈុតប្រចាំថ្ងៃ',
      },
      descriptions: {
        wedding: 'អាវប៉ាក់ និងឈុតសំពត់ហូលតាកែវ ជ្រលក់ល័ក្ត និងអំបោះមាស។',
        ceremonies:
          'អាវប៉ាក់សូត្រឆៅ និងអាវក្រៅជ្រលក់ពណ៌ធម្មជាតិ សមរម្យសម្រាប់ភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរ។',
        everyday: 'ក្រណាត់លីណេនលាយសូត្រឆៅ ស្រាលត្រជាក់សម្រាប់អាកាសធាតុភ្នំពេញ។',
      },
    },
    collectionsPage: {
      heading: 'សមុច្ច័យរោងកាត់',
      intro: 'ឈុតចំនួន 6 ម៉ូដ ត្បាញនៅកោះដាច់ និងតាកែវ កាត់ដេរតាមទំហំនៅភ្នំពេញ។',
      backHome: 'ត្រឡប់ទៅទំព័រដើម',
      showingCount: (count) => `បង្ហាញ ${count} ម៉ូដ`,
    },
    craft: {
      heading: 'កីតម្បាញ ពណ៌ និងម្ជុល',
      lead: 'សិប្បករនៅកោះដាច់ និងតាកែវ ត្បាញសូត្រមួយម៉ែត្រម្តងៗលើកីឈើ។ ជ័រល័ក្ត ត្រំ និងផ្លែមក្លឿ ជ្រលក់សរសៃសូត្រឱ្យបានពណ៌ធម្មជាតិ។ ជាងកាត់ដេរនៅភ្នំពេញ បញ្ចប់គ្រប់ថ្នេរដោយដៃ។',
      overlayNote:
        'ជាងប៉ាក់ដេរភ្ជាប់អំបោះមាសលើសូត្រមន ចេញជាក្បាច់ផ្កាឈូកមួយម្ជុលម្តងៗ។ នៅខាងក្នុងអាវ ជាងកាត់ដេរលាក់គែមក្រណាត់ដោយថ្នេរបែបបារាំង រួចរុំឈុតដែលរួចរាល់ក្នុងក្រណាត់កប្បាសមិនលាបពណ៌។',
      mapTitle: 'តំបន់តម្បាញសូត្រនៅកម្ពុជា',
      mapCaption: 'តាកែវ កោះដាច់ និងរោងកាត់ភ្នំពេញ (ទីតាំងគំរូ)។',
      mapNodes: {
        kohDach: 'កោះដាច់',
        takeo: 'តាកែវ',
        phnomPenh: 'ភ្នំពេញ',
      },
      facts: [
        { label: 'តំបន់តម្បាញ', value: 'កោះដាច់ និងខេត្តតាកែវ' },
        { label: 'សរសៃវត្ថុធាតុដើម', value: 'សូត្រមន សូត្រឆៅ និងលីណេន' },
        { label: 'ល័ក្តពណ៌ធម្មជាតិ', value: 'ជ័រល័ក្ត ស្លឹកត្រំ និងផ្លែមក្លឿ' },
        { label: 'ម៉ោងកាត់ដេរ', value: '6 ដល់ 42 ម៉ោងក្នុងមួយឈុត' },
      ],
    },
    triptych: {
      line1: 'សូត្រមួយផ្ទាំង',
      line2: 'សម្រាប់បីឱកាស',
      support:
        'ពីការចូលវត្តពេលព្រឹក និងពិធីមង្គលការ ដល់ថ្ងៃក្តៅនៅភ្នំពេញ រាល់សាច់សូត្រស័ក្តិសមនឹងទីកន្លែង។',
      panel1Alt: 'រូបភាពគំរូសំបុកដង្កូវសូត្រមនពណ៌ស (រោងសិប្បកម្ម Yodgorlik ប្រទេសអ៊ូសបេគីស្ថាន)',
      panel2Alt: 'សូត្រពិដានខ្មែរក្បាច់ប្រាសាទ និងដំរីពណ៌ភ្លុក',
      panel3Alt: 'សរសៃសូត្រមាសឆៅព្យួរលើរហាត់ឈើនៅកោះដាច់',
    },
    bespoke: {
      headingLine1: 'បីដំណាក់កាល',
      headingLine2: 'នៃការកាត់ផ្ទាល់',
      stages: [
        {
          title: 'ទីមួយ ជ្រើសរើសសាច់សូត្រ។',
          body: 'ពិនិត្យរូបភាពសាច់ក្រណាត់កម្រិតច្បាស់ រួចជ្រើសសូត្រកោះដាច់ ហូលតាកែវ ឬសូត្រលាយលីណេន។',
        },
        {
          title: 'ទីពីរ កត់ត្រាទំហំខ្លួន។',
          body: 'បញ្ចូលទំហំដើមទ្រូង ចង្កេះ ត្រគាក និងប្រវែង ជាសង់ទីម៉ែត្រ ឬអ៊ីញ ឬកក់ពេលវាស់នៅហាងលើផ្លូវ 240។',
        },
        {
          title: 'ចុងក្រោយ ទទួលឈុត ឬដឹកជញ្ជូន។',
          body: 'តាមដានដំណើរការកាត់ដេរក្នុងផតថល VIP មកល្បងនៅភ្នំពេញ ឬជ្រើសសេវាដឹកជញ្ជូន។',
        },
      ],
      cta: 'ចាប់ផ្តើមកាត់តាមតម្រូវការ',
      img1Alt: 'ក្រណាត់សំពត់សូត្រខ្មែរក្បាច់ពេជ្រពណ៌ក្រហមល័ក្ត និងមាស (សារមន្ទីរ Cleveland)',
      img2Alt: 'សិប្បករខ្មែរស្រាវសូត្រមាសក្បែរឆ្នាំងដង្កូវសូត្រនៅកោះដាច់',
      img3Alt: 'សូត្រពិដានខ្មែរក្បាច់ដំរីពណ៌ភ្លុក និងប្រាសាទ',
    },
    vip: {
      heading: 'តាមដានការកុម្ម៉ង់ VIP',
      headingShort: 'តាមដានឈុតរបស់អ្នក',
      disclaimer: 'ទិន្នន័យបង្ហាញសាកល្បង រក្សាទុកក្នុងកម្មវិធីរុករកនេះ។',
      prompt: 'បញ្ចូលលេខទូរស័ព្ទ ឬលេខកុម្ម៉ង់ ដើម្បីពិនិត្យដំណើរការកាត់ដេរ។',
      placeholder: '012 345 678 ឬ ML-2026-0104',
      inputLabel: 'លេខទូរស័ព្ទ ឬលេខកុម្ម៉ង់',
      submit: 'ពិនិត្យស្ថានភាព',
      clear: 'សម្អាត',
      demoHintsLabel: 'លេខគំរូ:',
      sessionOrdersLabel: 'ការកុម្ម៉ង់ដែលបានរក្សាទុក:',
      openFullPortal: 'បើកផតថល VIP ពេញលេញ',
      emptyTitle: 'មិនទាន់មានលទ្ធផល',
      emptyBody:
        'បញ្ចូលលេខទូរស័ព្ទ ឬលេខកុម្ម៉ង់ខាងលើ ឬចុចលេខគំរូណាមួយ ដើម្បីមើលស្ថានភាពកាត់ដេរ។',
      notFoundTitle: 'រកមិនឃើញការកុម្ម៉ង់នេះទេ',
      notFoundBody:
        'សូមពិនិត្យលេខឡើងវិញ ហើយសាកល្បងទម្រង់ពេញ ML-2026-XXXX ឬលេខទូរស័ព្ទ ឬចុចលេខគំរូខាងលើ។',
      localNote: 'ការកុម្ម៉ង់ និងការកក់ពេលវាស់ក្នុងកម្មវិធីរុករកនេះ បង្ហាញនៅទីនេះភ្លាមៗ។',
      orderIdLabel: 'លេខកុម្ម៉ង់',
      clientLabel: 'អតិថិជន (គំរូ)',
      garmentLabel: 'ម៉ូដឈុត',
      modeLabel: 'ប្រភេទកុម្ម៉ង់',
      updatedLabel: 'ធ្វើបច្ចុប្បន្នភាព',
      etaLabel: 'ថ្ងៃបញ្ចប់ប៉ាន់ស្មាន',
      timelineLabel: 'កំណត់ត្រាដំណើរការ',
      itemsLabel: 'មុខទំនិញ',
      measurementsHeading: 'រង្វាស់ខ្លួន',
      addressLabel: 'វិធីទទួល',
      totalLabel: 'តម្លៃសរុប (គំរូ)',
      backHome: 'ត្រឡប់ទៅទំព័រដើម',
      modeRtw: (size) => `មានស្រាប់ ទំហំ ${size}`,
      modeCustom: 'កាត់តាមតម្រូវការ',
      modeFitting: 'កក់ពេលវាស់នៅហាង',
      statusLabels: {
        tailoring: {
          kh: 'កំពុងកាត់ដេរ',
          en: 'Tailoring',
          desc: 'ជាងកាត់ដេរកំពុងកាត់ និងដេរសាច់សូត្ររបស់អ្នកនៅភ្នំពេញ។',
        },
        ready: {
          kh: 'រួចរាល់',
          en: 'Ready',
          desc: 'ឈុតអ៊ុតរួចរាល់ និងរក្សាក្នុងក្រណាត់កប្បាស រង់ចាំការមកទទួល ឬដឹកជញ្ជូន។',
        },
        delivery: {
          kh: 'កំពុងដឹកជញ្ជូន',
          en: 'Out for Delivery',
          desc: 'អ្នកដឹកជញ្ជូននៅភ្នំពេញកំពុងនាំយកកញ្ចប់អាវទៅកាន់អាសយដ្ឋានរបស់អ្នក។',
        },
      },
    },
    pdp: {
      backCollections: 'ត្រឡប់ទៅសមុច្ច័យ',
      ceremonialTag: 'ឈុតមង្គលការ',
      provenanceTitle: 'ប្រភពសាច់ក្រណាត់',
      careTitle: 'ការថែទាំ',
      leadTimeLabel: 'រយៈពេលកាត់ដេរ',
      hoursLabel: 'ម៉ោងការងារ',
      daysSuffix: (n) => `${n} ថ្ងៃ`,
      hoursSuffix: (n) => `${n} ម៉ោង`,
      colorwayLabel: 'ពណ៌',
      relatedHeading: 'ម៉ូដឱកាសផ្សេង',
      galleryLabel: 'រូបភាពសាច់ក្រណាត់',
      plateGarment: 'រូបភាពឈុត',
      plateMacro: 'សាច់ក្រណាត់ជិត',
      macroNoteLabel: 'កំណត់សម្គាល់សាច់ក្រណាត់',
      zoom: {
        loupeLabel: 'កញ្ចក់ពង្រីក',
        loupeCircle: 'កញ្ចក់មូល',
        loupeSquare: 'កញ្ចក់ជ្រុង',
        reset: 'ត្រឡប់ 1x',
        zoomLevel: (level) => `${level}x`,
        hintDesktop:
          'ដាក់ទស្សន៍ទ្រនិចដើម្បីពង្រីក ឬជ្រើស 2.2x / 3.5x រួចទាញមើល។ ព្រួញផ្លាស់ទី និង Esc បិទ។',
        hintTouch: 'ជ្រើស 2.2x ឬ 3.5x រួចអូសលើក្រណាត់ដើម្បីពិនិត្យថ្នេរ។',
        ariaLive: (level) => `កម្រិតពង្រីក ${level}x`,
        ariaContainer: 'ផ្ទាំងពិនិត្យសាច់ក្រណាត់កម្រិតច្បាស់',
      },
      tabRtw: 'មានស្រាប់',
      tabCustom: 'កាត់តាមតម្រូវការ',
      rtw: {
        selectSize: 'ជ្រើសទំហំ',
        inStock: (count) => `នៅសល់ ${count} ឈុត`,
        lowStock: (count) => `សល់តិច: ${count} ឈុត`,
        outOfStock: 'អស់ស្តុក។ សូមជ្រើសរើសការកាត់តាមតម្រូវការ។',
        shippingNote: 'ដឹកចេញពីរោងកាត់ផ្លូវ 240 ក្នុងរយៈពេល 2 ថ្ងៃ (ស្តុកគំរូ)។',
        addCta: 'បញ្ចូលទៅកញ្ចប់',
        addedConfirm: 'បានបញ្ចូលទៅកញ្ចប់។',
        openBag: 'បើកកញ្ចប់',
        sizeGuideToggle: 'តារាងទំហំ',
        sizeGuideTitle: 'ទំហំអាវរួចរាល់',
        colSize: 'ទំហំ',
        colBust: 'ទំហំដើមទ្រូង',
        colWaist: 'ចង្កេះ',
        colHip: 'ត្រគាក',
        colLength: 'ប្រវែង',
        sizeGuideNote: 'ចុចប្តូរ cm ឬ in ខាងលើដើម្បីគណនាតារាងទំហំ។',
      },
      custom: {
        subMeasure: 'បញ្ចូលទំហំខ្លួន',
        subFitting: 'កក់ពេលវាស់នៅហាង',
        leadNote: (days) => `ជាងកាត់ដេរតាមទំហំរបស់អ្នកក្នុងរយៈពេល ${days} ថ្ងៃ ក្រោយបញ្ជាក់ការកុម្ម៉ង់។`,
        unitToggle: 'ខ្នាតរង្វាស់',
        bust: 'ទំហំដើមទ្រូង',
        waist: 'ចង្កេះ',
        hip: 'ត្រគាក',
        length: 'ប្រវែង',
        notes: 'កំណត់សម្គាល់បន្ថែម (មិនបង្ខំ)',
        notesPlaceholder: 'ឧទាហរណ៍: ទុកស្មាធំបន្តិចសម្រាប់ពាក់ចូលវត្ត',
        submit: 'បញ្ចូលការកាត់តាមតម្រូវការទៅកញ្ចប់',
        fittingShortcut: 'មិនប្រាកដពីរបៀបវាស់? កក់ពេលវាស់នៅហាង។',
        addedConfirm: 'បានបញ្ចូលការកាត់តាមតម្រូវការទៅកញ្ចប់។',
        rangeHint: (min, max, unit) => `${min} ដល់ ${max} ${unit}`,
        errRequired: (field) => `សូមបញ្ចូលតួលេខ${field} មុនបញ្ចូលទៅកញ្ចប់។`,
        errNumeric: (field) => `សូមបញ្ចូលតែលេខសម្រាប់${field} (ឧទាហរណ៍: 88 ឬ 88.5)។`,
        errPositive: (field) => `សូមបញ្ចូលលេខវិជ្ជមានសម្រាប់${field} (ឧទាហរណ៍: 88 ឬ 88.5)។`,
        errRange: (field, min, max, unit) =>
          `${field}ហួសកម្រិតពុម្ព (${min} ដល់ ${max} ${unit})។ សូមពិនិត្យខ្សែម៉ែត្រ ឬកក់ពេលវាស់។`,
        summaryHeading: 'សេចក្តីសង្ខេបទំហំ',
      },
      fitting: {
        heading: 'កក់ពេលវាស់ខ្លួនផ្ទាល់',
        intro:
          'ជួបជាងកាត់ដេរមាលានៅផ្លូវ 240 (អាសយដ្ឋានសាកល្បង) ដើម្បីពិនិត្យដុំសូត្រ និងកត់ត្រាទំហំខ្លួន។',
        dateLabel: 'ជ្រើសថ្ងៃខែ',
        closedHint: 'ហាងបិទរៀងរាល់ថ្ងៃចន្ទ និងថ្ងៃដែលបានកន្លងផុត។',
        slotLabel: 'ជ្រើសម៉ោងណាត់',
        prevMonth: 'ខែមុន',
        nextMonth: 'ខែបន្ទាប់',
        weekdays: ['ចន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហ', 'សុក្រ', 'សៅរ៍', 'អាទិ'],
        nameLabel: 'ឈ្មោះពេញ',
        namePlaceholder: 'ឈ្មោះរបស់អ្នក',
        phoneLabel: 'លេខទូរស័ព្ទ',
        phonePlaceholder: '012 345 678',
        noteLabel: 'កំណត់សម្គាល់ (មិនបង្ខំ)',
        notePlaceholder: 'កាលបរិច្ឆេទពិធី ឬពណ៌ដែលចង់បាន',
        submit: 'បញ្ជាក់ការកក់សាកល្បង',
        errDate: 'សូមជ្រើសថ្ងៃណាត់ពីថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ។',
        errSlot: 'សូមជ្រើសម៉ោងណាត់មួយ មុនចុចបញ្ជាក់។',
        errName: 'សូមបញ្ចូលឈ្មោះរបស់អ្នក ដើម្បីឱ្យជាងកាត់ដេរងាយស្រួលទទួល។',
        errPhone: 'សូមបញ្ចូលលេខទូរស័ព្ទត្រឹមត្រូវ (8 ដល់ 12 ខ្ទង់ ឧ. 012 345 678)។',
        confirmTitle: 'បានកក់ពេលវាស់រួចរាល់ (សាកល្បង)',
        confirmBody: (ref, date, slot, garment) =>
          `លេខយោង ${ref}: ថ្ងៃទី ${date} ម៉ោង ${slot} សម្រាប់ ${garment}។ រក្សាទុកក្នុងកម្មវិធីរុករក គ្មានសារ SMS ផ្ញើចេញទេ។`,
        trackBtn: 'តាមដានក្នុងផតថល VIP',
        changeBtn: 'កក់ម៉ោងផ្សេង',
      },
    },
    contact: {
      statement:
        'មកពិនិត្យដុំសូត្រនៅខណ្ឌដូនពេញ សម្រាប់ពិធីមង្គលការ បុណ្យប្រពៃណី ឬកាត់ផ្ទាល់។',
      portraitAlt: 'ក្រណាត់សំពត់សូត្រខ្មែរក្បាច់ពេជ្រពណ៌ក្រហមល័ក្ត និងមាស',
      question: 'ចង់ពិនិត្យក្រណាត់សូត្រទេ?',
      emailLabel: 'atelier@mealea-demo.example',
      bookLink: 'កក់ពេលវាស់',
      trackLink: 'តាមដានការកុម្ម៉ង់',
      addressLine: 'ផ្លូវ 240 ខណ្ឌដូនពេញ ភ្នំពេញ (គំរូ)។ ឆ្លើយតបក្នុងមួយថ្ងៃ។',
    },
    footer: {
      addressHead: 'អាសយដ្ឋានហាង (គំរូ)',
      addressLines: [
        'រោងកាត់ មាលា',
        'ផ្លូវ 240 ខណ្ឌដូនពេញ',
        'រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា',
        'អាសយដ្ឋានគំរូសម្រាប់បញ្ជាក់',
      ],
      navHead: 'តំណភ្ជាប់',
      contactHead: 'ទំនាក់ទំនង (គំរូ)',
      contactLines: [
        '+855 23 000 000 (គំរូ)',
        'Telegram: @mealea.demo',
        'Instagram: @mealea.atelier.demo',
      ],
      contactEmail: 'atelier@mealea-demo.example',
      hoursHead: 'ម៉ោងបើកទ្វារ',
      hoursLines: [
        'អង្គារ ដល់ អាទិត្យ: 09:00 ដល់ 19:00',
        'ថ្ងៃចន្ទ: បិទទ្វារ',
        'វាស់ខ្លួនផ្ទាល់តាមការកក់',
      ],
      legal:
        '© 2026 មាលា (MEALEA Atelier)។ វេបសាយបង្ហាញសាកល្បង។ ការកុម្ម៉ង់ ទំហំខ្លួន និងការកក់ រក្សាទុកក្នុងកម្មវិធីរុករកតែប៉ុណ្ណោះ។',
      creditsToggle: 'ប្រភពរូបភាព',
      creditsTitle: 'ប្រភពរូបភាពសូត្រគំរូ',
      creditsIntro:
        'រូបភាពបង្ហាញសាកល្បងដកស្រង់ពីបណ្តុំអាជ្ញាប័ណ្ណបើកទូលាយ (CC0, CC BY, CC BY-SA) តាម Wikimedia Commons សារមន្ទីរសិល្បៈ Cleveland និង Honolulu។ រូបភាពសារមន្ទីរក្រៅប្រទេសមួយចំនួនប្រើជាឯកសារយោងសម្រាប់ក្បាច់ប៉ាក់ និងសំបុកដង្កូវសូត្រ។',
      creditsClose: 'បិទប្រភពរូបភាព',
      wordmarkText: 'មាលា',
    },
    bag: {
      title: 'កញ្ចប់ទំនិញ',
      count: (n) => `${n} មុខ`,
      close: 'បិទកញ្ចប់',
      emptyTitle: 'កញ្ចប់ទំនិញទទេ',
      emptyBody: 'បញ្ចូលឈុតមានស្រាប់ ឬកត់ត្រាទំហំកាត់តាមតម្រូវការ ពីទំព័រម៉ូដណាមួយ។',
      emptyCta: 'ទស្សនាសមុច្ច័យ',
      modeRtw: (size) => `មានស្រាប់ ទំហំ ${size}`,
      modeCustom: (days) => `កាត់តាមតម្រូវការ (${days} ថ្ងៃ)`,
      measureSummary: (b, w, h, l, unit) =>
        `ទ្រូង ${b} / ចង្កេះ ${w} / ត្រគាក ${h} / ប្រវែង ${l} ${unit}`,
      remove: 'ដកចេញ',
      decreaseQty: 'បន្ថយចំនួន',
      increaseQty: 'បន្ថែមចំនួន',
      qtyLimit: (max) =>
        `ដល់ចំនួនស្តុកគំរូ (${max} ឈុត)។ ជ្រើសកាត់តាមតម្រូវការសម្រាប់ចំនួនបន្ថែម។`,
      subtotal: 'សរុបបឋម',
      deliveryNote:
        'សេវាដឹកជញ្ជូន ឬការមកទទួល បញ្ជាក់ក្រោយពិនិត្យការកក់។ របៀបសាកល្បងមិនគិតប្រាក់ទេ។',
      checkoutCta: 'បន្តទៅទូទាត់សាកល្បង',
      checkoutTitle: 'ព័ត៌មានការកុម្ម៉ង់សាកល្បង',
      checkoutBack: 'ត្រឡប់ទៅកញ្ចប់',
      nameLabel: 'ឈ្មោះពេញ',
      namePlaceholder: 'ឈ្មោះរបស់អ្នក',
      phoneLabel: 'លេខទូរស័ព្ទ',
      phonePlaceholder: '012 345 678',
      handoverLabel: 'វិធីទទួលឈុត',
      pickupOption: 'មកទទួលនៅផ្លូវ 240 (គំរូ)',
      deliveryOption: 'ដឹកជញ្ជូនក្នុងភ្នំពេញ',
      addressLabel: 'អាសយដ្ឋានដឹកជញ្ជូន',
      addressPlaceholder: 'ផ្លូវ និងខណ្ឌនៅភ្នំពេញ',
      errName: 'សូមបញ្ចូលឈ្មោះដើម្បីបង្កើតលេខកុម្ម៉ង់គំរូ។',
      errPhone: 'សូមបញ្ចូលលេខទូរស័ព្ទ 8 ដល់ 12 ខ្ទង់ (ឧ. 012 345 678) ដើម្បីតាមដានការកុម្ម៉ង់។',
      errAddress: 'សូមបញ្ចូលផ្លូវ និងខណ្ឌសម្រាប់ការដឹកជញ្ជូន ឬជ្រើសមកទទួលនៅផ្លូវ 240។',
      confirmOrderCta: 'បញ្ជាក់ការកុម្ម៉ង់សាកល្បង',
      confirmHeading: 'បានកត់ត្រាការកុម្ម៉ង់សាកល្បង',
      orderIdLabel: 'លេខកុម្ម៉ង់',
      statusLabel: 'ស្ថានភាពបច្ចុប្បន្ន',
      confirmBody: (orderId, phone) =>
        `កម្មវិធីរុករកបានរក្សាទុកការកុម្ម៉ង់គំរូលេខ ${orderId}។ គ្មានការកាត់ប្រាក់ និងគ្មានសារ SMS ផ្ញើចេញទេ។ ពិនិត្យលេខ ${orderId} ឬ ${phone} ក្នុងផតថល VIP។`,
      trackBtn: 'តាមដានក្នុងផតថល VIP',
      continueBtn: 'បន្តទស្សនា',
    },
  },
};
