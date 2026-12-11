// Single place for links and contact details used across the site.
export const site = {
  name: 'FixSC2',
  longName: 'FixSC2 — StarCraft II Community Engineering',
  url: 'https://fixsc2.com',
  description:
    'A volunteer engineering effort to restore StarCraft II ladder integrity and bring new co-op content to the game.',
  repoUrl: 'https://github.com/nddipiazza/blizzard-legacy-game-volunteers',
  issuesUrl: 'https://github.com/nddipiazza/blizzard-legacy-game-volunteers/issues',
  starfall: {
    playUrl: 'https://www.rowbose.com/starfall-command',
    // Override with NEXT_PUBLIC_STARFALL_GITHUB_URL in Vercel if the repository moves.
    githubUrl:
      process.env.NEXT_PUBLIC_STARFALL_GITHUB_URL || 'https://github.com/nddipiazza/robos/tree/main/games/robos-rts',
  },
  blizzard: {
    forumHacksThread: 'https://us.forums.blizzard.com/en/sc2/t/quick-update-recent-hacks/33084',
    hacksEmail: 'hacks@blizzard.com',
  },
};
