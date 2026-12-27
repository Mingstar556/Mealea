import { useEffect, useMemo, useState } from 'react';
import type { BagItem, DemoOrder, Lang } from './types';
import { TRANSLATIONS } from './i18n/translations';
import { getGarmentBySlug, GARMENTS } from './data/catalog';
import {
  createFittingOrder,
  createOrderFromBag,
  loadAllOrders,
  loadBag,
  saveBag,
  saveUserOrder,
} from './data/orders';
import { readStorage, writeStorage } from './lib/utils';
import { useHashRoute } from './hooks/useHashRoute';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OccasionShowcase } from './components/OccasionShowcase';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { RisingTriptych } from './components/RisingTriptych';
import { BespokeSteps } from './components/BespokeSteps';
import { VipPortalSection } from './components/VipPortalSection';
import { ContactBand, SiteFooter } from './components/ContactFooter';
import { CollectionsView } from './components/CollectionsView';
import { ProductDetailView } from './components/ProductDetailView';
import { BagDrawer } from './components/BagDrawer';

const LANG_STORAGE_KEY = 'mealea_lang_v1';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = readStorage<string>(LANG_STORAGE_KEY, 'en');
    return saved === 'kh' ? 'kh' : 'en';
  });
  const [orders, setOrders] = useState<DemoOrder[]>(() => loadAllOrders());
  const [bag, setBag] = useState<BagItem[]>(() => loadBag());
  const [bagOpen, setBagOpen] = useState(false);

  const { route, navigate } = useHashRoute();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'kh' ? 'km' : 'en';
    document.title = t.seo.title;
    writeStorage(LANG_STORAGE_KEY, lang);
  }, [lang, t.seo.title]);

  useEffect(() => {
    saveBag(bag);
  }, [bag]);

  const bagCount = useMemo(
    () => bag.reduce((total, item) => total + item.quantity, 0),
    [bag],
  );

  const handleAddToBag = (incoming: Omit<BagItem, 'id'>) => {
    setBag((prev) => {
      if (incoming.mode === 'rtw') {
        const matchIdx = prev.findIndex(
          (item) =>
            item.mode === 'rtw' &&
            item.garmentSlug === incoming.garmentSlug &&
            item.size === incoming.size,
        );
        if (matchIdx >= 0) {
          const garment = getGarmentBySlug(incoming.garmentSlug);
          const cap = garment && incoming.size ? garment.stock[incoming.size] : 9;
          const copy = [...prev];
          copy[matchIdx] = {
            ...copy[matchIdx],
            quantity: Math.min(cap, copy[matchIdx].quantity + incoming.quantity),
          };
          return copy;
        }
      }
      return [
        ...prev,
        {
          ...incoming,
          id: `${incoming.garmentSlug}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
      ];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const garment = getGarmentBySlug(item.garmentSlug);
          const cap =
            item.mode === 'rtw' && garment && item.size ? garment.stock[item.size] : 9;
          const nextQty = Math.min(cap, item.quantity + delta);
          return nextQty <= 0 ? null : { ...item, quantity: nextQty };
        })
        .filter((item): item is BagItem => item !== null),
    );
  };

  const handleRemoveBagItem = (id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePlaceOrder = (params: {
    clientName: string;
    phone: string;
    handover: 'pickup' | 'delivery';
    address?: string;
  }): DemoOrder => {
    const order = createOrderFromBag({
      items: bag,
      clientName: params.clientName,
      phone: params.phone,
      handover: params.handover,
      address: params.address,
      existingOrders: orders,
    });
    const updated = saveUserOrder(order);
    setOrders(updated);
    setBag([]);
    return order;
  };

  const handleCreateBooking = (params: {
    garmentSlug: string;
    fittingDate: string;
    fittingSlot: string;
    clientName: string;
    phone: string;
    notes?: string;
  }): DemoOrder => {
    const order = createFittingOrder({
      ...params,
      existingOrders: orders,
    });
    const updated = saveUserOrder(order);
    setOrders(updated);
    return order;
  };

  const activeGarment =
    route.view === 'product' ? getGarmentBySlug(route.slug) || GARMENTS[0] : GARMENTS[0];

  return (
    <div className="min-h-svh flex flex-col">
      <a href="#main-content" className="skip-link">
        {t.nav.skip}
      </a>

      <Header
        lang={lang}
        onToggleLang={setLang}
        t={t}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={navigate}
        currentPath={route.view}
      />

      <main
        id="main-content"
        className={`relative z-[1] flex-1 ${route.view === 'home' ? '' : 'min-h-[calc(100svh-76px)]'}`}
        style={{ backgroundColor: 'var(--color-cream)' }}
      >
        {route.view === 'home' && (
          <>
            <Hero t={t} lang={lang} onNavigate={navigate} />
            <OccasionShowcase lang={lang} t={t} onNavigate={navigate} />
            <CraftsmanshipSection t={t} lang={lang} />
            <RisingTriptych t={t} lang={lang} />
            <BespokeSteps t={t} lang={lang} onNavigate={navigate} />
            <VipPortalSection
              lang={lang}
              t={t}
              orders={orders}
              variant="embedded"
              onNavigate={navigate}
            />
            <ContactBand t={t} lang={lang} onNavigate={navigate} />
          </>
        )}

        {route.view === 'collections' && (
          <CollectionsView
            lang={lang}
            t={t}
            initialOccasion={route.occasion}
            onNavigate={navigate}
          />
        )}

        {route.view === 'product' && (
          <ProductDetailView
            garment={activeGarment}
            lang={lang}
            t={t}
            initialMode={route.mode}
            onAddToBag={handleAddToBag}
            onOpenBag={() => setBagOpen(true)}
            onCreateBooking={handleCreateBooking}
            onNavigate={navigate}
          />
        )}

        {route.view === 'portal' && (
          <VipPortalSection
            lang={lang}
            t={t}
            orders={orders}
            variant="full"
            initialOrderQuery={route.order}
            onNavigate={navigate}
          />
        )}
      </main>

      <SiteFooter
        t={t}
        lang={lang}
        onNavigate={navigate}
        stickyReveal={route.view === 'home'}
      />

      <BagDrawer
        open={bagOpen}
        items={bag}
        lang={lang}
        t={t}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveBagItem}
        onPlaceOrder={handlePlaceOrder}
        onNavigate={navigate}
      />
    </div>
  );
}
