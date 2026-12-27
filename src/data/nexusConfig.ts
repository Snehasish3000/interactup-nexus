import {
  AnnouncementItem,
  ArenaHexTile,
  ArenaPlayer,
  CertificateRecord,
  CommitteeMember,
  CommunityChannel,
  ConstellationNode,
  EcosystemBridgeNode,
  ExperienceFormat,
  FaqItem,
  ImmersionDayModule,
  LensConfig,
  LensId,
  LiveProjectTrack,
  MemberVoice,
  ProgramItem,
} from '../types/nexus';

/**
 * ============================================================================
 * INTERACTUP NEXUS — SINGLE-FILE PRODUCTION CMS CONFIGURATION
 * ============================================================================
 * InteractUp operations teams can update live programs, Streak Arena territory
 * state, committee directories, certificate IDs, official links, and campaign
 * announcements inside this single TypeScript file without editing UI components.
 */

export const ORGANIZATION_META = {
  brandName: 'InteractUp',
  platformTitle: 'InteractUp Nexus',
  registrationNote: 'Registered National-Level Youth NGO · India & Global Chapters',
  motto: "You don't have to be great to start, but you have to start to be great.",
  whatsappCommunityUrl: 'https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh',
  centralApplicationFormUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  existingPortalDomain: 'https://www.interactup.in',
  linkedinUrl: 'https://www.linkedin.com/company/interactup',
  verifiedFootprint: [
    { label: 'Active Community Members', value: '6,000+', note: 'Students, working professionals & founders' },
    { label: 'Campus Chapters & Cities', value: '45+', note: 'Tier-1 B-schools to regional universities' },
    { label: 'National Showcases', value: '120+', note: 'Impromptu, casing & parliamentary formats' },
    { label: 'Peer Connections Built', value: '15,000+', note: 'Zero-ego, non-transactional peer circles' },
  ],
} as const;

export const LENS_ORDER: LensId[] = ['students', 'colleges', 'brands', 'founders'];

export const LENS_CONFIGS: Record<LensId, LensConfig> = {
  students: {
    id: 'students',
    label: 'Students & Builders',
    shortLabel: 'Students',
    eyebrow: 'LENS 01 · STUDENTS & YOUNG PROFESSIONALS',
    accentHex: '#FF5C1B',
    accentRgb: '255 92 27',
    accentSoftRgba: 'rgba(255, 92, 27, 0.12)',
    accentBorderRgba: 'rgba(255, 92, 27, 0.36)',
    heroTitlePrefix: 'Build stage presence, ',
    heroTitleAccent: 'ship real work,',
    heroTitleSuffix: ' and lead nationwide.',
    heroSubtitle:
      'A 100% free public speaking, leadership, and real-world execution community uniting Engineering, Medical, Law, Management, Commerce, Arts & Sciences students across 45+ campuses.',
    primaryCtaLabel: 'Build My Action Roadmap',
    primaryCtaAction: 'workspace',
    secondaryCtaLabel: 'Try 30s Speaker Booth',
    secondaryCtaTarget: 'labs',
    telemetry: [
      { label: 'Active Members', value: '6,000+', detail: 'All academic disciplines' },
      { label: 'National Showcases', value: '120+', detail: 'Weekend debates & cases' },
      { label: 'Student Access', value: '100% Free', detail: 'Zero paywall for circles' },
    ],
    workspaceTitle: 'Student Opportunity Pathfinder',
    workspaceSubtitle:
      'Select your stage, immediate objective, and discipline to generate a concrete InteractUp execution plan across speaking, casing, live audits, and peer batches.',
    inquiryTrackLabel: 'Student & Professional Onboarding',
  },
  colleges: {
    id: 'colleges',
    label: 'Colleges & Campuses',
    shortLabel: 'Colleges',
    eyebrow: 'LENS 02 · COLLEGES, DEANS & PLACEMENT CELLS',
    accentHex: '#2563EB',
    accentRgb: '37 99 235',
    accentSoftRgba: 'rgba(37, 99, 235, 0.12)',
    accentBorderRgba: 'rgba(37, 99, 235, 0.36)',
    heroTitlePrefix: 'Turn your campus into a ',
    heroTitleAccent: 'national launchpad',
    heroTitleSuffix: ' for applied leadership.',
    heroSubtitle:
      'Co-host accredited national showcases, establish an InteractUp Campus Chapter, or deploy our New Delhi University Immersion Program with market sprints and placement readiness.',
    primaryCtaLabel: 'Simulate Chapter & Immersion',
    primaryCtaAction: 'workspace',
    secondaryCtaLabel: 'Verify Student Credentials',
    secondaryCtaTarget: 'arena',
    telemetry: [
      { label: 'Campus Chapters', value: '45+', detail: 'Tier-1 to regional colleges' },
      { label: 'Immersion Hub', value: 'New Delhi', detail: 'Pedagogy & market sprints' },
      { label: 'Credential Trust', value: 'ID-Verified', detail: 'HR & recruiter lookup ready' },
    ],
    workspaceTitle: 'Campus Chapter & New Delhi Immersion Builder',
    workspaceSubtitle:
      'Switch between Campus Chapter MoU forecasting and New Delhi University Immersion itinerary planning, then export a printable brief ready for Deans or Placement Cells.',
    inquiryTrackLabel: 'Institutional MoU & Campus Chapter Request',
  },
  brands: {
    id: 'brands',
    label: 'Brands & Partners',
    shortLabel: 'Brands',
    eyebrow: 'LENS 03 · COMPANIES, BRANDS & FIELD OPERATIONS',
    accentHex: '#059669',
    accentRgb: '5 150 105',
    accentSoftRgba: 'rgba(5, 150, 105, 0.12)',
    accentBorderRgba: 'rgba(5, 150, 105, 0.36)',
    heroTitlePrefix: 'Execute pan-India ',
    heroTitleAccent: 'field audits & youth campaigns',
    heroTitleSuffix: ' with vetted cohorts.',
    heroSubtitle:
      'Partner with a registered national NGO to deploy structured Mystery Audits, Fixed Asset & Stock Audits, youth market research, and managed national case leagues across 45+ cities.',
    primaryCtaLabel: 'Configure Partnership Scope',
    primaryCtaAction: 'workspace',
    secondaryCtaLabel: 'Inspect Audit Tracks',
    secondaryCtaTarget: 'labs',
    telemetry: [
      { label: 'Field Footprint', value: '45+ Cities', detail: 'Metros & Tier-2/3 hubs' },
      { label: 'Audit Tracks', value: '6 Proven', detail: 'Mystery, Stock & Asset' },
      { label: 'Talent Pool', value: '6,000+', detail: 'Multidisciplinary cohorts' },
    ],
    workspaceTitle: 'Brand Activation & Live Project Configurator',
    workspaceSubtitle:
      'Select your business objective and deployment footprint to map structured deliverables, verification checkpoints, and direct partnership briefs.',
    inquiryTrackLabel: 'Corporate Collaboration & Sponsorship Brief',
  },
  founders: {
    id: 'founders',
    label: 'Communities & Founders',
    shortLabel: 'Founders',
    eyebrow: 'LENS 04 · COMMUNITIES, CO-HOSTS & EARLY FOUNDERS',
    accentHex: '#D97706',
    accentRgb: '217 119 6',
    accentSoftRgba: 'rgba(217, 119, 6, 0.12)',
    accentBorderRgba: 'rgba(217, 119, 6, 0.36)',
    heroTitlePrefix: 'Test MVPs, match ',
    heroTitleAccent: 'committed co-founders,',
    heroTitleSuffix: ' and co-host flagship nights.',
    heroSubtitle:
      'Skip transactional card-swapping. Join Blueprint Syndicate, test products with international student builders, pitch inside safe weekend showcases, and co-lead community chapters.',
    primaryCtaLabel: 'Open Launchpad Studio',
    primaryCtaAction: 'workspace',
    secondaryCtaLabel: 'Explore 9 Community Channels',
    secondaryCtaTarget: 'programs',
    telemetry: [
      { label: 'Peer Matches', value: '15,000+', detail: 'Cross-discipline builders' },
      { label: 'Casing & MVPs', value: '400+', detail: 'Solved & tested outlines' },
      { label: 'Syndicate Access', value: 'Global', detail: 'India + international tests' },
    ],
    workspaceTitle: 'Launchpad Readiness & Co-Host Studio',
    workspaceSubtitle:
      'Audit your venture or community initiative readiness, identify exact InteractUp support levers, and save a structured co-host or pitch submission.',
    inquiryTrackLabel: 'Startup Pitch & Community Co-Host Application',
  },
};

