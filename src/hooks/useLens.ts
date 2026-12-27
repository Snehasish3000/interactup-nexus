import { useCallback, useEffect, useState } from 'react';
import { LENS_CONFIGS, LENS_ORDER } from '../data/nexusConfig';
import { LensId } from '../types/nexus';

function readInitialLens(): LensId {
  if (typeof window === 'undefined') return 'students';
  const params = new URLSearchParams(window.location.search);
  const queryLens = params.get('lens') as LensId | null;
  if (queryLens && LENS_ORDER.includes(queryLens)) {
    return queryLens;
  }
  const stored = window.localStorage.getItem('interactup_nexus_lens') as LensId | null;
  if (stored && LENS_ORDER.includes(stored)) {
    return stored;
  }
  return 'students';
}

export function useLens() {
  const [lens, setLensState] = useState<LensId>(readInitialLens);

  const applyLensCssTokens = useCallback((nextLens: LensId) => {
    const cfg = LENS_CONFIGS[nextLens];
    const root = document.documentElement;
    root.style.setProperty('--lens-accent', cfg.accentHex);
    root.style.setProperty('--lens-accent-rgb', cfg.accentRgb);
    root.style.setProperty('--lens-accent-soft', cfg.accentSoftRgba);
    root.style.setProperty('--lens-accent-border', cfg.accentBorderRgba);
  }, []);

  useEffect(() => {
    applyLensCssTokens(lens);
  }, [lens, applyLensCssTokens]);

  const setLens = useCallback(
    (nextLens: LensId) => {
      setLensState(nextLens);
      applyLensCssTokens(nextLens);
      try {
        window.localStorage.setItem('interactup_nexus_lens', nextLens);
        const url = new URL(window.location.href);
        url.searchParams.set('lens', nextLens);
        window.history.replaceState({}, '', url.toString());
      } catch {
        // Ignore storage or history errors in restricted browser sandboxes
      }
    },
    [applyLensCssTokens]
  );

  return {
    lens,
    setLens,
    lensConfig: LENS_CONFIGS[lens],
  };
}
