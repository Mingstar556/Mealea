import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Dictionary } from '../i18n/translations';
import { assetUrl } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  t: Dictionary;
  lang: 'en' | 'kh';
  onNavigate: (hash: string) => void;
}

export function Hero({ t, lang, onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.hero-line-inner',
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.11,
            clearProps: 'transform',
          },
        );

        gsap.fromTo(
          '.hero-fade',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.28,
            ease: 'expo.out',
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
        );

        gsap.fromTo(
          '.hero-photo-main',
          { scale: 1.05 },
          {
            scale: 1,
            duration: 1.15,
            ease: 'expo.out',
          },
        );

        gsap.to('.hero-photo-main', {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to('.hero-photo-inset', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      aria-label={lang === 'kh' ? 'សេចក្តីផ្តើម មាលា' : 'MEALEA Atelier introduction'}
      className="relative w-full"
      style={{
        backgroundColor: 'var(--color-cream)',
        minHeight: 'calc(100svh - var(--header-height-mobile))',
      }}
    >
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 lg:gap-x-6 items-stretch min-h-[calc(100svh-64px)] lg:min-h-[min(calc(100svh-76px),860px)] pt-4 pb-10 lg:py-8">
        <div className="lg:col-span-6 flex flex-col justify-between pb-7 lg:pb-6 lg:pr-6">
          <div className="hidden lg:block h-8" aria-hidden="true" />

          <div className="my-auto pt-2 lg:pt-0">
            <h1 className="type-hero m-0 text-[#1B3B36]">
              <span className="line-mask">
                <span className="line-inner hero-line-inner whitespace-nowrap">{t.hero.line1}</span>
              </span>
              <span
                className="line-mask"
                style={{ paddingLeft: 'clamp(28px, 6vw, 84px)' }}
              >
                <span className="line-inner hero-line-inner whitespace-nowrap">{t.hero.line2}</span>
              </span>
            </h1>

            <p
              className="hero-fade m-0 mt-6 lg:mt-8 text-[#334440] text-[17px] sm:text-[19px]"
              style={{
                maxWidth: '34ch',
                marginLeft: 'clamp(0px, 6vw, 84px)',
                lineHeight: lang === 'kh' ? 1.7 : 1.48,
              }}
            >
              {t.hero.support}
            </p>

            <div
              className="hero-fade flex flex-wrap items-center gap-x-6 gap-y-3 mt-7 lg:mt-8"
              style={{ marginLeft: 'clamp(0px, 6vw, 84px)' }}
            >
              <a
                href="#occasions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#occasions');
                }}
                className="btn-primary no-underline"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#/product/champa-av-pak-jacket?mode=fitting"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/product/champa-av-pak-jacket?mode=fitting');
                }}
                className="link-editorial text-[16px] sm:text-[17px] font-medium py-2"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <p className="hero-fade hidden lg:block m-0 mt-8 text-[14px] text-[#334440] max-w-[36ch]">
            {t.hero.photoCaption}
          </p>
        </div>

        <div className="lg:col-span-6 relative flex items-stretch">
          <div className="relative w-full grid grid-cols-12 gap-3 lg:block">
            <a
              href="#/product/champa-av-pak-jacket"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/product/champa-av-pak-jacket');
              }}
              className="col-span-9 lg:col-span-12 block overflow-hidden lg:w-[88%] lg:ml-auto lg:h-full frame-card"
              style={{ backgroundColor: 'var(--color-cream-tonal)', aspectRatio: '3 / 4' }}
              aria-label={t.hero.photoCaption}
            >
              <img
                src={assetUrl('assets/images/hero-editorial-silk.webp')}
                alt={t.hero.photo1Alt}
                width={1200}
                height={1600}
                loading="eager"
                fetchPriority="high"
                className="hero-photo-main w-full h-full object-cover object-center"
              />
            </a>

            <a
              href="#/product/takeo-hol-sampot-set"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/product/takeo-hol-sampot-set');
              }}
              className="hero-photo-inset col-span-3 self-end overflow-hidden lg:absolute lg:left-0 lg:bottom-8 lg:w-[34%] frame-card"
              style={{ backgroundColor: 'var(--color-cream-tonal)', aspectRatio: '3 / 4' }}
              aria-label={lang === 'kh' ? 'សំពត់ហូលតាកែវ និងស្បៃ' : 'Takeo Sampot Hol & Sbai'}
            >
              <img
                src={assetUrl('assets/images/hero-secondary-ikat.webp')}
                alt={t.hero.photo2Alt}
                width={900}
                height={1200}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