export const IMMERSION_DAY_MODULES: ImmersionDayModule[] = [
  {
    day: 'Day 01',
    pillar: 'Pedagogy & Competencies',
    title: 'Baseline Communication Diagnostics & Cohort Framing',
    detail: 'Interactive competency assessment, stage-presence calibration, and multidisciplinary team formation.',
  },
  {
    day: 'Day 02',
    pillar: 'Workshops & Assessment',
    title: 'Executive Casing, Negotiation & Policy Simulations',
    detail: 'Structured business & civic case sprints with real-time jury critique and peer reflection.',
  },
  {
    day: 'Day 03',
    pillar: 'Market Challenge & Mind Games',
    title: 'Live New Delhi Market Sprint & Competitive Strategy',
    detail: 'On-ground consumer discovery challenge across Delhi commercial zones plus competitive mind games.',
  },
  {
    day: 'Day 04',
    pillar: 'Industry & Leadership Exposure',
    title: 'Corporate Dialogue, Founder Roundtables & Mock Press',
    detail: 'Direct interaction with working operators, live mock press grilling, and career-readiness reviews.',
  },
  {
    day: 'Day 05',
    pillar: 'Delhi Sightseeing & Culture',
    title: 'Cultural Heritage Walk, Capstone Jury & Certification',
    detail: 'Guided New Delhi cultural immersion followed by final team pitches and ID-verified immersion certificates.',
  },
  {
    day: 'Day 06',
    pillar: 'Deep Field Sprint',
    title: 'Applied Retail Mystery Audit Practicum',
    detail: 'Students execute a live mystery-audit rubric in small pods and compile a boardroom CX deck.',
  },
  {
    day: 'Day 07',
    pillar: 'Global Synthesis',
    title: 'Cross-Campus Showcase & Placement Action Plan',
    detail: 'Individual competency scorecards handed to faculty coordinators plus 90-day campus chapter charter.',
  },
];

