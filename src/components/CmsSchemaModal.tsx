import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Code2, Database, Download, Layers, X } from 'lucide-react';
import {
  ANNOUNCEMENTS_FEED,
  ARENA_PLAYERS,
  COMMUNITY_CHANNELS,
  CONSTELLATION_NODES,
  LIVE_PROJECT_TRACKS,
  ORGANIZATION_META,
  PROGRAMS_CATALOG,
  VERIFIED_CERTIFICATES,
} from '../data/nexusConfig';

interface CmsSchemaModalProps {
  open: boolean;
  onClose: () => void;
  accentHex: string;
}

const SCHEMA_SNIPPET = `// src/data/nexusConfig.ts — Single Source of Truth for www.interactup.in
export const ORGANIZATION_META = {
  brandName: 'InteractUp',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/...',
  centralApplicationFormUrl: 'https://forms.gle/...',
  verifiedFootprint: [ /* 6,000+ Members, 45+ Campuses, 120+ Showcases */ ]
};

// Update live events, Streak Arena landmass, 9 channels & cert IDs in <5 min:
export const LENS_CONFIGS: Record<LensId, LensConfig> = { ... };
export const ARENA_PLAYERS: ArenaPlayer[] = [ ... ];
export const COMMUNITY_CHANNELS: CommunityChannel[] = [ ... ];
export const VERIFIED_CERTIFICATES: CertificateRecord[] = [ ... ];`;

const UPGRADE_ROWS = [
  {
    area: 'Audience Conversion',
    before: 'Single fixed sidebar serving students, Deans & sponsors identically.',
    after: 'Quad-Lens Adaptive UI (?lens=students|colleges|brands|founders) with shareable campaign deep-links.',
  },
  {
    area: 'Streak Arena',
    before: 'Empty leaderboard placeholder table & static legend.',
    after: 'Interactive SVG Hex Frontier Map + live 1v1 transfer simulation + synchronized HR Certificate Verifier.',
  },
  {
    area: 'Speaker Booth',
    before: 'Basic timer prompt.',
    after: 'Web Audio live spectrum + browser Speech-to-Text filler-word & WPM diagnostic + .TXT scorecard export.',
  },
  {
    area: 'College & Brand Outreach',
    before: 'External links & static bullet summaries.',
    after: 'New Delhi Immersion Builder, printable Dean/HoD MoU brief & pan-India audit configurator.',
  },
];

