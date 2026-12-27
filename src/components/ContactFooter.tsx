import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Lang } from '../types';
import type { Dictionary } from '../i18n/translations';
import { IMAGE_CREDITS } from '../data/catalog';
import { assetUrl } from '../lib/utils';

interface ContactBandProps {
  t: Dictionary;
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export function ContactBand({ t, lang, onNavigate }: ContactBandProps) {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: 'var(--color-cream)',
        paddingTop: 'clamp(80px, 10vw, 136px)',
        paddingBottom: 'clamp(64px, 8vw, 104px)',
      }}
    >
      <div className="editorial-container">
        <div className="editorial-grid gap-y-8 items-start">
          <p
            className="col-span-12 lg:col-span-5 type-statement text-[#1B3B36] m-0"
            style={{ maxWidth: lang === 'kh' ? '40ch' : '28ch' }}
          >
            {t.contact.statement}
          </p>

          <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

          <div className="col-span-12 lg:col-span-5 flex items-start gap-5 sm:gap-7">
            <img
              src={assetUrl('assets/images/contact-atelier-portrait.webp')}
              alt={t.contact.portraitAlt}
              width={160}
              height={160}
              loading="lazy"
              decoding="async"
              className="w-[96px] h-[96px] sm:w-[140px] sm:h-[140px] object-cover object-center shrink-0"
              style={{ backgroundColor: 'var(--color-cream-tonal)' }}
            />

            <div className="min-w-0">
              <p className="m-0 text-[18px] font-semibold text-[#1B3B36]">{t.contact.question}</p>
              <div className="flex flex-col items-start gap-1 mt-3">
                <a
                  href="#/product/champa-av-pak-jacket?mode=fitting"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/product/champa-av-pak-jacket?mode=fitting');
                  }}
                  className="link-editorial inline-flex items-center min-h-[44px] text-[17px]"
                >
                  {t.contact.bookLink}
                </a>
                <a
                  href="#/portal"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/portal');
                  }}
                  className="link-editorial inline-flex items-center min-h-[44px] text-[17px]"
                >
                  {t.contact.trackLink}
                </a>
                <a
                  href="mailto:atelier@mealea-demo.example"
                  className="link-gold inline-flex items-center min-h-[44px] text-[15px] break-all"
                >
                  {t.contact.emailLabel}
                </a>
              </div>
              <p className="m-0 mt-2 text-[14px] text-[#334440]">{t.contact.addressLine}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SiteFooterProps {
  t: Dictionary;
  lang: Lang;
  onNavigate: (hash: string) => void;
  stickyReveal: boolean;
}