export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: 'delhi-ncr',
    name: 'New Delhi / NCR',
    stateOrCountry: 'India · National Hub',
    tier: 'metro-hub',
    lat: 28.61,
    lon: 77.21,
    layers: ['competitions', 'leadership', 'entrepreneurship', 'summits'],
    activeTracks: ['University Immersion Program', 'National Core Committee', 'Mystery & Retail Audits'],
    engagementPath: 'Institutional Immersion & Flagship Summits',
    signalNote: 'Primary host city for the InteractUp University Immersion Program and policy-market sprints.',
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    stateOrCountry: 'Karnataka, India',
    tier: 'metro-hub',
    lat: 12.97,
    lon: 77.59,
    layers: ['entrepreneurship', 'competitions', 'leadership'],
    activeTracks: ['Connect Circle City Meetup', 'Startup Launchpad MVP Testing', 'Tech & Product Circles'],
    engagementPath: 'Offline City Mixers & Founder Check-Ins',
    signalNote: 'Active offline Connect Circle chapter uniting engineers, PMs, and early founders.',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    stateOrCountry: 'Maharashtra, India',
    tier: 'metro-hub',
    lat: 19.07,
    lon: 72.88,
    layers: ['competitions', 'entrepreneurship', 'leadership'],
    activeTracks: ['Finance & Valuation Mind Nutrients', 'Stock & Branch Audits', 'Corporate Case Leagues'],
    engagementPath: 'Corporate Collaborations & Finance Circles',
    signalNote: 'High concentration of B-school casing teams, finance circles, and live brand audits.',
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    stateOrCountry: 'West Bengal, India',
    tier: 'metro-hub',
    lat: 22.57,
    lon: 88.36,
    layers: ['competitions', 'leadership'],
    activeTracks: ['Parliamentary Debate Chapters', 'Eastern Campus Activation', 'Field Survey Cohorts'],
    engagementPath: 'Debate Showcases & Regional Outreach',
    signalNote: 'Anchor corridor linking metropolitan universities and East India regional campuses.',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    stateOrCountry: 'Telangana, India',
    tier: 'metro-hub',
    lat: 17.38,
    lon: 78.49,
    layers: ['entrepreneurship', 'competitions'],
    activeTracks: ['AI Workflows Mind Nutrients', 'Co-Founder Matchmaking', 'Fixed Asset Audits'],
    engagementPath: 'Builder Sprints & Technical Cohorts',
    signalNote: 'Strong multidisciplinary builder base across computer science, biotech, and management.',
  },
  {
    id: 'pune',
    name: 'Pune',
    stateOrCountry: 'Maharashtra, India',
    tier: 'metro-hub',
    lat: 18.52,
    lon: 73.85,
    layers: ['leadership', 'competitions', 'entrepreneurship'],
    activeTracks: ['Campus Chapter Leadership', 'Soft Skills Casing League', 'Youth Consumer Research'],
    engagementPath: 'Student Chapter Onboarding',
    signalNote: 'Multi-campus undergraduate and postgraduate network driving weekly speaking cohorts.',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    stateOrCountry: 'Tamil Nadu, India',
    tier: 'metro-hub',
    lat: 13.08,
    lon: 80.27,
    layers: ['competitions', 'leadership'],
    activeTracks: ['National Case Competitions', 'Engineering & Law Circles', 'Streak Arena Contenders'],
    engagementPath: 'Competitive Casing & Arena Contests',
    signalNote: 'Consistent representation across engineering institutes and national analytical challenges.',
  },
  {
    id: 'malda-east',
    name: 'Malda & East Corridor',
    stateOrCountry: 'West Bengal · Tier-2/3 Bridge',
    tier: 'tier2-corridor',
    lat: 25.01,
    lon: 88.14,
    layers: ['leadership', 'competitions'],
    activeTracks: ['Zero-Paywall Speaking Circles', 'Remote Live Projects', 'National Hackathon Builders'],
    engagementPath: 'Equal-Access Regional Campus Bridge',
    signalNote: 'Demonstrating InteractUp access beyond metros—giving regional engineering students national reach.',
  },
  {
    id: 'bhubaneswar',
    name: 'Bhubaneswar',
    stateOrCountry: 'Odisha · Tier-2/3 Bridge',
    tier: 'tier2-corridor',
    lat: 20.29,
    lon: 85.82,
    layers: ['competitions', 'entrepreneurship'],
    activeTracks: ['Regional Startup Showcases', 'Campus Brand Activations', 'Speaking Diagnostics'],
    engagementPath: 'Regional Innovation Chapters',
    signalNote: 'Fast-growing student builder corridor feeding national competitions and civic sprints.',
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    stateOrCountry: 'Rajasthan · Tier-2/3 Bridge',
    tier: 'tier2-corridor',
    lat: 26.91,
    lon: 75.79,
    layers: ['leadership', 'entrepreneurship'],
    activeTracks: ['Retail Mystery Audits', 'Fluency Coaching Batches', 'Campus Ambassador Pods'],
    engagementPath: 'Field Audits & Leadership Cohorts',
    signalNote: 'Active campus ambassadors supporting northern retail audits and weekend showcases.',
  },
  {
    id: 'guwahati',
    name: 'Guwahati',
    stateOrCountry: 'Assam · North-East Hub',
    tier: 'tier2-corridor',
    lat: 26.14,
    lon: 91.74,
    layers: ['leadership', 'competitions'],
    activeTracks: ['North-East Youth Representation', 'Connect Circles', 'Impromptu Showcases'],
    engagementPath: 'Inclusive Pan-India Youth Network',
    signalNote: 'Extending mentorship, CV diagnostics, and national leadership pathways into North-East campuses.',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    stateOrCountry: 'International Summit Node',
    tier: 'global-summit',
    lat: 1.35,
    lon: 103.82,
    layers: ['summits', 'entrepreneurship'],
    activeTracks: ['APAC Youth Summit Exchange', 'International Idea Testing Ground'],
    engagementPath: 'Cross-Border Venture & Youth Summits',
    signalNote: 'International collaboration bridge for startup validation and Asia-Pacific youth leadership.',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    stateOrCountry: 'International Summit Node',
    tier: 'global-summit',
    lat: 25.2,
    lon: 55.27,
    layers: ['summits', 'entrepreneurship', 'leadership'],
    activeTracks: ['MENA Youth Leadership Dialogue', 'Global Founder Showcases'],
    engagementPath: 'International Delegate Tracks',
    signalNote: 'Connecting Indian student founders and speakers with cross-border youth delegations.',
  },
  {
    id: 'london',
    name: 'London',
    stateOrCountry: 'International Summit Node',
    tier: 'global-summit',
    lat: 51.5,
    lon: -0.12,
    layers: ['summits', 'leadership'],
    activeTracks: ['Global Alumni & Policy Circles', 'International Debate Exchanges'],
    engagementPath: 'Global Alumni Mentorship',
    signalNote: 'Diaspora student and working-professional exchange supporting international speaking forums.',
  },
  {
    id: 'geneva',
    name: 'Geneva',
    stateOrCountry: 'International Summit Node',
    tier: 'global-summit',
    lat: 46.2,
    lon: 6.14,
    layers: ['summits', 'leadership'],
    activeTracks: ['International Youth Policy Forums', 'Global NGO Collaboration'],
    engagementPath: 'Global Changemaker Summits',
    signalNote: 'International policy and civic youth engagement linkage for high-performing fellows.',
  },
];

/* ============================================================================
 * STREAK ARENA — ILLUSTRATIVE SEASON 2026 SHOWCASE DATA (CMS-EDITABLE)
 * ========================================================================== */
