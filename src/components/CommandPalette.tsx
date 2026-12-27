import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Command,
  Compass,
  Database,
  Globe2,
  Mail,
  Mic,
  Moon,
  Search,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { LENS_CONFIGS, LENS_ORDER, PROGRAMS_CATALOG } from '../data/nexusConfig';
import { InquiryContext, LensId } from '../types/nexus';
import { ThemeMode } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lens: LensId;
  onSelectLens: (lens: LensId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenInquiry: (ctx: InquiryContext) => void;
  onOpenCmsModal: () => void;
}

interface PaletteCommand {
  id: string;
  group: 'Audience Lenses' | 'Navigate Sections' | 'Quick Actions' | 'Programs';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lens,
  onSelectLens,
  theme,
  onToggleTheme,
  onOpenInquiry,
  onOpenCmsModal,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const jumpTo = (id: string) => {
    onClose();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const commands = useMemo<PaletteCommand[]>(() => {
    const lensCommands: PaletteCommand[] = LENS_ORDER.map((item) => {
      const cfg = LENS_CONFIGS[item];
      return {
        id: `lens-${item}`,
        group: 'Audience Lenses',
        label: `Switch Lens: ${cfg.label}`,
        hint: item === lens ? 'Currently Active' : 'Morphs Hero, Accent & Workspace',
        keywords: `${cfg.label} ${cfg.shortLabel} lens audience ${item}`,
        icon: <Compass className="h-4 w-4" style={{ color: cfg.accentHex }} />,
        run: () => {
          onSelectLens(item);
          onClose();
        },
      };
    });

    const navCommands: PaletteCommand[] = [
      {
        id: 'nav-constellation',
        group: 'Navigate Sections',
        label: 'Spatial Youth Constellation Map',
        hint: '45+ Cities & Global Summit Nodes',
        keywords: 'map globe constellation cities delhi bengaluru global summits',
        icon: <Globe2 className="h-4 w-4 text-muted" />,
        run: () => jumpTo('constellation'),
      },
      {
        id: 'nav-workspace',
        group: 'Navigate Sections',
        label: 'Interactive Stakeholder Workspace',
        hint: 'Pathfinder, Immersion/MoU Simulator, Brand ROI & Launchpad',
        keywords: 'workspace calculator pathfinder simulator mou immersion roi launchpad',
        icon: <Command className="h-4 w-4 text-muted" />,
        run: () => jumpTo('workspace'),
      },
      {
        id: 'nav-arena',
        group: 'Navigate Sections',
        label: 'Streak Arena Frontier Map & Certificate Verifier',
        hint: 'Hex landmass conquest, 1v1 transfer & HR ID lookup',
        keywords: 'streak arena frontier map landmass hex leaderboard verify certificate id',
        icon: <Trophy className="h-4 w-4 text-muted" />,
        run: () => jumpTo('arena'),
      },
      {
        id: 'nav-labs',
        group: 'Navigate Sections',
        label: '30-Second Speaker Booth & Pan-India Audits',
        hint: 'Live voice waveform, filler/WPM diagnostic & field audits',
        keywords: 'speaker booth microphone debate speech filler wpm mystery stock asset audit',
        icon: <Mic className="h-4 w-4 text-muted" />,
        run: () => jumpTo('labs'),
      },
      {
        id: 'nav-programs',
        group: 'Navigate Sections',
        label: 'Programs, 9-Channel Portal & Live Formats',
        hint: 'Search tracks, Weirdo Theatre, Mind Nutrients & Blueprint Syndicate',
        keywords: 'programs competitions casing mind nutrients theatre channels formats',
        icon: <ArrowRight className="h-4 w-4 text-muted" />,
        run: () => jumpTo('programs'),
      },
      {
        id: 'nav-bridge',
        group: 'Navigate Sections',
        label: 'Four-Way Ecosystem Bridge Matrix',
        hint: 'Inspect inbound/outbound stakeholder value streams',
        keywords: 'bridge matrix diagram ecosystem stakeholders',
        icon: <ArrowRight className="h-4 w-4 text-muted" />,
        run: () => jumpTo('bridge'),
      },
      {
        id: 'nav-about',
        group: 'Navigate Sections',
        label: 'About InteractUp NGO, Voices, Committee & FAQs',
        hint: 'Verified scale, member stories, announcements & governance',
        keywords: 'about ngo national core committee announcements voices faq',
        icon: <ArrowRight className="h-4 w-4 text-muted" />,
        run: () => jumpTo('about'),
      },
    ];

    const quickCommands: PaletteCommand[] = [
      {
        id: 'act-inquiry',
        group: 'Quick Actions',
        label: `Open ${LENS_CONFIGS[lens].inquiryTrackLabel}`,
        hint: 'Pre-filled multi-track onboarding modal',
        keywords: 'apply join partner inquiry form contact submit',
        icon: <Mail className="h-4 w-4 text-muted" />,
        run: () => {
          onClose();
          onOpenInquiry({ lens });
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Ivory Daylight Theme' : 'Switch to Obsidian Night Theme',
        hint: 'Toggle dual architectural palette',
        keywords: 'theme dark light mode ivory obsidian appearance',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4 text-muted" />
          ) : (
            <Moon className="h-4 w-4 text-muted" />
          ),
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-cms',
        group: 'Quick Actions',
        label: 'Inspect CMS Production Schema & Deployment ROI',
        hint: 'Preview nexusConfig.ts handoff & upgrade comparison',
        keywords: 'cms config production deploy interactup team schema upgrade',
        icon: <Database className="h-4 w-4 text-muted" />,
        run: () => {
          onClose();
          onOpenCmsModal();
        },
      },
    ];

    const programCommands: PaletteCommand[] = PROGRAMS_CATALOG.map((prog) => ({
      id: `prog-${prog.id}`,
      group: 'Programs',
      label: prog.title,
      hint: `${prog.category} · ${prog.badge}`,
      keywords: `${prog.title} ${prog.category} ${prog.summary}`,
      icon: <ArrowRight className="h-4 w-4 text-muted" />,
      run: () => {
        onClose();
        onOpenInquiry({
          lens: prog.audienceLenses[0] || lens,
          subject: prog.title,
          prefilledNotes: `Launched via Cmd+K Command Palette for program: ${prog.title} (${prog.cadence}).`,
        });
      },
    }));

    return [...lensCommands, ...navCommands, ...quickCommands, ...programCommands];
  }, [lens, theme, onSelectLens, onClose, onOpenInquiry, onToggleTheme, onOpenCmsModal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-label="InteractUp Nexus Command Palette"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border hairline-strong bg-surface shadow-elevated"
          >
            <div className="flex items-center gap-3 border-b hairline px-4 py-3.5">
              <Search className="h-4 w-4 text-subtle shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to Streak Arena, Speaker Booth, Immersion, Audit, or Theme..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-subtle focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border hairline bg-canvas text-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2 custom-scrollbar">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-xs text-muted">
                  No commands match “{query}”. Try searching for “Arena”, “Colleges”, “Audit”, or “Theme”.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={cmd.run}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active ? 'bg-elevated' : 'hover:bg-canvas'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border hairline bg-surface">
                          {cmd.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-semibold text-ink">
                            {cmd.label}
                          </span>
                          <span className="block truncate text-[11px] text-muted">{cmd.hint}</span>
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        {cmd.group.split(' ')[0]}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t hairline bg-canvas px-4 py-2 font-mono text-[10px] text-subtle">
              <span>↑↓ Navigate · Enter Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
