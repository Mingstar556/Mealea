import type { Lang, MeasureField, MeasureUnit } from '../types';
import { MEASURE_LIMITS_CM } from '../types';

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${normalizedBase}${cleanPath}`;
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(0)}`;
}

/**
 * Normalizes Cambodian and international phone strings so lookups match
 * regardless of spaces, hyphens, parentheses, or +855 country code.
 */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('855') && digits.length >= 11) {
    const local = digits.slice(3);
    return local.startsWith('0') ? local : `0${local}`;
  }
  return digits;
}

/**
 * Rejects alphabetic or unexpected symbols before checking digit length (8 to 12).
 */
export function isValidPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!/^[+\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 12;
}

export function cmToIn(cm: number): number {
  return Math.round((cm / 2.54) * 10) / 10;
}

export function inToCm(inches: number): number {
  return Math.round(inches * 2.54 * 2) / 2;
}

export function getMeasureBounds(field: MeasureField, unit: MeasureUnit): { min: number; max: number } {
  const cm = MEASURE_LIMITS_CM[field];
  if (unit === 'cm') {
    return { min: cm.min, max: cm.max };
  }
  return {
    min: Math.floor((cm.min / 2.54) * 2) / 2,
    max: Math.ceil((cm.max / 2.54) * 2) / 2,
  };
}

export function generateOrderId(existingIds: Set<string>): string {
  for (let i = 0; i < 40; i += 1) {
    const num = Math.floor(200 + Math.random() * 8799);
    const candidate = `ML-2026-${num < 1000 ? `0${num}` : String(num)}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `ML-2026-${String(Date.now()).slice(-4)}`;
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures cleanly.
  }
}

function twoDigit(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export function formatIsoDate(date: Date): string {
  return `${date.getFullYear()}-${twoDigit(date.getMonth() + 1)}-${twoDigit(date.getDate())}`;
}

const MONTH_NAMES_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const MONTH_SHORT_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MONTH_NAMES_KH = [
  'មករា',
  'កុម្ភៈ',
  'មីនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
];

export function formatMonthYear(year: number, monthIndex: number, lang: Lang): string {
  const name = lang === 'kh' ? MONTH_NAMES_KH[monthIndex] : MONTH_NAMES_EN[monthIndex];
  return `${name} ${year}`;
}

export function formatReadableDate(iso: string, lang: Lang): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [year, month, day] = parts;
  const monthName = lang === 'kh' ? MONTH_NAMES_KH[month - 1] : MONTH_SHORT_EN[month - 1];
  return `${day} ${monthName} ${year}`;
}

export function formatLocalizedDateObj(date: Date, lang: Lang): string {
  const day = date.getDate();
  const year = date.getFullYear();
  const monthName = lang === 'kh' ? MONTH_NAMES_KH[date.getMonth()] : MONTH_SHORT_EN[date.getMonth()];
  return `${day} ${monthName} ${year}`;
}