export const ARENA_PLAYERS: ArenaPlayer[] = [
  {
    id: 'p-meera',
    name: 'Meera Chatterjee',
    college: 'Kolkata Collegiate Debate Chapter',
    city: 'Kolkata',
    colorHex: '#FF5C1B',
    centralEventsWon: 5,
    uniqueOpponents: 11,
    challengeWins: 8,
    certificateId: 'IU-CERT-2026-0042',
  },
  {
    id: 'p-aarav',
    name: 'Aarav Kulkarni',
    college: 'Pune Management & Casing Chapter',
    city: 'Pune',
    colorHex: '#2563EB',
    centralEventsWon: 4,
    uniqueOpponents: 9,
    challengeWins: 6,
    certificateId: 'IU-CERT-2026-0001',
  },
  {
    id: 'p-ananya',
    name: 'Ananya Verma',
    college: 'Delhi NCR Policy & Mind Nutrients',
    city: 'New Delhi',
    colorHex: '#059669',
    centralEventsWon: 4,
    uniqueOpponents: 8,
    challengeWins: 5,
    certificateId: 'IU-CERT-2026-0215',
  },
  {
    id: 'p-rohan',
    name: 'Rohan Deshmukh',
    college: 'Pan-India Live Audits Cohort',
    city: 'Mumbai',
    colorHex: '#D97706',
    centralEventsWon: 3,
    uniqueOpponents: 6,
    challengeWins: 4,
    certificateId: 'IU-CERT-2026-0108',
  },
  {
    id: 'p-kabir',
    name: 'Kabir Sen',
    college: 'Bengaluru Tech & Builder Circle',
    city: 'Bengaluru',
    colorHex: '#7C3AED',
    centralEventsWon: 2,
    uniqueOpponents: 5,
    challengeWins: 3,
    certificateId: 'IU-CERT-2026-0309',
  },
];

export const INITIAL_ARENA_TILES: ArenaHexTile[] = [
  // Row 0
  { id: 'H-01', q: 1, r: 0, ownerId: 'p-meera', originEvent: 'Parliamentary Debate Open #14' },
  { id: 'H-02', q: 2, r: 0, ownerId: 'p-meera', originEvent: 'Weekend Impromptu Cup #38' },
  { id: 'H-03', q: 3, r: 0, ownerId: 'p-aarav', originEvent: 'Soft Skills Casing League #19' },
  { id: 'H-04', q: 4, r: 0, ownerId: 'p-aarav', originEvent: 'National Case Sprint #09' },
  { id: 'H-05', q: 5, r: 0, ownerId: 'p-ananya', originEvent: 'Mock Press Room #12' },
  // Row 1
  { id: 'H-06', q: 0, r: 1, ownerId: 'p-meera', originEvent: 'East Zone Rhetoric Clash' },
  { id: 'H-07', q: 1, r: 1, ownerId: 'p-meera', originEvent: '1v1 Challenge Win vs Pune' },
  { id: 'H-08', q: 2, r: 1, ownerId: 'p-meera', originEvent: 'Certified Showcase Finals' },
  { id: 'H-09', q: 3, r: 1, ownerId: 'p-aarav', originEvent: 'B-School Casing Finale' },
  { id: 'H-10', q: 4, r: 1, ownerId: 'p-ananya', originEvent: 'Mind Nutrients Synthesis #07' },
  { id: 'H-11', q: 5, r: 1, ownerId: 'p-ananya', originEvent: 'Policy Debate Open #21' },
  // Row 2
  { id: 'H-12', q: 0, r: 2, ownerId: 'p-meera', originEvent: 'National Debate Cup' },
  { id: 'H-13', q: 1, r: 2, ownerId: 'p-rohan', originEvent: 'Mystery Audit Field Lead' },
  { id: 'H-14', q: 2, r: 2, ownerId: 'p-aarav', originEvent: '1v1 Frontier Transfer' },
  { id: 'H-15', q: 3, r: 2, ownerId: 'p-aarav', originEvent: 'Executive Case Finals' },
  { id: 'H-16', q: 4, r: 2, ownerId: 'p-ananya', originEvent: 'Delhi Chapter Showcase' },
  { id: 'H-17', q: 5, r: 2, ownerId: 'p-kabir', originEvent: 'Startup Pitch Night #11' },
  { id: 'H-18', q: 6, r: 2, ownerId: null, originEvent: 'Unclaimed Frontier — Next Central Event' },
  // Row 3
  { id: 'H-19', q: 1, r: 3, ownerId: 'p-rohan', originEvent: 'Retail CX Audit Sprint' },
  { id: 'H-20', q: 2, r: 3, ownerId: 'p-rohan', originEvent: 'Mumbai Case League' },
  { id: 'H-21', q: 3, r: 3, ownerId: 'p-rohan', originEvent: 'Stock Audit Verification' },
  { id: 'H-22', q: 4, r: 3, ownerId: 'p-kabir', originEvent: 'Bengaluru Product Demo' },
  { id: 'H-23', q: 5, r: 3, ownerId: 'p-kabir', originEvent: 'Builder Check-In Winner' },
  { id: 'H-24', q: 6, r: 3, ownerId: null, originEvent: 'Unclaimed Frontier — Weekend Debate' },
  // Row 4
  { id: 'H-25', q: 2, r: 4, ownerId: 'p-rohan', originEvent: 'West Zone Showcase' },
  { id: 'H-26', q: 3, r: 4, ownerId: 'p-kabir', originEvent: '1v1 Impromptu Duel' },
  { id: 'H-27', q: 4, r: 4, ownerId: 'p-ananya', originEvent: 'National Leadership Forum' },
  { id: 'H-28', q: 5, r: 4, ownerId: null, originEvent: 'Unclaimed Frontier — Next Casing Cup' },
];

export const VERIFIED_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'IU-CERT-2026-0001',
    holderName: 'Aarav Kulkarni',
    playerId: 'p-aarav',
    institution: 'Pune Management & Casing Chapter',
    track: 'Collaborative Soft Skills Casing — National Finalist',
    issueDate: 'November 2026',
    streakBlocks: 5,
    status: 'Verified Active',
  },
  {
    id: 'IU-CERT-2026-0042',
    holderName: 'Meera Chatterjee',
    playerId: 'p-meera',
    institution: 'Kolkata Collegiate Debate Chapter',
    track: 'Certified Impromptu & Parliamentary Showcase Winner',
    issueDate: 'October 2026',
    streakBlocks: 6,
    status: 'Verified Active',
  },
  {
    id: 'IU-CERT-2026-0108',
    holderName: 'Rohan Deshmukh',
    playerId: 'p-rohan',
    institution: 'Pan-India Live Audits Cohort',
    track: 'Mystery & Retail Experience Audit — Lead Field Observer',
    issueDate: 'December 2026',
    streakBlocks: 5,
    status: 'Verified Active',
  },
  {
    id: 'IU-CERT-2026-0215',
    holderName: 'Ananya Verma',
    playerId: 'p-ananya',
    institution: 'Delhi NCR Policy & Mind Nutrients',
    track: 'Invite-Only Peer Framework Mentor — Batch 07',
    issueDate: 'December 2026',
    streakBlocks: 5,
    status: 'Verified Active',
  },
  {
    id: 'IU-CERT-2026-0309',
    holderName: 'Kabir Sen',
    playerId: 'p-kabir',
    institution: 'Bengaluru Tech & Builder Circle',
    track: 'Startup Launchpad MVP Showcase — Top Builder',
    issueDate: 'December 2026',
    streakBlocks: 4,
    status: 'Verified Active',
  },
];

