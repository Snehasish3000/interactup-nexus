import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Send,
  X,
} from 'lucide-react';
import { LENS_CONFIGS, LENS_ORDER, ORGANIZATION_META } from '../data/nexusConfig';
import { InquiryContext, LensId } from '../types/nexus';

interface ActionDrawerModalProps {
  open: boolean;
  initialContext: InquiryContext;
  onClose: () => void;
}

interface SubmittedReceipt {
  referenceId: string;
  timestamp: string;
  track: string;
  fullName: string;
  email: string;
  organization: string;
  city: string;
  subject: string;
  notes: string;
}

const SUBMISSIONS_STORAGE_KEY = 'interactup_nexus_submissions_v1';

export const ActionDrawerModal: React.FC<ActionDrawerModalProps> = ({
  open,
  initialContext,
  onClose,
}) => {
  const [selectedLens, setSelectedLens] = useState<LensId>(initialContext.lens);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');
  const [subject, setSubject] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    setSelectedLens(initialContext.lens);
    setSubject(initialContext.subject || LENS_CONFIGS[initialContext.lens].inquiryTrackLabel);
    setNotes(initialContext.prefilledNotes || '');
    setErrorMsg('');
    setReceipt(null);
  }, [open, initialContext]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeCfg = LENS_CONFIGS[selectedLens];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter your name and a valid email address so InteractUp can respond.');
      return;
    }

    const created: SubmittedReceipt = {
      referenceId: `IU-NX-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
      track: activeCfg.inquiryTrackLabel,
      fullName: fullName.trim(),
      email: email.trim(),
      organization: organization.trim() || 'Independent / Not Specified',
      city: city.trim() || 'Pan-India / Online',
      subject: subject.trim() || activeCfg.inquiryTrackLabel,
      notes: notes.trim() || 'General onboarding inquiry.',
    };

    try {
      const existingRaw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as SubmittedReceipt[]) : [];
      window.localStorage.setItem(
        SUBMISSIONS_STORAGE_KEY,
        JSON.stringify([created, ...existing.slice(0, 9)])
      );
    } catch {
      // Ignore storage failures
    }

    setErrorMsg('');
    setReceipt(created);
  };

  const downloadReceipt = () => {
    if (!receipt) return;
    const content = JSON.stringify(receipt, null, 2);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${receipt.referenceId}_InteractUp_Brief.json`;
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
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="InteractUp Multi-Track Action Hub"
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border hairline-strong bg-surface shadow-elevated custom-scrollbar"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b hairline bg-surface/95 px-6 py-4 backdrop-blur-md">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                  Unified Multi-Track Onboarding Hub
                </span>
                <h3 className="font-display text-lg font-bold text-ink">
                  {activeCfg.inquiryTrackLabel}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border hairline bg-canvas text-ink hover:bg-elevated"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {receipt ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="font-display text-base font-bold">
                        Submission Brief Logged · {receipt.referenceId}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-ink leading-relaxed">
                      Your structured brief has been formatted and saved locally in this browser.
                      Download the JSON receipt for records or proceed directly to InteractUp’s live
                      WhatsApp Community / Centralized Form.
                    </p>
                  </div>

                  <div className="rounded-2xl border hairline bg-canvas p-4 space-y-2 text-xs">
                    <div className="flex justify-between gap-4">
                      <span className="font-mono text-subtle">Track</span>
                      <span className="font-semibold text-ink text-right">{receipt.track}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="font-mono text-subtle">Applicant</span>
                      <span className="font-semibold text-ink text-right">
                        {receipt.fullName} ({receipt.email})
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="font-mono text-subtle">Organization / City</span>
                      <span className="font-semibold text-ink text-right">
                        {receipt.organization} · {receipt.city}
                      </span>
                    </div>
                    <div className="pt-2 border-t hairline">
                      <span className="font-mono text-[10px] uppercase text-subtle">Summary</span>
                      <p className="mt-1 whitespace-pre-wrap text-muted">{receipt.notes}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={downloadReceipt}
                      className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                      style={{ backgroundColor: activeCfg.accentHex }}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Brief Receipt (.JSON)</span>
                    </button>

                    <a
                      href={ORGANIZATION_META.centralApplicationFormUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-canvas px-4 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
                    >
                      <span>Open Official Google Form</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-xl border hairline bg-surface px-3.5 py-2.5 text-xs font-semibold text-muted hover:text-ink"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-2">
                      Select Stakeholder Track
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {LENS_ORDER.map((item) => {
                        const cfg = LENS_CONFIGS[item];
                        const active = selectedLens === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              setSelectedLens(item);
                              setSubject(cfg.inquiryTrackLabel);
                            }}
                            className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                              active
                                ? 'text-white border-transparent'
                                : 'bg-canvas text-muted hairline hover:text-ink'
                            }`}
                            style={active ? { backgroundColor: cfg.accentHex } : undefined}
                          >
                            {cfg.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-1"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@institution-or-company.com"
                        className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-org"
                        className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-1"
                      >
                        {selectedLens === 'students'
                          ? 'College / Company'
                          : selectedLens === 'colleges'
                            ? 'Institution Name'
                            : selectedLens === 'brands'
                              ? 'Company / Brand Name'
                              : 'Venture / Community Name'}
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Institution, company, or chapter"
                        className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-city"
                        className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-1"
                      >
                        City / Campus Corridor
                      </label>
                      <input
                        id="inq-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Delhi NCR, Kolkata, Bengaluru"
                        className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-1"
                    >
                      Track / Subject
                    </label>
                    <input
                      id="inq-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-notes"
                      className="block font-mono text-[10px] uppercase tracking-wider text-subtle mb-1"
                    >
                      Structured Brief &amp; Objectives
                    </label>
                    <textarea
                      id="inq-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your goals, expected cohort size, or collaboration timeline..."
                      className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t hairline">
                    <a
                      href={ORGANIZATION_META.whatsappCommunityUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-ink underline underline-offset-4"
                    >
                      <span>Prefer instant chat? Join Official WhatsApp</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                      style={{ backgroundColor: activeCfg.accentHex }}
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Generate &amp; Submit Brief</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
