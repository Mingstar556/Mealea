import type { BagItem, CustomMeasurements, DemoOrder, GarmentSize, OrderStatus } from '../types';
import {
  formatIsoDate,
  formatLocalizedDateObj,
  generateOrderId,
  normalizePhone,
  readStorage,
  writeStorage,
} from '../lib/utils';
import { getGarmentBySlug } from './catalog';

const ORDERS_STORAGE_KEY = 'mealea_demo_orders_v1';
const BAG_STORAGE_KEY = 'mealea_demo_bag_v1';

export const SEEDED_DEMO_ORDERS: DemoOrder[] = [
  {
    orderId: 'ML-2026-0104',
    isSeeded: true,
    clientName: { en: 'Chantha Sok', kh: 'សុខ ចន្ថា' },
    phone: '012 345 678',
    phoneNormalized: '012345678',
    garmentSlug: 'champa-av-pak-jacket',
    mode: 'custom',
    measurements: {
      unit: 'cm',
      bust: 88,
      waist: 70,
      hip: 94,
      length: 59,
      notes: 'Leave 1 cm shoulder ease.',
    },
    status: 'tailoring',
    progressNote: {
      en: 'Gold couching finished on collar; French side seams scheduled next.',
      kh: 'ប៉ាក់អំបោះមាសលើកអាវរួចរាល់ កំពុងបន្តដេរលាក់ថ្នេរចំហៀង។',
    },
    updatedLabel: { en: '26 Dec 2026, 15:40', kh: '26 ធ្នូ 2026, 15:40' },
    updatedIso: '2026-12-26',
    etaLabel: { en: '8 Jan 2027', kh: '8 មករា 2027' },
    etaIso: '2027-01-08',
    events: [
      {
        status: 'tailoring',
        dateLabel: '26 Dec 2026',
        dateIso: '2026-12-26',
        note: {
          en: 'Collar gold lotus couching completed at Street 240 table.',
          kh: 'ប៉ាក់ក្បាច់ផ្កាឈូកលើកអាវរួចរាល់នៅផ្លូវ 240។',
        },
      },
    ],
  },
  {
    orderId: 'ML-2026-0118',
    isSeeded: true,
    clientName: { en: 'Vicheka Heng', kh: 'ហេង វិច្ឆិកា' },
    phone: '098 765 432',
    phoneNormalized: '098765432',
    garmentSlug: 'takeo-hol-sampot-set',
    mode: 'custom',
    measurements: {
      unit: 'cm',
      bust: 90,
      waist: 72,
      hip: 96,
      length: 102,
    },
    handover: 'pickup',
    status: 'ready',
    progressNote: {
      en: 'Rolled sbai hems complete. Packed inside unbleached muslin for Street 240 pickup.',
      kh: 'ដេរគែមរមូរស្បៃរួចរាល់។ វេចខ្ចប់ក្នុងក្រណាត់កប្បាស រង់ចាំមកទទួលនៅផ្លូវ 240។',
    },
    updatedLabel: { en: '27 Dec 2026, 09:15', kh: '27 ធ្នូ 2026, 09:15' },
    updatedIso: '2026-12-27',
    etaLabel: { en: 'Ready for pickup', kh: 'រួចរាល់សម្រាប់ទទួល' },
    events: [
      {
        status: 'tailoring',
        dateLabel: '18 Dec 2026',
        dateIso: '2026-12-18',
        note: {
          en: 'Takeo Hol panels cut and matched along weft bands.',
          kh: 'កាត់ផ្គុំសាច់ហូលតាកែវតាមជួរក្បាច់។',
        },
      },
      {
        status: 'ready',
        dateLabel: '27 Dec 2026',
        dateIso: '2026-12-27',
        note: {
          en: 'Final steam press complete; resting in unbleached muslin.',
          kh: 'អ៊ុតចំហាយរួចរាល់ និងវេចខ្ចប់ក្នុងក្រណាត់កប្បាស។',
        },
      },
    ],
  },
  {
    orderId: 'ML-2026-0129',
    isSeeded: true,
    clientName: { en: 'Sopheaktra Meas', kh: 'មាស សុភ័ក្ត្រា' },
    phone: '017 224 890',
    phoneNormalized: '017224890',
    garmentSlug: 'prek-leap-silk-wrap-jacket',
    mode: 'rtw',
    size: 'M',
    handover: 'delivery',
    deliveryAddress: 'Street 63, BKK1, Phnom Penh (demo)',
    status: 'delivery',
    progressNote: {
      en: 'Dispatched from Daun Penh atelier by local courier. Call 017 224 890 on arrival.',
      kh: 'ចេញពីរោងកាត់ដូនពេញតាមអ្នកដឹកជញ្ជូន។ ទូរស័ព្ទទៅ 017 224 890 ពេលដល់ទីតាំង។',
    },
    updatedLabel: { en: '27 Dec 2026, 10:05', kh: '27 ធ្នូ 2026, 10:05' },
    updatedIso: '2026-12-27',
    etaLabel: { en: 'Today before 17:00', kh: 'ថ្ងៃនេះមុនម៉ោង 17:00' },
    events: [
      {
        status: 'tailoring',
        dateLabel: '25 Dec 2026',
        dateIso: '2026-12-25',
        note: {
          en: 'Batch garment checked for horn toggle tension and seams.',
          kh: 'ត្រួតពិនិត្យឡេវ និងថ្នេរអាវក្នុងស្តុក។',
        },
      },
      {
        status: 'ready',
        dateLabel: '26 Dec 2026',
        dateIso: '2026-12-26',
        note: {
          en: 'Wrapped in muslin cloth with care sheet.',
          kh: 'ខ្ចប់ក្នុងក្រណាត់កប្បាសជាមួយក្រដាសណែនាំការថែទាំ។',
        },
      },
      {
        status: 'delivery',
        dateLabel: '27 Dec 2026',
        dateIso: '2026-12-27',
        note: {
          en: 'Handed to Phnom Penh courier from Street 240.',
          kh: 'ប្រគល់ជូនអ្នកដឹកជញ្ជូននៅភ្នំពេញពីផ្លូវ 240។',
        },
      },
    ],
  },
];

