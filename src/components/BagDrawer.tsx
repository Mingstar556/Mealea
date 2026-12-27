import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { BagItem, DemoOrder, Lang } from '../types';
import type { Dictionary } from '../i18n/translations';
import { getGarmentBySlug } from '../data/catalog';
import { assetUrl, formatUsd, isValidPhone } from '../lib/utils';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  lang: Lang;
  t: Dictionary;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onPlaceOrder: (params: {
    clientName: string;
    phone: string;
    handover: 'pickup' | 'delivery';
    address?: string;
  }) => DemoOrder;
  onNavigate: (hash: string) => void;
}

export function BagDrawer({
  open,
  items,
  lang,
  t,
  onClose,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
  onNavigate,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirm'>('bag');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [handover, setHandover] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.requestAnimationFrame(() => {
        openerRef.current?.focus();
      });
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirm' && items.length > 0) {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPriceUsd * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!clientName.trim()) nextErrors.name = t.bag.errName;
    if (!isValidPhone(phone)) nextErrors.phone = t.bag.errPhone;
    if (handover === 'delivery' && !address.trim()) nextErrors.address = t.bag.errAddress;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const order = onPlaceOrder({ clientName, phone, handover, address });
    setConfirmedOrder(order);
    setStep('confirm');
  };

  const resetAndClose = () => {
    setStep('bag');
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90] flex justify-end">
      <div
        className="fixed inset-0 scrim-enter"
        style={{ backgroundColor: 'var(--color-scrim)' }}
        onClick={resetAndClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.bag.title}
        className="relative z-10 flex flex-col w-full max-w-[460px] drawer-enter"
        style={{
          height: '100dvh',
          backgroundColor: 'var(--color-cream-elevated)',
          boxShadow: 'var(--shadow-drawer)',
        }}
      >
        <div
          className="flex items-center justify-between gap-4 px-6 shrink-0"
          style={{
            paddingTop: 'calc(env(safe-area-inset-top) + 18px)',
            paddingBottom: '16px',
            backgroundColor: 'var(--color-cream)',
          }}
        >
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-[22px] font-medium text-[#1B3B36] m-0">
              {step === 'checkout'
                ? t.bag.checkoutTitle
                : step === 'confirm'
                  ? t.bag.confirmHeading
                  : t.bag.title}
            </h2>
            {step === 'bag' && (
              <span className="text-[14px] text-[#334440] tabular">
                {t.bag.count(totalCount)}
              </span>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={resetAndClose}
            aria-label={t.bag.close}
            className="control-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B36] -mr-2 cursor-pointer"
          >
            <X size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto px-6 py-5"
          style={{ overscrollBehavior: 'contain' }}
        >
          {step === 'bag' && items.length === 0 && (
            <div className="py-12">
              <p className="m-0 text-[19px] font-medium text-[#1B3B36]">{t.bag.emptyTitle}</p>
              <p className="m-0 mt-2 text-[15px] text-[#334440] max-w-[34ch]">{t.bag.emptyBody}</p>
              <button
                type="button"
                onClick={() => {
                  resetAndClose();
                  onNavigate('#/collections');
                }}
                className="btn-primary mt-6"
              >
                {t.bag.emptyCta}
              </button>
            </div>
          )}

          {step === 'bag' && items.length > 0 && (
            <ul className="list-none m-0 p-0 flex flex-col gap-4">
              {items.map((item) => {
                const garment = getGarmentBySlug(item.garmentSlug);
                const maxStock =
                  item.mode === 'rtw' && garment && item.size ? garment.stock[item.size] : 9;
                const atCap = item.quantity >= maxStock;

                return (
                  <li
                    key={item.id}
                    className="p-4 flex gap-4"
                    style={{ backgroundColor: 'var(--color-cream-tonal)' }}
                  >
                    {garment && (
                      <img
                        src={assetUrl(garment.primaryImage)}
                        alt={garment.primaryAlt[lang]}
                        width={72}
                        height={96}
                        className="w-[72px] h-[96px] object-cover shrink-0"
                        style={{ backgroundColor: 'var(--color-cream-deep)' }}
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[16px] font-medium text-[#1B3B36]">
                          {garment?.name[lang] || item.garmentSlug}
                        </span>
                        <span className="tabular text-[15px] text-[#1B3B36] shrink-0">
                          {formatUsd(item.unitPriceUsd * item.quantity)}
                        </span>
                      </div>

                      <p className="m-0 mt-1 text-[14px] text-[#334440]">
                        {item.mode === 'rtw'
                          ? t.bag.modeRtw(item.size || 'M')
                          : t.bag.modeCustom(garment?.leadTimeDays || 14)}
                      </p>

                      {item.measurements && (
                        <p className="m-0 mt-1 text-[13px] text-[#334440] tabular">
                          {t.bag.measureSummary(
                            item.measurements.bust,
                            item.measurements.waist,
                            item.measurements.hip,
                            item.measurements.length,
                            item.measurements.unit,
                          )}
                        </p>
                      )}

                      <div className="flex items-center justify-between gap-3 mt-3">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={t.bag.decreaseQty}
                            className="control-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#faf7f3] text-[#1B3B36] cursor-pointer"
                          >
                            <Minus size={14} strokeWidth={1.7} aria-hidden="true" />
                          </button>
                          <span className="tabular text-[15px] w-6 text-center text-[#1B3B36]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            disabled={atCap}
                            aria-label={t.bag.increaseQty}
                            className="control-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#faf7f3] text-[#1B3B36] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Plus size={14} strokeWidth={1.7} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="control-btn text-[14px] text-[#78591E] underline underline-offset-4 bg-transparent border-0 px-2 cursor-pointer min-h-[44px] inline-flex items-center"
                        >
                          {t.bag.remove}
                        </button>
                      </div>

                      {item.mode === 'rtw' && atCap && (
                        <p className="m-0 mt-2 text-[12px] text-[#334440]">
                          {t.bag.qtyLimit(maxStock)}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {step === 'checkout' && (
            <form
              id="bag-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="flex flex-col gap-5"
              noValidate
            >
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="control-btn self-start link-gold text-[14px] bg-transparent border-0 p-0 cursor-pointer min-h-[44px] inline-flex items-center"
              >
                {t.bag.checkoutBack}
              </button>

              <div>
                <label htmlFor="checkout-name" className="block text-[14px] font-medium text-[#1B3B36]">
                  {t.bag.nameLabel}
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                  }}
                  placeholder={t.bag.namePlaceholder}
                  className="field-input"
                />
                {errors.name && (
                  <p role="alert" className="m-0 mt-1 text-[13px] text-[#5C1A1B]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-[14px] font-medium text-[#1B3B36]">
                  {t.bag.phoneLabel}
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                  }}
                  placeholder={t.bag.phonePlaceholder}
                  className="field-input tabular"
                />
                {errors.phone && (
                  <p role="alert" className="m-0 mt-1 text-[13px] text-[#5C1A1B]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-[14px] font-medium text-[#1B3B36] mb-2">
                  {t.bag.handoverLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    aria-pressed={handover === 'pickup'}
                    onClick={() => setHandover('pickup')}
                    className="control-btn min-h-[48px] px-3 text-[14px] cursor-pointer transition-colors"
                    style={{
                      backgroundColor:
                        handover === 'pickup' ? 'var(--color-emerald)' : 'var(--color-cream-tonal)',
                      color:
                        handover === 'pickup' ? 'var(--color-cream)' : 'var(--color-emerald)',
                    }}
                  >
                    {t.bag.pickupOption}
                  </button>
                  <button
                    type="button"
                    aria-pressed={handover === 'delivery'}
                    onClick={() => setHandover('delivery')}
                    className="control-btn min-h-[48px] px-3 text-[14px] cursor-pointer transition-colors"
                    style={{
                      backgroundColor:
                        handover === 'delivery' ? 'var(--color-emerald)' : 'var(--color-cream-tonal)',
                      color:
                        handover === 'delivery' ? 'var(--color-cream)' : 'var(--color-emerald)',
                    }}
                  >
                    {t.bag.deliveryOption}
                  </button>
                </div>
              </div>

              {handover === 'delivery' && (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-[14px] font-medium text-[#1B3B36]"
                  >
                    {t.bag.addressLabel}
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((p) => ({ ...p, address: '' }));
                    }}
                    placeholder={t.bag.addressPlaceholder}
                    className="field-input"
                  />
                  {errors.address && (
                    <p role="alert" className="m-0 mt-1 text-[13px] text-[#5C1A1B]">
                      {errors.address}
                    </p>
                  )}
                </div>
              )}
            </form>
          )}

          {step === 'confirm' && confirmedOrder && (
            <div className="py-4 flex flex-col gap-4" aria-live="polite">
              <div className="p-5" style={{ backgroundColor: 'var(--color-cream-tonal)' }}>
                <div className="text-[13px] text-[#334440]">{t.bag.orderIdLabel}</div>
                <div className="tabular text-[26px] font-semibold text-[#1B3B36]">
                  {confirmedOrder.orderId}
                </div>
                <div className="text-[14px] text-[#334440] mt-3">{t.bag.statusLabel}</div>
                <div className="text-[16px] font-medium text-[#5C1A1B]">
                  {t.vip.statusLabels[confirmedOrder.status].kh} (
                  {t.vip.statusLabels[confirmedOrder.status].en})
                </div>
              </div>

              <p className="m-0 text-[15px] text-[#334440] tabular">
                {t.bag.confirmBody(confirmedOrder.orderId, confirmedOrder.phone)}
              </p>

              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.orderId;
                  resetAndClose();
                  onNavigate(`#/portal?order=${encodeURIComponent(id)}`);
                }}
                className="btn-primary w-full min-h-[52px]"
              >
                {t.bag.trackBtn}
              </button>

              <button
                type="button"
                onClick={resetAndClose}
                className="btn-secondary w-full min-h-[48px]"
              >
                {t.bag.continueBtn}
              </button>
            </div>
          )}
        </div>

        {step !== 'confirm' && items.length > 0 && (
          <div
            className="px-6 pt-4 shrink-0"
            style={{
              backgroundColor: 'var(--color-cream-tonal)',
              paddingBottom: 'calc(env(safe-area-inset-bottom) + 20px)',
            }}
          >
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[16px] text-[#1B3B36] font-medium">{t.bag.subtotal}</span>
              <span className="tabular text-[20px] font-semibold text-[#1B3B36]">
                {formatUsd(subtotal)}
              </span>
            </div>
            <p className="m-0 mb-4 text-[13px] text-[#334440]">{t.bag.deliveryNote}</p>
            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="btn-primary w-full min-h-[52px]"
              >
                {t.bag.checkoutCta}
              </button>
            ) : (
              <button
                type="submit"
                form="bag-checkout-form"
                className="btn-primary w-full min-h-[52px]"
              >
                {t.bag.confirmOrderCta}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