export const PROGRAMS_CATALOG: ProgramItem[] = [
  {
    id: 'casing-challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    category: 'Competitions',
    badge: 'Ongoing Challenge',
    summary:
      'Solve practical business and social problems in friendly teams of 3. Built to sharpen structured thinking, team leadership, and confident presentation under real time constraints.',
    eligibility: 'Undergraduate & postgraduate students across all streams',
    cadence: 'Weekly weekend cycles · Teams of 3',
    outcomes: [
      'Structured problem-solving portfolio cases',
      'Live jury feedback on executive communication',
      'Verified Streak Arena progression and certificate ID',
    ],
    collaborationTrack: 'Open to corporate problem statements & campus co-hosts',
    audienceLenses: ['students', 'colleges', 'brands'],
    ctaLabel: 'Apply for Next Casing Batch',
    externalUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'speaker-booth-debates',
    title: 'Weekend Active Debates & Certified Showcases',
    category: 'Leadership',
    badge: '100% Free · Flagship',
    summary:
      'Eliminate stage fear through weekly impromptu rounds, parliamentary debates, mock press conferences, and peer-supported diagnostic scorecards.',
    eligibility: 'Students, working professionals, and first-time speakers worldwide',
    cadence: 'Every Saturday & Sunday · Live online + city chapters',
    outcomes: [
      'Measurable reduction in filler words and stage anxiety',
      'Certified showcase credentials for resumes & LinkedIn',
      'Direct pathway to National Core Committee leadership',
    ],
    collaborationTrack: 'Available as inter-college showcase series',
    audienceLenses: ['students', 'colleges'],
    ctaLabel: 'Join Weekend Debate Roster',
    externalUrl: 'https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh',
  },
  {
    id: 'university-immersion-delhi',
    title: 'University Immersion Program — New Delhi Edition',
    category: 'Leadership',
    badge: 'Institutional Flagship',
    summary:
      'Experiential learning immersion combining structured pedagogy workshops, live market sprint simulations, competitive mind games, and Delhi cultural exposure for visiting college cohorts.',
    eligibility: 'Partner universities, B-schools, and undergraduate institutions',
    cadence: 'Flexible 3-to-7 day institutional itineraries',
    outcomes: [
      'Applied competency assessment reports per participating student',
      'On-ground Delhi market challenge & corporate exposure',
      'Co-branded institutional immersion certification',
    ],
    collaborationTrack: 'Custom institutional MoU & cohort pricing proposals',
    audienceLenses: ['colleges', 'students'],
    ctaLabel: 'Request Immersion Proposal',
  },
  {
    id: 'pan-india-live-projects',
    title: 'Pan-India Live Projects & Corporate Field Audits',
    category: 'Live Projects',
    badge: '45+ Cities Active',
    summary:
      'Bridge classroom theory with commercial operations. Vetted multidisciplinary student cohorts execute Mystery Audits, Fixed Asset Audits, Stock Audits, and youth market research across India.',
    eligibility: 'Vetted student leaders & partner corporate teams',
    cadence: 'Rolling corporate deployment windows',
    outcomes: [
      'Audited corporate experience certificates for student observers',
      'Standardized compliance, inventory, and CX field reports for brands',
      'Pan-India coverage across metros and Tier-2/3 hubs',
    ],
    collaborationTrack: 'Turnkey execution managed by InteractUp operations',
    audienceLenses: ['brands', 'students', 'colleges'],
    ctaLabel: 'Explore Audit Deployment',
  },
  {
    id: 'mind-nutrients',
    title: 'Mind Nutrients — Invite-Only Peer Intellectual Hub',
    category: 'Leadership',
    badge: 'Invite-Only · 6–7 Builders',
    summary:
      'Weekly small-group intellectual sprints where builders across Engineering, Law, Medicine, Policy, and Valuation study modern frameworks independently and teach peers in strict 10-minute blocks.',
    eligibility: 'Selected active showcase contributors (invite allocation)',
    cadence: 'Weekly 60-minute structured teaching sessions',
    outcomes: [
      'Rapid thought-structuring under strict 10-minute timers',
      'Cross-domain fluency in AI workflows, policy, healthcare, and strategy',
      'High-trust, zero-jealousy multidisciplinary peer circles',
    ],
    collaborationTrack: 'Industry mentors welcome as guest synthesis observers',
    audienceLenses: ['students', 'founders'],
    ctaLabel: 'Apply for Invite Allocation',
  },
  {
    id: 'startup-launchpad-syndicate',
    title: 'Startup Launchpad & Blueprint Syndicate Partners',
    category: 'Entrepreneurship',
    badge: 'Founders & Builders',
    summary:
      'Turn concepts into shipped MVPs through weekly peer check-ins, cross-discipline co-founder matchmaking, weekend venture pitching, and an international builder testing ground.',
    eligibility: 'Aspiring founders, campus builders, and early-stage operators',
    cadence: 'Weekly builder check-ins + monthly pitch showcases',
    outcomes: [
      'Structured MVP usability feedback from diverse student cohorts',
      'Direct co-founder matching across tech, design, law, and business',
      'Exposure to startup summits and Blueprint Syndicate co-creation',
    ],
    collaborationTrack: 'Open to incubators, angel networks & startup tool partners',
    audienceLenses: ['founders', 'students', 'brands'],
    ctaLabel: 'Submit Venture or Co-Founder Profile',
  },
  {
    id: 'connect-circles-fluency',
    title: 'Connect Circles & Certified Fluency Coaching',
    category: 'Networking',
    badge: 'Small-Batch Support',
    summary:
      'Curated 10–12 peer emotional wellness and career support circles alongside Mrs. Shweta Shukla’s intensive 4-person fluency coaching batches for high-focus speech diagnostics.',
    eligibility: 'Open to registered InteractUp members',
    cadence: 'Weekly circle meets · Mon/Wed fluency slots',
    outcomes: [
      'Safe placement-season peer support without ego or hierarchy',
      'Individualized vocal cadence, clarity, and structure coaching',
      'Zero-ego CV reviews and organic referral networks',
    ],
    collaborationTrack: 'Available for campus mental-wellness & communication cells',
    audienceLenses: ['students', 'colleges'],
    ctaLabel: 'Reserve Circle or Fluency Slot',
  },
  {
    id: 'international-youth-summits',
    title: 'International Youth Summits & Global Testing Ground',
    category: 'International Summits',
    badge: 'Global Bridge',
    summary:
      'Represent Indian youth across cross-border leadership dialogues, international debate forums, and global product testing groups linking India with Singapore, Dubai, London, and Geneva.',
    eligibility: 'High-performing InteractUp delegates, campus leaders & founders',
    cadence: 'Quarterly international forums & annual flagship summit',
    outcomes: [
      'Cross-cultural negotiation and global public speaking credentials',
      'International validation for student ventures and civic ideas',
      'Global alumni and young-professional advisory links',
    ],
    collaborationTrack: 'International institutional patronage & delegate sponsorship',
    audienceLenses: ['students', 'colleges', 'brands', 'founders'],
    ctaLabel: 'Express Global Summit Interest',
  },
];

