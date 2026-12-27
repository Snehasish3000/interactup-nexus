import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  Command,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { LENS_CONFIGS, LENS_ORDER } from '../data/nexusConfig';
import { InquiryContext, LensId } from '../types/nexus';
import { ThemeMode } from '../hooks/useTheme';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  lens: LensId;
  onLensChange: (lens: LensId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenInquiry: (ctx: InquiryContext) => void;
  bookmarkCount: number;
}

const NAV_ANCHORS = [
  { href: '#workspace', label: 'Workspace' },
  { href: '#arena', label: 'Arena' },
  { href: '#labs', label: 'Labs' },
  { href: '#programs', label: 'Programs' },
  { href: '#about', label: 'About NGO' },
];

export const Navbar: React.FC<NavbarProps> = ({
  lens,
  onLensChange,
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenInquiry,
  bookmarkCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryLabel =
    lens === 'students'
      ? 'Join Network'
      : lens === 'colleges'
        ? 'Start Chapter'
        : lens === 'brands'
          ? 'Partner Now'
          : 'Pitch / Co-Host';

  return (
    <header className="sticky top-0 z-40 border-b hairline bg-canvas/95 backdrop-blur-md no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            aria-label="InteractUp Nexus Home"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Audience Lens Selector"
            className="hidden 2xl:flex shrink-0 items-center rounded-full border hairline bg-surface p-1 shadow-sm"
          >
            {LENS_ORDER.map((item) => {
              const cfg = LENS_CONFIGS[item];
              const active = lens === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onLensChange(item)}
                  className={`relative whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active ? 'text-white' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-lens-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: cfg.accentHex }}
                    />
                  )}
                  <span className="relative z-10">{cfg.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-medium text-muted">
            {NAV_ANCHORS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-ink transition-colors focus:outline-none focus-visible:underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border hairline bg-surface px-2.5 py-1.5 text-xs font-mono text-muted hover:text-ink hover:hairline-strong transition-colors"
            >
              <Command className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Ctrl+K</span>
            </button>

            <a
              href="#programs"
              aria-label={`Saved programs shortlist (${bookmarkCount})`}
              className="relative hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border hairline bg-surface text-muted hover:text-ink transition-colors"
              title="Saved Programs Shortlist"
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bookmarkCount > 0 && (
                <span
                  className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 font-mono text-[10px] font-bold text-white"
                  style={{ backgroundColor: 'var(--lens-accent)' }}
                >
                  {bookmarkCount}
                </span>
              )}
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to Ivory Daylight mode' : 'Switch to Obsidian Night mode'
              }
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border hairline bg-surface text-muted hover:text-ink transition-colors"
              title={theme === 'dark' ? 'Daylight Ivory Mode' : 'Obsidian Night Mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => onOpenInquiry({ lens })}
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
              style={{ backgroundColor: 'var(--lens-accent)' }}
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border hairline bg-surface text-ink"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-0.5 custom-scrollbar">
          <span className="font-mono text-[10px] uppercase tracking-wider text-subtle shrink-0 mr-1">
            Lens:
          </span>
          {LENS_ORDER.map((item) => {
            const cfg = LENS_CONFIGS[item];
            const active = lens === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onLensChange(item)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-surface text-muted hairline hover:text-ink'
                }`}
                style={active ? { backgroundColor: cfg.accentHex } : undefined}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t hairline bg-surface px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ANCHORS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border hairline bg-canvas px-3 py-2 text-xs font-semibold text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry({ lens });
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white"
            style={{ backgroundColor: 'var(--lens-accent)' }}
          >
            <span>{primaryLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </header>
  );
};