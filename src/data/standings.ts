import { StandingEntry } from '@/types';

export const STANDINGS_DATA: Record<string, StandingEntry[]> = {
  'U15 AA': [
    { rank: 1, teamId: 'u15-bantam', teamName: 'Tigers AA', teamLogo: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=200&auto=format&fit=crop', division: 'U15 AA', gp: 32, w: 24, l: 6, otl: 2, pts: 50, gf: 128, ga: 85, diff: 43, strk: 'W6', l10: '8-1-1', homeRecord: '13-2-1', awayRecord: '11-4-1', ppPct: 22.5, pkPct: 88.7 },
    { rank: 2, teamId: 'knights-aa', teamName: 'Knights AA', teamLogo: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=200&auto=format&fit=crop', division: 'U15 AA', gp: 32, w: 20, l: 8, otl: 4, pts: 44, gf: 115, ga: 92, diff: 23, strk: 'L1', l10: '6-3-1', homeRecord: '11-4-1', awayRecord: '9-4-3', ppPct: 20.1, pkPct: 84.2 },
    { rank: 3, teamId: 'bears-aa', teamName: 'Bears AA', teamLogo: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=200&auto=format&fit=crop', division: 'U15 AA', gp: 32, w: 18, l: 10, otl: 4, pts: 40, gf: 108, ga: 99, diff: 9, strk: 'W2', l10: '5-4-1', homeRecord: '10-5-1', awayRecord: '8-5-3', ppPct: 18.4, pkPct: 82.5 },
    { rank: 4, teamId: 'warriors-aa', teamName: 'Warriors AA', teamLogo: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?q=80&w=200&auto=format&fit=crop', division: 'U15 AA', gp: 32, w: 16, l: 12, otl: 4, pts: 36, gf: 102, ga: 105, diff: -3, strk: 'L2', l10: '4-5-1', homeRecord: '9-6-1', awayRecord: '7-6-3', ppPct: 17.0, pkPct: 80.1 },
    { rank: 5, teamId: 'eagles-aa', teamName: 'Eagles AA', teamLogo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop', division: 'U15 AA', gp: 32, w: 12, l: 16, otl: 4, pts: 28, gf: 94, ga: 118, diff: -24, strk: 'OTL1', l10: '3-6-1', homeRecord: '7-8-1', awayRecord: '5-8-3', ppPct: 15.5, pkPct: 77.4 },
    { rank: 6, teamId: 'ice-hawks', teamName: 'Ice Hawks', teamLogo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop', division: 'U15 AA', gp: 32, w: 8, l: 20, otl: 4, pts: 20, gf: 76, ga: 129, diff: -53, strk: 'L4', l10: '2-8-0', homeRecord: '5-11-0', awayRecord: '3-9-4', ppPct: 13.2, pkPct: 74.0 },
  ],
  'U18 AAA': [
    { rank: 1, teamId: 'u18-midget', teamName: 'Apex AAA', teamLogo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop', division: 'U18 AAA', gp: 34, w: 26, l: 5, otl: 3, pts: 55, gf: 142, ga: 78, diff: 64, strk: 'W8', l10: '9-1-0', homeRecord: '14-2-1', awayRecord: '12-3-2', ppPct: 24.8, pkPct: 91.2 },
    { rank: 2, teamId: 'flames-aaa', teamName: 'Flames AAA', teamLogo: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=200&auto=format&fit=crop', division: 'U18 AAA', gp: 34, w: 22, l: 9, otl: 3, pts: 47, gf: 128, ga: 96, diff: 32, strk: 'W1', l10: '7-3-0', homeRecord: '12-4-1', awayRecord: '10-5-2', ppPct: 21.0, pkPct: 86.4 },
    { rank: 3, teamId: 'hitmen-aaa', teamName: 'Hitmen AAA', teamLogo: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=200&auto=format&fit=crop', division: 'U18 AAA', gp: 34, w: 19, l: 11, otl: 4, pts: 42, gf: 112, ga: 104, diff: 8, strk: 'L1', l10: '5-4-1', homeRecord: '10-6-1', awayRecord: '9-5-3', ppPct: 19.4, pkPct: 83.1 },
    { rank: 4, teamId: 'royals-aaa', teamName: 'Royals AAA', teamLogo: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=200&auto=format&fit=crop', division: 'U18 AAA', gp: 34, w: 14, l: 16, otl: 4, pts: 32, gf: 98, ga: 120, diff: -22, strk: 'L3', l10: '3-6-1', homeRecord: '8-8-1', awayRecord: '6-8-3', ppPct: 16.2, pkPct: 79.5 },
  ],
  'U13 AAA': [
    { rank: 1, teamId: 'u13-peewee', teamName: 'Blazers AAA', teamLogo: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=200&auto=format&fit=crop', division: 'U13 AAA', gp: 28, w: 20, l: 6, otl: 2, pts: 42, gf: 118, ga: 72, diff: 46, strk: 'W4', l10: '7-2-1', homeRecord: '11-2-1', awayRecord: '9-4-1', ppPct: 23.1, pkPct: 89.0 },
    { rank: 2, teamId: 'crush-aaa', teamName: 'Crush AAA', teamLogo: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?q=80&w=200&auto=format&fit=crop', division: 'U13 AAA', gp: 28, w: 18, l: 8, otl: 2, pts: 38, gf: 105, ga: 80, diff: 25, strk: 'W2', l10: '6-3-1', homeRecord: '10-3-1', awayRecord: '8-5-1', ppPct: 19.8, pkPct: 85.0 },
    { rank: 3, teamId: 'reign-aaa', teamName: 'Reign AAA', teamLogo: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=200&auto=format&fit=crop', division: 'U13 AAA', gp: 28, w: 14, l: 11, otl: 3, pts: 31, gf: 92, ga: 94, diff: -2, strk: 'L2', l10: '4-5-1', homeRecord: '8-5-1', awayRecord: '6-6-2', ppPct: 17.5, pkPct: 81.3 },
  ],
  'U18 Female': [
    { rank: 1, teamId: 'u18-female', teamName: 'Sirens AAA', teamLogo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop', division: 'U18 Female', gp: 30, w: 23, l: 5, otl: 2, pts: 48, gf: 120, ga: 64, diff: 56, strk: 'W5', l10: '8-1-1', homeRecord: '12-2-1', awayRecord: '11-3-1', ppPct: 25.4, pkPct: 92.0 },
    { rank: 2, teamId: 'pandas-aaa', teamName: 'Pandas AAA', teamLogo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop', division: 'U18 Female', gp: 30, w: 20, l: 8, otl: 2, pts: 42, gf: 108, ga: 75, diff: 33, strk: 'L1', l10: '6-3-1', homeRecord: '11-3-1', awayRecord: '9-5-1', ppPct: 22.0, pkPct: 87.5 },
  ],
};

export const ASSOCIATION_STATS = {
  goalsFor: 128,
  goalsAgainst: 85,
  powerPlayPct: 22.5,
  penaltyKillPct: 88.7,
  totalWins: 140,
  winPercentage: 74.2,
  activeRosterCount: 168,
  teamsCount: 8,
};