/* ============================================================================
 * CENTRALIZED 9-CHANNEL COMMUNITY DIRECTORY (PRESERVING EVERY INTERACTUP VERTICAL)
 * ========================================================================== */
export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: 'ch-whatsapp',
    name: 'InteractUp Official WhatsApp',
    accessLabel: '100% Free · Main Entry',
    summary: 'Main hub to communicate, join weekend debates, and receive live showcase alerts.',
    targetLens: 'students',
    actionUrl: 'https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh',
  },
  {
    id: 'ch-connect-circles',
    name: 'Connect Circle Registration',
    accessLabel: '100% Free · 10–12 Peers',
    summary: 'Curated emotional wellness and placement-season support circles with zero ego.',
    targetLens: 'students',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-fluency',
    name: 'Certified Fluency Coaching',
    accessLabel: '4-Person Batches',
    summary: "Secure a seat in Mrs. Shweta Shukla's weekly 4-person impromptu & operations coaching.",
    targetLens: 'students',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-linkedin',
    name: 'LinkedIn Personal Branding',
    accessLabel: 'Lifetime Cohort Access',
    summary: 'Structured personal positioning and authentic networking without transactional spam.',
    targetLens: 'students',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-mind-nutrients',
    name: 'Mind Nutrients Peer Network',
    accessLabel: 'Invite-Only Weekly',
    summary: 'Hard-skills micro-teaching network across AI workflows, law, policy, and valuation.',
    targetLens: 'founders',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-blueprint',
    name: 'Blueprint Syndicate Partners',
    accessLabel: 'Co-Founder & Venture Track',
    summary: 'Co-create business concepts, validate MVPs internationally, and co-lead startup sprints.',
    targetLens: 'founders',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-theatre',
    name: 'Weirdo Theatre Collective',
    accessLabel: 'Creative & Expressive',
    summary: 'Expressive storytelling, improv theatre, and stage confidence for actors, writers, and artists.',
    targetLens: 'students',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-pro-city',
    name: 'Professionals Network (City Meetups)',
    accessLabel: 'Offline City Mixers',
    summary: 'Offline city chapters (Bengaluru, Delhi NCR, Mumbai & more) for authentic peer mixers.',
    targetLens: 'founders',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'ch-pro-referrals',
    name: 'Professionals Network (Corporate & Wealth)',
    accessLabel: 'Domain Circles & Referrals',
    summary: 'Zero-ego career referrals, CV clinics, freelancing pods, and Saving & Investment circles.',
    targetLens: 'brands',
    actionUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
];

