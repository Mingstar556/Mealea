import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Lang, OccasionSlug } from '../types';
import type { Dictionary } from '../i18n/translations';
import { GARMENTS, OCCASION_ORDER } from '../data/catalog';
import { assetUrl, formatUsd } from '../lib/utils';

interface CollectionsViewProps {
  lang: Lang;
  t: Dictionary;
  initialOccasion?: OccasionSlug;
  onNavigate: (hash: string) => void;
}

export function CollectionsView({
  lang,
  t,
  initialOccasion,
  onNavigate,
}: CollectionsViewProps) {
  const [filter, setFilter] = useState<'all' | OccasionSlug>(initialOccasion || 'all');

  useEffect(() => {
    setFilter(initialOccasion || 'all');
  }, [initialOccasion]);

  const items = filter === 'all' ? GARMENTS : GARMENTS.filter((g) => g.occasion === filter);

  const buttons: Array<{ id: 'all' | OccasionSlug; label: string; isWedding?: boolean }> = [
    { id: 'all', label: t.occasions.all },
    ...OCCASION_ORDER.map((occ) => ({
      id: occ,
      label: t.occasions.labels[occ],
      isWedding: occ === 'wedding',
    })),
  ];

  return (
    <section
      style={{
        backgroundColor: 'var(--color-cream)',
        paddingBlock: 'clamp(36px, 5vw, 72px) var(--gap-section-open)',
      }}
    >
      <div className="editorial-container">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/');
          }}
          className="inline-flex items-center gap-2 text-[15px] text-[#334440] hover:text-[#1B3B36] mb-8 no-underline min-h-[44px]"
        >
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>{t.collectionsPage.backHome}</span>
        </a>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="type-section-lg text-[#1B3B36] m-0">{t.collectionsPage.heading}</h1>
            <p className="m-0 mt-3 text-[17px] text-[#334440] max-w-[44ch]">
              {t.collectionsPage.intro}
            </p>
          </div>
          <span className="text-[15px] text-[#334440] tabular">
            {t.collectionsPage.showingCount(items.length)}
          </span>
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-10"
          role="group"
          aria-label={t.occasions.heading}
        >
          {buttons.map((btn) => {
            const active = filter === btn.id;
            const activeBg = btn.isWedding ? 'var(--color-maroon)' : 'var(--color-emerald)';
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(btn.id);
                  const target =
                    btn.id === 'all' ? '#/collections' : `#/collections?occasion=${btn.id}`;
                  window.history.replaceState(null, '', target);
                }}
                className="control-btn whitespace-nowrap px-4 py-2 min-h-[44px] text-[15px] transition-colors cursor-pointer shrink-0"
                style={{
                  backgroundColor: active ? activeBg : 'var(--color-cream-tonal)',
                  color: active ? 'var(--color-cream)' : 'var(--color-emerald)',
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {items.map((item) => (
            <article key={item.slug}>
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
                    aspectRatio: '3 / 4',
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

                <div className="flex items-baseline justify-between gap-3 pt-3">
                  <h2 className="text-[20px] font-medium text-[#1B3B36] m-0">
                    {item.name[lang]}
                  </h2>
                  <span className="tabular text-[16px] text-[#334440] shrink-0">
                    {formatUsd(item.priceUsd)}
                  </span>
                </div>

                <p className="m-0 mt-1 text-[14px] text-[#78591E]">
                  {t.occasions.labels[item.occasion]}
                </p>
                <p className="m-0 mt-1.5 text-[15px] text-[#334440] max-w-[38ch]">
                  {item.shortLine[lang]}
                </p>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
