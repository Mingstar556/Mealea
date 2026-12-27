import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Lang, OccasionSlug } from '../types';
import type { Dictionary } from '../i18n/translations';
import { GARMENTS, OCCASION_ORDER } from '../data/catalog';
import { assetUrl, formatUsd } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface OccasionShowcaseProps {
  lang: Lang;
  t: Dictionary;
  onNavigate: (hash: string) => void;
}

type FilterOption = 'all' | OccasionSlug;

export function OccasionShowcase({ lang, t, onNavigate }: OccasionShowcaseProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.occasion-reveal',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const visibleGarments =
    filter === 'all' ? GARMENTS : GARMENTS.filter((item) => item.occasion === filter);

  const lifted = visibleGarments[0];
  const rest = visibleGarments.slice(1);

  const filterButtons: Array<{ id: FilterOption; label: string; isWedding?: boolean }> = [
    { id: 'all', label: t.occasions.all },
    ...OCCASION_ORDER.map((occ) => ({
      id: occ,
      label: t.occasions.labels[occ],
      isWedding: occ === 'wedding',
    })),
  ];

  const activeNote =
    filter === 'all' ? t.occasions.featuredNote : t.occasions.descriptions[filter];

  return (
    <section
      id="occasions"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--color-cream)',
        paddingBlock: 'var(--gap-section-open) var(--gap-section-tight)',
      }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-6 items-end">
          <div className="lg:col-span-3 flex flex-col justify-between lg:min-h-[420px]">
            <div>
              <h2 className="occasion-reveal type-section-sm text-[#1B3B36] m-0">
                {t.occasions.heading}
              </h2>

              <div
                className="occasion-reveal flex flex-wrap lg:flex-col items-start gap-2 mt-5 pb-1"
                role="group"
                aria-label={t.occasions.heading}
              >
                {filterButtons.map((btn) => {
                  const active = filter === btn.id;
                  const activeBg = btn.isWedding ? 'var(--color-maroon)' : 'var(--color-emerald)';
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setFilter(btn.id)}
                      aria-pressed={active}
                      className="control-btn whitespace-nowrap px-3 py-2 text-[15px] min-h-[44px] transition-colors cursor-pointer shrink-0"
                      style={{
                        backgroundColor: active ? activeBg : 'transparent',
                        color: active ? 'var(--color-cream)' : 'var(--color-ink-soft)',
                        fontWeight: active ? 500 : 400,
                      }}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="occasion-reveal hidden lg:block mt-10">
              <p
                className="text-[15px] text-[#334440] m-0"
                style={{ maxWidth: '26ch', lineHeight: lang === 'kh' ? 1.7 : 1.5 }}
              >
                {activeNote}
              </p>
              <a
                href={filter === 'all' ? '#/collections' : `#/collections?occasion=${filter}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(
                    filter === 'all' ? '#/collections' : `#/collections?occasion=${filter}`,
                  );
                }}
                className="link-gold inline-flex items-center min-h-[44px] mt-2 text-[15px] font-medium"
              >
                {t.occasions.viewAll}
              </a>
            </div>
          </div>

          <div className="lg:col-span-9 min-w-0">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-4 items-start">
              {lifted && (
                <article
                  key={lifted.slug}
                  className="occasion-reveal md:col-span-5"
                >
                  <a
                    href={`#/product/${lifted.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/product/${lifted.slug}`);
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
                        src={assetUrl(lifted.primaryImage)}
                        alt={lifted.primaryAlt[lang]}
                        width={1200}
                        height={1600}
                        loading="eager"
                        decoding="sync"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-3 pt-2.5">
                      <span className="text-[16px] font-medium text-[#1B3B36] leading-snug">
                        {lifted.name[lang]}
                      </span>
                      <span className="tabular text-[15px] text-[#334440] shrink-0">
                        {formatUsd(lifted.priceUsd)}
                      </span>
                    </div>
                  </a>
                </article>
              )}

              <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-6 items-start">
                {rest.map((item) => (
                  <article key={item.slug} className="occasion-reveal min-w-0">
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
                          loading="eager"
                          decoding="sync"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div className="flex flex-col gap-0.5 pt-2">
                        <span className="text-[14px] sm:text-[15px] font-medium text-[#1B3B36] leading-snug line-clamp-2">
                          {item.name[lang]}
                        </span>
                        <span className="tabular text-[14px] text-[#334440]">
                          {formatUsd(item.priceUsd)}
                        </span>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:hidden mt-6">
              <p className="text-[15px] text-[#334440] m-0 max-w-[46ch]">{activeNote}</p>
              <a
                href={filter === 'all' ? '#/collections' : `#/collections?occasion=${filter}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(
                    filter === 'all' ? '#/collections' : `#/collections?occasion=${filter}`,
                  );
                }}
                className="link-gold inline-flex items-center min-h-[44px] mt-1 text-[15px] font-medium"
              >
                {t.occasions.viewAll}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
