export type Lang = 'en' | 'kh';

export interface LocalizedText {
  en: string;
  kh: string;
}

export type OccasionSlug = 'wedding' | 'ceremonies' | 'everyday';
export type GarmentSize = 'S' | 'M' | 'L';
export type OrderStatus = 'tailoring' | 'ready' | 'delivery';
export type MeasureUnit = 'cm' | 'in';

export interface GarmentFrame {
  src: string;
  alt: LocalizedText;
  label: LocalizedText;
  isMacro?: boolean;
  objectPosition?: string;
}

export interface GarmentRecord {
  slug: string;
  name: LocalizedText;
  occasion: OccasionSlug;
  priceUsd: number;
  colorway: LocalizedText;
  shortLine: LocalizedText;
  provenance: LocalizedText;
  care: LocalizedText;
  stock: Record<GarmentSize, number>;
  leadTimeDays: number;
  tailoringHours: number;
  macroCaption: LocalizedText;
  primaryImage: string;
  primaryAlt: LocalizedText;
  macroImage: string;
  macroAlt: LocalizedText;
  detailImage: string;
  detailAlt: LocalizedText;
  detailLabel: LocalizedText;
  isCeremonial?: boolean;
}

export interface CustomMeasurements {
  unit: MeasureUnit;
  bust: number;
  waist: number;
  hip: number;
  length: number;
  notes?: string;
}

export interface BagItem {
  id: string;
  garmentSlug: string;
  mode: 'rtw' | 'custom';
  size?: GarmentSize;
  measurements?: CustomMeasurements;
  quantity: number;
  unitPriceUsd: number;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  dateLabel: string;
  dateIso?: string;
  note: LocalizedText;
}

export interface DemoOrder {
  orderId: string;
  isSeeded?: boolean;
  clientName: LocalizedText;
  phone: string;
  phoneNormalized: string;
  garmentSlug: string;
  garmentTitle?: LocalizedText;
  mode: 'rtw' | 'custom' | 'fitting';
  size?: GarmentSize;
  measurements?: CustomMeasurements;
  fittingDate?: string;
  fittingSlot?: string;
  handover?: 'pickup' | 'delivery';
  deliveryAddress?: string;
  itemsSummary?: LocalizedText;
  totalUsd?: number;
  status: OrderStatus;
  progressNote: LocalizedText;
  updatedLabel: LocalizedText;
  updatedIso?: string;
  etaLabel: LocalizedText;
  etaIso?: string;
  events: OrderTimelineEvent[];
}

export const MEASURE_LIMITS_CM = {
  bust: { min: 65, max: 145 },
  waist: { min: 50, max: 130 },
  hip: { min: 70, max: 155 },
  length: { min: 40, max: 170 },
} as const;

export type MeasureField = keyof typeof MEASURE_LIMITS_CM;
