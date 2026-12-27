import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Dictionary } from '../i18n/translations';
import type { Lang } from '../types';
import { assetUrl } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface BespokeStepsProps {
  t: Dictionary;
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export function BespokeSteps({ t, lang, onNavigate }: BespokeStepsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.bespoke-reveal',
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.1,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start: 'top 80%',
              once: true,
            },
          },
        );
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const stageOne = t.bespoke.stages[0];
  const stageTwo = t.bespoke.stages[1];
  const stageThree = t.bespoke.stages[2];

  return (
    <section
      id="bespoke"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--color-cream)',
        paddingBlock: 'var(--gap-section-vast) var(--gap-section-open)',
      }}
    >
      <div className="editorial-container">
        <div className="editorial-grid gap-y-10 items-start">
          <div className="col-span-12 lg:col-span-6 lg:order-2 lg:pl-8 bespoke-reveal">
            <h2 className="type-section-lg text-[#1B3B36] m-0">
              <span className="block">{t.bespoke.headingLine1}</span>
              <span className="block">{t.bespoke.headingLine2}</span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:order-1 bespoke-reveal">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              <div
                className="w-full md:col-span-8 overflow-hidden"
                style={{
                  aspectRatio: '3 / 4',
                  backgroundColor: 'var(--color-cream-tonal)',
                }}
              >
                <img
                  src={assetUrl('assets/images/bespoke-stage-one.webp')}
                  alt={t.bespoke.img1Alt}
                  width={1000}
                  height={1333}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p
                className="m-0 md:col-span-4 text-[16px] sm:text-[17px] text-[#334440]"
                style={{ maxWidth: '34ch', lineHeight: lang === 'kh' ? 1.7 : 1.55 }}
              >
                <strong className="text-[#1B3B36] font-semibold">{stageOne.title}</strong>{' '}
                {stageOne.body}
              </p>
            </div>
          </div>
        </div>

        {/* Stage Two: square 1:1 artisan crop with full headroom; 62% width flush right on mobile */}
        <div className="editorial-grid mt-14 lg:mt-32 items-start">
          <div className="col-span-12 lg:col-start-5 lg:col-span-7 bespoke-reveal">
            <div className="ml-auto w-[62%] md:w-full grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              <div
                className="md:col-span-6 overflow-hidden"
                style={{
                  aspectRatio: '1 / 1',
                  backgroundColor: 'var(--color-cream-tonal)',
                }}
              >
                <img
                  src={assetUrl('assets/images/bespoke-stage-two.webp')}
                  alt={t.bespoke.img2Alt}
                  width={1000}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p
                className="m-0 md:col-span-6 text-[16px] sm:text-[17px] text-[#334440]"
                style={{ maxWidth: '34ch', lineHeight: lang === 'kh' ? 1.7 : 1.55 }}
              >
                <strong className="text-[#1B3B36] font-semibold">{stageTwo.title}</strong>{' '}
                {stageTwo.body}
              </p>
            </div>
          </div>
        </div>

        {/* Stage Three: distinct pidan panel; 78% width flush left on mobile */}
        <div className="editorial-grid mt-14 lg:mt-28 items-start">
          <div className="col-span-12 lg:col-start-4 lg:col-span-9 bespoke-reveal">
            <div className="w-[78%] md:w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 md:order-1 order-2">
                <p
                  className="m-0 text-[16px] sm:text-[17px] text-[#334440]"
                  style={{ maxWidth: '34ch', lineHeight: lang === 'kh' ? 1.7 : 1.55 }}
                >
                  <strong className="text-[#1B3B36] font-semibold">{stageThree.title}</strong>{' '}
                  {stageThree.body}
                </p>
                <a
                  href="#/product/champa-av-pak-jacket?mode=custom"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/product/champa-av-pak-jacket?mode=custom');
                  }}
                  className="link-gold inline-flex items-center min-h-[44px] mt-4 text-[16px] font-medium"
                >
                  {t.bespoke.cta}
                </a>
              </div>

              <div
                className="md:col-span-7 md:order-2 order-1 overflow-hidden"
                style={{
                  aspectRatio: '3 / 4',
                  maxHeight: '420px',
                  backgroundColor: 'var(--color-cream-tonal)',
                }}
              >
                <img
                  src={assetUrl('assets/images/occasion-ceremony-pidan.webp')}
                  alt={t.bespoke.img3Alt}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
