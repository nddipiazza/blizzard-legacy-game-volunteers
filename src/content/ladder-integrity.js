// Ladder integrity report content. Update `lastReviewed` and the entries below as new
// reports come in. Every entry must link a public source; mark anything Blizzard has not
// confirmed as "Player reported".

export const lastReviewed = 'December 11, 2026';

export const summary = [
  'Since early October 2026, high-ranked StarCraft II players and streamers have reported a sharp rise in cheating on the 1v1 ladder. The reports go beyond ordinary map hacks. Players describe live ladder games being hijacked through the replay system, opponents being forcibly dropped from ranked matches, and streamers being targeted through their broadcasts.',
  'On November 5, 2026, Blizzard acknowledged "different hacks" in a forum post, said it is investigating each reported case and working on fixes, and asked players to keep reporting through the in-game system. As of this review, no patch addressing these exploits has been announced.',
];

export const exploits = [
  {
    id: 'replay-hijack',
    name: 'Replay hijack (perspective swap)',
    status: 'Player reported',
    since: 'November 2026',
    severity: 'Critical',
    description:
      'During a live ranked match, the victim’s client is switched into the replay interface. The victim finds themselves controlling or viewing the opponent’s side of the map, and the match result is recorded as a loss or a draw, even after the victim had won. In effect, the replay feature is used to take over and destroy the game.',
    impact: 'Wins are erased or converted to losses, MMR is manipulated, and the match cannot be finished normally.',
    sources: [
      { label: 'SC2 Forums: “Stupid cheaters” (Nov 1, 2026 report)', url: 'https://us.forums.blizzard.com/en/sc2/t/stupid-cheaters/33052' },
    ],
  },
  {
    id: 'drop-hack',
    name: 'Drop hacking',
    status: 'Player reported',
    since: 'Late October 2026',
    severity: 'Critical',
    description:
      'Victims are forcibly disconnected from ranked ladder games, usually while ahead. Reports say it happens only in ranked play and that offenders return on fresh accounts after bans. Streamers have posted clips of it happening live.',
    impact: 'Losses are recorded for the victim, and top-level players and streamers report that they can no longer play ranked.',
    sources: [
      { label: 'SC2 Forums: “Drop hacking is out of control!” (from Oct 28, 2026)', url: 'https://us.forums.blizzard.com/en/sc2/t/drop-hacking-is-out-of-control/33049' },
      { label: 'Streamer clip reported to Blizzard (X)', url: 'https://x.com/itspch_/status/2081633586156032445' },
    ],
  },
  {
    id: 'stream-sniping',
    name: 'Stream sniping and streamer targeting',
    status: 'Player reported',
    since: 'October 2026',
    severity: 'High',
    description:
      'Cheaters queue into known streamers, watch the broadcast for information, and combine it with drop or replay exploits. Streamers are the most visible victims, which also hurts the game’s public image.',
    impact: 'The players who keep the game visible are pushed off the ladder.',
    sources: [
      { label: 'SC2 Forums: “Stupid cheaters” (Oct 29, 2026)', url: 'https://us.forums.blizzard.com/en/sc2/t/stupid-cheaters/33052' },
    ],
  },
  {
    id: 'map-hack',
    name: 'Map hacks at Grandmaster level',
    status: 'Player reported',
    since: 'Ongoing, reports increased in fall 2026',
    severity: 'High',
    description:
      'Replays watched from the cheater’s perspective show full map vision. Players report that the anti-cheat is letting map hacks through, and that offenders are concentrated at the top of the ladder.',
    impact: 'Grandmaster and Master leagues, where integrity matters most, are hit hardest.',
    sources: [
      { label: 'LowkoTV: “Hackers are destroying the StarCraft 2 ladder” (Oct 6, 2026)', url: 'https://www.youtube.com/watch?v=odr4zx9dvLM' },
      { label: 'SC2 Forums: “Stupid cheaters” (Oct 30, 2026)', url: 'https://us.forums.blizzard.com/en/sc2/t/stupid-cheaters/33052' },
    ],
  },
];

export const history = [
  {
    date: 'April 2025',
    title: 'Video injection in Arcade lobbies',
    text: 'Attackers injected graphic and seizure-inducing videos into custom game matches.',
    url: 'https://www.404media.co/hackers-are-injecting-mass-shooting-videos-into-random-starcraft-2-matches/',
  },
  {
    date: '2023',
    title: '“Tie hack”',
    text: 'Losses were recorded as ties so cheaters kept their MMR. Players report it was largely fixed in patch 5.0.12.',
    url: 'https://tl.net/forum/starcraft-2/615832-new-exploit-hack-discovered',
  },
];

export const playerSteps = [
  {
    title: 'Report in game first',
    text: 'Blizzard says the in-game report is the preferred channel and that its support team reviews those reports.',
  },
  {
    title: 'Keep the replay',
    text: 'Save the replay file from your StarCraft II Replays folder before it is overwritten, and note the time the exploit happened.',
  },
  {
    title: 'Send evidence',
    text: 'Players are emailing replay files and clips to hacks@blizzard.com and posting them in the official forum thread.',
  },
  {
    title: 'Streamers: add a delay',
    text: 'A stream delay of a few minutes removes the live information that snipers rely on.',
  },
];

// Engineering proposals volunteers can pick up. These are hypotheses until Blizzard
// confirms the root cause; they are written so a reviewer at Blizzard can evaluate them.
export const proposals = [
  {
    title: 'Lock the replay system out of live ladder sessions',
    text: 'A client in an active ranked match should not be able to enter, or be forced into, replay or “take command” mode. The server should reject any state transition from live play into replay playback until the match result is final.',
  },
  {
    title: 'Server-side result validation',
    text: 'Record the outcome from the server’s own view of the game, not from what a client reports after a disconnect or perspective change. Flag any match where the result conflicts with the final game state for review.',
  },
  {
    title: 'Disconnect forensics for ranked games',
    text: 'Log the cause of every ranked disconnect, including network error, client crash, or forced exit, and tie it to the opponent. A player whose opponents drop far more often than normal should be queued for review automatically.',
  },
  {
    title: 'Protect streamers and new accounts',
    text: 'Offer optional queue protection for verified streamers, and limit how quickly new or recently banned accounts can reach high MMR.',
  },
];

export const featuredVideo = {
  id: 'odr4zx9dvLM',
  title: 'Hackers are destroying the StarCraft 2 ladder (LowkoTV, Oct 6, 2026)',
};
