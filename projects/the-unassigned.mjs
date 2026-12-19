const projectURL = '/projects/the-unassigned/';
const cover = 'https://drive.google.com/thumbnail?id=18oU8gO07zy-2ItAzWl-3987CJgH7HcA5&sz=w1600';
const trailer = '1lmh2u3yGQm_mDcFXEtyBMIPuGg9m_MYU';
const gameplay = '1EEfQnqabtQTTachpfg0uPE-vBaeNUO5C';
const drive = (id, mode) => `https://drive.google.com/file/d/${id}/${mode}`;
const plate = (id, caption) => ({
  class: 'medium',
  src: `https://drive.google.com/thumbnail?id=${id}&sz=w1600`,
  caption,
});

export const unassigned = {
  title: 'THE UNASSIGNED',
  domain: '✦ WORLDBUILDING / ENVIRONMENT ART / REAL-TIME CINEMATICS',
  color: '#b9d994',
  intro: `<p><strong>Chapter I · The Turtle’s Gambit</strong></p>
    <p>A playable underwater dark fairy tale about a city that gives every creature a purpose, and what happens to those who want to be something else.</p>
    <p><strong>Built in three weeks</strong> for a one-month GOBELINS AGATA worldbuilding brief in November 2026.</p>
    <p><a href="#unassigned-trailer">Watch trailer ↓</a> · <a href="${drive(gameplay, 'view')}" target="_blank" rel="noopener">Open full gameplay ↗</a></p>`,
  desc: `<h3>THE GREAT HARMONY</h3>
    <p>In Puddleopolis, a creature’s place in society depends on what it can do for the kingdom. Those without an assigned purpose are called the Unassigned. They have twenty-four hours to be assigned. I used that rule to ask what happens when a society measures every life by what it can provide.</p>
    <h3>THE PLAYER’S JOURNEY</h3>
    <p>The chapter opens on the outskirts, in a prison and a submerged forest. In the Kingdom Garden, a chessboard grows from a turtle’s shell. After checkmate, the turtle explains what happens to the creatures the city calls Unassigned. The player boards a singing Whale Bus through its mouth and looks out through portholes as the city comes into view. Markets, terraced streets and a bridge lead up to the Seahorse Palace.</p>
    <h3>DESIGNING A LIVING CITY</h3>
    <p>Everyday infrastructure makes the Great Harmony visible. A whale is public transport, an anglerfish is a traffic light, and a turtle carries a chessboard that doubles as a meeting place. I layered the city vertically so its streets and roofs reveal one another as the player moves. References to ancient Rome inform the palace’s circular theatre, while lotus leaves, seahorse forms and strands of hanging lights make the structure feel grown into the kingdom.</p>
    <h3>STAGING THE OCTOPUS QUEEN</h3>
    <p>The palace exterior gives the player a landmark above the terraces. Inside, the arena redirects attention to its centre. The Queen descends through a chandelier of tentacles, rises to face the player, then asks, “Who are you?” I built the encounter in Unreal Engine Sequencer, moving from the player’s upward view to a wide shot of the palace. Volumetric shafts, teal haze and warm arena lights let the same room feel ceremonial and threatening.</p>
    <h3>THREE WEEKS OF PRODUCTION</h3>
    <p>I developed the world rules, route and visual direction alongside the playable level. I blocked out the journey before refining the creature assets, terraced environments and palace interiors. In Unreal, I set up third-person exploration, triggered fish crossings and cinematic sequences, then refined lighting, camera timing, dialogue and subtitles. The final presentation includes a 53-second cinematic trailer and a longer gameplay recording.</p>
    <p><a class="doc-btn" href="${drive(trailer, 'view')}" target="_blank" rel="noopener">↗ OPEN TRAILER IN DRIVE</a></p>`,
  meta: {
    Program: 'GOBELINS Paris · AGATA',
    Date: 'November 2026',
    Duration: '3 weeks · 1-month brief',
    Format: 'Playable third-person worldbuilding project',
    Role: 'Worldbuilding · Art Direction · Level Design · Cinematics',
    Tools: 'Unreal Engine 5 · Sequencer · Blueprints · Blender',
  },
  media: [
    { class: 'hero', video: drive(trailer, 'preview'), caption: 'CINEMATIC TRAILER · 53 SECONDS', anchor: 'unassigned-trailer' },
    { class: 'medium', src: '/assets/unassigned/player.webp', caption: 'THE PLAYER ON THE SEABED' },
    { class: 'medium', src: '/assets/unassigned/whale-bus.webp', caption: 'THE WHALE BUS · TRANSIT TO PUDDLEOPOLIS' },
    { class: 'wide', src: '/assets/unassigned/puddleopolis.webp', caption: 'PUDDLEOPOLIS · STREETS AND TERRACES' },
    { class: 'wide', src: cover, caption: 'SEAHORSE PALACE · EXTERIOR AND LOTUS CANOPY' },
    { class: 'wide', src: '/assets/unassigned/octopus-queen.webp', caption: 'THE OCTOPUS QUEEN · THE ARENA ENCOUNTER' },
    plate('1CNoxkm-yIWAeHBha6YwuWSyBjYxiXJn2', 'TURTLE CHESS · CREATURE DEVELOPMENT'),
    plate('1sSXnEP4GTBG6ipuDNBf_l7CIruhR4XjK', 'WHALE BUS · EXTERIOR AND PASSENGER CABIN'),
    plate('181fGFCscWZE1T5iFgqFZAXqCXLkMIdr8', 'SEAHORSE PALACE · SKETCH, BLOCKOUT AND RENDERS'),
    plate('11kyoxRYuPtTtwpv3oB0vycO-7KgpxSaC', 'SEAHORSE PALACE · EXTERIOR AND INTERIOR'),
    plate('1-B2ob6950sSsSx-hKxE9U-A6Cxm7bqpk', 'VISUAL RESEARCH · CREATURES AS INFRASTRUCTURE'),
    plate('1HfmCpJ7QVrCMzR4Ob-YFY26uq-2IXtSS', 'VISUAL RESEARCH · UNDERWATER CITY'),
    plate('17mN5Nyx22kEcYETehc5EOXurg_1qXHFa', 'VISUAL RESEARCH · ORGANIC ARCHITECTURE AND THEATRE'),
    { class: 'hero', video: drive(gameplay, 'preview'), caption: 'FULL GAMEPLAY WALKTHROUGH' },
  ],
};

export const unassignedCard = `      <a class="game-coming-card reveal paris-project-card yema-project-card unassigned-card" href="${projectURL}" aria-label="View The Unassigned worldbuilding and game design document" style="display:block">
        <div class="game-drive-crop">
          <img class="yema-cover" src="${cover}" alt="" loading="lazy" style="object-position:50% 52%">
        </div>
        <div class="paris-video-shade"></div>
        <div class="paris-project-label">
          <span>WORLDBUILDING · GAME DESIGN DOCUMENT · 2026</span>
          <h3>THE UNASSIGNED</h3>
          <p>A playable dark fairy tale set in an underwater kingdom where every creature must have a purpose.</p>
          <span class="paris-open-label">VIEW GDD ↗</span>
        </div>
      </a>

`;
