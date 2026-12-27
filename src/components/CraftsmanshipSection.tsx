import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Dictionary } from '../i18n/translations';
import type { Lang } from '../types';
import { assetUrl } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface CraftsmanshipSectionProps {
  t: Dictionary;
  lang: Lang;
}

export function CraftsmanshipSection({ t, lang }: CraftsmanshipSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.craft-reveal',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start: 'top 80%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          '.craft-node',
          { scale: 0, transformOrigin: 'center center' },
          {
            scale: 1,
            duration: 0.55,
            stagger: 0.14,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: '.craft-map-tile',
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

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--color-cream)',
        paddingBlock: 'var(--gap-section-open)',
      }}
    >
      <div className="editorial-container">
        <div className="editorial-grid">
          <div className="col-span-12 lg:col-span-7 mb-10 lg:mb-14">
            <h2 className="craft-reveal type-section-lg text-[#1B3B36] m-0">
              {t.craft.heading}
            </h2>
            <p
              className="craft-reveal text-[#334440] text-[18px] m-0 mt-5"
              style={{
                maxWidth: lang === 'kh' ? '46ch' : '42ch',
                lineHeight: lang === 'kh' ? 1.72 : 1.54,
              }}
            >
              {t.craft.lead}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-6 items-start">
          <div className="lg:col-span-8 relative craft-reveal">
            <div
              className="overflow-hidden w-full"
              style={{
                aspectRatio: '16 / 10',
                backgroundColor: 'var(--color-cream-tonal)',
              }}
            >
              <img
                src={assetUrl('assets/images/craftsmanship-loom.webp')}
                alt={
                  lang === 'kh'
                    ? 'សរសៃសូត្រជ្រលក់ពណ៌ធម្មជាតិព្យួរក្នុងរោងតម្បាញនៅកម្ពុជា'
                    : 'Naturally dyed silk skeins hanging in a sunlit Cambodian weaving workshop'
                }
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div
              className="lg:absolute lg:top-0 lg:right-0 lg:w-[300px] lg:max-w-[54%] pt-4 lg:p-5"
              style={{ backgroundColor: 'var(--color-cream)' }}
            >
              <p
                className="m-0 text-[15px] sm:text-[16px] text-[#1B3B36]"
                style={{ lineHeight: lang === 'kh' ? 1.7 : 1.52 }}
              >
                {t.craft.overlayNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5 craft-reveal">
            <div
              className="craft-map-tile on-dark w-full p-5 sm:p-6 flex flex-col justify-between gap-3"
              style={{ backgroundColor: 'var(--color-emerald)' }}
            >
              <svg
                viewBox="0 0 260 205"
                role="img"
                aria-label={t.craft.mapTitle}
                className="w-full h-auto"
              >
                {/* Accurate simplified Cambodia contour: Dangrek north ridge, NE plateau, Svay Rieng parrot beak, coastal bay, Cardamom west */}
                <path
                  d="M46,60 L72,44 L108,34 L152,32 L182,22 L208,30 L218,52 L212,74 L218,96 L204,116 L186,128 L194,142 L176,149 L156,144 L144,162 L126,170 L108,162 L92,168 L74,158 L54,148 L44,126 L36,102 L48,82 Z"
                  fill="#2D524B"
                  stroke="#C5A059"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
                {/* Tonle Sap lake */}
                <path
                  d="M78,76 C92,70 108,82 114,96 C100,104 86,96 76,84 Z"
                  fill="#1B3B36"
                  opacity="0.72"
                />
                {/* Mekong corridor line */}
                <path
                  d="M172,30 C166,54 162,82 152,102 C142,118 134,132 138,162"
                  fill="none"
                  stroke="#F7F3EE"
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                />

                {/* Koh Dach node */}
                <circle className="craft-node" cx="136" cy="118" r="3.8" fill="#C5A059" />
                <text x="146" y="116" fill="#F7F3EE" fontSize="11.5" fontFamily="inherit">
                  {t.craft.mapNodes.kohDach}
                </text>

                {/* Phnom Penh atelier node */}
                <circle className="craft-node" cx="130" cy="130" r="5" fill="#F7F3EE" />
                <circle className="craft-node" cx="130" cy="130" r="2.4" fill="#C5A059" />
                <text
                  x="120"
                  y="134"
                  textAnchor="end"
                  fill="#F7F3EE"
                  fontSize="11.5"
                  fontFamily="inherit"
                >
                  {t.craft.mapNodes.phnomPenh}
                </text>

                {/* Takeo node */}
                <circle className="craft-node" cx="122" cy="154" r="3.8" fill="#C5A059" />
                <text
                  x="112"
                  y="158"
                  textAnchor="end"
                  fill="#F7F3EE"
                  fontSize="11.5"
                  fontFamily="inherit"
                >
                  {t.craft.mapNodes.takeo}
                </text>
              </svg>

              <p className="m-0 text-[13px] text-[#C8C0B4]">{t.craft.mapCaption}</p>
            </div>

            <dl className="grid grid-cols-2 gap-3 m-0">
              {t.craft.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="p-3.5"
                  style={{ backgroundColor: 'var(--color-cream-tonal)' }}
                >
                  <dt className="text-[13px] text-[#334440]">{fact.label}</dt>
                  <dd className="m-0 mt-1 text-[14px] font-medium text-[#1B3B36] tabular leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