export function loadUserOrders(): DemoOrder[] {
  const raw = readStorage<Array<Omit<DemoOrder, 'itemsSummary'> & { itemsSummary?: DemoOrder['itemsSummary'] | string }>>(
    ORDERS_STORAGE_KEY,
    [],
  );
  return raw.map((order) => ({
    ...order,
    itemsSummary:
      typeof order.itemsSummary === 'string'
        ? { en: order.itemsSummary, kh: order.itemsSummary }
        : order.itemsSummary,
  }));
}

export function loadAllOrders(): DemoOrder[] {
  const custom = loadUserOrders();
  return [...custom, ...SEEDED_DEMO_ORDERS];
}

export function saveUserOrder(order: DemoOrder): DemoOrder[] {
  const current = loadUserOrders();
  const next = [order, ...current.filter((item) => item.orderId !== order.orderId)];
  writeStorage(ORDERS_STORAGE_KEY, next);
  return [...next, ...SEEDED_DEMO_ORDERS];
}

export function loadBag(): BagItem[] {
  return readStorage<BagItem[]>(BAG_STORAGE_KEY, []);
}

export function saveBag(items: BagItem[]): void {
  writeStorage(BAG_STORAGE_KEY, items);
}

export function lookupOrders(query: string, orders: DemoOrder[]): DemoOrder[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const upper = trimmed.toUpperCase();
  const byId = orders.filter((order) => order.orderId.toUpperCase() === upper);
  if (byId.length > 0) return byId;

  const normalizedQuery = normalizePhone(trimmed);
  if (normalizedQuery.length >= 7) {
    const byPhone = orders.filter(
      (order) =>
        order.phoneNormalized === normalizedQuery ||
        order.phoneNormalized.endsWith(normalizedQuery) ||
        normalizedQuery.endsWith(order.phoneNormalized),
    );
    if (byPhone.length > 0) return byPhone;
  }

  return orders.filter((order) => order.orderId.toUpperCase().includes(upper));
}

