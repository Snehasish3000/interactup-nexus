import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Link2,
  Radio,
  Sparkles,
} from 'lucide-react';
import { LENS_CONFIGS, LENS_ORDER, ORGANIZATION_META } from '../data/nexusConfig';
import { ConstellationNode, InquiryContext, LensConfig, LensId } from '../types/nexus';
import { ThemeMode } from '../hooks/useTheme';
import { NexusConstellation } from './NexusConstellation';

interface HeroSectionProps {
  lens: LensId;
  lensConfig: LensConfig;
  onLensChange: (lens: LensId) => void;
  onOpenInquiry: (ctx: InquiryContext) => void;
  theme: ThemeMode;
}

const CAPABILITY_PILLARS = [
  'National Competitions & Casing',
  'Streak Arena Block Conquest',
  'Weekend Active Debates',
  'Pan-India Live Corporate Audits',
  'New Delhi University Immersion',
  'Startup Launchpad & Syndicate',
  'International Youth Summits',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  lens,
  lensConfig,
  onLensChange,
  onOpenInquiry,
  theme,
}) => {
  const [spotlight, setSpotlight] = useState({ x: 35, y: 30, active: false });
  const [copiedDeepLink, setCopiedDeepLink] = useState(false);

  const handlePrimaryAction = () => {
    if (lensConfig.primaryCtaAction === 'workspace') {
      document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onOpenInquiry({ lens });
    }
  };

  const handleSecondaryJump = () => {
    document
      .getElementById(lensConfig.secondaryCtaTarget)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyShareableLensUrl = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lens', lens);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url.toString()).catch(() => undefined);
      }
      setCopiedDeepLink(true);
      window.setTimeout(() => setCopiedDeepLink(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleEngageNode = (node: ConstellationNode) => {
    onOpenInquiry({
      lens,
      subject: `${node.name} — ${node.engagementPath}`,
      prefilledNotes: `Interested in engaging with InteractUp via ${node.name} (${node.stateOrCountry}). Active tracks of interest: ${node.activeTracks.join(', ')}.`,
    });
  };

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpotlight({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative border-b hairline architect-grid overflow-hidden"
    >
      {/* Subtle Ambient Architectural Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0.4,
          background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, ${lensConfig.accentSoftRgba}, transparent 68%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: lensConfig.accentHex }}
            />
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {ORGANIZATION_META.registrationNote}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-subtle">
              <Radio className="h-3.5 w-3.5" style={{ color: lensConfig.accentHex }} />
              <span>QUAD-LENS ADAPTIVE PORTAL</span>
            </span>
            <button
              type="button"
              onClick={copyShareableLensUrl}
              className="inline-flex items-center gap-1.5 rounded-full border hairline bg-surface/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink hover:hairline-strong transition-colors"
              title="Copy direct shareable URL for this audience view"
            >
              {copiedDeepLink ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <Link2 className="h-3 w-3" style={{ color: lensConfig.accentHex }} />
              )}
              <span>{copiedDeepLink ? 'Copied ?lens=' + lens : `?lens=${lens}`}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="mb-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-subtle mb-2">
                Select Your Ecosystem Role (Morphs Page Content, Accents &amp; Utility Tools)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {LENS_ORDER.map((item) => {
                  const cfg = LENS_CONFIGS[item];
                  const active = lens === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onLensChange(item)}
                      className={`group relative rounded-xl border px-3 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        active
                          ? 'bg-surface shadow-sm'
                          : 'bg-canvas/80 hairline hover:bg-surface'
                      }`}
                      style={
                        active
                          ? {
                              borderColor: cfg.accentHex,
                              boxShadow: `0 0 0 1px ${cfg.accentHex}`,
                            }
                          : undefined
                      }
                    >
                      <span
                        className="block font-mono text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: active ? cfg.accentHex : 'rgb(var(--text-tertiary-rgb))' }}
                      >
                        0{LENS_ORDER.indexOf(item) + 1}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-ink">
                        {cfg.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={lens}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wider lens-badge">
                  <Sparkles className="h-3 w-3" />
                  <span>{lensConfig.eyebrow}</span>
                </div>

                <h1 className="mt-4 font-display text-4xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.06] text-ink">
                  {lensConfig.heroTitlePrefix}
                  <span style={{ color: lensConfig.accentHex }}>
                    {lensConfig.heroTitleAccent}
                  </span>
                  {lensConfig.heroTitleSuffix}
                </h1>

                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
                  {lensConfig.heroSubtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
                    style={{ backgroundColor: lensConfig.accentHex }}
                  >
                    <span>{lensConfig.primaryCtaLabel}</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleSecondaryJump}
                    className="inline-flex items-center gap-2 rounded-xl border hairline-strong bg-surface px-4 py-3 text-sm font-semibold text-ink hover:bg-elevated transition-colors"
                  >
                    <span>{lensConfig.secondaryCtaLabel}</span>
                    <ArrowDownRight className="h-4 w-4" style={{ color: lensConfig.accentHex }} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry({ lens })}
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-mono font-semibold text-muted hover:text-ink underline underline-offset-4"
                  >
                    <span>{lensConfig.inquiryTrackLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {lensConfig.telemetry.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border hairline bg-surface/95 p-4"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                        {metric.label}
                      </div>
                      <div className="mt-1 font-display text-2xl font-bold text-ink">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-xs text-muted">{metric.detail}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 rounded-xl border hairline bg-surface/85 px-4 py-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {CAPABILITY_PILLARS.map((pillar, idx) => (
                  <span
                    key={pillar}
                    className="inline-flex items-center gap-2 font-mono text-[11px] text-muted"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          idx % 2 === 0 ? lensConfig.accentHex : 'rgb(var(--text-tertiary-rgb))',
                      }}
                    />
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <NexusConstellation
              lens={lens}
              accentHex={lensConfig.accentHex}
              theme={theme}
              onEngageNode={handleEngageNode}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
