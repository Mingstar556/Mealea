import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Dictionary } from '../i18n/translations';
import type { Lang } from '../types';
import { assetUrl } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface RisingTriptychProps {
  t: Dictionary;
  lang: Lang;
}

export function RisingTriptych({ t, lang }: RisingTriptychProps) {
  const wrapRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.triptych-copy',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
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

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        });

        tl.fromTo(
          '.triptych-center-img',
          { yPercent: 34, scale: 0.94 },
          { yPercent: 0, scale: 1.05, ease: 'none' },
          0,
        );

        tl.fromTo(
          '.triptych-left-img',
          { yPercent: 48, x: 16 },
          { yPercent: 0, x: -20, ease: 'none' },
          0,
        );

        tl.fromTo(
          '.triptych-right-img',
          { yPercent: 48, x: -16 },
          { yPercent: 0, x: 20, ease: 'none' },
          0,
        );
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      className="triptych-wrapper"
      aria-label={`${t.triptych.line1} ${t.triptych.line2}`}
    >
      <div className="triptych-stage">
        <div className="relative z-10 text-center px-5 max-w-[680px]">
          <h2 className="triptych-copy type-section-md text-[#1B3B36] m-0">
            <span className="block">{t.triptych.line1}</span>
            <span className="block">{t.triptych.line2}</span>
          </h2>
          <p
            className="triptych-copy text-[#334440] text-[16px] sm:text-[18px] m-0 mt-3 mx-auto"
            style={{
              maxWidth: '42ch',
              lineHeight: lang === 'kh' ? 1.68 : 1.5,
            }}
          >
            {t.triptych.support}
          </p>
        </div>

        {/* Guaranteed >= 40px clearance below heading & supporting sentence */}
        <div className="relative z-0 flex-1 w-full flex items-start justify-center mt-10 px-0 overflow-hidden">
          <div className="flex items-start justify-center gap-2 sm:gap-3 w-full max-w-[1440px]">
            <div
              className="triptych-left-img shrink-0 w-[18vw] sm:w-[24vw] max-w-[330px] overflow-hidden mt-10 sm:mt-[55px]"
              style={{
                aspectRatio: '3 / 4',
                backgroundColor: 'var(--color-cream-tonal)',
              }}
            >
              <img
                src={assetUrl('assets/images/triptych-left-detail.webp')}
                alt={t.triptych.panel2Alt}
                width={1000}
                height={1333}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div
              className="triptych-center-img shrink-0 w-[62vw] sm:w-[44vw] max-w-[540px] overflow-hidden"
              style={{
                aspectRatio: '3 / 4',
                backgroundColor: 'var(--color-cream-tonal)',
                transformOrigin: 'top center',
              }}
            >
              <img
                src={assetUrl('assets/images/triptych-center-silk.webp')}
                alt={t.triptych.panel1Alt}
                width={1200}
                height={1600}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div
              className="triptych-right-img shrink-0 w-[18vw] sm:w-[24vw] max-w-[330px] overflow-hidden mt-10 sm:mt-[55px]"
              style={{
                aspectRatio: '3 / 4',
                backgroundColor: 'var(--color-cream-tonal)',
              }}
            >
              <img
                src={assetUrl('assets/images/triptych-right-spools.webp')}
                alt={t.triptych.panel3Alt}
                width={1000}
                height={1333}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
