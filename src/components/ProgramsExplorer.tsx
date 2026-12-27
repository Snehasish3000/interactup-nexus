import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  CalendarClock,
  CheckCircle2,
  Compass,
  ExternalLink,
  Filter,
  PlayCircle,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  COMMUNITY_CHANNELS,
  EXPERIENCE_FORMATS,
  LENS_CONFIGS,
  PROGRAMS_CATALOG,
} from '../data/nexusConfig';
import { InquiryContext, LensId, ProgramCategory, ProgramItem } from '../types/nexus';

interface ProgramsExplorerProps {
  lens: LensId;
  accentHex: string;
  bookmarks: string[];
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
  onOpenInquiry: (ctx: InquiryContext) => void;
}

const CATEGORIES: ProgramCategory[] = [
  'All',
  'Competitions',
  'Leadership',
  'Entrepreneurship',
  'Live Projects',
  'International Summits',
  'Networking',
];

type ExplorerView = 'programs' | 'channels' | 'formats';

export const ProgramsExplorer: React.FC<ProgramsExplorerProps> = ({
  lens,
  accentHex,
  bookmarks,
  isBookmarked,
  onToggleBookmark,
  onOpenInquiry,
}) => {
  const [view, setView] = useState<ExplorerView>('programs');
  const [category, setCategory] = useState<ProgramCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [matchLensOnly, setMatchLensOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  useEffect(() => {
    if (!activeProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProgram(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProgram]);

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROGRAMS_CATALOG.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (matchLensOnly && !item.audienceLenses.includes(lens)) return false;
      if (savedOnly && !bookmarks.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.eligibility.toLowerCase().includes(q) ||
        item.outcomes.some((o) => o.toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery, matchLensOnly, savedOnly, lens, bookmarks]);

  const activeLensLabel = LENS_CONFIGS[lens].shortLabel;

  return (
    <section id="programs" className="border-b hairline py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-subtle">
              04 · Flagship Ecosystem Catalog &amp; 9-Channel Directory
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Programs, official channels, and live session formats.
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted">
              Explore all 8 flagship pillars, browse InteractUp’s complete 9-channel centralized
              application directory, or inspect how weekend sessions run minute-by-minute.
            </p>
          </div>

          {/* View Switcher */}
          <div className="inline-flex flex-wrap gap-1 rounded-2xl border hairline bg-surface p-1.5">
            {(
              [
                { id: 'programs', label: `Flagship Tracks (${PROGRAMS_CATALOG.length})` },
                { id: 'channels', label: `9-Channel Portal` },
                { id: 'formats', label: `Live Formats` },
              ] as { id: ExplorerView; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  view === tab.id ? 'text-white' : 'text-muted hover:text-ink'
                }`}
                style={view === tab.id ? { backgroundColor: accentHex } : undefined}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {view === 'programs' && (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        active
                          ? 'text-white border-transparent'
                          : 'bg-surface text-muted hairline hover:text-ink'
                      }`}
                      style={active ? { backgroundColor: accentHex } : undefined}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="relative w-full sm:w-56">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search debates, audits..."
                    className="w-full rounded-xl border hairline bg-surface pl-8 pr-3 py-2 text-xs text-ink placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setMatchLensOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    matchLensOnly
                      ? 'text-white border-transparent'
                      : 'bg-surface text-muted hairline hover:text-ink'
                  }`}
                  style={matchLensOnly ? { backgroundColor: accentHex } : undefined}
                >
                  <Filter className="h-3.5 w-3.5" />
                  <span>For {activeLensLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSavedOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    savedOnly
                      ? 'text-white border-transparent'
                      : 'bg-surface text-muted hairline hover:text-ink'
                  }`}
                  style={savedOnly ? { backgroundColor: accentHex } : undefined}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>Shortlist ({bookmarks.length})</span>
                </button>
              </div>
            </div>

            {filteredPrograms.length === 0 ? (
              <div className="rounded-3xl border hairline bg-surface p-10 text-center">
                <p className="font-display text-lg font-semibold text-ink">
                  No programs match your active filters.
                </p>
                <p className="mt-1 text-xs text-muted">
                  Clear your search query or reset the shortlist filter to inspect all 8 flagship tracks.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setSearchQuery('');
                    setMatchLensOnly(false);
                    setSavedOnly(false);
                  }}
                  className="mt-4 inline-flex items-center rounded-xl px-4 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  Reset Catalog Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredPrograms.map((program) => {
                  const saved = isBookmarked(program.id);
                  const lensMatch = program.audienceLenses.includes(lens);
                  return (
                    <article
                      key={program.id}
                      className="group relative flex flex-col justify-between rounded-2xl border hairline bg-surface p-5 transition-all hover:hairline-strong hover:shadow-architect"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold lens-badge">
                            {program.badge}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(program.id)}
                            aria-label={saved ? `Remove ${program.title} from shortlist` : `Save ${program.title} to shortlist`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border hairline bg-canvas text-muted hover:text-ink transition-colors"
                          >
                            {saved ? (
                              <BookmarkCheck className="h-3.5 w-3.5" style={{ color: accentHex }} />
                            ) : (
                              <Bookmark className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                          <span>{program.category}</span>
                          {lensMatch && (
                            <>
                              <span>·</span>
                              <span style={{ color: accentHex }}>Matched to {activeLensLabel}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-1.5 font-display text-lg font-bold text-ink leading-snug">
                          {program.title}
                        </h3>

                        <p className="mt-2 text-xs text-muted leading-relaxed line-clamp-3">
                          {program.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t hairline space-y-3">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-subtle">
                          <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{program.cadence}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProgram(program)}
                          className="w-full inline-flex items-center justify-between rounded-xl border hairline bg-canvas px-3.5 py-2 text-xs font-semibold text-ink group-hover:hairline-strong transition-colors"
                        >
                          <span>Open Program Dossier</span>
                          <ArrowUpRight className="h-3.5 w-3.5" style={{ color: accentHex }} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {view === 'channels' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMUNITY_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="rounded-2xl border hairline bg-surface p-5 flex flex-col justify-between shadow-architect"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold lens-badge">
                      <Compass className="h-3 w-3" />
                      {channel.accessLabel}
                    </span>
                    <span className="font-mono text-[10px] uppercase text-subtle">
                      {LENS_CONFIGS[channel.targetLens].shortLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-ink">
                    {channel.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">{channel.summary}</p>
                </div>

                <div className="mt-5 pt-3 border-t hairline flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInquiry({
                        lens: channel.targetLens,
                        subject: channel.name,
                        prefilledNotes: `Applying via InteractUp Centralized Directory for: ${channel.name} (${channel.accessLabel}).`,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: accentHex }}
                  >
                    <span>Quick Apply</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {channel.actionUrl && (
                    <a
                      href={channel.actionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-muted hover:text-ink"
                    >
                      <span>Official Link</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'formats' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {EXPERIENCE_FORMATS.map((fmt) => (
              <div
                key={fmt.id}
                className="rounded-3xl border hairline bg-surface p-6 flex flex-col justify-between shadow-architect"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold lens-badge">
                      <PlayCircle className="h-3 w-3" />
                      {fmt.category}
                    </span>
                    <span className="font-mono text-[10px] text-subtle">{fmt.duration}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">{fmt.title}</h3>

                  <ol className="mt-4 space-y-2">
                    {fmt.formatSteps.map((step) => (
                      <li
                        key={step}
                        className="rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink"
                      >
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 pt-4 border-t hairline flex items-center justify-between gap-3">
                  <p className="text-[11px] text-muted leading-snug">{fmt.outcomeNote}</p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInquiry({
                        lens: 'students',
                        subject: fmt.title,
                        prefilledNotes: `Interested in joining the next "${fmt.title}" session (${fmt.duration}).`,
                      })
                    }
                    className="shrink-0 rounded-xl border hairline-strong bg-canvas px-3 py-2 text-xs font-semibold text-ink hover:bg-elevated"
                  >
                    Join Next
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Program Dossier Slide-Over Drawer */}
      <AnimatePresence>
        {activeProgram && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProgram(null)}
              className="fixed inset-0 bg-ink/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              role="dialog"
              aria-modal="true"
              aria-label={activeProgram.title}
              className="relative z-10 flex h-full w-full max-w-lg flex-col border-l hairline bg-surface shadow-elevated overflow-y-auto"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b hairline bg-surface/95 px-6 py-4 backdrop-blur-md">
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                  Program Dossier · {activeProgram.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProgram(null)}
                  aria-label="Close program dossier"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border hairline bg-canvas text-ink hover:bg-elevated"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 p-6 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold lens-badge">
                    <Sparkles className="h-3 w-3" />
                    {activeProgram.badge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink leading-tight">
                    {activeProgram.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{activeProgram.summary}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border hairline bg-canvas p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-subtle">
                      <Users className="h-3.5 w-3.5" />
                      Eligibility
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink">{activeProgram.eligibility}</p>
                  </div>
                  <div className="rounded-xl border hairline bg-canvas p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-subtle">
                      <CalendarClock className="h-3.5 w-3.5" />
                      Cadence
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink">{activeProgram.cadence}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-subtle mb-2.5">
                    Verified Outcomes &amp; Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {activeProgram.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 rounded-xl border hairline bg-canvas p-3 text-xs text-ink"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: accentHex }}
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border hairline bg-canvas p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Institutional &amp; Brand Collaboration Route
                  </span>
                  <p className="mt-1 text-xs text-ink font-medium">
                    {activeProgram.collaborationTrack}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeProgram.audienceLenses.map((l) => (
                      <span
                        key={l}
                        className="rounded-md border hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {LENS_CONFIGS[l].label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 border-t hairline bg-surface p-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const targetLens = activeProgram.audienceLenses[0] || lens;
                    const chosen = activeProgram;
                    setActiveProgram(null);
                    onOpenInquiry({
                      lens: targetLens,
                      subject: chosen.title,
                      prefilledNotes: `Expressing interest in "${chosen.title}" (${chosen.category}).\nEligibility: ${chosen.eligibility}\nCadence: ${chosen.cadence}`,
                    });
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  <span>{activeProgram.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {activeProgram.externalUrl && (
                  <a
                    href={activeProgram.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-canvas px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
                  >
                    <span>Official Form</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeProgram.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border hairline bg-canvas px-3 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
                >
                  {isBookmarked(activeProgram.id) ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5" style={{ color: accentHex }} />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>Save</span>
                    </>
                  )}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
