/**
 * Family stats snapshot from Idle Mafia.
 * Update these numbers from the in-game Family overview and bump `asOf`.
 * Everything derived from them (open seats, XP progress, the Journey highlights)
 * is calculated, so only the raw values need editing.
 */
import { formatDate, formatNumber, percentOf, seatsLeft } from '@/lib/format';

export type PerkTier = 'economy' | 'core' | 'elite';

export interface Perk {
  name: string;
  effect: string;
  tier: PerkTier;
}

export const stats = {
  /** Date of this snapshot (ISO), shown as "Stats as of …". */
  asOf: '2026-12-08',
  founded: '2026-09-29',
  level: 116,
  members: { current: 50, max: 53 },
  respect: 3498,
  perkLevels: { current: 292, max: 400 },
  xp: { current: 4_188_668, next: 8_373_036 },
  territories: 8,
  /** Family war record. */
  wars: { won: 12, lost: 0 },
  rankings: [
    { label: 'Respect', rank: 43 },
    { label: 'Territories', rank: 24 },
    { label: 'Family level', rank: 53 },
  ],
};

export const perkTiers: Record<PerkTier, { label: string; color: string }> = {
  economy: { label: 'Economy', color: '#a69c87' },
  core: { label: 'Core', color: '#e6cd8c' },
  elite: { label: 'Elite', color: '#d9c08a' },
};

export const perks: Perk[] = [
  { name: 'Job Cut', effect: '+20% job cash', tier: 'economy' },
  { name: 'Landlord', effect: '+21% property income', tier: 'economy' },
  { name: 'Smugglers', effect: '+20% operation payout', tier: 'economy' },
  { name: 'Enforcers', effect: '+21% attack power', tier: 'core' },
  { name: 'Guardians', effect: '+20% defense power', tier: 'core' },
  { name: 'Hustlers', effect: '+16% job experience', tier: 'core' },
  { name: 'Medics', effect: '+17% health regen', tier: 'core' },
  { name: 'Runners', effect: '+8.5% stamina regen', tier: 'core' },
  { name: 'Bagmen', effect: '+17% cash stolen', tier: 'core' },
  { name: 'Insurance', effect: '+17% less cash lost', tier: 'core' },
  { name: 'Veterans', effect: '+17% fight experience', tier: 'core' },
  { name: 'Demolition', effect: '+17% siege damage', tier: 'core' },
  { name: 'Boss Hunters', effect: '+17% boss damage', tier: 'core' },
  { name: 'Hitters', effect: '+20% attack power', tier: 'elite' },
  { name: 'Bodyguards', effect: '+20% defense power', tier: 'elite' },
  { name: 'Fences', effect: '+15% job drop chance', tier: 'elite' },
];

// ---- Derived values -------------------------------------------------------

export const openSeats = seatsLeft(stats.members.current, stats.members.max);
export const xpPercent = percentOf(stats.xp.current, stats.xp.next);
export const asOfLabel = formatDate(stats.asOf, { month: 'long', day: 'numeric', year: 'numeric' });
export const foundedLabel = formatDate(stats.founded, { month: 'long', day: 'numeric', year: 'numeric' });
export const foundedShort = formatDate(stats.founded, { month: 'short', year: 'numeric' });
export { formatNumber };

/** "Lv. 116 · 50/53 members · 3,498 respect · #43 in respect · …", used for link previews. */
export const statsSummary = [
  `Lv. ${stats.level}`,
  `${stats.members.current}/${stats.members.max} members`,
  `${formatNumber(stats.respect)} respect`,
  ...stats.rankings.map((r) => `#${r.rank} in ${r.label.toLowerCase()}`),
  `${stats.territories} territories held`,
].join(' · ');
