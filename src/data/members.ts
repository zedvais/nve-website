/**
 * The family roster, grouped by Idle Mafia rank.
 *
 * `roblox` is the member's Roblox username. At build time the site fetches
 * their avatar headshot and profile link from Roblox (see src/lib/roblox.ts).
 * If the lookup fails, the card shows the NV mark instead.
 *
 * Optional: `bio` for a short line, `avatar` to override the Roblox headshot
 * with a local image (import it from src/assets/avatars/).
 */
import type { ImageMetadata } from 'astro';

export type MemberTier = 'leadership' | 'council' | 'ranks';

export interface Member {
  /** Name shown on the card. Defaults to the Roblox username. */
  name: string;
  /** Roblox username, used to fetch the avatar and profile link. */
  roblox?: string;
  /** In-game rank: Boss, Underboss, Advisor, Capo, Soldier or Associate. */
  role: string;
  tier: MemberTier;
  bio?: string;
  /** Extra title shown beside the rank, e.g. 'Founder'. */
  title?: string;
  avatar?: ImageMetadata;
  placeholder?: boolean;
}

export const tiers: Record<MemberTier, { label: string; description: string; variant: 'feature' | 'default' | 'compact' }> = {
  leadership: {
    label: 'Leadership',
    description: 'The Boss and Underbosses lead the family, set the direction and give the orders in war.',
    variant: 'feature',
  },
  council: {
    label: 'Advisors',
    description: 'Advisors are second in command, coordinating and overseeing the family. Capos are our recruiters and coordinators.',
    variant: 'default',
  },
  ranks: {
    label: 'Members',
    description: 'Soldiers and Associates, the heart of Navierre.',
    variant: 'compact',
  },
};

/** Shorthand: a member whose display name is their Roblox username. */
const player = (roblox: string, role: string, tier: MemberTier, extra: Partial<Member> = {}): Member => ({
  name: roblox,
  roblox,
  role,
  tier,
  ...extra,
});

export const members: Member[] = [
  // Within each group, members are shown by rank, then in the order listed here,
  // which follows the in-game member list (highest attack first).
  player('Saetsuna', 'Boss', 'leadership', { title: 'Founder' }),
  player('zedvais', 'Underboss', 'leadership'),
  player('Zellacutipie', 'Underboss', 'leadership'),
  player('fashfash1219', 'Advisor', 'council'),
  player('mavyants', 'Advisor', 'council'),
  player('R0zentinee', 'Capo', 'council'),
  player('misqoGT', 'Capo', 'council'),
  player('Tasty00904', 'Capo', 'council'),
  // Soldiers
  player('Jar_Ring', 'Soldier', 'ranks'),
  player('WeWazKings', 'Soldier', 'ranks'),
  player('pinty8', 'Soldier', 'ranks'),
  player('sophmadman', 'Soldier', 'ranks'),
  player('MooS4yt0', 'Soldier', 'ranks'),
  player('ed3p67ed', 'Soldier', 'ranks'),
  player('sitdogeeee', 'Soldier', 'ranks'),
  player('JoMaxwell8', 'Soldier', 'ranks'),
  player('3MZLY', 'Soldier', 'ranks'),
  player('chil_gamerhat', 'Soldier', 'ranks'),
  player('NRG_Drizz', 'Soldier', 'ranks'),
  player('nyxndmatch', 'Soldier', 'ranks'),
  player('lil_spookys26', 'Soldier', 'ranks'),
  player('LALERCK', 'Soldier', 'ranks'),
  player('Kaelthren', 'Soldier', 'ranks'),
  player('FebGirl0217', 'Soldier', 'ranks'),
  player('WillieJr0101', 'Soldier', 'ranks'),
  player('legatta', 'Soldier', 'ranks'),
  player('TheAngelsFallin', 'Soldier', 'ranks'),
  player('zelliscute9', 'Soldier', 'ranks'),
  player('Konakorner666', 'Soldier', 'ranks'),
  player('Kymisuu', 'Soldier', 'ranks'),
  player('Wood2Karam', 'Soldier', 'ranks'),
  player('XxCb_1963xX', 'Soldier', 'ranks'),
  player('AmeriChan0', 'Soldier', 'ranks'),
  // Associates
  player('OzzyDiplo', 'Associate', 'ranks'),
  player('TrusiMoti', 'Associate', 'ranks'),
  player('JoaquinW1337', 'Associate', 'ranks'),
  player('bluetony2431', 'Associate', 'ranks'),
  player('Baby_LisaBaby', 'Associate', 'ranks'),
  player('naraninani', 'Associate', 'ranks'),
  player('valuen1212345', 'Associate', 'ranks'),
  player('Emanwilqt', 'Associate', 'ranks'),
  player('Silvern112233', 'Associate', 'ranks'),
  player('Maxexking', 'Associate', 'ranks'),
  player('Arrow_mmm', 'Associate', 'ranks'),
  player('thebossman19624', 'Associate', 'ranks'),
  player('tigerqueen200', 'Associate', 'ranks'),
  player('quincypuppycute', 'Associate', 'ranks'),
  player('RanchBoiz', 'Associate', 'ranks'),
  player('CaponeStayTrap', 'Associate', 'ranks'),
  player('XxCrazyGamer2xxx', 'Associate', 'ranks'),
];

export const tierOrder: MemberTier[] = ['leadership', 'council', 'ranks'];
/** In-game ranks from highest to lowest. Unknown roles sort last. */
export const rankOrder = ['Boss', 'Underboss', 'Advisor', 'Capo', 'Soldier', 'Associate'] as const;
export const rankIndex = (role: string): number => {
  const i = (rankOrder as readonly string[]).indexOf(role);
  return i === -1 ? rankOrder.length : i;
};

/** Sorts by rank, keeping the original list order within a rank (Array.sort is stable). */
export const sortByRank = <T extends Pick<Member, 'role'>>(list: T[]): T[] =>
  [...list].sort((a, b) => rankIndex(a.role) - rankIndex(b.role));

/** Members of one group, sorted by rank (list order is kept within a rank). */
export const membersByTier = (tier: MemberTier) => sortByRank(members.filter((m) => m.tier === tier));