export const EXPERIENCE_FORMATS: ExperienceFormat[] = [
  {
    id: 'exp-debates',
    category: 'Debates & Battles',
    title: 'Weekend Parliamentary & Impromptu Arena',
    duration: '90 Min Live Session',
    formatSteps: [
      '05m — Topic drop & rapid 60-second framework structuring',
      '55m — Alternating speaker turns + live peer rebuttal rounds',
      '30m — Structured vocal diagnostics + Streak Arena block minting',
    ],
    outcomeNote: '300+ first-time speakers transitioned into confident national presenters.',
  },
  {
    id: 'exp-mockpress',
    category: 'Leader Talks',
    title: 'Mock Press Room & Leader Spotlight',
    duration: '60 Min Interactive Grill',
    formatSteps: [
      '10m — Opening executive brief from student or guest founder',
      '35m — Rapid-fire cross-examination from multidisciplinary peers',
      '15m — Composure review, framing debrief & verified showcase reel',
    ],
    outcomeNote: 'Simulates real consulting interviews, investor Q&A, and public panels.',
  },
  {
    id: 'exp-mixers',
    category: 'Workshops & Meetups',
    title: 'Offline City Chapter Mixers & Casing Clinics',
    duration: '120 Min In-Person',
    formatSteps: [
      '20m — Zero-ego introductions (no business-card pitching)',
      '60m — Live 3-person business casing sprint + CV peer teardowns',
      '40m — Cross-domain referral matching & co-founder coffee circles',
    ],
    outcomeNote: 'Active offline chapters spanning Bengaluru, Delhi NCR, Mumbai, Pune & Kolkata.',
  },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    tag: 'Past & Active Track',
    scope: 'Pan-India store, branch & customer experience evaluations',
    description:
      'Trained multidisciplinary student observers conduct unannounced branch service-quality checks, script compliance checks, and structured CX scoring across retail and banking networks.',
    deliverables: ['Geo-tagged visit verification', 'Standardized CX rubric scorecard', 'City-wise executive summary'],
    citiesCovered: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    tag: 'Past & Active Track',
    scope: 'Physical asset verification, tagging & location reconciliation',
    description:
      'Disciplined campus teams perform barcode/serial verification, condition logging, and ledger-to-floor reconciliation across distributed offices, clinics, and institutional sites.',
    deliverables: ['Reconciled asset register', 'Exception & missing-tag log', 'Photographic audit trail'],
    citiesCovered: ['Delhi NCR', 'Hyderabad', 'Mumbai', 'Chennai', 'Jaipur'],
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    tag: 'Past & Active Track',
    scope: 'Warehouse & retail physical inventory verification',
    description:
      'Structured physical count audits checking SKU accuracy, expiry compliance, and variance reporting for consumer brands and regional distribution centers.',
    deliverables: ['SKU variance sheet', 'Damage & shelf-life log', 'Branch manager sign-off dossier'],
    citiesCovered: ['Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Bhubaneswar'],
  },
  {
    id: 'youth-market-research',
    title: 'Pan-India Market & Youth Research',
    tag: 'Pan-India Track',
    scope: 'Primary field surveys, retail checks & youth consumer insights',
    description:
      'Rapid primary data collection across 45+ campuses capturing Gen-Z buying triggers, product-concept testing, and regional pricing sensitivity.',
    deliverables: ['Cleaned multi-city survey dataset', 'Qualitative campus focus notes', 'Actionable brand insight deck'],
    citiesCovered: ['45+ Campuses Nationwide'],
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    tag: 'Pan-India Track',
    scope: '45+ campus outreach, product launches & brand awareness drives',
    description:
      'High-trust peer-led activations, interactive pop-ups, and ambassador sprints executed through verified InteractUp Campus Chapters.',
    deliverables: ['Verified student sign-up funnel', 'On-ground photo/reel documentation', 'Post-activation reach ledger'],
    citiesCovered: ['Tier-1 B-Schools & Regional Campuses'],
  },
  {
    id: 'corporate-competitions',
    title: 'Corporate Collaborations & Managed Leagues',
    tag: 'Pan-India Track',
    scope: 'Custom corporate collaborations, case leagues & managed competitions',
    description:
      'End-to-end design, registration management, evaluation rubrics, and finalist showcases for brand-sponsored national hackathons and business case competitions.',
    deliverables: ['Problem-statement curation', 'Multi-round evaluation pipeline', 'Pre-vetted top-performer hiring shortlist'],
    citiesCovered: ['Pan-India Digital + Hybrid Finales'],
  },
];

export const SPEAKER_BOOTH_TOPICS: string[] = [
  'Should college attendance mandates be replaced by verified project milestones?',
  'Pitch an ordinary street-food stall as a venture-backed pan-India consumer brand.',
  'Is AI making entry-level graduates sharper problem-solvers or quieter thinkers?',
  'Convince a skeptical Dean in 30 seconds to fund a student-run innovation lab.',
  'Why Tier-2 and Tier-3 campuses will build India’s next decade of real products.',
  'Defend the statement: Stage fear disappears only when ego leaves the room.',
  'You have ₹1,00,000 and 72 hours to solve one campus bottleneck. What do you build?',
  'Does networking fail because people want contacts instead of genuine collaborations?',
];

export const MEMBER_VOICES: MemberVoice[] = [
  {
    id: 'voice-arjun',
    quote:
      'In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.',
    name: 'Arjun S.',
    role: 'MBA Student, Class of 2026',
    tag: 'Speaking & Placement',
  },
  {
    id: 'voice-rhea',
    quote:
      'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.',
    name: 'Rhea K.',
    role: 'Undergraduate Leader, Delhi Chapter',
    tag: 'Campus Leadership',
  },
  {
    id: 'voice-tanvi',
    quote:
      'The Connect Circles saved my mental health during placement season. Having a group of supportive peers behind you makes you unstoppable.',
    name: 'Tanvi M.',
    role: 'Core Committee Member',
    tag: 'Connect Circles',
  },
];

export const ANNOUNCEMENTS_FEED: AnnouncementItem[] = [
  {
    id: 'ann-fluency',
    dateLabel: 'ACTIVE SLOTS',
    tag: 'Certified Fluency',
    title: "Mrs. Shweta Shukla's Fluency Chapters: Mon/Wed Slots Open",
    description:
      'Limited slot allocations open for intensive impromptu speaking and operations coaching. Batches are capped strictly at 4 participants to guarantee individual speech diagnostics.',
    actionLabel: 'Request Fluency Slot',
    targetLens: 'students',
  },
  {
    id: 'ann-bangalore',
    dateLabel: 'CITY CHAPTER',
    tag: 'Offline Meetup',
    title: 'Connect Circle: Bengaluru City Chapter Mixer',
    description:
      'Offline chapter meetup for students and working professionals across all disciplines. Exchange zero-ego referrals, live CV diagnostics, and real peer support.',
    actionLabel: 'Request City Invite',
    targetLens: 'founders',
  },
  {
    id: 'ann-milestone',
    dateLabel: 'ECOSYSTEM MILESTONE',
    tag: 'Pan-India Scale',
    title: '6,000+ Active Members Across 45+ Campuses & 400+ Solved Cases',
    description:
      'InteractUp now spans 6,000+ community builders across India and international hubs, having completed 120+ national showcases and helped 300+ students overcome stage anxiety.',
    actionLabel: 'Explore Campus Chapters',
    targetLens: 'colleges',
  },
];

export const NATIONAL_CORE_COMMITTEE: CommitteeMember[] = [
  {
    id: 'ncc-president',
    name: 'Megha',
    role: 'President · National Core Committee',
    tenure: 'Tenure 2026–2027',
    traits: 'Energetic · People-Oriented · Cultivated Mind',
    focusArea: 'National strategy, campus chapter stewardship, and cross-disciplinary inclusion.',
  },
  {
    id: 'ncc-operations',
    name: 'National Operations & Field Audits Cell',
    role: 'Live Projects & Corporate Delivery',
    tenure: 'Tenure 2026–2027',
    traits: 'Structured · Audit-Ready · Pan-India Coordination',
    focusArea: 'Managing Mystery Audits, Stock Audits, and brand activation cohorts across 45+ cities.',
  },
  {
    id: 'ncc-community',
    name: 'Showcases, Streak Arena & Circles Council',
    role: 'Public Speaking & Peer Wellness Governance',
    tenure: 'Tenure 2026–2027',
    traits: 'Zero-Ego · High-Cadence · Peer-Led',
    focusArea: 'Operating weekend debates, Streak Arena verification, Mind Nutrients, and Connect Circles.',
  },
];