export function SiteFooter({ t, lang, onNavigate, stickyReveal }: SiteFooterProps) {
  const [creditsOpen, setCreditsOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openCredits = () => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setCreditsOpen(true);
  };

  const closeCredits = () => {
    setCreditsOpen(false);
    lastFocusedRef.current?.focus();
  };

  useEffect(() => {
    if (!creditsOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCreditsOpen(false);
        lastFocusedRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [creditsOpen]);

  const navLinks = [
    { label: t.nav.collections, href: '#/collections' },
    { label: t.occasions.labels.wedding, href: '#/collections?occasion=wedding' },
    { label: t.occasions.labels.ceremonies, href: '#/collections?occasion=ceremonies' },
    { label: t.occasions.labels.everyday, href: '#/collections?occasion=everyday' },
    { label: t.nav.craft, href: '#/craft' },
    { label: t.nav.vip, href: '#/portal' },
  ];

  return (
    <>
      <footer
        className={`site-footer on-dark ${stickyReveal ? 'site-footer--sticky' : 'site-footer--static'}`}
      >
        <div className="w-full max-w-[1600px] mx-auto">
          {/* Crest placed on its own row above the 4-column grid so all headings align */}
          <div className="mb-5">
            <img
              src={assetUrl('assets/logo-crest.png')}
              alt=""
              width={264}
              height={320}
              className="h-[38px] w-auto object-contain block"
              aria-hidden="true"
            />
          </div>

          <div className="editorial-grid gap-y-6 w-full">
            <div className="col-span-6 lg:col-span-3 flex flex-col gap-1.5">
              <div className="text-[15px] font-medium text-[#F7F3EE]">{t.footer.addressHead}</div>
              <div className="flex flex-col gap-1 text-[14px] sm:text-[15px] text-[#C8C0B4]">
                {t.footer.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>

            <div className="col-span-6 lg:col-span-3 flex flex-col">
              <div className="text-[15px] font-medium text-[#F7F3EE] mb-1">{t.footer.navHead}</div>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className="footer-link inline-flex items-center min-h-[44px] lg:min-h-[34px] text-[14px] sm:text-[15px] text-[#C8C0B4] no-underline self-start"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="col-span-6 lg:col-span-3 flex flex-col gap-1.5">
              <div className="text-[15px] font-medium text-[#F7F3EE] mb-1">
                {t.footer.contactHead}
              </div>
              {t.footer.contactLines.map((line) => (
                <span key={line} className="text-[14px] sm:text-[15px] text-[#C8C0B4] tabular">
                  {line}
                </span>
              ))}
              <a
                href={`mailto:${t.footer.contactEmail}`}
                className="footer-link inline-flex items-center min-h-[44px] lg:min-h-[34px] text-[14px] sm:text-[15px] text-[#D4B475] underline underline-offset-4 self-start break-all"
              >
                {t.footer.contactEmail}
              </a>
            </div>

            <div className="col-span-6 lg:col-span-3 flex flex-col gap-1.5">
              <div className="text-[15px] font-medium text-[#F7F3EE] mb-1">{t.footer.hoursHead}</div>
              {t.footer.hoursLines.map((line) => (
                <span key={line} className="text-[14px] sm:text-[15px] text-[#C8C0B4] tabular">
                  {line}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1600px] mx-auto mt-10 lg:mt-auto pt-4">
          <svg
            viewBox="0 0 920 185"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={t.footer.wordmarkText}
            className="w-full h-auto max-h-[190px] sm:max-h-[210px] lg:max-h-[220px] block select-none"
          >
            <text
              x="50%"
              y="148"
              textAnchor="middle"
              fill="#F7F3EE"
              fontFamily={lang === 'kh' ? 'Koh Santepheap, serif' : 'Cormorant Garamond, serif'}
              fontSize={lang === 'kh' ? '148' : '176'}
              fontWeight="400"
              letterSpacing={lang === 'kh' ? '0' : '16'}
            >
              {t.footer.wordmarkText}
            </text>
          </svg>

          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-2.5 mt-3 text-[13px] text-[#C8C0B4]"
            style={{ backgroundColor: 'var(--color-emerald-deep)' }}
          >
            <p className="m-0">{t.footer.legal}</p>
            <button
              type="button"
              onClick={openCredits}
              className="control-btn self-start sm:self-auto text-[13px] text-[#D4B475] underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap min-h-[44px] lg:min-h-[34px] inline-flex items-center"
            >
              {t.footer.creditsToggle}
            </button>
          </div>
        </div>
      </footer>

      {creditsOpen && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center p-4 scrim-enter"
          style={{ backgroundColor: 'var(--color-scrim)' }}
          onClick={closeCredits}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credits-modal-title"
            className="w-full max-w-[560px] max-h-[85dvh] overflow-y-auto p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--color-cream-elevated)',
              boxShadow: 'var(--shadow-drawer)',
              overscrollBehavior: 'contain',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="credits-modal-title" className="type-section-sm text-[#1B3B36] m-0">
                {t.footer.creditsTitle}
              </h3>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeCredits}
                aria-label={t.footer.creditsClose}
                className="control-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B36] -mr-2 -mt-2 cursor-pointer"
              >
                <X size={20} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <p className="text-[15px] text-[#334440] mt-3 mb-4">{t.footer.creditsIntro}</p>
            <ul className="m-0 pl-5 flex flex-col gap-2 text-[14px] text-[#1B3B36]">
              {IMAGE_CREDITS.map((credit) => (
                <li key={credit}>{credit}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
