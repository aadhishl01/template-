export type TemplateStyle = 'bold' | 'classic' | 'minimal';

export interface ThemeConfig {
  id: string;
  name: string;
  primaryColor: string;
  primaryHover: string;
  primaryLight: string;
  secondaryColor: string;
  secondaryLight: string;
  accentColor: string;
  bgMain: string;
  surface: string;
  surfaceCard: string;
  surfaceHover: string;
  textMain: string;
  textMuted: string;
  borderColor: string;
  headingFont: string;
  bodyFont: string;
  templateStyle: TemplateStyle;
}

export interface OrganizationConfig {
  name: string;
  shortName: string;
  location: string;
  city: string;
  provinceOrState: string;
  sport: string;
  tagline: string;
  description: string;
  logoText: string;
  establishedYear: number;
  homeArena: string;
  address: string;
  email: string;
  phone: string;
  officeHours: string;
  registrationStatus: 'OPEN' | 'CLOSING_SOON' | 'CLOSED' | 'WAITLIST';
  season: string;
  heroImage: string;
}

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface SiteConfig {
  organization: OrganizationConfig;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    fontFamily: string;
    headingFontFamily: string;
    templateStyle: TemplateStyle;
  };
  navigation: NavItem[];
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
}

export interface Team {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  division: string; // U7, U9, U11, U13, U15, U18, Female
  level: string; // Timbits, Novice, Atom AA, Peewee AAA, Bantam AA, Midget AAA, etc.
  gender: 'Male' | 'Female' | 'Co-ed';
  season: string;
  headCoach: string;
  assistantCoaches: string[];
  manager: string;
  homeArena: string;
  practiceDays: string;
  record: {
    gp: number;
    wins: number;
    losses: number;
    otl: number;
    ties: number;
    pts: number;
    streak: string;
  };
  teamLogo?: string;
  teamPhoto: string;
  description: string;
  rosterCount: number;
}

export interface PlayerStats {
  gp: number;
  goals: number;
  assists: number;
  points: number;
  pim: number;
  plusMinus: number;
  ppg: number;
  shg: number;
  gwg: number;
  shots: number;
  shotPct: number;
  faceoffPct?: number;
  // Goalie specific
  savePct?: number;
  gaa?: number;
  shutouts?: number;
  wins?: number;
  losses?: number;
}

export interface GameLogEntry {
  id: string;
  date: string;
  opponent: string;
  result: 'W' | 'L' | 'OTL' | 'T';
  score: string;
  goals: number;
  assists: number;
  points: number;
  pim: number;
  shots: number;
}

export interface Player {
  id: string;
  slug: string;
  number: number;
  name: string;
  firstName: string;
  lastName: string;
  position: 'C' | 'LW' | 'RW' | 'D' | 'G';
  positionFull: string;
  teamId: string;
  teamName: string;
  division: string;
  height: string;
  weight: string;
  shoots: 'Left' | 'Right';
  catches?: 'Left' | 'Right';
  birthdate: string;
  birthYear: number;
  hometown: string;
  photo: string;
  bio: string;
  stats: PlayerStats;
  gameLog: GameLogEntry[];
  leadershipRole?: 'C' | 'A';
}

export type EventType = 'Game' | 'Practice' | 'Tournament' | 'Event';
export type EventStatus = 'UPCOMING' | 'LIVE' | 'FINAL' | 'POSTPONED' | 'CANCELLED';

export interface ScheduleEvent {
  id: string;
  title: string;
  type: EventType;
  teamId: string;
  teamName: string;
  division: string;
  opponent?: string;
  opponentLogo?: string;
  homeTeamLogo?: string;
  venueImage?: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "7:00 PM"
  venue: string;
  rink?: string;
  homeOrAway: 'Home' | 'Away';
  status: EventStatus;
  score?: {
    home: number;
    away: number;
    period?: string;
    timeRemaining?: string;
    shotsHome?: number;
    shotsAway?: number;
    highlights?: string[];
  };
  notes?: string;
}

export interface StandingEntry {
  rank: number;
  teamId: string;
  teamName: string;
  teamLogo?: string;
  division: string;
  gp: number;
  w: number;
  l: number;
  otl: number;
  pts: number;
  gf: number;
  ga: number;
  diff: number;
  strk: string;
  l10: string;
  homeRecord: string;
  awayRecord: string;
  ppPct: number;
  pkPct: number;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string[];
  category: 'Association' | 'Teams' | 'Tournaments' | 'Announcements' | 'Community';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishDate: string;
  readTime: string;
  image: string;
  featured?: boolean;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Games' | 'Practices' | 'Tournaments' | 'Events' | 'Teams';
  imageUrl: string;
  date: string;
  caption: string;
  photographer?: string;
  aspectRatio?: 'square' | 'wide' | 'tall';
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Board of Directors' | 'Coaching Staff' | 'Team Managers' | 'Volunteers' | 'Operations';
  team?: string;
  email: string;
  phone?: string;
  bio: string;
  photo: string;
  experienceYears: number;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'Title' | 'Gold' | 'Silver' | 'Community';
  logo: string;
  websiteUrl: string;
  description: string;
  sinceYear: number;
}

export interface ResourceDoc {
  id: string;
  title: string;
  category: 'Registration Forms' | 'Policies' | 'Player Handbook' | 'Coaching Resources' | 'Parent Resources' | 'Volunteer Resources' | 'Safety Information' | 'FAQ';
  format: 'PDF' | 'DOCX' | 'LINK';
  size: string;
  downloadUrl: string;
  description: string;
  updatedDate: string;
  thumbnailImage?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Registration' | 'Equipment' | 'Schedules' | 'Volunteering' | 'General';
}
