import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  ExternalLink,
  Landmark,
  Quote,
  Shield,
  Users,
} from 'lucide-react';
import {
  ANNOUNCEMENTS_FEED,
  FAQ_ITEMS,
  LENS_CONFIGS,
  MEMBER_VOICES,
  NATIONAL_CORE_COMMITTEE,
  ORGANIZATION_META,
} from '../data/nexusConfig';
import { InquiryContext, LensId } from '../types/nexus';

interface AboutAndFaqSectionProps {
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}

type FaqFilter = 'all' | LensId;

export const AboutAndFaqSection: React.FC<AboutAndFaqSectionProps> = ({
  accentHex,
  onOpenInquiry,
}) => {
  const [faqFilter, setFaqFilter] = useState<FaqFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (faqFilter === 'all') return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) => item.audience === faqFilter || item.audience === 'general'
    );
  }, [faqFilter]);

  return (
    <section id="about" className="border-b hairline py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Institutional NGO Credibility & Verified Scale */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-subtle">
              <Landmark className="h-3.5 w-3.5" style={{ color: accentHex }} />
              06 · Registered National Youth NGO
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Where nervous talkers become national leaders.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              InteractUp is a registered national-level NGO built to eliminate stage anxiety,
              dismantle transactional networking, and build a peer-led community where students,
              working professionals, colleges, and brands create real outcomes together.
            </p>
            <blockquote
              className="mt-5 rounded-2xl border-l-2 bg-surface px-4 py-3 text-sm font-medium text-ink shadow-sm"
              style={{ borderLeftColor: accentHex }}
            >
              “{ORGANIZATION_META.motto}”
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={ORGANIZATION_META.centralApplicationFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                style={{ backgroundColor: accentHex }}
              >
                <span>Centralized Application Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={ORGANIZATION_META.whatsappCommunityUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-surface px-4 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
              >
                <span>Official WhatsApp Community</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ORGANIZATION_META.verifiedFootprint.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border hairline bg-surface p-5 shadow-architect"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                  Verifiable Footprint
                </div>
                <div
                  className="mt-2 font-display text-4xl font-bold tracking-tight"
                  style={{ color: accentHex }}
                >
                  {stat.value}
                </div>
                <div className="mt-1 font-display text-base font-bold text-ink">{stat.label}</div>
                <p className="mt-1 text-xs text-muted">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Authentic Member Voices Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MEMBER_VOICES.map((voice) => (
            <figure
              key={voice.id}
              className="rounded-2xl border hairline bg-surface p-5 shadow-architect flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-4 w-4" style={{ color: accentHex }} />
                  <span className="rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider lens-badge">
                    {voice.tag}
                  </span>
                </div>
                <blockquote className="mt-3 text-xs sm:text-sm text-ink leading-relaxed">
                  “{voice.quote}”
                </blockquote>
              </div>
              <figcaption className="pt-3 border-t hairline">
                <div className="font-display text-sm font-bold text-ink">{voice.name}</div>
                <div className="font-mono text-[10px] text-subtle">{voice.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Live Hub Announcements + National Core Committee Governance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl border hairline bg-surface p-6 shadow-architect">
            <div className="flex items-center justify-between gap-2 pb-4 border-b hairline">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4" style={{ color: accentHex }} />
                <h3 className="font-display text-lg font-bold text-ink">
                  Live Hub Console &amp; Open Allocations
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                CMS Feed
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {ANNOUNCEMENTS_FEED.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border hairline bg-canvas p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase lens-badge">
                        {item.dateLabel}
                      </span>
                      <span className="font-mono text-[10px] text-subtle">{item.tag}</span>
                    </div>
                    <h4 className="font-display text-sm font-bold text-ink">{item.title}</h4>
                    <p className="text-xs text-muted leading-relaxed">{item.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenInquiry({
                        lens: item.targetLens,
                        subject: item.title,
                        prefilledNotes: `Responding to Live Hub notice: ${item.title}`,
                      })
                    }
                    className="shrink-0 self-start sm:self-center inline-flex items-center gap-1 rounded-xl border hairline-strong bg-surface px-3 py-2 text-xs font-semibold text-ink hover:bg-elevated"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: accentHex }} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border hairline bg-surface p-6 shadow-architect flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b hairline">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" style={{ color: accentHex }} />
                  <h3 className="font-display text-lg font-bold text-ink">
                    National Core Committee
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  Tenure 2026–2027
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {NATIONAL_CORE_COMMITTEE.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border hairline bg-canvas p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-ink">
                        {member.name}
                      </span>
                      <span className="font-mono text-[10px] text-subtle">{member.tenure}</span>
                    </div>
                    <div
                      className="mt-0.5 font-mono text-[11px] font-semibold"
                      style={{ color: accentHex }}
                    >
                      {member.role}
                    </div>
                    <div className="mt-1.5 text-[11px] font-mono text-subtle">{member.traits}</div>
                    <p className="mt-1.5 text-xs text-muted leading-relaxed">{member.focusArea}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenInquiry({
                  lens: 'students',
                  subject: 'National Core Committee & Campus Leadership Inquiry',
                  prefilledNotes:
                    'Interested in contributing to InteractUp leadership cohorts and learning about National Core Committee selection criteria.',
                })
              }
              className="mt-5 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border hairline-strong bg-canvas px-4 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
            >
              <Users className="h-3.5 w-3.5" style={{ color: accentHex }} />
              <span>Explore Core Committee Pathways</span>
            </button>
          </div>
        </div>

        {/* Segmented Audience FAQ Accordion */}
        <div className="rounded-3xl border hairline bg-surface p-6 sm:p-8 shadow-architect">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b hairline">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                Transparent Governance &amp; Operations
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Topics' },
                  { id: 'students', label: LENS_CONFIGS.students.shortLabel },
                  { id: 'colleges', label: LENS_CONFIGS.colleges.shortLabel },
                  { id: 'brands', label: LENS_CONFIGS.brands.shortLabel },
                  { id: 'founders', label: LENS_CONFIGS.founders.shortLabel },
                ] as { id: FaqFilter; label: string }[]
              ).map((tab) => {
                const active = faqFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFaqFilter(tab.id)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      active
                        ? 'text-white border-transparent'
                        : 'bg-canvas text-muted hairline hover:text-ink'
                    }`}
                    style={active ? { backgroundColor: accentHex } : undefined}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 divide-y hairline">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-ink">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 pr-6 text-xs sm:text-sm text-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
