import React from 'react';
import { ArrowUpRight, Command, Database, ExternalLink } from 'lucide-react';
import { LENS_CONFIGS, LENS_ORDER, ORGANIZATION_META } from '../data/nexusConfig';
import { InquiryContext, LensId } from '../types/nexus';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lens: LensId;
  accentHex: string;
  onSelectLens: (lens: LensId) => void;
  onOpenCommand: () => void;
  onOpenCmsModal: () => void;
  onOpenInquiry: (ctx: InquiryContext) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lens,
  accentHex,
  onSelectLens,
  onOpenCommand,
  onOpenCmsModal,
  onOpenInquiry,
}) => {
  return (
    <footer className="bg-surface pt-14 pb-16 md:pb-20 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b hairline">
          <div className="md:col-span-5 space-y-4">
            <BrandMark />
            <p className="max-w-md text-xs sm:text-sm text-muted leading-relaxed">
              {ORGANIZATION_META.registrationNote}. Bridging students, campuses, corporate teams,
              and early builders across 45+ Indian campuses and international youth hubs.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenCmsModal}
                className="inline-flex items-center gap-1.5 rounded-lg border hairline bg-canvas px-3 py-1.5 font-mono text-[11px] font-semibold text-ink hover:hairline-strong transition-colors"
              >
                <Database className="h-3.5 w-3.5" style={{ color: accentHex }} />
                <span>For InteractUp Team: CMS Ready</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-1.5 rounded-lg border hairline bg-canvas px-3 py-1.5 font-mono text-[11px] text-muted hover:text-ink transition-colors"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Ctrl K Quick Jump</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-subtle">
              Switch Audience Lens
            </h4>
            <ul className="space-y-2">
              {LENS_ORDER.map((item) => {
                const cfg = LENS_CONFIGS[item];
                const active = lens === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLens(item);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`inline-flex items-center gap-2 text-xs font-medium transition-colors ${
                        active ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: cfg.accentHex }}
                      />
                      <span>{cfg.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-subtle">
              Official Channels &amp; Direct Action
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href={ORGANIZATION_META.whatsappCommunityUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs font-semibold text-ink hover:hairline-strong"
              >
                <span>Join Official WhatsApp Community</span>
                <ExternalLink className="h-3.5 w-3.5" style={{ color: accentHex }} />
              </a>

              <a
                href={ORGANIZATION_META.centralApplicationFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs font-semibold text-ink hover:hairline-strong"
              >
                <span>Centralized Registration Portal</span>
                <ExternalLink className="h-3.5 w-3.5" style={{ color: accentHex }} />
              </a>

              <button
                type="button"
                onClick={() => onOpenInquiry({ lens })}
                className="inline-flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white"
                style={{ backgroundColor: accentHex }}
              >
                <span>Open Smart Onboarding &amp; Proposal Hub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-subtle">
          <span>
            Reimagined for InteractUp Nexus National Hackathon — Team Datathonist (Snehasish Das)
          </span>
          <span>Production Static Build · React 18 · TypeScript · Spatial Canvas &amp; Streak Arena</span>
        </div>
      </div>
    </footer>
  );
};
