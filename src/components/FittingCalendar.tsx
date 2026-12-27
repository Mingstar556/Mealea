import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DemoOrder, GarmentRecord, Lang } from '../types';
import type { Dictionary } from '../i18n/translations';
import { formatIsoDate, formatMonthYear, formatReadableDate, isValidPhone } from '../lib/utils';

interface FittingCalendarProps {
  garment: GarmentRecord;
  lang: Lang;
  t: Dictionary;
  onCreateBooking: (params: {
    garmentSlug: string;
    fittingDate: string;
    fittingSlot: string;
    clientName: string;
    phone: string;
    notes?: string;
  }) => DemoOrder;
  onTrackOrder: (orderId: string) => void;
}

const TIME_SLOTS = ['09:30', '11:00', '14:00', '15:30', '17:00'];

export function FittingCalendar({
  garment,
  lang,
  t,
  onCreateBooking,
  onTrackOrder,
}: FittingCalendarProps) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<DemoOrder | null>(null);

  const isAtMinMonth =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth <= today.getMonth());

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  // Monday-first offset: JS Sunday=0 -> 6, Monday=1 -> 0
  const firstDayOffset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;

  const calendarCells: Array<{ day: number; iso: string; disabled: boolean; isMonday: boolean } | null> = [];
  for (let i = 0; i < firstDayOffset; i += 1) {
    calendarCells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const cellDate = new Date(viewYear, viewMonth, day);
    cellDate.setHours(0, 0, 0, 0);
    const isPast = cellDate < today;
    const isMonday = cellDate.getDay() === 1;
    calendarCells.push({
      day,
      iso: formatIsoDate(cellDate),
      disabled: isPast || isMonday,
      isMonday,
    });
  }

  const goPrevMonth = () => {
    if (isAtMinMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!selectedDate) nextErrors.date = t.pdp.fitting.errDate;
    if (!selectedSlot) nextErrors.slot = t.pdp.fitting.errSlot;
    if (!clientName.trim()) nextErrors.name = t.pdp.fitting.errName;
    if (!isValidPhone(phone)) nextErrors.phone = t.pdp.fitting.errPhone;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const order = onCreateBooking({
      garmentSlug: garment.slug,
      fittingDate: selectedDate,
      fittingSlot: selectedSlot,
      clientName,
      phone,
      notes,
    });
    setConfirmed(order);
  };

  if (confirmed) {
    return (
      <div className="p-6" style={{ backgroundColor: 'var(--color-maroon-tint)' }} aria-live="polite">
        <h3 className="text-[20px] font-medium text-[#5C1A1B] m-0">
          {t.pdp.fitting.confirmTitle}
        </h3>
        <p className="m-0 mt-2 text-[15px] text-[#5C1A1B] tabular">
          {t.pdp.fitting.confirmBody(
            confirmed.orderId,
            formatReadableDate(confirmed.fittingDate || '', lang),
            confirmed.fittingSlot || '',
            garment.name[lang],
          )}
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <button
            type="button"
            onClick={() => onTrackOrder(confirmed.orderId)}
            className="btn-primary"
          >
            {t.pdp.fitting.trackBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setSelectedSlot('');
            }}
            className="btn-secondary"
          >
            {t.pdp.fitting.changeBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div>
        <h3 className="text-[20px] font-medium text-[#1B3B36] m-0">{t.pdp.fitting.heading}</h3>
        <p className="m-0 mt-1.5 text-[15px] text-[#334440]">{t.pdp.fitting.intro}</p>
      </div>

      <div className="p-4 sm:p-5" style={{ backgroundColor: 'var(--color-cream-elevated)' }}>
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={goPrevMonth}
            disabled={isAtMinMonth}
            aria-label={t.pdp.fitting.prevMonth}
            className="control-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B36] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <span className="text-[16px] font-medium text-[#1B3B36] tabular">
            {formatMonthYear(viewYear, viewMonth, lang)}
          </span>

          <button
            type="button"
            onClick={goNextMonth}
            aria-label={t.pdp.fitting.nextMonth}
            className="control-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B36] cursor-pointer"
          >
            <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-1 text-center text-[13px] text-[#334440]">
          {t.pdp.fitting.weekdays.map((wd) => (
            <span key={wd} className="py-1">
              {wd}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1" role="group" aria-label={t.pdp.fitting.dateLabel}>
          {calendarCells.map((cell, idx) => {
            if (!cell) {
              return <span key={`empty-${idx}`} aria-hidden="true" />;
            }
            const active = selectedDate === cell.iso;
            return (
              <button
                key={cell.iso}
                type="button"
                disabled={cell.disabled}
                aria-pressed={active}
                aria-label={formatReadableDate(cell.iso, lang)}
                onClick={() => {
                  setSelectedDate(cell.iso);
                  setErrors((prev) => ({ ...prev, date: '' }));
                }}
                className="control-btn tabular min-h-[44px] text-[15px] transition-colors cursor-pointer disabled:cursor-not-allowed"
                style={{
                  backgroundColor: active
                    ? 'var(--color-maroon)'
                    : cell.disabled
                      ? 'transparent'
                      : 'var(--color-cream-tonal)',
                  color: active
                    ? 'var(--color-cream)'
                    : cell.disabled
                      ? 'var(--color-ink-soft)'
                      : 'var(--color-emerald)',
                  opacity: cell.disabled ? 0.55 : 1,
                  textDecoration: cell.disabled ? 'line-through' : 'none',
                }}
              >
                {cell.day}
              </button>
            );
          })}
        </div>

        <p className="m-0 mt-3 text-[13px] text-[#334440]">{t.pdp.fitting.closedHint}</p>
        {errors.date && (
          <p className="m-0 mt-2 text-[14px] text-[#5C1A1B]" role="alert">
            {errors.date}
          </p>
        )}
      </div>

      <div>
        <span className="block text-[14px] font-medium text-[#1B3B36] mb-2">
          {t.pdp.fitting.slotLabel}
        </span>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.pdp.fitting.slotLabel}>
          {TIME_SLOTS.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedSlot(slot);
                  setErrors((prev) => ({ ...prev, slot: '' }));
                }}
                className="control-btn tabular min-h-[44px] px-4 text-[15px] cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-emerald)' : 'var(--color-cream-tonal)',
                  color: active ? 'var(--color-cream)' : 'var(--color-emerald)',
                }}
              >
                {slot}
              </button>
            );
          })}
        </div>
        {errors.slot && (
          <p className="m-0 mt-2 text-[14px] text-[#5C1A1B]" role="alert">
            {errors.slot}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fitting-name" className="block text-[14px] font-medium text-[#1B3B36]">
            {t.pdp.fitting.nameLabel}
          </label>
          <input
            id="fitting-name"
            type="text"
            value={clientName}
            onChange={(e) => {
              setClientName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            placeholder={t.pdp.fitting.namePlaceholder}
            className="field-input"
          />
          {errors.name && (
            <p className="m-0 mt-1 text-[14px] text-[#5C1A1B]" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="fitting-phone" className="block text-[14px] font-medium text-[#1B3B36]">
            {t.pdp.fitting.phoneLabel}
          </label>
          <input
            id="fitting-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
            }}
            placeholder={t.pdp.fitting.phonePlaceholder}
            className="field-input tabular"
          />
          {errors.phone && (
            <p className="m-0 mt-1 text-[14px] text-[#5C1A1B]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="fitting-notes" className="block text-[14px] font-medium text-[#1B3B36]">
          {t.pdp.fitting.noteLabel}
        </label>
        <input
          id="fitting-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.pdp.fitting.notePlaceholder}
          className="field-input"
        />
      </div>

      <button type="submit" className="btn-primary w-full min-h-[52px]">
        {t.pdp.fitting.submit}
      </button>
    </form>
  );
}
