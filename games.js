/* The games in the library. To add one: an entry here, a cover in img/covers/<id>.webp and screenshots in img/shots/<id>--<name>.webp
   A game that cannot be played yet has `soon: true`; its shots are artwork in 16:9. Remove it when the game is out.
   `test: true` next to it: a test version can be played; `screens` are real pictures from it, 16:9.
   Shelves: `desktop: true` = "Desktop games (+ mobile)"; `works: true`, or `soon` without `desktop`, = "In the works"; all others = "Mobile games". */
const GAMES = [
  {
    id: 'col-strat', name: 'Col Strat', font: "'Chakra Petch', sans-serif", accent: '#55d6ff',
    genre: 'Lane strategy', tagline: 'Seven lanes. Two bases. Pick your column.',
    about: ['A compact war of columns: units only walk straight ahead in their lane and fire at what comes into range, also in the lanes next to them.',
      'Spend credits on infantry, tanks, helicopters, rocket troopers, artillery and bombers. Use the left lanes to defend and the right lanes to attack.',
      'Every unit beats some and loses to others: arrows over the enemies and a card for each unit show what to send. Whoever falls in your half of the field pays you credits.'],
    how: ['Tap a unit type, then the lower half of a lane.', 'Press and hold a unit for its card: what it beats and what beats it.', 'Send Infantry to a box for extra credits: one in the far corner, one in the middle from time to time.', 'Play quick matches, the battle of the day or the campaign of ten battles against different commanders.', 'Puddles, wire and dragon teeth shape every course; roll a new field before your first purchase.', 'Fight as plasma-katana samurai at night or as a Sengoku army in the evening sun (Settings, Video).'],
    facts: { Players: 'One against the computer, or two online through the Play hub', Pace: 'Real time', Extras: 'Sound, leaderboard and replays' },
    shots: [['early', 'A new course'], ['future', 'Both armies on the move'], ['samurai', 'The same battle in Sengoku Japan']],
    styles: [['future', 'Future samurai'], ['samurai', 'Samurai'], ['sprites', 'Sprites'], ['classic', 'Retro']]
  },
  {
    id: 'castle-storm', name: 'Castle Storm', font: "'Cinzel', serif", accent: '#ff8a5a',
    genre: 'Castle defence', tagline: 'Keep the gate shut and the king alive.',
    about: ['Your castle stands in the middle of the map with the king in its courtyard. Red swarms come without a break, mostly at the gate, the rest from the flanks and the back.',
      'Place buildings inside the walls and towers on them. When the storm breaks, a siege tower or a battering ram is on its way. There is no victory, only how long you last.',
      'Between the storms come raids with a plan of their own: powder carriers for the gate, archers on one flank, climbers over the wall, brutes. Every beaten boss gives you one of three rewards to choose. Marks show which enemies are dangerous.'],
    how: ['Tap an empty slot to build, tap a building or tower to upgrade or sell it.', 'Barracks and archery train free defenders; the farm brings gold.', 'When the gate is in trouble, a sign with the price appears: one tap starts a repair. The masons need a while, and each repair makes the next one dearer.', 'Arrows at the edge and a line below the field warn of the next raid.'],
    facts: { Players: 'One, or two together online through the Play hub', Pace: 'Real time', Extras: 'Sound, leaderboard and replays' },
    shots: [['early', 'A fresh castle'], ['painted', 'The swarm at the gate'], ['samurai', 'The same battle, Samurai'], ['future', 'The same battle, Future samurai']],
    styles: [['future', 'Future samurai'], ['samurai', 'Samurai'], ['painted', 'English castle'], ['models-medieval', '3D medieval'], ['models-samurai', '3D samurai'], ['classic-medieval', 'Retro'], ['classic-samurai', 'Retro samurai']]
  },
  {
    id: 'conquering-settlers', name: 'Conquering Settlers', font: "'Alegreya SC', serif", accent: '#9fd36a',
    genre: 'Real-time strategy', tagline: 'Build a village, then take theirs.',
    about: ['Every map is random. Your town center sits in one corner, the enemy village in the other, with woods, ore and water between.',
      'Set up timber camps, hunters and miners, keep your carriers busy, train squads, hold off the attack waves and then destroy the enemy town center. What piles up can be traded for what is missing, at the same price for both sides.'],
    how: ['Drag to scroll, pinch or use + and - to zoom; tap the minimap to jump.', 'Pick a building, place the ghost and press Build.', 'Tap a squad, then the map, to send it. Squads that stand still help a building under attack near them; tell them to Hold and they stay where they are.', 'Camps and mines with nothing left to do show a sign, and a button on the map leads to them. With squads selected you see how strong the enemy is.', 'The clock shows how big the next wave is. A red arrow leads to a building under attack.', 'Play the quiet parts at 2x or 4x.'],
    facts: { Players: 'One against the computer, or two to eight in teams online through the Play hub', Pace: 'Real time', Extras: 'Sound, leaderboard and replays' },
    shots: [['early', 'The first town center'], ['painted', 'Village and front line'], ['samurai', 'The same village, Samurai'], ['future', 'The same village, Future samurai']],
    styles: [['future', 'Future samurai'], ['samurai', 'Samurai'], ['painted', 'Medieval landscape'], ['classic', 'Retro']]
  },
  {
    id: 'card-skirmish', name: 'Card Skirmish', font: "'Shippori Mincho B1', serif", accent: '#ff6a6a',
    genre: 'Card duel', tagline: 'Samurai Empire against the Celestial Dragon.',
    about: ['A card duel in a futuristic samurai world with two ready-made 40-card decks. Lands give supply, units attack and block, and damage stays on them.',
      'Three strengths of computer opponent, and the hard one plans its turns ahead without looking at your cards. Bring it from 20 life to 0, or let it run out of cards. Short hints lead you through the first match.',
      'Four themes with the same rules and cards: Future samurai (plasma katana and neon on a rainy night), Samurai (a Sengoku battlefield in the late afternoon sun, samurai against a Ming-style dynasty with war wagons, rocket carts and a war elephant), Oil painting and Retro. In the two samurai themes the units stand on the battlefield as figures.'],
    how: ['Start with 3 or 4 lands: you may change your first hand once.', 'Play at most one land each turn, then deploy units and play actions.', 'Drag a unit upwards to attack, drag your own onto an attacker to block.', 'Press and hold a card to read it.', 'With six lands on the table, trade a spare land for a new card.', 'Each side has a second deck (Settings, Game).'],
    facts: { Players: 'One against the computer, or two online through the Play hub', Pace: 'Turn based', Extras: 'Sound, leaderboard and replays' },
    shots: [['early', 'The first turn'], ['samurai', 'Samurai: the battle lines']],
    styles: [['future', 'Future samurai'], ['samurai', 'Samurai'], ['painted', 'Oil painting'], ['classic', 'Retro']]
  },
  {
    id: 'cultivation-secrets', name: 'Cultivation Secrets', works: true, font: "'DM Serif Display', serif", accent: '#ff9ec4',
    genre: 'Cozy garden', tagline: 'An old villa, a wild garden and a secret notebook.',
    about: ['You inherit a villa from an unknown uncle. Clear the overgrown garden and place flowers, bushes and trees. His wife was a legend of garden-design contests, and you are still invited.',
      'You choose how time runs: a garden for weeks in real time, where you drop in a few times a day, or a whole month in ten minutes. Snails, drought, storms and a mysterious night visitor are announced ahead, and nothing is ever lost.',
      'Four themes with the same rules: Cottage garden (the afternoon sun), Samurai (moss, raked gravel, a koi pond and a samurai manor in feudal Japan), Future samurai (the same garden at twilight in the plasma-katana age) and Retro.'],
    how: ['One tap does the obvious thing: weed, water, harvest or clear.', 'Pick a plant below the garden, then tap free soil. Drag a plant to move it, or onto another to swap them.', 'Each week brings a theme and a contest with three judges. Follow the theme: without it there is no first place.', 'From week two a judge wishes for one kind of plant: grow it, or there is no first place.', 'On market days prize feed and an offer of the day bring more points.'],
    facts: { Players: 'One', Pace: 'Relaxed: a month of real time, or ten minutes', Extras: 'Sound, leaderboard and replays' },
    shots: [['early', 'The first morning'], ['painted', 'A garden in bloom'], ['samurai', 'The same garden, Samurai'], ['future', 'The same garden, Future samurai']],
    styles: [['future', 'Future samurai'], ['samurai', 'Samurai'], ['painted', 'Cottage garden'], ['classic', 'Retro']]
  },
  {
    id: 'siege-of-hollowmere', name: 'Siege of Hollowmere', works: true, font: "'Grenze Gotisch', serif", accent: '#f0b94d',
    genre: 'Card battle', tagline: 'Hold your keep against an army of the dead.',
    about: ['The dead of the Gravewood march on your keep. You answer with farms, smithies, chapels and watchtowers, then send knights and longbowmen across the moat.',
      'A short turn-based battle against the computer. Win by bringing the barrow down before your walls fall. Three levels, a new first hand each time, and a record for each level on your device.',
      'Three themes with the same rules, picked on the title screen: Medieval, Samurai (a moonlit Japanese castle against oni and vengeful spirits) and Future samurai (a neon citadel in the rain against the war machines of a dead city, with plasma blades and a railgun).'],
    how: ['Tap a card, then a glowing place: buildings beside your keep, soldiers in front.', 'Soldiers wait one turn. Then tap one and tap its target.', 'Foes with a shield must be struck first, and foes must strike your shields first.', 'From turn three on you draw two cards a turn. Spare gold buys another one.', 'Every siege has its own enemy trait. Breaking a small enemy building also hurts the enemy base.', 'Arrow Storm, Blessing and the Trebuchet (Laser Rain, Overcharge and the Railgun in Future samurai) turn a fight around.'],
    facts: { Players: 'One, against the computer', Pace: 'Turn based', Extras: 'Three levels, records, the siege waits for you when you close the page' },
    shots: [['title', 'Title screen'], ['title-samurai', 'Title screen, Samurai'], ['title-future', 'Title screen, Future samurai'], ['early', 'The first turn'], ['medieval', 'A full battlefield'], ['samurai', 'The same battle, Samurai'], ['future', 'The same battle, Future samurai'], ['action', 'The railgun strikes']],
    styles: [['future', 'Future samurai'], ['samurai', 'Samurai'], ['medieval', 'Medieval']]
  },
  {
    id: 'consuming-shadows', name: 'Consuming Shadows', soon: true, test: true, desktop: true, wide: true, font: '\'Yuji Boku\', serif', accent: '#b58cff',
    genre: 'Hack and slay', tagline: 'They take the colour. Cut it back.',
    about: ['The Unlit have come down on the provinces: creatures of living void without faces, and wherever they walk, the colour and the light drain out of the land. You carry one of the last lanterns.', 'Go out from the last lit village into country that is laid out new every time, rice terraces, bamboo groves, burnt temple grounds. Cut through the packs, gather gold and gear, and relight the great stone lanterns to give the land back its colour.', 'Two ways to fight. The samurai stands in the middle of the swarm with the katana. The archer keeps it at the edge with the long bow, the yumi. Some places never change: the shrines and castles where your quests end, and where something much bigger waits.'],
    how: ['Walk with WASD or click where you want to go.', 'Samurai: chain your cuts, parry at the right moment, dash through a line of enemies.', 'Archer: draw for a piercing shot, step back, bring down a rain of arrows.', 'Compare what drops. A named blade or bow changes the way a skill works.', 'Relight the lantern at the end of the path: it is your way back.'],
    facts: { Players: 'One, or two to four together online through the Play hub', Pace: 'Real time', Controls: 'Keyboard and mouse, gamepad or touch (turn the phone sideways)', Status: 'Early test version' },
    screens: [['play-samurai', 'In the game: the samurai'], ['play-archer', 'In the game: the archer'], ['play-void', 'A Void province and its lord'], ['play-snow', 'The snow pass']],
    shots: [['swarm', 'Concept painting: the samurai in the swarm'], ['archer', 'Concept painting: the archer in the bamboo grove'], ['eclipse', 'Concept painting: something bigger at the shrine']],
    styles: [['future', 'Future samurai'], ['retro', 'Retro']]
  },
  {
    id: 'cool-smash', name: 'Cool Smash', soon: true, test: true, desktop: true, wide: true, font: "'Yuji Boku', serif", accent: '#ffc04d',
    genre: 'Samurai volley', tagline: 'One net, one ball, three arts of war.',
    about: ['Two samurai face each other across a net and keep a ball the size of a torso in the air. If it falls on your side, the point is lost.',
      'Three arts, one duel. In Classic only your body plays the ball. In Katana one well-timed cut turns a save into a strike. In Archer nobody touches the ball: three arrows must carry it back over the net, and every arrow that sticks makes it heavier.',
      'The ball heats up with every pass and flies faster and faster, so a rally is over in seconds and the next one is always worth it. Win a round in two of the three arts to take the match.',
      'Four fighters: Renji the duelist, Iwao the wall, Shiori the wind and Kaede the hawk. Each exists twice, in the age of plasma katanas and in the time of the warring provinces.'],
    how: ['Run, jump and one action button: that is all.', 'Stand under the ball to send it up, behind it to send it across. Three touches, then it has to be over.', 'Katana: hold towards the net for a drive, hold down in the air for the finishing cut. The sweet spot lies a hand\'s width behind the tip. And do not miss.', 'Archer: hold to draw, let go to shoot. Your place decides where the ball goes. Save the third arrow.', 'Play a friend at the same screen, with gamepads or on one keyboard, or the computer in three strengths.'],
    facts: { Players: 'One, two at one screen, or two online through the Play hub', Pace: 'Real time, a match takes about six minutes', Controls: 'Keyboard, gamepad or touch (turn the phone sideways)' },
    screens: [['play-katana', 'Katana against the computer'], ['play-archer', 'Archer'], ['play-classic', 'Classic']],
    shots: [['art-future', 'Artwork: a falling cut above the citadel'], ['art-samurai', 'Artwork: Classic in the castle courtyard'], ['fighters', 'Renji, Iwao, Shiori and Kaede']],
    styles: [['future', 'Future samurai']]
  },
  {
    id: 'clashing-shadows', name: 'Clashing Shadows', soon: true, test: true, desktop: true, wide: true, font: "'Shippori Mincho B1', serif", accent: '#5ff3ff',
    genre: 'Real-time strategy', tagline: 'One valley. Two armies. Five villages between them.',
    about: ['A big real-time strategy game for the desktop: raise a castle town, feed it with rice and lead your squads across a wide valley against a rival commander. Lead the Samurai or the Celestial Dragon Dynasty; the ninjas of the Shadow Shogunate come later.',
      'Your storehouses run dry, so sooner or later you must leave your walls. Five villages lie between the two castles. Whoever holds them has the income, and whoever holds most of them long enough wins without storming the keep.',
      'Every squad has its prey and its hunter: long spears stop riders, riders ride down gunners, guns break armour. The rival general scouts, expands, attacks and retreats by the same rules as you.',
      'Four looks with the same rules: Future Samurai and Comic with painted pictures of blue twilight and bright ink, Medieval with matchlocks, war wagons and castle walls in autumn light, and Retro in the first drawn style. A running match is kept through a reload.'],
    how: ['Send builders to raise granaries, dojos and war yards wherever you dare.', 'Train squads that answer what your scouts have seen.', 'Take villages early and guard the way your porters walk.', 'Win by bringing down the enemy\'s keep, by holding most of the villages, or by making the rival general give up.'],
    facts: { Players: 'One against the computer, or two to eight in teams online through the Play hub', Pace: 'Real time, about a quarter of an hour', Controls: 'Keyboard and mouse, no touch yet' },
    screens: [['play-medieval', 'A fight in the medieval theme'], ['play-future', 'The same fight in the future theme'], ['play-village', 'Taking a village']],
    shots: [['art-future', 'Battle for the village (concept picture)'], ['art-samurai', 'The same battle, Samurai (concept picture)']],
    styles: [['future', 'Future Samurai'], ['comic', 'Comic'], ['retro', 'Retro'], ['medieval', 'Medieval']]
  },
  {
    id: 'continuous-steel', name: 'Continuous Steel', soon: true, test: true, desktop: true, wide: true, font: "'Kaisei Tokumin', serif", accent: '#4fe3c1',
    genre: 'Factory building', tagline: 'You never command a soldier. You decide what they hold in their hands.',
    about: ['You are the master of the forge in a hidden mountain valley. Beyond three passes stands the Iron Dominion, and every three minutes your hover wagons carry steel, arrows and light up to the samurai who hold the line.',
      'Start with iron sand, bamboo and a water wheel. Lay belts, fire the tatara furnaces, wind coils and fold blades, until the first Tetsu-O tank rolls out of the great hall.',
      'The front is always in sight. It uses up what you send and asks for something else tomorrow. After a hard night a letter comes down from the pass and tells you exactly what your last convoy changed.'],
    how: ['Follow the front at the top of the screen: each pass shows how many minutes its stores will last.', 'Drag to lay a belt; it finds its corners by itself.', 'Listen to the scouts: they tell you five minutes ahead what is coming.', 'Bring home salvage from the battlefield. The heart of every tank is made from it.', 'Win back the castles one by one, until two of the three enemy fortresses have fallen.'],
    facts: { Players: 'One, or two to four together online through the Play hub', Pace: 'Real time, with pause', Controls: 'Keyboard and mouse, no touch yet' },
    screens: [['play-close', 'Two factories at minute 60'], ['play-far', 'The whole valley'], ['play-letter', 'A letter from the front']],
    shots: [['valley', 'Concept painting: the valley at dusk'], ['forges', 'Concept painting: forges, belts and a wet stone floor'], ['hall', 'Concept painting: a tank leaves the great hall'], ['pass', 'Concept painting: the convoys of Crane Pass']],
    styles: [['future', 'Future samurai']]
  }
];
for (const g of GAMES) if (!g.soon || g.test) g.url = 'https://stewie-steward.github.io/' + g.id + '/';
