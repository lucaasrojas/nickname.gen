export interface Platform {
  id: string
  label: string
  icon: string
  maxLen: number
  allowDots: boolean
  profileUrl: (n: string) => string
  checkable: boolean   // can we server-side check?
}

export const PLATFORMS: Platform[] = [
  {
    id: 'any',
    label: 'Any',
    icon: '✦',
    maxLen: 32,
    allowDots: true,
    profileUrl: () => '',
    checkable: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    icon: '📸',
    maxLen: 30,
    allowDots: false,
    profileUrl: n => `https://instagram.com/${n}`,
    checkable: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    icon: '🎵',
    maxLen: 24,
    allowDots: false,
    profileUrl: n => `https://tiktok.com/@${n}`,
    checkable: true,
  },
  {
    id: 'twitter',
    label: 'Twitter/X',
    icon: '✖',
    maxLen: 15,
    allowDots: false,
    profileUrl: n => `https://x.com/${n}`,
    checkable: true,
  },
  {
    id: 'twitch',
    label: 'Twitch',
    icon: '💜',
    maxLen: 25,
    allowDots: false,
    profileUrl: n => `https://twitch.tv/${n}`,
    checkable: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    icon: '🐙',
    maxLen: 39,
    allowDots: false,
    profileUrl: n => `https://github.com/${n}`,
    checkable: true,
  },
  {
    id: 'reddit',
    label: 'Reddit',
    icon: '🤖',
    maxLen: 20,
    allowDots: false,
    profileUrl: n => `https://reddit.com/u/${n}`,
    checkable: true,
  },
  {
    id: 'steam',
    label: 'Steam',
    icon: '🎲',
    maxLen: 32,
    allowDots: false,
    profileUrl: n => `https://steamcommunity.com/id/${n}`,
    checkable: true,
  },
  {
    id: 'discord',
    label: 'Discord',
    icon: '🎮',
    maxLen: 32,
    allowDots: false,
    profileUrl: n => `https://discord.com/users/${n}`,
    checkable: false,  // no public endpoint
  },
]

export const PLATFORM_MAP = Object.fromEntries(PLATFORMS.map(p => [p.id, p]))
