import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import type {
  BagItem,
  CustomMeasurements,
  DemoOrder,
  GarmentRecord,
  GarmentSize,
  Lang,
  MeasureField,
  MeasureUnit,
} from '../types';
import type { Dictionary } from '../i18n/translations';
import { GARMENTS, SIZE_GUIDE_ROWS } from '../data/catalog';
import { assetUrl, cmToIn, formatUsd, getMeasureBounds, inToCm } from '../lib/utils';
import { FabricZoomViewer } from './FabricZoomViewer';
import { FittingCalendar } from './FittingCalendar';

interface ProductDetailViewProps {
  garment: GarmentRecord;
  lang: Lang;
  t: Dictionary;
  initialMode?: 'rtw' | 'custom' | 'fitting';
  onAddToBag: (item: Omit<BagItem, 'id'>) => void;
  onOpenBag: () => void;
  onCreateBooking: (params: {
    garmentSlug: string;
    fittingDate: string;
    fittingSlot: string;
    clientName: string;
    phone: string;
    notes?: string;
  }) => DemoOrder;
  onNavigate: (hash: string) => void;
}

const SIZES: GarmentSize[] = ['S', 'M', 'L'];
const MEASURE_FIELDS: MeasureField[] = ['bust', 'waist', 'hip', 'length'];

