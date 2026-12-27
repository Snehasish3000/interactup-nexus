import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  Download,
  GraduationCap,
  Printer,
  Rocket,
  Save,
  Sliders,
  Target,
  Users,
} from 'lucide-react';
import { IMMERSION_DAY_MODULES, LENS_CONFIGS, LENS_ORDER } from '../data/nexusConfig';
import { InquiryContext, LensId } from '../types/nexus';

interface StakeholderWorkspaceProps {
  lens: LensId;
  onLensChange: (lens: LensId) => void;
  onOpenInquiry: (ctx: InquiryContext) => void;
}

const LENS_ICONS: Record<LensId, React.ReactNode> = {
  students: <GraduationCap className="h-4 w-4" />,
  colleges: <Building2 className="h-4 w-4" />,
  brands: <Target className="h-4 w-4" />,
  founders: <Rocket className="h-4 w-4" />,
};

/* ============================================================================
 * ENGINE 1: STUDENT OPPORTUNITY PATHFINDER
 * ========================================================================== */
type StudentStage = 'undergrad' | 'postgrad' | 'professional';
type StudentGoal = 'speaking' | 'live-projects' | 'leadership' | 'global';
type StudentDomain = 'tech' | 'management' | 'law-policy' | 'medical-arts';

const StudentPathfinderEngine: React.FC<{
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}> = ({ accentHex, onOpenInquiry }) => {
  const [stage, setStage] = useState<StudentStage>('undergrad');
  const [goal, setGoal] = useState<StudentGoal>('speaking');
  const [domain, setDomain] = useState<StudentDomain>('tech');
  const [copied, setCopied] = useState(false);

  const roadmap = useMemo(() => {
    const primaryTrackMap: Record<StudentGoal, { title: string; badge: string; cadence: string }> = {
      speaking: {
        title: 'Weekend Active Debates + Fluency Coaching',
        badge: '100% Free Core Track',
        cadence: 'Every Sat–Sun · 90 min live rooms',
      },
      'live-projects': {
        title: 'Pan-India Live Corporate Audits & Casing League',
        badge: 'Portfolio & Field Track',
        cadence: 'Rolling 2–4 week field & case sprints',
      },
      leadership: {
        title: 'Mind Nutrients Peer Hub + Campus Chapter Lead',
        badge: 'Invite & Leadership Track',
        cadence: 'Weekly 10-min teach-back + chapter ops',
      },
      global: {
        title: 'International Youth Summits + Global Testing Ground',
        badge: 'Cross-Border Delegate Track',
        cadence: 'Quarterly international forums',
      },
    };

    const domainCircleMap: Record<StudentDomain, string> = {
      tech: 'AI Workflows, Product & Engineering Builder Circle',
      management: 'Strategy, Valuation & Soft Skills Casing Circle',
      'law-policy': 'Public Policy, Parliamentary Debate & Governance Circle',
      'medical-arts': 'Healthcare Systems, Creative Writing & Weirdo Theatre Collective',
    };

    const stageMilestoneMap: Record<StudentStage, string> = {
      undergrad: 'Weeks 1–2: Complete 2 weekend showcases & 1 team-of-3 business case to mint your first Streak Arena block.',
      postgrad: 'Weeks 1–2: Join executive casing rounds, CV diagnostics, and corporate audit observer roster.',
      professional: 'Weeks 1–2: Enter city Connect Circle mixer, domain referral pod, and evening impromptu rooms.',
    };

    const selectedPrimary = primaryTrackMap[goal];
    const domainCircle = domainCircleMap[domain];

    return {
      primary: selectedPrimary,
      domainCircle,
      milestones: [
        stageMilestoneMap[stage],
        `Weeks 3–4: Pair inside the ${domainCircle} for peer feedback and real project execution.`,
        'Week 6+: Earn verified InteractUp Certificate ID (recruiter-verifiable) and qualify for National Core Committee or International Summits.',
      ],
    };
  }, [stage, goal, domain]);

  const copyRoadmapText = () => {
    const text = [
      'INTERACTUP NEXUS — PERSONALIZED ACTION ROADMAP',
      `Primary Track: ${roadmap.primary.title} (${roadmap.primary.badge})`,
      `Domain Circle: ${roadmap.domainCircle}`,
      `Cadence: ${roadmap.primary.cadence}`,
      '',
      'Milestones:',
      ...roadmap.milestones.map((m, i) => `${i + 1}. ${m}`),
    ].join('\n');

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => undefined);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-5">
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
            01 · Current Profile
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                { id: 'undergrad', label: 'Undergraduate' },
                { id: 'postgrad', label: 'Postgraduate / MBA' },
                { id: 'professional', label: 'Working Pro' },
              ] as { id: StudentStage; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStage(opt.id)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all text-left ${
                  stage === opt.id
                    ? 'text-white border-transparent'
                    : 'bg-canvas text-ink hairline hover:bg-elevated'
                }`}
                style={stage === opt.id ? { backgroundColor: accentHex } : undefined}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
            02 · Primary Objective
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'speaking', label: 'Eliminate Stage Fear' },
                { id: 'live-projects', label: 'Live Audits & Cases' },
                { id: 'leadership', label: 'Campus & Peer Leadership' },
                { id: 'global', label: 'International Summits' },
              ] as { id: StudentGoal; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setGoal(opt.id)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all text-left ${
                  goal === opt.id
                    ? 'text-white border-transparent'
                    : 'bg-canvas text-ink hairline hover:bg-elevated'
                }`}
                style={goal === opt.id ? { backgroundColor: accentHex } : undefined}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
            03 · Discipline / Focus Stream
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'tech', label: 'Engineering, AI & Tech' },
                { id: 'management', label: 'Management & Finance' },
                { id: 'law-policy', label: 'Law, Policy & Debate' },
                { id: 'medical-arts', label: 'Medical, Arts & Theatre' },
              ] as { id: StudentDomain; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDomain(opt.id)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all text-left ${
                  domain === opt.id
                    ? 'text-white border-transparent'
                    : 'bg-canvas text-ink hairline hover:bg-elevated'
                }`}
                style={domain === opt.id ? { backgroundColor: accentHex } : undefined}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl border hairline bg-canvas p-5 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
              Computed 6-Week Action Roadmap
            </span>
            <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold lens-badge">
              {roadmap.primary.badge}
            </span>
          </div>

          <h4 className="mt-2 font-display text-xl font-bold text-ink">
            {roadmap.primary.title}
          </h4>
          <p className="mt-1 font-mono text-xs text-muted">
            Matched Circle: {roadmap.domainCircle} · {roadmap.primary.cadence}
          </p>

          <ol className="mt-4 space-y-2.5">
            {roadmap.milestones.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border hairline bg-surface p-3 text-xs text-ink leading-relaxed"
              >
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t hairline">
          <button
            type="button"
            onClick={() =>
              onOpenInquiry({
                lens: 'students',
                subject: `Student Roadmap Onboarding — ${roadmap.primary.title}`,
                prefilledNotes: `Profile: ${stage} | Focus: ${roadmap.domainCircle} | Track: ${roadmap.primary.title}`,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
            style={{ backgroundColor: accentHex }}
          >
            <span>Activate This Roadmap</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={copyRoadmapText}
            className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-surface px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied Roadmap' : 'Copy Roadmap'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * ENGINE 2: COLLEGES — DUAL MODE (CAMPUS CHAPTER MoU + NEW DELHI IMMERSION)
 * ========================================================================== */
const CollegeSimulatorEngine: React.FC<{
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}> = ({ accentHex, onOpenInquiry }) => {
  const [collegeMode, setCollegeMode] = useState<'chapter' | 'immersion'>('chapter');
  const [institutionName, setInstitutionName] = useState('Partner University / Institute');
  const [studentReach, setStudentReach] = useState(400);
  const [annualEvents, setAnnualEvents] = useState(4);
  const [includeDelhiImmersion, setIncludeDelhiImmersion] = useState(true);
  const [includeAuditCohort, setIncludeAuditCohort] = useState(true);

  // Immersion Itinerary state
  const [immersionDays, setImmersionDays] = useState<3 | 5 | 7>(5);
  const [immersionCohortSize, setImmersionCohortSize] = useState(45);

  const projections = useMemo(() => {
    const touchpoints = Math.round(studentReach * annualEvents * 0.72);
    const leadershipFellows = Math.max(8, Math.round(studentReach * 0.045));
    const interCollegeMatches = annualEvents * 12 + (includeDelhiImmersion ? 18 : 0);
    const auditSlots = includeAuditCohort ? Math.max(15, Math.round(studentReach * 0.1)) : 0;
    return { touchpoints, leadershipFellows, interCollegeMatches, auditSlots };
  }, [studentReach, annualEvents, includeDelhiImmersion, includeAuditCohort]);

  const activeImmersionDays = useMemo(() => {
    return IMMERSION_DAY_MODULES.slice(0, immersionDays);
  }, [immersionDays]);

  const generateBriefText = () => {
    if (collegeMode === 'immersion') {
      return [
        '========================================================================',
        'INTERACTUP — UNIVERSITY IMMERSION PROGRAM (NEW DELHI EDITION) PROPOSAL',
        '========================================================================',
        `Institution: ${institutionName}`,
        `Selected Itinerary Length: ${immersionDays}-Day Structured Immersion`,
        `Estimated Visiting Student Cohort: ${immersionCohortSize} students (+ faculty coordinators)`,
        `Suggested Student Pods: ${Math.max(4, Math.ceil(immersionCohortSize / 6))} multidisciplinary teams`,
        '',
        'DAY-BY-DAY PEDAGOGY & EXPERIENTIAL SCHEDULE:',
        ...activeImmersionDays.map(
          (d) => `- ${d.day} [${d.pillar}]: ${d.title} — ${d.detail}`
        ),
        '',
        'INSTITUTIONAL DELIVERABLES:',
        '- Individual competency diagnostic & assessment sheet per visiting student',
        '- Live New Delhi market challenge, mind games, and cultural immersion',
        '- ID-verified co-branded certificates confirmable by Placement Cells & HR teams',
        '',
        'Note: Itinerary and cohort logistics are illustrative planning templates subject to final MoU.',
      ].join('\n');
    }

    return [
      '====================================================================',
      'INTERACTUP — INSTITUTIONAL CAMPUS CHAPTER & IMMERSION PLANNING BRIEF',
      '====================================================================',
      `Institution: ${institutionName}`,
      `Target Active Student Reach: ${studentReach} students`,
      `Planned Annual Flagship Showcases: ${annualEvents} events / academic year`,
      `New Delhi University Immersion Program: ${includeDelhiImmersion ? 'Included (Pedagogy + Market Sprints)' : 'Optional Add-On'}`,
      `Pan-India Live Corporate Audit Roster: ${includeAuditCohort ? 'Enabled for Vetted Students' : 'Standard Speaking & Casing Only'}`,
      '',
      'ILLUSTRATIVE ANNUAL PLANNING ESTIMATES (SUBJECT TO FINAL MoU SCOPE):',
      `- Estimated Student Participation Touchpoints: ~${projections.touchpoints.toLocaleString()} / year`,
      `- Core Student Chapter Leadership Cohort: ~${projections.leadershipFellows} fellows`,
      `- Inter-College Debate & Case Matchups: ~${projections.interCollegeMatches} sessions`,
      `- Vetted Field Audit & Live Project Slots: ~${projections.auditSlots} students`,
      '',
      'CREDENTIAL ASSURANCE:',
      '- Every certified participant receives an ID-verifiable InteractUp credential (e.g., IU-CERT-2026-0001)',
      '  confirmable by HR teams, Deans, and Placement Cells.',
      '',
      'Next Step: Share with Dean / Faculty Coordinator / Placement Cell and initiate MoU at www.interactup.in',
    ].join('\n');
  };

  const downloadBriefTxt = () => {
    const blob = new Blob([generateBriefText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      collegeMode === 'immersion'
        ? 'InteractUp_NewDelhi_University_Immersion_Proposal.txt'
        : 'InteractUp_Institutional_Partnership_Brief.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  const openPrintableBrief = () => {
    const win = window.open('', '_blank', 'width=840,height=740');
    if (!win) {
      downloadBriefTxt();
      return;
    }
    const escapedText = generateBriefText()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    win.document.write(`<!doctype html>
      <html>
        <head>
          <title>InteractUp Institutional Partnership Brief</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #0B0F19; line-height: 1.6; max-width: 780px; margin: 0 auto; }
            pre { white-space: pre-wrap; font-family: ui-monospace, monospace; font-size: 13px; background: #F7F5F0; padding: 24px; border: 1px solid #D1D5DB; border-radius: 12px; }
            button { margin-top: 16px; padding: 10px 18px; background: #2563EB; color: white; border: 0; border-radius: 8px; font-weight: 600; cursor: pointer; }
            @media print { button { display: none; } }
          </style>
        </head>
        <body>
          <h2>InteractUp — ${collegeMode === 'immersion' ? 'New Delhi University Immersion Proposal' : 'Campus Chapter & MoU Partnership Brief'}</h2>
          <pre>${escapedText}</pre>
          <button onclick="window.print()">Print / Save as PDF</button>
        </body>
      </html>`);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      {/* Dual Institutional Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b hairline">
        <div className="inline-flex rounded-xl border hairline bg-canvas p-1">
          <button
            type="button"
            onClick={() => setCollegeMode('chapter')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              collegeMode === 'chapter' ? 'text-white' : 'text-muted hover:text-ink'
            }`}
            style={collegeMode === 'chapter' ? { backgroundColor: accentHex } : undefined}
          >
            Campus Chapter &amp; MoU Simulator
          </button>
          <button
            type="button"
            onClick={() => setCollegeMode('immersion')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              collegeMode === 'immersion' ? 'text-white' : 'text-muted hover:text-ink'
            }`}
            style={collegeMode === 'immersion' ? { backgroundColor: accentHex } : undefined}
          >
            <CalendarDays className="h-3.5 w-3.5" />
            <span>New Delhi University Immersion Builder</span>
          </button>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
          Printable Brief Ready for Deans &amp; Placement Cells
        </span>
      </div>

      {collegeMode === 'chapter' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <label
                htmlFor="college-name-input"
                className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-1.5"
              >
                Institution Name (Included in Brief)
              </label>
              <input
                id="college-name-input"
                type="text"
                value={institutionName}
                onChange={(e) => setInstitutionName(e.target.value)}
                className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono uppercase tracking-wider text-subtle">
                  Estimated Campus Reach
                </span>
                <span className="font-mono font-bold text-ink">{studentReach} students</span>
              </div>
              <input
                type="range"
                min={100}
                max={2500}
                step={50}
                value={studentReach}
                onChange={(e) => setStudentReach(Number(e.target.value))}
                className="w-full accent-current"
                style={{ color: accentHex }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono uppercase tracking-wider text-subtle">
                  Annual Flagship Showcases &amp; Sprints
                </span>
                <span className="font-mono font-bold text-ink">{annualEvents} / year</span>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                step={1}
                value={annualEvents}
                onChange={(e) => setAnnualEvents(Number(e.target.value))}
                className="w-full accent-current"
                style={{ color: accentHex }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIncludeDelhiImmersion((v) => !v)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  includeDelhiImmersion ? 'bg-canvas border-current' : 'bg-canvas hairline opacity-75'
                }`}
                style={includeDelhiImmersion ? { borderColor: accentHex } : undefined}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink">New Delhi Immersion</span>
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{
                      color: includeDelhiImmersion ? accentHex : 'rgb(var(--text-tertiary-rgb))',
                    }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-muted">
                  Pedagogy workshops, market sprints &amp; cultural immersion
                </p>
              </button>

              <button
                type="button"
                onClick={() => setIncludeAuditCohort((v) => !v)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  includeAuditCohort ? 'bg-canvas border-current' : 'bg-canvas hairline opacity-75'
                }`}
                style={includeAuditCohort ? { borderColor: accentHex } : undefined}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink">Live Corporate Audits</span>
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{
                      color: includeAuditCohort ? accentHex : 'rgb(var(--text-tertiary-rgb))',
                    }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-muted">
                  Vetted student access to Mystery, Stock &amp; Asset audits
                </p>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border hairline bg-canvas p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                  Illustrative Annual Impact Estimate
                </span>
                <span className="font-mono text-[10px] text-subtle">Planning Model</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border hairline bg-surface p-3.5">
                  <div className="font-mono text-[10px] uppercase text-subtle">Student Touchpoints</div>
                  <div className="mt-1 font-display text-2xl font-bold text-ink">
                    ~{projections.touchpoints.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-xl border hairline bg-surface p-3.5">
                  <div className="font-mono text-[10px] uppercase text-subtle">Chapter Fellows</div>
                  <div className="mt-1 font-display text-2xl font-bold text-ink">
                    ~{projections.leadershipFellows}
                  </div>
                </div>
                <div className="rounded-xl border hairline bg-surface p-3.5">
                  <div className="font-mono text-[10px] uppercase text-subtle">Inter-College Rounds</div>
                  <div className="mt-1 font-display text-2xl font-bold text-ink">
                    ~{projections.interCollegeMatches}
                  </div>
                </div>
                <div className="rounded-xl border hairline bg-surface p-3.5">
                  <div className="font-mono text-[10px] uppercase text-subtle">Field Audit Slots</div>
                  <div className="mt-1 font-display text-2xl font-bold text-ink">
                    {projections.auditSlots > 0 ? `~${projections.auditSlots}` : 'Optional'}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-subtle leading-relaxed">
                Figures above are illustrative planning estimates derived from cohort inputs to
                assist Deans, HoDs, and Placement Cells in scoping an official InteractUp MoU.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 pt-4 border-t hairline">
              <button
                type="button"
                onClick={openPrintableBrief}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                style={{ backgroundColor: accentHex }}
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Printable Dean / HoD Brief</span>
              </button>

              <button
                type="button"
                onClick={downloadBriefTxt}
                className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-surface px-3 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.TXT</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenInquiry({
                    lens: 'colleges',
                    subject: `Campus Chapter & MoU Proposal — ${institutionName}`,
                    prefilledNotes: generateBriefText(),
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl border hairline-strong bg-surface px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
              >
                <span>Request MoU</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label
                htmlFor="immersion-inst-input"
                className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-1.5"
              >
                Visiting Institution Name
              </label>
              <input
                id="immersion-inst-input"
                type="text"
                value={institutionName}
                onChange={(e) => setInstitutionName(e.target.value)}
                className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
                Flexible New Delhi Itinerary Track
              </span>
              <div className="grid grid-cols-3 gap-2">
                {([3, 5, 7] as const).map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setImmersionDays(days)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                      immersionDays === days
                        ? 'text-white border-transparent'
                        : 'bg-canvas text-ink hairline hover:bg-elevated'
                    }`}
                    style={immersionDays === days ? { backgroundColor: accentHex } : undefined}
                  >
                    {days}-Day {days === 3 ? 'Sprint' : days === 5 ? 'Flagship' : 'Full'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono uppercase tracking-wider text-subtle">
                  Visiting Student Cohort Size
                </span>
                <span className="font-mono font-bold text-ink">{immersionCohortSize} students</span>
              </div>
              <input
                type="range"
                min={20}
                max={150}
                step={5}
                value={immersionCohortSize}
                onChange={(e) => setImmersionCohortSize(Number(e.target.value))}
                className="w-full accent-current"
                style={{ color: accentHex }}
              />
              <p className="mt-2 text-[11px] text-muted">
                Organized into{' '}
                <strong className="text-ink">
                  {Math.max(4, Math.ceil(immersionCohortSize / 6))} multidisciplinary sprint pods
                </strong>{' '}
                with individual competency assessments and Delhi market simulations.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={openPrintableBrief}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                style={{ backgroundColor: accentHex }}
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Printable Immersion Proposal</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenInquiry({
                    lens: 'colleges',
                    subject: `New Delhi University Immersion (${immersionDays}-Day) — ${institutionName}`,
                    prefilledNotes: generateBriefText(),
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl border hairline-strong bg-canvas px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
              >
                <span>Request Proposal</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border hairline bg-canvas p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                University Immersion Program · New Delhi Edition
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold lens-badge">
                {immersionDays} Days · {immersionCohortSize} Students
              </span>
            </div>

            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
              {activeImmersionDays.map((mod) => (
                <div
                  key={mod.day}
                  className="rounded-xl border hairline bg-surface p-3.5 flex items-start gap-3"
                >
                  <span
                    className="shrink-0 rounded-lg px-2 py-1 font-mono text-[10px] font-bold text-white"
                    style={{ backgroundColor: accentHex }}
                  >
                    {mod.day}
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                      {mod.pillar}
                    </div>
                    <div className="text-xs font-bold text-ink">{mod.title}</div>
                    <p className="mt-0.5 text-[11px] text-muted leading-relaxed">{mod.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * ENGINE 3: BRAND & CORPORATE ACTIVATION CONFIGURATOR
 * ========================================================================== */
type BrandObjective = 'field-audits' | 'hackathon' | 'campus-activation' | 'summit-patron';
type BrandScale = 'regional' | 'national' | 'pan-india-global';

const BrandConfiguratorEngine: React.FC<{
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}> = ({ accentHex, onOpenInquiry }) => {
  const [objective, setObjective] = useState<BrandObjective>('field-audits');
  const [scale, setScale] = useState<BrandScale>('national');

  const blueprint = useMemo(() => {
    const catalog: Record<
      BrandObjective,
      { title: string; timeline: string; deliverables: string[]; verification: string }
    > = {
      'field-audits': {
        title: 'Managed Pan-India Mystery, Stock & Fixed Asset Audits',
        timeline: '2–5 Weeks Turnkey Deployment',
        deliverables: [
          'Trained multidisciplinary student field observers briefed on your compliance rubric',
          'Geo-tagged branch visits, inventory counts, or tagged asset reconciliations',
          'Consolidated city-wise variance & customer-experience executive dossier',
        ],
        verification: 'City coordinator QA sign-off + photographic evidence log',
      },
      hackathon: {
        title: 'National Case League & Managed Competition Sponsorship',
        timeline: '4–6 Weeks Campaign & Finale',
        deliverables: [
          'Co-designed corporate problem statement distributed across 45+ partner campuses',
          'Multi-round screening, jury rubric scoring, and live national showcase finale',
          'Pre-vetted shortlist of top student performers for internships or PPI interviews',
        ],
        verification: 'Verified submission ledger + unique Certificate ID tracking',
      },
      'campus-activation': {
        title: '45+ Campus Activation & Youth Consumer Research',
        timeline: '3–4 Weeks Multi-City Sprint',
        deliverables: [
          'Peer-led product launches, awareness booths, and interactive trials on campus',
          'Primary Gen-Z youth consumer surveys across metros and Tier-2/3 hubs',
          'Structured reach ledger with reel/photo archive and campus sentiment summary',
        ],
        verification: 'Campus chapter attendance logs + audited media archive',
      },
      'summit-patron': {
        title: 'International Youth Summit & Leadership Patronage',
        timeline: '6–10 Weeks Institutional Alignment',
        deliverables: [
          'Keynote & jury leadership presence across Indian and international youth forums',
          'Co-branded leadership fellowship track aligned with CSR and youth-skilling goals',
          'Direct engagement with 6,000+ high-agency student leaders and young professionals',
        ],
        verification: 'Post-summit institutional impact & delegate attendance report',
      },
    };

    const scaleSummary: Record<BrandScale, { cities: string; reachEstimate: string }> = {
      regional: { cities: '5–10 Priority Cities', reachEstimate: '800 – 1,500 youth touchpoints (illustrative)' },
      national: { cities: '15–30 Indian Cities', reachEstimate: '2,500 – 4,500 youth touchpoints (illustrative)' },
      'pan-india-global': {
        cities: '45+ Campuses + Global Nodes',
        reachEstimate: '6,000+ full ecosystem footprint (illustrative)',
      },
    };

    return { ...catalog[objective], ...scaleSummary[scale] };
  }, [objective, scale]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 space-y-5">
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
            01 · Collaboration Objective
          </label>
          <div className="space-y-2">
            {(
              [
                { id: 'field-audits', label: 'Mystery, Stock & Fixed Asset Audits' },
                { id: 'hackathon', label: 'National Case League / Hiring Pipeline' },
                { id: 'campus-activation', label: 'Campus Activation & Youth Research' },
                { id: 'summit-patron', label: 'International Summit & CSR Patronage' },
              ] as { id: BrandObjective; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setObjective(opt.id)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                  objective === opt.id
                    ? 'text-white border-transparent'
                    : 'bg-canvas text-ink hairline hover:bg-elevated'
                }`}
                style={objective === opt.id ? { backgroundColor: accentHex } : undefined}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
            02 · Deployment Footprint
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'regional', label: 'Regional' },
                { id: 'national', label: 'National' },
                { id: 'pan-india-global', label: '45+ & Global' },
              ] as { id: BrandScale; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScale(opt.id)}
                className={`rounded-xl border px-2.5 py-2.5 text-center text-xs font-semibold transition-all ${
                  scale === opt.id
                    ? 'text-white border-transparent'
                    : 'bg-canvas text-ink hairline hover:bg-elevated'
                }`}
                style={scale === opt.id ? { backgroundColor: accentHex } : undefined}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 rounded-2xl border hairline bg-canvas p-5 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
              Structured Execution Blueprint
            </span>
            <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold lens-badge">
              {blueprint.timeline}
            </span>
          </div>

          <h4 className="mt-2 font-display text-xl font-bold text-ink">{blueprint.title}</h4>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="rounded-xl border hairline bg-surface p-3">
              <span className="font-mono text-[10px] uppercase text-subtle">Coverage Scope</span>
              <div className="mt-0.5 text-xs font-semibold text-ink">{blueprint.cities}</div>
            </div>
            <div className="rounded-xl border hairline bg-surface p-3">
              <span className="font-mono text-[10px] uppercase text-subtle">Illustrative Reach</span>
              <div className="mt-0.5 text-xs font-semibold text-ink">
                {blueprint.reachEstimate}
              </div>
            </div>
          </div>

          <ul className="mt-4 space-y-2">
            {blueprint.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs text-muted leading-relaxed"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 mt-0.5"
                  style={{ color: accentHex }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl border hairline bg-surface px-3.5 py-2.5 text-xs text-muted">
            <span className="font-mono text-[10px] uppercase tracking-wider text-subtle mr-2">
              QA Control:
            </span>
            <span className="text-ink font-medium">{blueprint.verification}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t hairline">
          <button
            type="button"
            onClick={() =>
              onOpenInquiry({
                lens: 'brands',
                subject: `Brand Partnership Brief — ${blueprint.title}`,
                prefilledNotes: `Objective: ${blueprint.title}\nFootprint: ${blueprint.cities}\nTimeline: ${blueprint.timeline}\nDeliverables requested:\n- ${blueprint.deliverables.join('\n- ')}`,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
            style={{ backgroundColor: accentHex }}
          >
            <span>Pre-Fill Corporate Brief</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * ENGINE 4: COMMUNITIES & FOUNDERS LAUNCHPAD STUDIO
 * ========================================================================== */
const LAUNCHPAD_STORAGE_KEY = 'interactup_nexus_launchpad_draft_v1';

const CHECKLIST_ITEMS = [
  { id: 'problem', label: 'Defined user problem statement or community theme', points: 20 },
  { id: 'mockup', label: 'Clickable prototype, landing page, or event outline ready', points: 25 },
  { id: 'skills', label: 'Clear list of complementary co-founder or co-host roles needed', points: 20 },
  { id: 'testing', label: 'Ready for candid weekend peer testing across disciplines', points: 20 },
  { id: 'commitment', label: 'Available for weekly Startup Check-In / Syndicate rhythm', points: 15 },
];

const FounderLaunchpadEngine: React.FC<{
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}> = ({ accentHex, onOpenInquiry }) => {
  const [mode, setMode] = useState<'startup-mvp' | 'community-cohost'>('startup-mvp');
  const [ventureTitle, setVentureTitle] = useState('');
  const [checkedIds, setCheckedIds] = useState<string[]>(['problem', 'skills', 'testing']);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LAUNCHPAD_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        mode?: 'startup-mvp' | 'community-cohost';
        ventureTitle?: string;
        checkedIds?: string[];
      };
      if (parsed.mode) setMode(parsed.mode);
      if (typeof parsed.ventureTitle === 'string') setVentureTitle(parsed.ventureTitle);
      if (Array.isArray(parsed.checkedIds)) setCheckedIds(parsed.checkedIds);
    } catch {
      // Ignore invalid local storage state
    }
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessScore = useMemo(() => {
    return CHECKLIST_ITEMS.reduce(
      (sum, item) => (checkedIds.includes(item.id) ? sum + item.points : sum),
      0
    );
  }, [checkedIds]);

  const supportLevers = useMemo(() => {
    if (readinessScore >= 80) {
      return mode === 'startup-mvp'
        ? [
            'Fast-track slot in Weekend Venture Pitch Showcase',
            'International Builder Testing Ground cohort access',
            'Blueprint Syndicate partner review & co-founder match',
          ]
        : [
            'Pan-India co-branded event distribution across 45+ campuses',
            'Shared registration pipeline & speaker roster support',
            'Direct National Core Committee co-host liaison',
          ];
    }
    return mode === 'startup-mvp'
      ? [
          'Weekly Peer Check-In clinic to unblock MVP scope',
          'Cross-discipline Co-Founder Matching across Tech, Law & Design',
          'Mind Nutrients rapid framework feedback before pitching',
        ]
      : [
          'City Connect Circle pilot format (10–25 high-intent attendees)',
          'Community operations playbook & zero-ego moderation templates',
          'Joint announcement placement in the InteractUp Live Hub',
        ];
  }, [readinessScore, mode]);

  const saveDraftLocally = () => {
    try {
      window.localStorage.setItem(
        LAUNCHPAD_STORAGE_KEY,
        JSON.stringify({ mode, ventureTitle, checkedIds })
      );
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMode('startup-mvp')}
            className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
              mode === 'startup-mvp'
                ? 'text-white border-transparent'
                : 'bg-canvas text-ink hairline hover:bg-elevated'
            }`}
            style={mode === 'startup-mvp' ? { backgroundColor: accentHex } : undefined}
          >
            Startup / MVP Launchpad
          </button>
          <button
            type="button"
            onClick={() => setMode('community-cohost')}
            className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
              mode === 'community-cohost'
                ? 'text-white border-transparent'
                : 'bg-canvas text-ink hairline hover:bg-elevated'
            }`}
            style={mode === 'community-cohost' ? { backgroundColor: accentHex } : undefined}
          >
            Community Event Co-Host
          </button>
        </div>

        <div>
          <label
            htmlFor="venture-title-input"
            className="block font-mono text-[11px] uppercase tracking-wider text-subtle mb-1.5"
          >
            Venture or Community Initiative Title
          </label>
          <input
            id="venture-title-input"
            type="text"
            placeholder="e.g., Campus Civic-Tech Tool or Regional Debate Collective"
            value={ventureTitle}
            onChange={(e) => setVentureTitle(e.target.value)}
            className="w-full rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="space-y-2">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-subtle">
            Readiness Checkpoints
          </span>
          {CHECKLIST_ITEMS.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className="w-full flex items-center justify-between gap-3 rounded-xl border hairline bg-canvas px-3.5 py-2.5 text-left hover:bg-elevated transition-colors"
              >
                <span className="flex items-center gap-2.5 text-xs text-ink">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      checked ? 'border-transparent text-white' : 'hairline-strong bg-surface'
                    }`}
                    style={checked ? { backgroundColor: accentHex } : undefined}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-[10px] text-subtle shrink-0">+{item.points}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl border hairline bg-canvas p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
              Launchpad Readiness Score
            </span>
            <span className="font-mono text-xs font-bold" style={{ color: accentHex }}>
              {readinessScore} / 100
            </span>
          </div>

          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-elevated">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${readinessScore}%`, backgroundColor: accentHex }}
            />
          </div>

          <h4 className="mt-4 font-display text-lg font-bold text-ink">
            {readinessScore >= 80
              ? 'Showcase & Syndicate Ready'
              : 'Peer Check-In & Builder Matching Recommended'}
          </h4>
          <p className="mt-1 text-xs text-muted">
            Zero transactional card-swapping. Based on your score, InteractUp unlocks these exact
            support levers:
          </p>

          <ul className="mt-4 space-y-2.5">
            {supportLevers.map((lever) => (
              <li
                key={lever}
                className="flex items-start gap-2.5 rounded-xl border hairline bg-surface p-3 text-xs text-ink"
              >
                <Users className="h-4 w-4 shrink-0 mt-0.5" style={{ color: accentHex }} />
                <span>{lever}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t hairline">
          <button
            type="button"
            onClick={() =>
              onOpenInquiry({
                lens: 'founders',
                subject: `${mode === 'startup-mvp' ? 'Startup Launchpad Pitch' : 'Community Co-Host Proposal'}${ventureTitle ? ` — ${ventureTitle}` : ''}`,
                prefilledNotes: `Track: ${mode}\nReadiness Score: ${readinessScore}/100\nRecommended Support:\n- ${supportLevers.join('\n- ')}`,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
            style={{ backgroundColor: accentHex }}
          >
            <span>Submit to Launchpad</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={saveDraftLocally}
            className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-surface px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
          >
            {savedNotice ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            <span>{savedNotice ? 'Saved in Browser' : 'Save Draft'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const StakeholderWorkspace: React.FC<StakeholderWorkspaceProps> = ({
  lens,
  onLensChange,
  onOpenInquiry,
}) => {
  const cfg = LENS_CONFIGS[lens];

  return (
    <section id="workspace" className="border-b hairline py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-subtle">
              <Sliders className="h-3.5 w-3.5" style={{ color: cfg.accentHex }} />
              <span>01 · Interactive Stakeholder Workspace</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              {cfg.workspaceTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
              {cfg.workspaceSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border hairline bg-surface p-1.5">
            {LENS_ORDER.map((item) => {
              const itemCfg = LENS_CONFIGS[item];
              const active = lens === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onLensChange(item)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-muted hover:text-ink'
                  }`}
                  style={active ? { backgroundColor: itemCfg.accentHex } : undefined}
                >
                  {LENS_ICONS[item]}
                  <span>{itemCfg.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border hairline bg-surface p-5 sm:p-8 shadow-architect">
          <AnimatePresence mode="wait">
            <motion.div
              key={lens}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {lens === 'students' && (
                <StudentPathfinderEngine
                  accentHex={cfg.accentHex}
                  onOpenInquiry={onOpenInquiry}
                />
              )}
              {lens === 'colleges' && (
                <CollegeSimulatorEngine
                  accentHex={cfg.accentHex}
                  onOpenInquiry={onOpenInquiry}
                />
              )}
              {lens === 'brands' && (
                <BrandConfiguratorEngine
                  accentHex={cfg.accentHex}
                  onOpenInquiry={onOpenInquiry}
                />
              )}
              {lens === 'founders' && (
                <FounderLaunchpadEngine
                  accentHex={cfg.accentHex}
                  onOpenInquiry={onOpenInquiry}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
