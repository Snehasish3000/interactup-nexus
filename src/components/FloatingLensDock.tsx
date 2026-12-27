import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Link2 } from 'lucide-react';
import { LENS_CONFIGS, LENS_ORDER } from '../data/nexusConfig';
import { LensId } from '../types/nexus';

interface FloatingLensDockProps {
  lens: LensId;
  accentHex: string;
  onLensChange: (lens: LensId) => void;
}

export const FloatingLensDock: React.FC<FloatingLensDockProps> = ({
  lens,
  accentHex,
  onLensChange,
}) => {
  const [visible, setVisible] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.min(100, Math.round((y / maxScroll) * 100)));
      setVisible(y > 540);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyLensLink = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lens', lens);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url.toString()).catch(() => undefined);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      {/* Precision Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none no-print"
      >
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%`, backgroundColor: accentHex }}
        />
      </div>

      {/* Floating Persistent Audience Lens Dock (Desktop) */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-30 items-center gap-1.5 rounded-full border hairline-strong bg-surface/95 px-2.5 py-1.5 shadow-elevated backdrop-blur-md no-print"
            role="region"
            aria-label="Quick Audience Lens Switcher"
          >
            <span className="pl-2 pr-1 font-mono text-[10px] uppercase tracking-wider text-subtle">
              Lens
            </span>
            {LENS_ORDER.map((item) => {
              const cfg = LENS_CONFIGS[item];
              const active = lens === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onLensChange(item)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-muted hover:text-ink hover:bg-canvas'
                  }`}
                  style={active ? { backgroundColor: cfg.accentHex } : undefined}
                >
                  {cfg.shortLabel}
                </button>
              );
            })}
            <span className="h-4 w-px bg-ink/15 mx-0.5" />
            <button
              type="button"
              onClick={copyLensLink}
              className="inline-flex items-center gap-1 rounded-full border hairline bg-canvas px-2.5 py-1 font-mono text-[10px] font-semibold text-ink hover:hairline-strong"
              title="Copy shareable deep-link for current lens"
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <Link2 className="h-3 w-3" style={{ color: accentHex }} />
              )}
              <span>{copied ? 'Copied' : 'Share URL'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
