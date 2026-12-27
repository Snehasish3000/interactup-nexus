export type LensId = 'students' | 'colleges' | 'brands' | 'founders';

export type ConstellationLayer =
  | 'all'
  | 'competitions'
  | 'entrepreneurship'
  | 'leadership'
  | 'summits';

export type ProgramCategory =
  | 'All'
  | 'Competitions'
  | 'Leadership'
  | 'Entrepreneurship'
  | 'Live Projects'
  | 'International Summits'
  | 'Networking';

export interface TelemetryMetric {
  label: string;
  value: string;
  detail: string;
}

export interface LensConfig {
  id: LensId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  accentHex: string;
  accentRgb: string;
  accentSoftRgba: string;
  accentBorderRgba: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroTitleSuffix: string;
  heroSubtitle: string;
  primaryCtaLabel: string;
  primaryCtaAction: 'workspace' | 'inquiry';
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  telemetry: TelemetryMetric[];
  workspaceTitle: string;
  workspaceSubtitle: string;
  inquiryTrackLabel: string;
}

export interface ConstellationNode {
  id: string;
  name: string;
  stateOrCountry: string;
  tier: 'metro-hub' | 'tier2-corridor' | 'global-summit';
  lat: number;
  lon: number;
  layers: Exclude<ConstellationLayer, 'all'>[];
  activeTracks: string[];
  engagementPath: string;
  signalNote: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: Exclude<ProgramCategory, 'All'>;
  badge: string;
  summary: string;
  eligibility: string;
  cadence: string;
  outcomes: string[];
  collaborationTrack: string;
  audienceLenses: LensId[];
  ctaLabel: string;
  externalUrl?: string;
}

export interface CommunityChannel {
  id: string;
  name: string;
  accessLabel: string;
  summary: string;
  targetLens: LensId;
  actionUrl?: string;
}

export interface ExperienceFormat {
  id: string;
  category: 'Debates & Battles' | 'Leader Talks' | 'Workshops & Meetups';
  title: string;
  duration: string;
  formatSteps: string[];
  outcomeNote: string;
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  tag: string;
  scope: string;
  description: string;
  deliverables: string[];
  citiesCovered: string[];
}

export interface CertificateRecord {
  id: string;
  holderName: string;
  playerId: string;
  institution: string;
  track: string;
  issueDate: string;
  streakBlocks: number;
  status: 'Verified Active';
}

export interface ArenaPlayer {
  id: string;
  name: string;
  college: string;
  city: string;
  colorHex: string;
  centralEventsWon: number;
  uniqueOpponents: number;
  challengeWins: number;
  certificateId: string;
}

export interface ArenaHexTile {
  id: string;
  q: number;
  r: number;
  ownerId: string | null;
  originEvent: string;
}

export interface ImmersionDayModule {
  day: string;
  pillar: string;
  title: string;
  detail: string;
}

export interface MemberVoice {
  id: string;
  quote: string;
  name: string;
  role: string;
  tag: string;
}

export interface AnnouncementItem {
  id: string;
  dateLabel: string;
  tag: string;
  title: string;
  description: string;
  actionLabel: string;
  targetLens: LensId;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  traits: string;
  focusArea: string;
}

export interface BridgeFlow {
  target: LensId;
  outbound: string;
  inbound: string;
}

export interface EcosystemBridgeNode {
  id: LensId;
  title: string;
  roleSummary: string;
  flows: BridgeFlow[];
}

export interface FaqItem {
  id: string;
  audience: LensId | 'general';
  question: string;
  answer: string;
}

export interface InquiryContext {
  lens: LensId;
  subject?: string;
  prefilledNotes?: string;
}
