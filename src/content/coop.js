// Community-designed co-op commander concepts. These are original fan proposals, not
// Blizzard content. New concepts are welcome as pull requests to this file.

export const commanders = [
  {
    slug: 'varo-tesh',
    name: 'Varo Tesh',
    title: 'Salvage Baron',
    faction: 'Terran',
    accent: 'amber',
    pitch: 'A scrapyard warlord who turns every battle into income.',
    mechanic: {
      name: 'Scrapline',
      text: 'Destroyed units, friendly or enemy, leave salvage on the field. Salvage drones collect it and feed a second resource used to rebuild wrecked vehicles at a discount or call in mercenary crews.',
    },
    units: ['Salvage drones', 'Patchwork tanks that gain armor plates as they collect scrap', 'Magnet-walker siege platforms'],
    topBar: ['Orbital Salvage Net: pulls every wreck on screen to your base', 'Overclock: vehicles fire twice as fast and take damage over time'],
    playstyle: 'Aggressive and snowballing. The more fighting on the map, the stronger the army gets.',
  },
  {
    slug: 'hierarch-navaal',
    name: 'Hierarch Navaal',
    title: 'Keeper of Echoes',
    faction: 'Protoss',
    accent: 'sky',
    pitch: 'A Templar archivist who fights alongside the memories of the fallen.',
    mechanic: {
      name: 'Echoes',
      text: 'Units that die leave a psionic echo for 20 seconds that keeps fighting at half strength. Navaal can spend energy to anchor an echo permanently, up to a cap that grows with mastery.',
    },
    units: ['Echo-bound zealots', 'Resonance stalkers that blink to any echo', 'The Archive, a slow flying vessel that stores and releases echoes'],
    topBar: ['Requiem: revive every echo on the map at full strength for 15 seconds', 'Stillness: freezes time inside a large radius, except for echoes'],
    playstyle: 'Attrition-friendly. Trades that would hurt other commanders become a source of power.',
  },
  {
    slug: 'broodwarden-ixra',
    name: 'Broodwarden Ixra',
    title: 'Root of the Deep Hive',
    faction: 'Zerg',
    accent: 'violet',
    pitch: 'A burrowing brood-mother who turns the map itself into a weapon.',
    mechanic: {
      name: 'Deep Creep',
      text: 'Creep slowly terraforms the ground beneath it. Terraformed ground lets units submerge, travel through a tunnel network, and burst out anywhere the network reaches.',
    },
    units: ['Tunnelers that dig new network branches', 'Ambush hydras that deal bonus damage when surfacing', 'Root-titans, immobile hero structures that can uproot and relocate'],
    topBar: ['Collapse: caves in the ground under enemy forces', 'Swarm Tide: every submerged unit surfaces at one point at once'],
    playstyle: 'Map control and ambush. Rewards planning routes before the attack wave arrives.',
  },
  {
    slug: 'captain-ilse-marr',
    name: 'Captain Ilse Marr',
    title: 'Flagship Commander',
    faction: 'Terran',
    accent: 'emerald',
    pitch: 'A naval officer who runs the entire war from one mobile flagship.',
    mechanic: {
      name: 'The Flagship',
      text: 'There is no base to build. A single massive flagship acts as the production structure, the supply depot, and the hero unit. It builds fighters in flight and can anchor to deploy ground forces.',
    },
    units: ['Interceptor wings launched from the flagship', 'Boarding marines dropped by pod', 'Escort frigates that share the flagship’s shields'],
    topBar: ['Broadside: the flagship fires along a long line', 'Emergency Jump: warps the flagship and every escort to any explored point'],
    playstyle: 'One high-value unit to protect and position. A very different co-op experience from base building.',
  },
];