export function createOrderFromBag(params: {
  items: BagItem[];
  clientName: string;
  phone: string;
  handover: 'pickup' | 'delivery';
  address?: string;
  existingOrders: DemoOrder[];
}): DemoOrder {
  const existingIds = new Set(params.existingOrders.map((o) => o.orderId));
  const orderId = generateOrderId(existingIds);
  const first = params.items[0];
  const hasCustom = params.items.some((item) => item.mode === 'custom');
  const status: OrderStatus = hasCustom ? 'tailoring' : 'ready';
  const totalUsd = params.items.reduce((sum, item) => sum + item.unitPriceUsd * item.quantity, 0);

  const now = new Date();
  const todayIso = formatIsoDate(now);
  const todayEn = formatLocalizedDateObj(now, 'en');
  const todayKh = formatLocalizedDateObj(now, 'kh');

  const garment = first ? getGarmentBySlug(first.garmentSlug) : undefined;
  const maxLead = params.items.reduce((acc, item) => {
    const rec = getGarmentBySlug(item.garmentSlug);
    return Math.max(acc, item.mode === 'custom' ? rec?.leadTimeDays ?? 14 : 2);
  }, 2);

  const etaDate = new Date();
  etaDate.setDate(etaDate.getDate() + maxLead);
  const etaIso = formatIsoDate(etaDate);
  const etaEn = formatLocalizedDateObj(etaDate, 'en');
  const etaKh = formatLocalizedDateObj(etaDate, 'kh');

  const summaryEn = params.items
    .map((item) => {
      const rec = getGarmentBySlug(item.garmentSlug);
      const label = rec ? rec.name.en : item.garmentSlug;
      const spec = item.mode === 'rtw' ? ` (${item.size || 'M'})` : ' (Custom)';
      return `${label}${spec} x${item.quantity}`;
    })
    .join(', ');

  const summaryKh = params.items
    .map((item) => {
      const rec = getGarmentBySlug(item.garmentSlug);
      const label = rec ? rec.name.kh : item.garmentSlug;
      const spec = item.mode === 'rtw' ? ` (${item.size || 'M'})` : ' (កាត់តាមតម្រូវការ)';
      return `${label}${spec} x${item.quantity}`;
    })
    .join(' / ');

  return {
    orderId,
    isSeeded: false,
    clientName: { en: params.clientName.trim(), kh: params.clientName.trim() },
    phone: params.phone.trim(),
    phoneNormalized: normalizePhone(params.phone),
    garmentSlug: first?.garmentSlug ?? 'champa-av-pak-jacket',
    garmentTitle: garment?.name,
    mode: hasCustom ? 'custom' : 'rtw',
    size: first?.size as GarmentSize | undefined,
    measurements: first?.measurements as CustomMeasurements | undefined,
    handover: params.handover,
    deliveryAddress: params.address?.trim() || undefined,
    itemsSummary: { en: summaryEn, kh: summaryKh },
    totalUsd,
    status,
    progressNote: hasCustom
      ? {
          en: 'Demo custom order recorded. Pattern drafting queued for Phnom Penh workshop.',
          kh: 'បានកត់ត្រាការកុម្ម៉ង់កាត់តាមតម្រូវការសាកល្បង។ កំពុងរៀបចំពុម្ពនៅភ្នំពេញ។',
        }
      : {
          en:
            params.handover === 'pickup'
              ? 'Demo Ready-to-Wear batch reserved for Street 240 pickup.'
              : 'Demo Ready-to-Wear batch wrapped for Phnom Penh courier review.',
          kh:
            params.handover === 'pickup'
              ? 'បានកក់ឈុតមានស្រាប់សាកល្បងសម្រាប់មកទទួលនៅផ្លូវ 240។'
              : 'បានរៀបចំឈុតមានស្រាប់សាកល្បងសម្រាប់ការដឹកជញ្ជូននៅភ្នំពេញ។',
        },
    updatedLabel: { en: `${todayEn} (demo)`, kh: `${todayKh} (សាកល្បង)` },
    updatedIso: todayIso,
    etaLabel: { en: etaEn, kh: etaKh },
    etaIso,
    events: [
      {
        status,
        dateLabel: todayEn,
        dateIso: todayIso,
        note: hasCustom
          ? {
              en: 'Custom measurements saved locally in browser storage.',
              kh: 'ទំហំកាត់តាមតម្រូវការរក្សាទុកក្នុងកម្មវិធីរុករក។',
            }
          : {
              en: 'Ready-to-Wear order recorded locally in browser storage.',
              kh: 'ការកុម្ម៉ង់ឈុតមានស្រាប់រក្សាទុកក្នុងកម្មវិធីរុករក។',
            },
      },
    ],
  };
}

export function createFittingOrder(params: {
  garmentSlug: string;
  fittingDate: string;
  fittingSlot: string;
  clientName: string;
  phone: string;
  notes?: string;
  existingOrders: DemoOrder[];
}): DemoOrder {
  const existingIds = new Set(params.existingOrders.map((o) => o.orderId));
  const orderId = generateOrderId(existingIds);
  const garment = getGarmentBySlug(params.garmentSlug);
  const now = new Date();
  const todayIso = formatIsoDate(now);
  const todayEn = formatLocalizedDateObj(now, 'en');
  const todayKh = formatLocalizedDateObj(now, 'kh');
  const noteText = params.notes?.trim();

  return {
    orderId,
    isSeeded: false,
    clientName: { en: params.clientName.trim(), kh: params.clientName.trim() },
    phone: params.phone.trim(),
    phoneNormalized: normalizePhone(params.phone),
    garmentSlug: params.garmentSlug,
    garmentTitle: garment?.name,
    mode: 'fitting',
    fittingDate: params.fittingDate,
    fittingSlot: params.fittingSlot,
    handover: 'pickup',
    itemsSummary: noteText ? { en: noteText, kh: noteText } : undefined,
    status: 'tailoring',
    progressNote: {
      en: `In-store fitting booked for ${params.fittingDate} at ${params.fittingSlot} on Street 240 (demo).`,
      kh: `បានកក់ពេលវាស់នៅហាងថ្ងៃទី ${params.fittingDate} ម៉ោង ${params.fittingSlot} នៅផ្លូវ 240 (គំរូ)។`,
    },
    updatedLabel: { en: `${todayEn} (demo)`, kh: `${todayKh} (សាកល្បង)` },
    updatedIso: todayIso,
    etaLabel: {
      en: `${params.fittingDate}, ${params.fittingSlot}`,
      kh: `${params.fittingDate}, ${params.fittingSlot}`,
    },
    etaIso: params.fittingDate,
    events: [
      {
        status: 'tailoring',
        dateLabel: todayEn,
        dateIso: todayIso,
        note: {
          en: `Fitting reserved for ${params.fittingDate} at ${params.fittingSlot}. No SMS sent.`,
          kh: `បានកក់ពេលវាស់ថ្ងៃទី ${params.fittingDate} ម៉ោង ${params.fittingSlot}។ គ្មានសារ SMS ផ្ញើចេញទេ។`,
        },
      },
    ],
  };
}