export const CmsSchemaModal: React.FC<CmsSchemaModalProps> = ({
  open,
  onClose,
  accentHex,
}) => {
  const [tab, setTab] = useState<'schema' | 'upgrade'>('schema');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const inventory = [
    { label: 'Audience Lenses', count: '4 Morphing Profiles' },
    { label: 'Constellation Nodes', count: `${CONSTELLATION_NODES.length} India + Global Cities` },
    { label: 'Program Dossiers', count: `${PROGRAMS_CATALOG.length} Flagship Tracks` },
    { label: 'Community Channels', count: `${COMMUNITY_CHANNELS.length} Official Verticals` },
    { label: 'Audit & Arena Data', count: `${LIVE_PROJECT_TRACKS.length} Audits · ${ARENA_PLAYERS.length} Contenders` },
    { label: 'Certs & Notices', count: `${VERIFIED_CERTIFICATES.length} Certs · ${ANNOUNCEMENTS_FEED.length} Live Slots` },
  ];

  const downloadConfigSnapshot = () => {
    const snapshot = {
      exportedAt: new Date().toISOString(),
      organization: ORGANIZATION_META,
      constellationNodes: CONSTELLATION_NODES.length,
      programs: PROGRAMS_CATALOG.map((p) => ({ id: p.id, title: p.title, category: p.category })),
      channels: COMMUNITY_CHANNELS.map((c) => ({ id: c.id, name: c.name, access: c.accessLabel })),
      verifiedCertificates: VERIFIED_CERTIFICATES,
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'interactup_nexus_cms_snapshot.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            role="dialog"
            aria-modal="true"
            aria-label="InteractUp Production CMS Schema Overview"
            className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border hairline-strong bg-surface shadow-elevated custom-scrollbar"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b hairline bg-surface/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4" style={{ color: accentHex }} />
                <span className="font-display text-base font-bold text-ink">
                  Production Deployment &amp; CMS Handoff Architecture
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CMS preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border hairline bg-canvas text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl border hairline bg-canvas p-1">
                  <button
                    type="button"
                    onClick={() => setTab('schema')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      tab === 'schema' ? 'text-white' : 'text-muted hover:text-ink'
                    }`}
                    style={tab === 'schema' ? { backgroundColor: accentHex } : undefined}
                  >
                    CMS Schema (nexusConfig.ts)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('upgrade')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      tab === 'upgrade' ? 'text-white' : 'text-muted hover:text-ink'
                    }`}
                    style={tab === 'upgrade' ? { backgroundColor: accentHex } : undefined}
                  >
                    Portal Upgrade Matrix
                  </button>
                </div>

                <button
                  type="button"
                  onClick={downloadConfigSnapshot}
                  className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-canvas px-3 py-1.5 font-mono text-[11px] font-semibold text-ink hover:bg-elevated"
                >
                  <Download className="h-3.5 w-3.5" style={{ color: accentHex }} />
                  <span>Export JSON Snapshot</span>
                </button>
              </div>

              {tab === 'schema' ? (
                <>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    InteractUp Nexus isolates 100% of organization copy, campus nodes, Streak Arena
                    state, announcements, committee directories, and verification records inside{' '}
                    <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-ink border hairline">
                      src/data/nexusConfig.ts
                    </code>
                    . Deploy directly to <strong className="text-ink">www.interactup.in</strong> on
                    Vercel, Netlify, or Cloudflare Pages at zero server overhead—or point the data
                    exports at Supabase, Sanity, or Google Sheets API.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {inventory.map((item) => (
                      <div key={item.label} className="rounded-xl border hairline bg-canvas p-3">
                        <div className="font-mono text-[10px] uppercase text-subtle">
                          {item.label}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-ink">{item.count}</div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border hairline bg-canvas p-4 overflow-x-auto">
                    <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                      <Code2 className="h-3.5 w-3.5" style={{ color: accentHex }} />
                      <span>Strongly-Typed Configuration Interface</span>
                    </div>
                    <pre className="font-mono text-[11px] leading-relaxed text-ink">
                      {SCHEMA_SNIPPET}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted">
                    <div className="flex items-start gap-2 rounded-xl border hairline bg-canvas p-3">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: accentHex }} />
                      <span>Zero external image CDN dependency—custom inline SVGs and procedural Canvas eliminate 404 regressions.</span>
                    </div>
                    <div className="flex items-start gap-2 rounded-xl border hairline bg-canvas p-3">
                      <Layers className="h-4 w-4 shrink-0 mt-0.5" style={{ color: accentHex }} />
                      <span>Shareable deep-links per audience (<code className="font-mono text-ink">?lens=colleges</code>, <code className="font-mono text-ink">?lens=brands</code>) for targeted outreach decks.</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    Side-by-side summary of how InteractUp Nexus preserves every existing program on{' '}
                    <strong className="text-ink">www.interactup.in</strong> while upgrading
                    conversion and brand authority:
                  </p>
                  {UPGRADE_ROWS.map((row) => (
                    <div
                      key={row.area}
                      className="rounded-2xl border hairline bg-canvas p-4 space-y-2"
                    >
                      <div className="font-display text-sm font-bold text-ink">{row.area}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="rounded-xl border hairline bg-surface p-3">
                          <span className="block font-mono text-[9px] uppercase text-subtle mb-1">
                            Previous Portal
                          </span>
                          <span className="text-muted">{row.before}</span>
                        </div>
                        <div className="rounded-xl border hairline bg-surface p-3">
                          <span
                            className="block font-mono text-[9px] uppercase font-bold mb-1"
                            style={{ color: accentHex }}
                          >
                            InteractUp Nexus
                          </span>
                          <span className="text-ink font-medium">{row.after}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
