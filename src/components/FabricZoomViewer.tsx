import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { GarmentRecord, Lang } from '../types';
import type { Dictionary } from '../i18n/translations';
import { assetUrl } from '../lib/utils';

interface FabricZoomViewerProps {
  garment: GarmentRecord;
  lang: Lang;
  t: Dictionary;
}

const ZOOM_STEPS = [1, 2.2, 3.5] as const;
const LOUPE_SIZE = 180;
const LOUPE_MAG = 2.6;

export function FabricZoomViewer({ garment, lang, t }: FabricZoomViewerProps) {
  const plates = [
    {
      id: 'garment',
      src: assetUrl(garment.primaryImage),
      alt: garment.primaryAlt[lang],
      label: t.pdp.plateGarment,
      isMacro: false,
    },
    {
      id: 'macro',
      src: assetUrl(garment.macroImage),
      alt: garment.macroAlt[lang],
      label: t.pdp.plateMacro,
      isMacro: true,
    },
    {
      id: 'detail',
      src: assetUrl(garment.detailImage),
      alt: garment.detailAlt[lang],
      label: garment.detailLabel[lang],
      isMacro: false,
    },
  ];

  const [plateIdx, setPlateIdx] = useState(0);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [loupeShape, setLoupeShape] = useState<'circle' | 'square'>('circle');
  const [canHover, setCanHover] = useState(false);
  const [loupeActive, setLoupeActive] = useState(false);
  const [pointerPos, setPointerPos] = useState<{
    px: number;
    py: number;
    pctX: number;
    pctY: number;
  }>({
    px: 0,
    py: 0,
    pctX: 50,
    pctY: 50,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
  }>({ dragging: false, startX: 0, startY: 0, startPanX: 50, startPanY: 50 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setPlateIdx(0);
    setZoom(1);
    setPan({ x: 50, y: 50 });
    setLoupeActive(false);
  }, [garment.slug]);

  const activePlate = plates[plateIdx] || plates[0];
  const clampPct = (val: number) => Math.max(0, Math.min(100, val));

  const handleSetZoom = useCallback((nextZoom: number) => {
    setZoom(nextZoom);
    if (nextZoom === 1) {
      setPan({ x: 50, y: 50 });
    } else {
      setLoupeActive(false);
    }
  }, []);

  const updateLoupeFromClient = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage || !canHover || zoom !== 1) return;
    const rect = stage.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const pctX = clampPct((px / rect.width) * 100);
    const pctY = clampPct((py / rect.height) * 100);
    setPointerPos({ px, py, pctX, pctY });
    setLoupeActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();

    if (dragRef.current.dragging && zoom > 1) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const nextX = clampPct(dragRef.current.startPanX - (dx / rect.width) * (100 / (zoom - 0.6)));
      const nextY = clampPct(dragRef.current.startPanY - (dy / rect.height) * (100 / (zoom - 0.6)));
      setPan({ x: nextX, y: nextY });
      return;
    }

    if (e.pointerType !== 'touch') {
      updateLoupeFromClient(e.clientX, e.clientY);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.dragging) return;
    updateLoupeFromClient(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.dragging) {
      dragRef.current.dragging = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already cleared.
      }
    }
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.dragging || !canHover) return;
    const stage = stageRef.current;
    if (!stage) return;
    if (zoom === 1) {
      const rect = stage.getBoundingClientRect();
      setPan({
        x: clampPct(((e.clientX - rect.left) / rect.width) * 100),
        y: clampPct(((e.clientY - rect.top) / rect.height) * 100),
      });
      handleSetZoom(2.2);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = ZOOM_STEPS.indexOf(zoom as (typeof ZOOM_STEPS)[number]);
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      handleSetZoom(ZOOM_STEPS[Math.min(ZOOM_STEPS.length - 1, idx + 1)]);
    } else if (e.key === '-') {
      e.preventDefault();
      handleSetZoom(ZOOM_STEPS[Math.max(0, idx - 1)]);
    } else if (e.key === '0' || e.key === 'Escape') {
      e.preventDefault();
      handleSetZoom(1);
    } else if (zoom > 1 && e.key === 'ArrowLeft') {
      e.preventDefault();
      setPan((p) => ({ ...p, x: clampPct(p.x - 10) }));
    } else if (zoom > 1 && e.key === 'ArrowRight') {
      e.preventDefault();
      setPan((p) => ({ ...p, x: clampPct(p.x + 10) }));
    } else if (zoom > 1 && e.key === 'ArrowUp') {
      e.preventDefault();
      setPan((p) => ({ ...p, y: clampPct(p.y - 10) }));
    } else if (zoom > 1 && e.key === 'ArrowDown') {
      e.preventDefault();
      setPan((p) => ({ ...p, y: clampPct(p.y + 10) }));
    }
  };

  const translateX = zoom > 1 ? ((50 - pan.x) * (zoom - 1)) / zoom : 0;
  const translateY = zoom > 1 ? ((50 - pan.y) * (zoom - 1)) / zoom : 0;

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[96px_minmax(0,1fr)] gap-3 lg:gap-4 items-start">
      {/* Vertical plate rail on desktop so everything sits above the 900px fold */}
      <div
        className="order-2 lg:order-1 grid grid-cols-3 lg:grid-cols-1 gap-2 sm:gap-3 w-full"
        role="group"
        aria-label={t.pdp.galleryLabel}
      >
        {plates.map((plate, idx) => {
          const active = idx === plateIdx;
          return (
            <button
              key={plate.id}
              type="button"
              onClick={() => {
                setPlateIdx(idx);
                setZoom(1);
                setPan({ x: 50, y: 50 });
                setLoupeActive(false);
              }}
              aria-pressed={active}
              className="control-btn text-left bg-transparent border-0 p-0 cursor-pointer"
            >
              <div
                className="overflow-hidden w-full"
                style={{
                  aspectRatio: '1 / 1',
                  backgroundColor: 'var(--color-cream-tonal)',
                  outline: active ? '2px solid var(--color-emerald)' : 'none',
                  outlineOffset: '2px',
                }}
              >
                <img
                  src={plate.src}
                  alt={plate.alt}
                  width={160}
                  height={160}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <span
                className="block mt-1 text-[13px] leading-snug"
                style={{
                  color: active ? 'var(--color-emerald)' : 'var(--color-ink-soft)',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {plate.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main high-resolution viewer + zoom controls */}
      <div className="order-1 lg:order-2 flex flex-col gap-3 w-full">
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-label={t.pdp.zoom.ariaContainer}
          onKeyDown={handleKeyDown}
          onMouseMove={handleMouseMove}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onMouseLeave={() => {
            setLoupeActive(false);
            dragRef.current.dragging = false;
          }}
          onPointerLeave={() => {
            setLoupeActive(false);
            dragRef.current.dragging = false;
          }}
          onClick={handleStageClick}
          className="relative w-full overflow-hidden select-none"
          style={{
            aspectRatio: activePlate.isMacro ? '1 / 1' : '4 / 5',
            maxHeight: 'min(58svh, 520px)',
            backgroundColor: 'var(--color-cream-tonal)',
            cursor: zoom > 1 ? 'grab' : canHover ? 'crosshair' : 'default',
            touchAction: zoom > 1 ? 'none' : 'pan-y',
          }}
        >
          <img
            src={activePlate.src}
            alt={activePlate.alt}
            width={activePlate.isMacro ? 1400 : 1200}
            height={activePlate.isMacro ? 1400 : 1600}
            draggable={false}
            className="w-full h-full object-cover object-center will-change-transform transition-transform duration-150 ease-out"
            style={{
              transform: `scale(${zoom}) translate(${translateX}%, ${translateY}%)`,
              transformOrigin: 'center center',
            }}
          />

          {canHover && zoom === 1 && loupeActive && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-[60]"
              style={{
                width: `${LOUPE_SIZE}px`,
                height: `${LOUPE_SIZE}px`,
                left: `${pointerPos.px - LOUPE_SIZE / 2}px`,
                top: `${pointerPos.py - LOUPE_SIZE / 2}px`,
                borderRadius: loupeShape === 'circle' ? '9999px' : '0px',
                border: '1px solid var(--color-gold)',
                boxShadow: 'var(--shadow-loupe)',
                backgroundImage: `url("${activePlate.src}")`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${LOUPE_MAG * 100}%`,
                backgroundPosition: `${pointerPos.pctX}% ${pointerPos.pctY}%`,
              }}
            >
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-[1px]"
                style={{ backgroundColor: 'var(--color-gold)' }}
              />
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-[1px]"
                style={{ backgroundColor: 'var(--color-gold)' }}
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label={t.pdp.zoom.loupeLabel}
          >
            {ZOOM_STEPS.map((step) => {
              const active = zoom === step;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => handleSetZoom(step)}
                  aria-pressed={active}
                  className="control-btn tabular min-h-[44px] min-w-[52px] px-3 text-[15px] cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-emerald)' : 'var(--color-cream-tonal)',
                    color: active ? 'var(--color-cream)' : 'var(--color-emerald)',
                  }}
                >
                  {t.pdp.zoom.zoomLevel(String(step))}
                </button>
              );
            })}

            {zoom > 1 && (
              <button
                type="button"
                onClick={() => handleSetZoom(1)}
                className="control-btn inline-flex items-center gap-1.5 min-h-[44px] px-3 text-[14px] text-[#1B3B36] bg-transparent cursor-pointer underline underline-offset-4"
              >
                <RotateCcw size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{t.pdp.zoom.reset}</span>
              </button>
            )}
          </div>

          {canHover && (
            <div className="flex items-center gap-2 text-[14px]">
              <span className="text-[#334440]">{t.pdp.zoom.loupeLabel}:</span>
              <button
                type="button"
                onClick={() => setLoupeShape((s) => (s === 'circle' ? 'square' : 'circle'))}
                className="control-btn link-gold min-h-[44px] inline-flex items-center text-[14px] bg-transparent border-0 p-0 cursor-pointer"
              >
                {loupeShape === 'circle' ? t.pdp.zoom.loupeCircle : t.pdp.zoom.loupeSquare}
              </button>
            </div>
          )}
        </div>

        <p className="m-0 text-[14px] text-[#334440]" aria-live="polite">
          <span className="sr-only">{t.pdp.zoom.ariaLive(String(zoom))} </span>
          {canHover ? t.pdp.zoom.hintDesktop : t.pdp.zoom.hintTouch}
        </p>

        {activePlate.isMacro && (
          <p
            className="m-0 p-3.5 text-[14px] text-[#334440]"
            style={{ backgroundColor: 'var(--color-cream-tonal)' }}
          >
            <strong className="text-[#1B3B36] font-medium">{t.pdp.macroNoteLabel}: </strong>
            {garment.macroCaption[lang]}
          </p>
        )}
      </div>
    </div>
  );
}
