import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { Lang } from '../types';
import type { Dictionary } from '../i18n/translations';
import { assetUrl } from '../lib/utils';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  t: Dictionary;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (hash: string) => void;
  currentPath: string;
}

export function Header({
  lang,
  onToggleLang,
  t,
  bagCount,
  onOpenBag,
  onNavigate,
  currentPath,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNav = (hash: string) => {
    setMenuOpen(false);
    onNavigate(hash);
  };

  const navItems = [
    { label: t.nav.collections, href: '#/collections', active: currentPath === 'collections' },
    { label: t.nav.craft, href: '#/craft', active: false },
    { label: t.nav.vip, href: '#/portal', active: currentPath === 'portal' },
    {
      label: t.nav.book,
      href: '#/product/champa-av-pak-jacket?mode=fitting',
      active: false,
    },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-40 transition-colors duration-250 ease-out"
        style={{
          backgroundColor: scrolled ? 'var(--color-cream-tonal)' : 'var(--color-cream)',
          paddingTop: 'env(safe-area-inset-top)',
        }}
      >
        <div className="editorial-container header-inner flex items-center justify-between gap-1.5 min-[380px]:gap-3 sm:gap-4 h-[64px] md:h-[76px]">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#/');
            }}
            aria-label={t.nav.homeAria}
            className="flex items-center gap-1.5 min-[380px]:gap-2 shrink-0 no-underline text-[#1B3B36] min-h-[44px]"
          >
            <img
              src={assetUrl('assets/logo-crest-emerald.png')}
              alt=""
              width={264}
              height={320}
              className="h-[24px] min-[380px]:h-[28px] md:h-[32px] w-auto object-contain shrink-0"
              aria-hidden="true"
            />
            <span
              className={
                lang === 'kh'
                  ? 'text-[17px] min-[380px]:text-[19px] leading-none font-normal text-[#1B3B36] whitespace-nowrap'
                  : 'text-[15px] min-[380px]:text-[18px] tracking-[0.04em] min-[380px]:tracking-[0.08em] leading-none font-medium text-[#1B3B36] whitespace-nowrap'
              }
            >
              {lang === 'kh' ? 'មាលា' : 'MEALEA'}
            </span>
          </a>

          <nav
            aria-label={lang === 'kh' ? 'ម៉ឺនុយមេ' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className="text-[16px] font-medium text-[#1B3B36] whitespace-nowrap py-2 hover-underline transition-colors"
                style={{
                  textDecoration: item.active ? 'underline' : 'none',
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 min-[380px]:gap-2 sm:gap-4 shrink-0">
            <div
              role="group"
              aria-label={t.nav.langToggleAria}
              className="inline-flex items-center rounded-full p-0.5 min-[380px]:p-1"
              style={{
                backgroundColor: scrolled ? 'var(--color-cream-deep)' : 'var(--color-cream-tonal)',
              }}
            >
              <button
                type="button"
                onClick={() => onToggleLang('kh')}
                aria-pressed={lang === 'kh'}
                className="control-btn rounded-full px-2 min-[380px]:px-3 min-h-[36px] sm:min-h-[40px] text-[12px] min-[380px]:text-[14px] whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: lang === 'kh' ? 'var(--color-emerald)' : 'transparent',
                  color: lang === 'kh' ? 'var(--color-cream)' : 'var(--color-emerald)',
                  fontFamily: 'var(--font-km)',
                  lineHeight: 1.4,
                }}
              >
                KH
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className="control-btn rounded-full px-2 min-[380px]:px-3 min-h-[36px] sm:min-h-[40px] text-[12px] min-[380px]:text-[14px] whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: lang === 'en' ? 'var(--color-emerald)' : 'transparent',
                  color: lang === 'en' ? 'var(--color-cream)' : 'var(--color-emerald)',
                  fontFamily: 'var(--font-en)',
                  fontWeight: 600,
                }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`${t.nav.bag} (${bagCount})`}
              className="control-btn inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-1 min-[380px]:px-2 text-[14px] min-[380px]:text-[15px] font-medium text-[#1B3B36] whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag size={17} strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">{t.nav.bag}</span>
              <span className="tabular">({bagCount})</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={t.nav.menuOpen}
              className="control-btn lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-1 text-[#1B3B36] cursor-pointer"
            >
              <Menu size={21} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.mobileMenuAria}
          className="fixed inset-0 z-[95] flex flex-col justify-between drawer-enter"
          style={{
            backgroundColor: 'var(--color-cream)',
            height: '100dvh',
            paddingTop: 'calc(env(safe-area-inset-top) + 16px)',
            paddingBottom: 'calc(env(safe-area-inset-bottom) + 28px)',
            paddingLeft: 'var(--page-margin)',
            paddingRight: 'var(--page-margin)',
            overscrollBehavior: 'contain',
          }}
        >
          <div className="flex items-center justify-between">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#/');
              }}
              className="flex items-center gap-2 no-underline text-[#1B3B36]"
            >
              <img
                src={assetUrl('assets/logo-crest-emerald.png')}
                alt=""
                width={264}
                height={320}
                className="h-[28px] w-auto object-contain"
                aria-hidden="true"
              />
              <span
                className={
                  lang === 'kh' ? 'text-[19px]' : 'text-[18px] tracking-[0.08em] font-medium'
                }
              >
                {lang === 'kh' ? 'មាលា' : 'MEALEA'}
              </span>
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label={t.nav.menuClose}
              className="control-btn inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#1B3B36] cursor-pointer"
            >
              <X size={24} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" aria-label={t.nav.mobileMenuAria}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className="type-section-md text-[#1B3B36] no-underline py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 pt-6" style={{ backgroundColor: 'var(--color-cream)' }}>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBag();
              }}
              className="btn-primary w-full"
            >
              {t.nav.bag} <span className="tabular">({bagCount})</span>
            </button>
            <p className="text-[14px] text-[#334440] m-0">{t.contact.addressLine}</p>
          </div>
        </div>
      )}
    </>
  );
}