export function ProductDetailView({
  garment,
  lang,
  t,
  initialMode,
  onAddToBag,
  onOpenBag,
  onCreateBooking,
  onNavigate,
}: ProductDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'rtw' | 'custom'>(
    initialMode === 'custom' || initialMode === 'fitting' ? 'custom' : 'rtw',
  );
  const [customSub, setCustomSub] = useState<'measure' | 'fitting'>(
    initialMode === 'fitting' ? 'fitting' : 'measure',
  );
  const rtwTabRef = useRef<HTMLButtonElement>(null);
  const customTabRef = useRef<HTMLButtonElement>(null);

  // Ready-to-Wear state
  const [size, setSize] = useState<GarmentSize>('M');
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideUnit, setGuideUnit] = useState<MeasureUnit>('cm');
  const [rtwAdded, setRtwAdded] = useState(false);

  // Custom Tailoring measurement state with canonical cm backing to eliminate conversion drift
  const [unit, setUnit] = useState<MeasureUnit>('cm');
  const [rawInputs, setRawInputs] = useState<Record<MeasureField, string>>({
    bust: '',
    waist: '',
    hip: '',
    length: '',
  });
  const [canonicalCm, setCanonicalCm] = useState<Partial<Record<MeasureField, number>>>({});
  const [fitNotes, setFitNotes] = useState('');
  const [measureErrors, setMeasureErrors] = useState<Partial<Record<MeasureField, string>>>({});
  const [customAdded, setCustomAdded] = useState(false);

  useEffect(() => {
    if (initialMode === 'fitting') {
      setActiveTab('custom');
      setCustomSub('fitting');
    } else if (initialMode === 'custom') {
      setActiveTab('custom');
      setCustomSub('measure');
    } else {
      setActiveTab('rtw');
    }
    setRtwAdded(false);
    setCustomAdded(false);
    setMeasureErrors({});
  }, [garment.slug, initialMode]);

  const fieldLabel = (field: MeasureField) => t.pdp.custom[field];

  const handleUnitSwitch = (nextUnit: MeasureUnit) => {
    if (nextUnit === unit) return;
    const nextRaw: Record<MeasureField, string> = { bust: '', waist: '', hip: '', length: '' };
    MEASURE_FIELDS.forEach((field) => {
      const storedCm = canonicalCm[field];
      if (storedCm !== undefined) {
        nextRaw[field] = nextUnit === 'cm' ? String(storedCm) : String(cmToIn(storedCm));
      } else if (rawInputs[field].trim()) {
        const parsed = Number(rawInputs[field]);
        if (!Number.isNaN(parsed)) {
          const cmVal = unit === 'cm' ? parsed : inToCm(parsed);
          nextRaw[field] = nextUnit === 'cm' ? String(cmVal) : String(cmToIn(cmVal));
        } else {
          nextRaw[field] = rawInputs[field];
        }
      }
    });
    setUnit(nextUnit);
    setRawInputs(nextRaw);
    setMeasureErrors({});
  };

  const handleMeasureChange = (field: MeasureField, value: string) => {
    setRawInputs((prev) => ({ ...prev, [field]: value }));
    const parsed = Number(value.trim());
    setCanonicalCm((prev) => {
      const next = { ...prev };
      if (value.trim() && !Number.isNaN(parsed) && parsed > 0) {
        next[field] = unit === 'cm' ? parsed : inToCm(parsed);
      } else {
        delete next[field];
      }
      return next;
    });
    if (measureErrors[field]) {
      setMeasureErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setCustomAdded(false);
  };

  const handleAddRtw = () => {
    const available = garment.stock[size];
    if (available <= 0) return;
    onAddToBag({
      garmentSlug: garment.slug,
      mode: 'rtw',
      size,
      quantity: 1,
      unitPriceUsd: garment.priceUsd,
    });
    setRtwAdded(true);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<MeasureField, string>> = {};
    const parsedVals: Partial<Record<MeasureField, number>> = {};

    MEASURE_FIELDS.forEach((field) => {
      const raw = rawInputs[field].trim();
      const label = fieldLabel(field);
      if (!raw) {
        errs[field] = t.pdp.custom.errRequired(label);
        return;
      }
      if (/^-\s*\d+(\.\d+)?$/.test(raw)) {
        errs[field] = t.pdp.custom.errPositive(label);
        return;
      }
      if (!/^\d+(\.\d+)?$/.test(raw)) {
        errs[field] = t.pdp.custom.errNumeric(label);
        return;
      }
      const num = Number(raw);
      if (num <= 0) {
        errs[field] = t.pdp.custom.errPositive(label);
        return;
      }
      const bounds = getMeasureBounds(field, unit);
      if (num < bounds.min || num > bounds.max) {
        errs[field] = t.pdp.custom.errRange(label, bounds.min, bounds.max, unit);
        return;
      }
      parsedVals[field] = num;
    });

    setMeasureErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const measurements: CustomMeasurements = {
      unit,
      bust: parsedVals.bust!,
      waist: parsedVals.waist!,
      hip: parsedVals.hip!,
      length: parsedVals.length!,
      notes: fitNotes.trim() || undefined,
    };

    onAddToBag({
      garmentSlug: garment.slug,
      mode: 'custom',
      measurements,
      quantity: 1,
      unitPriceUsd: garment.priceUsd,
    });
    setCustomAdded(true);
  };

  const focusTab = (target: 'rtw' | 'custom') => {
    setActiveTab(target);
    window.requestAnimationFrame(() => {
      if (target === 'rtw') rtwTabRef.current?.focus();
      else customTabRef.current?.focus();
    });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      focusTab(activeTab === 'rtw' ? 'custom' : 'rtw');
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusTab('rtw');
    } else if (e.key === 'End') {
      e.preventDefault();
      focusTab('custom');
    }
  };

  const stockCount = garment.stock[size];
  const related = GARMENTS.filter((item) => item.slug !== garment.slug).slice(0, 3);
  const placeholders: Record<MeasureField, string> = {
    bust: unit === 'cm' ? '88' : '34.5',
    waist: unit === 'cm' ? '70' : '27.5',
    hip: unit === 'cm' ? '94' : '37',
    length: unit === 'cm' ? '60' : '23.6',
  };

  return (
    <section
      style={{
        backgroundColor: 'var(--color-cream)',
        paddingBlock: 'clamp(28px, 4vw, 56px) var(--gap-section-open)',
      }}
    >
      <div className="editorial-container">
        <a
          href="#/collections"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/collections');
          }}
          className="inline-flex items-center gap-2 text-[15px] text-[#334440] hover:text-[#1B3B36] mb-7 no-underline min-h-[44px]"
        >
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>{t.pdp.backCollections}</span>
        </a>

        <div className="editorial-grid gap-y-12 items-start">
          {/* Left High-Resolution Fabric Zoom Gallery */}
          <div className="col-span-12 lg:col-span-7 lg:sticky lg:top-[96px]">
            <FabricZoomViewer garment={garment} lang={lang} t={t} />
          </div>

          {/* Right Commerce & Dual Ordering Modes */}
          <div className="col-span-12 lg:col-span-5 flex flex-col">
            <h1 className="type-section-md text-[#1B3B36] m-0">{garment.name[lang]}</h1>

            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="tabular text-[22px] font-medium text-[#1B3B36]">
                {formatUsd(garment.priceUsd)}
              </span>
              <span className="text-[15px] text-[#334440]">{garment.colorway[lang]}</span>
              {garment.isCeremonial && (
                <span
                  className="px-2.5 py-0.5 text-[13px] font-medium"
                  style={{
                    backgroundColor: 'var(--color-maroon-tint)',
                    color: 'var(--color-maroon)',
                    borderRadius: '2px',
                  }}
                >
                  {t.pdp.ceremonialTag}
                </span>
              )}
            </div>

            <p
              className="m-0 mt-5 text-[17px] text-[#334440]"
              style={{ maxWidth: '42ch', lineHeight: lang === 'kh' ? 1.7 : 1.55 }}
            >
              {garment.shortLine[lang]}
            </p>

            {/* Accessible Dual Ordering Mode Tablist */}
            <div
              role="tablist"
              aria-label={lang === 'kh' ? 'ជម្រើសការកុម្ម៉ង់' : 'Ordering modes'}
              onKeyDown={handleTabKeyDown}
              className="grid grid-cols-2 mt-8"
              style={{ borderBottom: '1px solid var(--color-rule-light)' }}
            >
              <button
                ref={rtwTabRef}
                id="tab-rtw"
                role="tab"
                type="button"
                aria-selected={activeTab === 'rtw'}
                aria-controls="panel-rtw"
                tabIndex={activeTab === 'rtw' ? 0 : -1}
                onClick={() => setActiveTab('rtw')}
                className="control-btn min-h-[48px] px-2 text-[16px] cursor-pointer bg-transparent relative transition-colors"
                style={{
                  color: activeTab === 'rtw' ? 'var(--color-emerald)' : 'var(--color-ink-soft)',
                  fontWeight: activeTab === 'rtw' ? 600 : 400,
                }}
              >
                <span>{t.pdp.tabRtw}</span>
                {activeTab === 'rtw' && (
                  <span
                    className="block absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: 'var(--color-emerald)' }}
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                ref={customTabRef}
                id="tab-custom"
                role="tab"
                type="button"
                aria-selected={activeTab === 'custom'}
                aria-controls="panel-custom"
                tabIndex={activeTab === 'custom' ? 0 : -1}
                onClick={() => setActiveTab('custom')}
                className="control-btn min-h-[48px] px-2 text-[16px] cursor-pointer bg-transparent relative transition-colors"
                style={{
                  color: activeTab === 'custom' ? 'var(--color-emerald)' : 'var(--color-ink-soft)',
                  fontWeight: activeTab === 'custom' ? 600 : 400,
                }}
              >
                <span>{t.pdp.tabCustom}</span>
                {activeTab === 'custom' && (
                  <span
                    className="block absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: 'var(--color-emerald)' }}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>

            {/* Tab Panel A: Ready-to-Wear */}
            {activeTab === 'rtw' && (
              <div
                id="panel-rtw"
                role="tabpanel"
                aria-labelledby="tab-rtw"
                className="pt-6 flex flex-col gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[15px] font-medium text-[#1B3B36]">
                      {t.pdp.rtw.selectSize}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuideOpen((o) => !o)}
                      aria-expanded={guideOpen}
                      className="control-btn inline-flex items-center gap-1 text-[14px] text-[#78591E] underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer min-h-[36px]"
                    >
                      <span>{t.pdp.rtw.sizeGuideToggle}</span>
                      {guideOpen ? (
                        <ChevronUp size={14} strokeWidth={1.7} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={14} strokeWidth={1.7} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5" role="group" aria-label={t.pdp.rtw.selectSize}>
                    {SIZES.map((opt) => {
                      const active = size === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSize(opt);
                            setRtwAdded(false);
                          }}
                          className="control-btn tabular min-w-[60px] min-h-[48px] text-[16px] cursor-pointer transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--color-emerald)' : 'transparent',
                            color: active ? 'var(--color-cream)' : 'var(--color-emerald)',
                            border: active ? '1px solid var(--color-emerald)' : '1px solid var(--color-rule-light)',
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <p className="m-0 mt-3 text-[14px] text-[#334440] tabular">
                    {stockCount <= 0
                      ? t.pdp.rtw.outOfStock
                      : stockCount <= 2
                        ? t.pdp.rtw.lowStock(stockCount)
                        : t.pdp.rtw.inStock(stockCount)}
                  </p>
                </div>

                {guideOpen && (
                  <div className="p-4" style={{ backgroundColor: 'var(--color-cream-tonal)' }}>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-[15px] font-medium text-[#1B3B36]">
                        {t.pdp.rtw.sizeGuideTitle}
                      </span>
                      <div className="inline-flex items-center gap-1 text-[13px]">
                        <button
                          type="button"
                          onClick={() => setGuideUnit('cm')}
                          className="control-btn px-2.5 py-1 min-h-[34px] cursor-pointer"
                          style={{
                            backgroundColor: guideUnit === 'cm' ? 'var(--color-emerald)' : 'transparent',
                            color: guideUnit === 'cm' ? 'var(--color-cream)' : 'var(--color-emerald)',
                          }}
                        >
                          cm
                        </button>
                        <button
                          type="button"
                          onClick={() => setGuideUnit('in')}
                          className="control-btn px-2.5 py-1 min-h-[34px] cursor-pointer"
                          style={{
                            backgroundColor: guideUnit === 'in' ? 'var(--color-emerald)' : 'transparent',
                            color: guideUnit === 'in' ? 'var(--color-cream)' : 'var(--color-emerald)',
                          }}
                        >
                          in
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-[14px] tabular">
                        <thead>
                          <tr style={{ borderBottom: '1px solid var(--color-rule-light)' }}>
                            <th className="py-2 text-left font-medium text-[#1B3B36]">{t.pdp.rtw.colSize}</th>
                            <th className="py-2 text-right font-medium text-[#1B3B36]">{t.pdp.rtw.colBust}</th>
                            <th className="py-2 text-right font-medium text-[#1B3B36]">{t.pdp.rtw.colWaist}</th>
                            <th className="py-2 text-right font-medium text-[#1B3B36]">{t.pdp.rtw.colHip}</th>
                            <th className="py-2 text-right font-medium text-[#1B3B36]">{t.pdp.rtw.colLength}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SIZE_GUIDE_ROWS.map((row) => (
                            <tr key={row.size} style={{ borderBottom: '1px solid var(--color-rule-light)' }}>
                              <td className="py-2 font-medium text-[#1B3B36]">{row.size}</td>
                              <td className="py-2 text-right text-[#334440]">
                                {guideUnit === 'cm' ? row.bustCm : cmToIn(row.bustCm)}
                              </td>
                              <td className="py-2 text-right text-[#334440]">
                                {guideUnit === 'cm' ? row.waistCm : cmToIn(row.waistCm)}
                              </td>
                              <td className="py-2 text-right text-[#334440]">
                                {guideUnit === 'cm' ? row.hipCm : cmToIn(row.hipCm)}
                              </td>
                              <td className="py-2 text-right text-[#334440]">
                                {guideUnit === 'cm' ? row.lengthCm : cmToIn(row.lengthCm)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="m-0 mt-2.5 text-[13px] text-[#334440]">{t.pdp.rtw.sizeGuideNote}</p>
                  </div>
                )}

                <p className="m-0 text-[14px] text-[#334440]">{t.pdp.rtw.shippingNote}</p>

                <button
                  type="button"
                  onClick={handleAddRtw}
                  disabled={stockCount <= 0}
                  className="btn-primary w-full min-h-[52px]"
                >
                  <span>{t.pdp.rtw.addCta}</span>
                  <span className="tabular">{formatUsd(garment.priceUsd)}</span>
                </button>

                {rtwAdded && (
                  <div className="flex items-center justify-between gap-3 text-[15px]" aria-live="polite">
                    <span className="text-[#1B3B36] font-medium">{t.pdp.rtw.addedConfirm}</span>
                    <button
                      type="button"
                      onClick={onOpenBag}
                      className="control-btn link-gold bg-transparent border-0 p-0 cursor-pointer min-h-[36px]"
                    >
                      {t.pdp.rtw.openBag}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab Panel B: Custom Tailoring + In-Store Fitting Calendar */}
            {activeTab === 'custom' && (
              <div
                id="panel-custom"
                role="tabpanel"
                aria-labelledby="tab-custom"
                className="pt-6 flex flex-col gap-6"
              >
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <button
                    type="button"
                    aria-pressed={customSub === 'measure'}
                    onClick={() => setCustomSub('measure')}
                    className="control-btn text-[15px] min-h-[40px] bg-transparent border-0 p-0 cursor-pointer"
                    style={{
                      color: customSub === 'measure' ? 'var(--color-emerald)' : 'var(--color-ink-soft)',
                      fontWeight: customSub === 'measure' ? 600 : 400,
                      textDecoration: customSub === 'measure' ? 'underline' : 'none',
                      textUnderlineOffset: '5px',
                    }}
                  >
                    {t.pdp.custom.subMeasure}
                  </button>

                  <button
                    type="button"
                    aria-pressed={customSub === 'fitting'}
                    onClick={() => setCustomSub('fitting')}
                    className="control-btn text-[15px] min-h-[40px] bg-transparent border-0 p-0 cursor-pointer"
                    style={{
                      color: customSub === 'fitting' ? 'var(--color-maroon)' : 'var(--color-ink-soft)',
                      fontWeight: customSub === 'fitting' ? 600 : 400,
                      textDecoration: customSub === 'fitting' ? 'underline' : 'none',
                      textUnderlineOffset: '5px',
                    }}
                  >
                    {t.pdp.custom.subFitting}
                  </button>
                </div>

                {customSub === 'measure' ? (
                  <form onSubmit={handleAddCustom} className="flex flex-col gap-5" noValidate>
                    <p className="m-0 text-[14px] text-[#334440] tabular">
                      {t.pdp.custom.leadNote(garment.leadTimeDays)}
                    </p>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[14px] font-medium text-[#1B3B36]">
                        {t.pdp.custom.unitToggle}
                      </span>
                      <div
                        role="group"
                        aria-label={t.pdp.custom.unitToggle}
                        className="inline-flex items-center p-1"
                        style={{ backgroundColor: 'var(--color-cream-tonal)' }}
                      >
                        {(['cm', 'in'] as MeasureUnit[]).map((u) => (
                          <button
                            key={u}
                            type="button"
                            aria-pressed={unit === u}
                            onClick={() => handleUnitSwitch(u)}
                            className="control-btn px-3 min-h-[36px] text-[14px] cursor-pointer transition-colors"
                            style={{
                              backgroundColor: unit === u ? 'var(--color-emerald)' : 'transparent',
                              color: unit === u ? 'var(--color-cream)' : 'var(--color-emerald)',
                            }}
                          >
                            {u}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                      {MEASURE_FIELDS.map((field) => {
                        const bounds = getMeasureBounds(field, unit);
                        const err = measureErrors[field];
                        return (
                          <div key={field}>
                            <label
                              htmlFor={`measure-${field}`}
                              className="block text-[14px] font-medium text-[#1B3B36]"
                            >
                              {fieldLabel(field)}{' '}
                              <span className="text-[#334440] font-normal">({unit})</span>
                            </label>
                            <input
                              id={`measure-${field}`}
                              type="text"
                              inputMode="decimal"
                              value={rawInputs[field]}
                              onChange={(e) => handleMeasureChange(field, e.target.value)}
                              placeholder={`${placeholders[field]} ${unit}`}
                              aria-invalid={Boolean(err)}
                              aria-describedby={err ? `measure-err-${field}` : undefined}
                              className="field-input tabular"
                            />
                            <span className="block mt-1 text-[13px] text-[#334440] tabular">
                              {t.pdp.custom.rangeHint(bounds.min, bounds.max, unit)}
                            </span>
                            {err && (
                              <p
                                id={`measure-err-${field}`}
                                role="alert"
                                className="m-0 mt-1 text-[13px] text-[#5C1A1B]"
                              >
                                {err}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div>
                      <label htmlFor="measure-notes" className="block text-[14px] font-medium text-[#1B3B36]">
                        {t.pdp.custom.notes}
                      </label>
                      <input
                        id="measure-notes"
                        type="text"
                        value={fitNotes}
                        onChange={(e) => setFitNotes(e.target.value)}
                        placeholder={t.pdp.custom.notesPlaceholder}
                        className="field-input"
                      />
                    </div>

                    {MEASURE_FIELDS.some((f) => rawInputs[f].trim()) && (
                      <div className="p-4 text-[14px]" style={{ backgroundColor: 'var(--color-cream-tonal)' }}>
                        <div className="font-medium text-[#1B3B36] mb-1">{t.pdp.custom.summaryHeading}</div>
                        <div className="text-[#334440] tabular">
                          {t.bag.measureSummary(
                            Number(rawInputs.bust) || 0,
                            Number(rawInputs.waist) || 0,
                            Number(rawInputs.hip) || 0,
                            Number(rawInputs.length) || 0,
                            unit,
                          )}
                        </div>
                      </div>
                    )}

                    <button type="submit" className="btn-primary w-full min-h-[52px]">
                      {t.pdp.custom.submit}
                    </button>

                    <button
                      type="button"
                      onClick={() => setCustomSub('fitting')}
                      className="control-btn link-gold self-start bg-transparent border-0 p-0 text-[14px] cursor-pointer min-h-[36px]"
                    >
                      {t.pdp.custom.fittingShortcut}
                    </button>

                    {customAdded && (
                      <div className="flex items-center justify-between gap-3 text-[15px]" aria-live="polite">
                        <span className="text-[#1B3B36] font-medium">{t.pdp.custom.addedConfirm}</span>
                        <button
                          type="button"
                          onClick={onOpenBag}
                          className="control-btn link-gold bg-transparent border-0 p-0 cursor-pointer min-h-[36px]"
                        >
                          {t.pdp.rtw.openBag}
                        </button>
                      </div>
                    )}
                  </form>
                ) : (
                  <FittingCalendar
                    garment={garment}
                    lang={lang}
                    t={t}
                    onCreateBooking={onCreateBooking}
                    onTrackOrder={(orderId) => onNavigate(`#/portal?order=${encodeURIComponent(orderId)}`)}
                  />
                )}
              </div>
            )}

            {/* Provenance, Care, Specs */}
            <dl
              className="grid grid-cols-2 gap-x-4 gap-y-4 m-0 mt-10 pt-5 text-[14px]"
              style={{ borderTop: '1px solid var(--color-rule-light)' }}
            >
              <div>
                <dt className="text-[#334440]">{t.pdp.leadTimeLabel}</dt>
                <dd className="m-0 mt-0.5 font-medium text-[#1B3B36] tabular">
                  {t.pdp.daysSuffix(garment.leadTimeDays)}
                </dd>
              </div>
              <div>
                <dt className="text-[#334440]">{t.pdp.hoursLabel}</dt>
                <dd className="m-0 mt-0.5 font-medium text-[#1B3B36] tabular">
                  {t.pdp.hoursSuffix(garment.tailoringHours)}
                </dd>
              </div>
            </dl>

            <div className="mt-8 pt-5" style={{ borderTop: '1px solid var(--color-rule-light)' }}>
              <h2 className="text-[16px] font-semibold text-[#1B3B36] m-0">
                {t.pdp.provenanceTitle}
              </h2>
              <p
                className="m-0 mt-2 text-[15px] text-[#334440]"
                style={{ maxWidth: '46ch', lineHeight: lang === 'kh' ? 1.72 : 1.58 }}
              >
                {garment.provenance[lang]}
              </p>
            </div>

            <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--color-rule-light)' }}>
              <h2 className="text-[16px] font-semibold text-[#1B3B36] m-0">{t.pdp.careTitle}</h2>
              <p
                className="m-0 mt-2 text-[15px] text-[#334440]"
                style={{ maxWidth: '46ch', lineHeight: lang === 'kh' ? 1.72 : 1.58 }}
              >
                {garment.care[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Related unequal frames */}
        <div className="mt-24 lg:mt-32">
          <h2 className="type-section-sm text-[#1B3B36] m-0 mb-8">{t.pdp.relatedHeading}</h2>
          <div className="editorial-grid gap-y-10 items-start">
            {related.map((item, index) => {
              const spanClass =
                index === 0
                  ? 'col-span-12 sm:col-span-4'
                  : index === 1
                    ? 'col-span-12 sm:col-span-4 sm:mt-12'
                    : 'col-span-12 sm:col-span-4';
              const ratio = index === 2 ? '1 / 1' : '3 / 4';
              return (
                <article key={item.slug} className={spanClass}>
                  <a
                    href={`#/product/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/product/${item.slug}`);
                    }}
                    className="frame-card block no-underline text-[#1B3B36]"
                  >
                    <div
                      className="overflow-hidden w-full"
                      style={{
                        aspectRatio: ratio,
                        backgroundColor: 'var(--color-cream-tonal)',
                      }}
                    >
                      <img
                        src={assetUrl(item.primaryImage)}
                        alt={item.primaryAlt[lang]}
                        width={1200}
                        height={1600}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-2.5">
                      <span className="text-[16px] font-medium text-[#1B3B36]">
                        {item.name[lang]}
                      </span>
                      <span className="tabular text-[15px] text-[#334440] shrink-0">
                        {formatUsd(item.priceUsd)}
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
