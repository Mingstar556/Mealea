import { useEffect, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import type { DemoOrder, Lang, OrderStatus } from '../types';
import type { Dictionary } from '../i18n/translations';
import { getGarmentBySlug } from '../data/catalog';
import { lookupOrders, SEEDED_DEMO_ORDERS } from '../data/orders';
import { assetUrl, formatReadableDate, formatUsd } from '../lib/utils';

interface VipPortalSectionProps {
  lang: Lang;
  t: Dictionary;
  orders: DemoOrder[];
  variant: 'embedded' | 'full';
  initialOrderQuery?: string;
  onNavigate: (hash: string) => void;
}

const STATUS_SEQUENCE: OrderStatus[] = ['tailoring', 'ready', 'delivery'];

export function VipPortalSection({
  lang,
  t,
  orders,
  variant,
  initialOrderQuery,
  onNavigate,
}: VipPortalSectionProps) {
  const [query, setQuery] = useState(initialOrderQuery || '');
  const [submittedQuery, setSubmittedQuery] = useState(initialOrderQuery || '');
  const [results, setResults] = useState<DemoOrder[]>(() =>
    initialOrderQuery ? lookupOrders(initialOrderQuery, orders) : [],
  );

  useEffect(() => {
    if (initialOrderQuery) {
      setQuery(initialOrderQuery);
      setSubmittedQuery(initialOrderQuery);
      setResults(lookupOrders(initialOrderQuery, orders));
    }
  }, [initialOrderQuery, orders]);

  const runSearch = (value: string) => {
    setQuery(value);
    const trimmed = value.trim();
    setSubmittedQuery(trimmed);
    setResults(trimmed ? lookupOrders(trimmed, orders) : []);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  const clearSearch = () => {
    setQuery('');
    setSubmittedQuery('');
    setResults([]);
  };

  const userOrders = orders.filter((order) => !order.isSeeded);
  const HeadingTag = variant === 'full' ? 'h1' : 'h2';

  const statusTagStyle = (status: OrderStatus) => {
    if (status === 'ready') {
      return {
        bg: 'var(--color-maroon-tint)',
        color: 'var(--color-maroon)',
        dot: 'var(--color-maroon)',
      };
    }
    if (status === 'delivery') {
      return {
        bg: 'var(--color-emerald)',
        color: 'var(--color-cream)',
        dot: 'var(--color-gold)',
      };
    }
    return {
      bg: 'var(--color-cream-tonal)',
      color: 'var(--color-emerald)',
      dot: 'var(--color-gold-text-safe)',
    };
  };

  return (
    <section
      id={variant === 'embedded' ? 'vip-band' : 'portal'}
      style={{
        backgroundColor: variant === 'full' ? 'var(--color-cream)' : 'var(--color-cream-tonal)',
        paddingBlock:
          variant === 'full'
            ? 'clamp(36px, 5vw, 72px) var(--gap-section-open)'
            : 'clamp(64px, 8vw, 108px)',
      }}
    >
      <div className="editorial-container">
        {variant === 'full' && (
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/');
            }}
            className="inline-flex items-center gap-2 text-[15px] text-[#334440] hover:text-[#1B3B36] mb-8 no-underline min-h-[44px]"
          >
            <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>{t.vip.backHome}</span>
          </a>
        )}

        <div className="editorial-grid gap-y-10 items-start">
          <div className="col-span-12 lg:col-span-5">
            <HeadingTag
              className={`${variant === 'full' ? 'type-section-lg' : 'type-section-md'} text-[#1B3B36] m-0`}
            >
              {variant === 'full' ? t.vip.heading : t.vip.headingShort}
            </HeadingTag>

            <p
              className="m-0 mt-4 text-[17px] text-[#334440]"
              style={{ maxWidth: '38ch', lineHeight: lang === 'kh' ? 1.7 : 1.54 }}
            >
              {t.vip.prompt}
            </p>

            <p className="m-0 mt-3 text-[14px] text-[#78591E] font-medium">
              {t.vip.disclaimer}
            </p>

            {variant === 'embedded' && (
              <a
                href="#/portal"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/portal');
                }}
                className="link-gold inline-flex items-center min-h-[44px] mt-3 text-[15px] font-medium"
              >
                {t.vip.openFullPortal}
              </a>
            )}
          </div>

          <div
            className={
              variant === 'full'
                ? 'col-span-12 lg:col-span-7'
                : 'col-span-12 lg:col-start-7 lg:col-span-6'
            }
          >
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1 min-w-0">
                <label
                  htmlFor={`vip-query-${variant}`}
                  className="block text-[14px] font-medium text-[#1B3B36] mb-1"
                >
                  {t.vip.inputLabel}
                </label>
                <div className="relative flex items-center">
                  <input
                    id={`vip-query-${variant}`}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.vip.placeholder}
                    className="field-input field-input-dark pr-11 tabular"
                    autoComplete="off"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label={t.vip.clear}
                      className="control-btn absolute right-0 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#334440] cursor-pointer"
                    >
                      <X size={16} strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-primary shrink-0 sm:w-auto w-full">
                <Search size={17} strokeWidth={1.6} aria-hidden="true" />
                <span>{t.vip.submit}</span>
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]">
              <span className="text-[#334440] mr-1">{t.vip.demoHintsLabel}</span>
              {SEEDED_DEMO_ORDERS.map((sample) => (
                <button
                  key={sample.orderId}
                  type="button"
                  onClick={() => runSearch(sample.orderId)}
                  className="control-btn link-gold tabular text-[14px] inline-flex items-center min-h-[44px] px-1.5 cursor-pointer bg-transparent border-0"
                >
                  {sample.orderId}
                </button>
              ))}
            </div>

            {userOrders.length > 0 && (
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]">
                <span className="text-[#334440] mr-1">{t.vip.sessionOrdersLabel}</span>
                {userOrders.slice(0, 5).map((saved) => (
                  <button
                    key={saved.orderId}
                    type="button"
                    onClick={() => runSearch(saved.orderId)}
                    className="control-btn link-editorial tabular text-[14px] inline-flex items-center min-h-[44px] px-1.5 cursor-pointer bg-transparent border-0"
                  >
                    {saved.orderId}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5" aria-live="polite">
              {!submittedQuery && (
                <div
                  className="p-6"
                  style={{
                    backgroundColor:
                      variant === 'full' ? 'var(--color-cream-tonal)' : 'var(--color-cream-elevated)',
                  }}
                >
                  <p className="m-0 text-[16px] font-medium text-[#1B3B36]">{t.vip.emptyTitle}</p>
                  <p className="m-0 mt-1.5 text-[15px] text-[#334440]">{t.vip.emptyBody}</p>
                  <p className="m-0 mt-3 text-[13px] text-[#334440]">{t.vip.localNote}</p>
                </div>
              )}

              {submittedQuery && results.length === 0 && (
                <div className="p-6" style={{ backgroundColor: 'var(--color-maroon-tint)' }}>
                  <p className="m-0 text-[16px] font-medium text-[#5C1A1B]">
                    {t.vip.notFoundTitle}
                  </p>
                  <p className="m-0 mt-1.5 text-[15px] text-[#5C1A1B]">{t.vip.notFoundBody}</p>
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="btn-secondary mt-4 text-[14px]"
                  >
                    {t.vip.clear}
                  </button>
                </div>
              )}

              {results.map((order) => {
                const garment = getGarmentBySlug(order.garmentSlug);
                const statusInfo = t.vip.statusLabels[order.status];
                const tagColors = statusTagStyle(order.status);
                const stepIndex = STATUS_SEQUENCE.indexOf(order.status);
                const modeLabel =
                  order.mode === 'rtw'
                    ? t.vip.modeRtw(order.size || 'M')
                    : order.mode === 'fitting'
                      ? t.vip.modeFitting
                      : t.vip.modeCustom;

                const updatedDisplay = order.updatedIso
                  ? formatReadableDate(order.updatedIso, lang)
                  : order.updatedLabel[lang];
                const etaDisplay = order.fittingDate
                  ? `${formatReadableDate(order.fittingDate, lang)}, ${order.fittingSlot || ''}`
                  : order.etaIso
                    ? formatReadableDate(order.etaIso, lang)
                    : order.etaLabel[lang];

                return (
                  <article
                    key={order.orderId}
                    className="p-6 mb-4 last:mb-0"
                    style={{ backgroundColor: 'var(--color-cream-elevated)' }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4 min-w-0">
                        {garment && (
                          <img
                            src={assetUrl(garment.primaryImage)}
                            alt={garment.primaryAlt[lang]}
                            width={72}
                            height={96}
                            className="w-[64px] h-[85px] object-cover shrink-0"
                            style={{ backgroundColor: 'var(--color-cream-tonal)' }}
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-[13px] text-[#334440]">{t.vip.orderIdLabel}</div>
                          <div className="tabular text-[20px] font-semibold text-[#1B3B36] leading-tight">
                            {order.orderId}
                          </div>
                          <div className="text-[16px] text-[#1B3B36] mt-1">
                            {order.garmentTitle?.[lang] || garment?.name[lang] || order.garmentSlug}
                          </div>
                          <div className="text-[14px] text-[#334440] mt-0.5 tabular">
                            {modeLabel}
                            {order.fittingDate
                              ? ` (${formatReadableDate(order.fittingDate, lang)}, ${order.fittingSlot})`
                              : ''}
                          </div>
                        </div>
                      </div>

                      <span
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium shrink-0"
                        style={{
                          backgroundColor: tagColors.bg,
                          color: tagColors.color,
                          borderRadius: '2px',
                        }}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: tagColors.dot }}
                          aria-hidden="true"
                        />
                        <span>
                          {statusInfo.kh} ({statusInfo.en})
                        </span>
                      </span>
                    </div>

                    {/* 3-stage exact bilingual progress track */}
                    <div className="mt-7">
                      <div className="hidden sm:grid grid-cols-3 gap-3 relative">
                        {STATUS_SEQUENCE.map((step, idx) => {
                          const reached = idx <= stepIndex;
                          const info = t.vip.statusLabels[step];
                          const accent =
                            step === 'ready' && reached
                              ? 'var(--color-maroon)'
                              : reached
                                ? 'var(--color-emerald)'
                                : 'var(--color-rule-light)';
                          return (
                            <div key={step} className="flex flex-col gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: accent }}
                                  aria-hidden="true"
                                />
                                <div
                                  className="h-[2px] flex-1"
                                  style={{ backgroundColor: accent }}
                                  aria-hidden="true"
                                />
                              </div>
                              <div
                                className="text-[14px] leading-snug"
                                style={{
                                  color: reached ? 'var(--color-emerald)' : 'var(--color-ink-soft)',
                                  fontWeight: idx === stepIndex ? 600 : 400,
                                }}
                              >
                                <span className="block">{info.kh}</span>
                                <span className="block">{info.en}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex sm:hidden flex-col gap-3">
                        {STATUS_SEQUENCE.map((step, idx) => {
                          const reached = idx <= stepIndex;
                          const info = t.vip.statusLabels[step];
                          const accent =
                            step === 'ready' && reached
                              ? 'var(--color-maroon)'
                              : reached
                                ? 'var(--color-emerald)'
                                : 'var(--color-rule-light)';
                          return (
                            <div key={step} className="flex items-center gap-3">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: accent }}
                                aria-hidden="true"
                              />
                              <span
                                className="text-[14px]"
                                style={{
                                  color: reached ? 'var(--color-emerald)' : 'var(--color-ink-soft)',
                                  fontWeight: idx === stepIndex ? 600 : 400,
                                }}
                              >
                                {info.kh} ({info.en})
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <p className="m-0 mt-5 text-[15px] text-[#1B3B36]">{order.progressNote[lang]}</p>

                    <dl
                      className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 m-0 mt-5 p-4 text-[14px]"
                      style={{ backgroundColor: 'var(--color-cream-tonal)' }}
                    >
                      <div>
                        <dt className="text-[#334440]">{t.vip.clientLabel}</dt>
                        <dd className="m-0 font-medium text-[#1B3B36]">{order.clientName[lang]}</dd>
                      </div>
                      <div>
                        <dt className="text-[#334440]">{t.vip.updatedLabel}</dt>
                        <dd className="m-0 font-medium text-[#1B3B36] tabular">{updatedDisplay}</dd>
                      </div>
                      <div>
                        <dt className="text-[#334440]">{t.vip.etaLabel}</dt>
                        <dd className="m-0 font-medium text-[#1B3B36] tabular">{etaDisplay}</dd>
                      </div>

                      {order.itemsSummary && (
                        <div className="col-span-2 sm:col-span-3">
                          <dt className="text-[#334440]">{t.vip.itemsLabel}</dt>
                          <dd className="m-0 font-medium text-[#1B3B36]">
                            {order.itemsSummary[lang]}
                          </dd>
                        </div>
                      )}

                      {order.deliveryAddress && (
                        <div className="col-span-2 sm:col-span-3">
                          <dt className="text-[#334440]">{t.vip.addressLabel}</dt>
                          <dd className="m-0 font-medium text-[#1B3B36]">
                            {order.deliveryAddress}
                          </dd>
                        </div>
                      )}

                      {order.measurements && (
                        <div className="col-span-2 sm:col-span-3">
                          <dt className="text-[#334440]">{t.vip.measurementsHeading}</dt>
                          <dd className="m-0 font-medium text-[#1B3B36] tabular">
                            {t.bag.measureSummary(
                              order.measurements.bust,
                              order.measurements.waist,
                              order.measurements.hip,
                              order.measurements.length,
                              order.measurements.unit,
                            )}
                          </dd>
                        </div>
                      )}

                      {order.totalUsd !== undefined && (
                        <div>
                          <dt className="text-[#334440]">{t.vip.totalLabel}</dt>
                          <dd className="m-0 font-medium text-[#1B3B36] tabular">
                            {formatUsd(order.totalUsd)}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {order.events.length > 0 && (
                      <div className="mt-5">
                        <h3 className="text-[14px] font-semibold text-[#1B3B36] m-0 mb-2">
                          {t.vip.timelineLabel}
                        </h3>
                        <ul className="list-none m-0 p-0 flex flex-col gap-2 text-[14px]">
                          {order.events.map((evt, idx) => (
                            <li
                              key={`${evt.status}-${idx}`}
                              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                            >
                              <span className="tabular text-[#78591E] font-medium shrink-0">
                                {evt.dateIso ? formatReadableDate(evt.dateIso, lang) : evt.dateLabel}
                              </span>
                              <span className="text-[#334440]">{evt.note[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
