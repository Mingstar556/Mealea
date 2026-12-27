import { useEffect, useState, useCallback } from 'react';
import type { OccasionSlug } from '../types';

export type RouteState =
  | { view: 'home'; anchor?: string }
  | { view: 'collections'; occasion?: OccasionSlug }
  | { view: 'product'; slug: string; mode?: 'fitting' | 'custom' | 'rtw' }
  | { view: 'portal'; order?: string };

const ANCHORS = new Set(['occasions', 'craftsmanship', 'bespoke', 'vip-band', 'contact']);

function parseHash(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#/, '');
  if (!cleaned || cleaned === '/') {
    return { view: 'home' };
  }

  if (ANCHORS.has(cleaned)) {
    return { view: 'home', anchor: cleaned };
  }

  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const [pathPart, queryPart] = normalized.split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart === '/craft' || pathPart === '/bespoke' || pathPart === '/contact') {
    const map: Record<string, string> = {
      '/craft': 'craftsmanship',
      '/bespoke': 'bespoke',
      '/contact': 'contact',
    };
    return { view: 'home', anchor: map[pathPart] };
  }

  if (pathPart === '/collections') {
    const occ = params.get('occasion');
    const validOcc: OccasionSlug | undefined =
      occ === 'wedding' || occ === 'ceremonies' || occ === 'everyday'
        ? occ
        : occ === 'ceremony'
          ? 'ceremonies'
          : occ === 'linen'
            ? 'everyday'
            : undefined;
    return { view: 'collections', occasion: validOcc };
  }

  if (pathPart.startsWith('/product/')) {
    const slug = pathPart.slice('/product/'.length).replace(/\/$/, '');
    const modeParam = params.get('mode');
    const mode =
      modeParam === 'fitting' || modeParam === 'custom' || modeParam === 'rtw'
        ? modeParam
        : undefined;
    return { view: 'product', slug, mode };
  }

  if (pathPart === '/portal') {
    const order = params.get('order') || undefined;
    return { view: 'portal', order };
  }

  return { view: 'home' };
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash(window.location.hash);
      setRoute(next);
      if (next.view === 'home' && next.anchor) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(next.anchor!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((hash: string) => {
    const target = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash === target) {
      const next = parseHash(target);
      setRoute(next);
      if (next.view === 'home' && next.anchor) {
        const el = document.getElementById(next.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.location.hash = target;
  }, []);

  return { route, navigate };
}