export const ECOSYSTEM_BRIDGE_NODES: EcosystemBridgeNode[] = [
  {
    id: 'students',
    title: 'Students & Young Professionals',
    roleSummary: '6,000+ multidisciplinary builders gaining speaking mastery, live audit experience, and peer networks.',
    flows: [
      {
        target: 'colleges',
        outbound: 'Represent institutions in national showcases & lead active campus chapters',
        inbound: 'Campus credit, institutional immersion access & verified recognition',
      },
      {
        target: 'brands',
        outbound: 'Execute Mystery, Stock & Asset audits and deliver fresh case solutions',
        inbound: 'Live commercial experience, internships & recruiter-verified credentials',
      },
      {
        target: 'founders',
        outbound: 'Act as early MVP testers, co-founders & agile cross-stream contributors',
        inbound: 'Hands-on startup roles, equity/project experience & launch mentorship',
      },
    ],
  },
  {
    id: 'colleges',
    title: 'Colleges & Educational Institutions',
    roleSummary: '45+ partner institutions elevating student placement readiness, experiential immersion, and national visibility.',
    flows: [
      {
        target: 'students',
        outbound: 'Host local InteractUp chapters, weekend showcases & New Delhi immersions',
        inbound: 'Stronger interview confidence, debate winners & cohesive student leadership',
      },
      {
        target: 'brands',
        outbound: 'Provide credible, vetted multidisciplinary talent pools across regions',
        inbound: 'Corporate sponsorships, real problem statements & campus hiring pipelines',
      },
      {
        target: 'founders',
        outbound: 'Offer campus sandboxes for real user trials & entrepreneurship nights',
        inbound: 'Applied venture culture & founder-led practical workshops on campus',
      },
    ],
  },
  {
    id: 'brands',
    title: 'Companies, Brands & Partners',
    roleSummary: 'Organizations deploying high-trust field audits, youth research, and national competitions via one NGO bridge.',
    flows: [
      {
        target: 'students',
        outbound: 'Sponsor real briefs, field audits, prizes & pre-placement opportunities',
        inbound: 'Ground-truth field execution across 45+ cities & pre-screened talent',
      },
      {
        target: 'colleges',
        outbound: 'Co-brand flagship leagues, industry masterclasses & immersion sprints',
        inbound: 'Authentic, sustained presence across Tier-1 and regional campuses',
      },
      {
        target: 'founders',
        outbound: 'Provide enterprise problem statements, pilot partnerships & mentorship',
        inbound: 'Agile student-built prototypes & frontier youth market intelligence',
      },
    ],
  },
  {
    id: 'founders',
    title: 'Communities & Aspiring Founders',
    roleSummary: 'Student collectives, Blueprint Syndicate partners, and early builders shipping real products and events.',
    flows: [
      {
        target: 'students',
        outbound: 'Offer real build-in-public roles, peer check-ins & theatre/creative spaces',
        inbound: 'Zero-ego feedback loops, first 100 users & multidisciplinary teammates',
      },
      {
        target: 'colleges',
        outbound: 'Bring energetic co-hosted hackathons, pitch nights & community formats',
        inbound: 'Campus distribution, faculty support & sustained student participation',
      },
      {
        target: 'brands',
        outbound: 'Co-create youth-native campaigns, cultural formats & prototype demos',
        inbound: 'Sponsorship funding, pilot customers & national summit visibility',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-free',
    audience: 'students',
    question: 'Is InteractUp free for students and working professionals?',
    answer:
      'Core community access—including weekend debates, impromptu speaking rooms, Collaborative Soft Skills Casing Challenges, Connect Circles, and community matching—is 100% free. Optional specialized tracks such as curated lifetime LinkedIn branding cohorts or custom institutional immersion trips are clearly labeled upfront.',
  },
  {
    id: 'faq-disciplines',
    audience: 'students',
    question: 'Do I need to be from an engineering or MBA college to participate?',
    answer:
      'No. InteractUp is built intentionally across every academic stream—Engineering, Medical, Law, Management, Commerce, Arts, and Sciences—alongside working professionals and creative artists. Cross-disciplinary teams consistently outperform single-stream teams in casing and venture sprints.',
  },
  {
    id: 'faq-college-mou',
    audience: 'colleges',
    question: 'How can a college start an InteractUp Campus Chapter or book the New Delhi Immersion Program?',
    answer:
      'Deans, Faculty Coordinators, or Placement Cells can use the Campus Chapter & New Delhi Immersion Builder on this page to generate a printable institutional brief and submit an MoU inquiry. InteractUp’s National Core Committee responds with an academic calendar, zero-overhead onboarding kit, and customizable New Delhi itinerary.',
  },
  {
    id: 'faq-brand-audits',
    audience: 'brands',
    question: 'How does InteractUp ensure quality and accountability on pan-India live corporate audits?',
    answer:
      'Every Mystery Audit, Fixed Asset Audit, and Stock Audit cohort is vetted, briefed on standardized reporting rubrics, and supervised through city-level coordinators. Deliverables include geo-verified field logs, photographic evidence, and consolidated variance reports.',
  },
  {
    id: 'faq-cert-verify',
    audience: 'general',
    question: 'How do recruiters or universities verify an InteractUp Streak Arena or project certificate?',
    answer:
      'Every issued credential carries a unique alphanumeric ID (for example, IU-CERT-2026-0001). Recruiters and colleges can enter that exact ID inside the Streak Arena Certificate Verifier on this platform to confirm the holder, track, and verification status immediately.',
  },
  {
    id: 'faq-founder-launch',
    audience: 'founders',
    question: 'How does Blueprint Syndicate and Co-Founder Matching work for early ideas?',
    answer:
      'Submit your concept outline and missing skill sets through the Founder Launchpad Studio. InteractUp matches you with complementary builders across tech, design, law, and operations, and gives you weekly check-in slots plus weekend pitch showcases to validate an MVP quickly.',
  },
];
