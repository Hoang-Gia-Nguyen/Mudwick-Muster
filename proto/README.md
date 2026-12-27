# Mudwick Muster v2

Play at [mm.hgnlab.org](https://mm.hgnlab.org/). Run locally with `rtk npm run proto` on port 5180. The local server also exposes v1 and the art studies. The public Worker only serves v2.

## Town and combat

Tap a building or its plaque on the illustrated map. The pointer marks your current location and the gold outline marks the selection. Every plaque lists its main action. Hover or focus for details. On touchscreens, tap for the location panel. The palace opens Guild quests. Pick Preview ultimate on a formation card to see the character's cut-in without starting combat. During battle, the overhead number shows remaining actions. Tap a status under the field for its explanation. At 1×, replay shows the action for 530 ms before an attack or spell. Damage, hit reactions and status updates land 56% through the animation. Speed does not affect simulation results.

When nothing is in range, even a Hold unit spends its turn moving one free tile horizontally or vertically. It seeks a position for an available Ultimate, Skill or basic attack, accounting for cooldowns and minimum range. Root prevents movement. Scuffle is a fallback when pinned beside a foe. Pending formations in existing saves use the updated rules.

## Areas, stages and heroes

Five areas of seven stages, in a fixed order (`engine/areas.js`). A stage is two ordinary fights and a boss. HP, falls and charge count only inside the stage; the next one starts fresh. On the first visit an extra stop may wait before the boss: a scene, a chest, a rest, an iron door or a captive. The last stage of each area always has a rest. A stage gives up to three stars: won, nobody fell, everyone above half HP. Beating the last stage of an area opens the next difficulty there: Normal, Hard, Very hard, Mad. `state.stages` holds the best stars per difficulty.

Nobody leads. Any three owned heroes make the team (`engine/squad.js`); the data still keeps them as `J.main` plus `J.party`, in slot order only. A hero who falls sits out until the stage ends or somebody wakes them at a rest. A stage is lost when all three are down, and nothing owned is lost with it.

New heroes come by progress, never by chance or by repeating: the first win over an area boss on each difficulty offers three heroes of different trades and the player keeps one (`promise` and `chooseHero` in `engine/collection.js`). Guild stories and the captive in stage 1-2 give heroes too. There are no duplicates. A new hero starts close to the level of the team.

Relics stay on a shelf (`state.relics`) and up to five are carried. Lasting help from stories is listed in `engine/perks.js`. Screens: `area-ui.js` and `heroes-ui.js`, styles in `stages.css`. The main buttons and the dock sit at the bottom, within reach of a thumb on a phone.

`MIGHT` in `engine/areas.js` sets how strong the foes of each stage are. It was measured by simulated play: mixed parties at the suggested level win about 95% on Normal, 94% on Hard, 86% on Very hard and 69% on Mad.

Old saves keep heroes, levels, relics, stories and cleared places (`engine/save.js`, `tests/oldsaves-browser.mjs`). A dungeon left halfway is closed and its XP kept.

## Main story

The gold ★ banner is the main story, "The Last Edition": three chapters about a newspaper that prints bad news before it happens. It lives in `S.saga` and does not depend on the team. Each chapter has four steps: talk, prepare, expedition, decide. Tapping the banner goes straight to the next step, and the town map shows a star on the place to visit.

- Text: `content/story/saga.js`. Rules: `engine/saga.js`. Screens: `saga-ui.js`. Every line is `[English, Vietnamese]`.
- Chapters lead to stages 1-7, 3-7 and 4-7. Areas open by winning stages, so the story never locks a road. Clearing one early skips the remaining errands of its chapter.
- Chapter 3 asks for three witnesses. Every finished guild quest line and every finished personal story counts as one.
- Each decision has a lasting effect, listed in `engine/perks.js`.

## Small scenes and clippings

The Old Library, Fountain Square and the Newsroom each rotate three scenes. Some stages hide one more. Scenes are in `content/story/encounters.js`, their rules in `engine/tales.js`. They can hurt but never kill. Some give one of 12 clippings, kept in Heroes & records.

The Printing House uses no new art. Its enemies set `look` to a hero id and are drawn from that hero's sprite with a newsprint filter. To replace them later, add `media/foes/<id>.webp`, then replace `look` with `art: true` in `content/opposition.js`.

## Personal stories

Each hero has one, and one is followed at a time. Open a hero under **Heroes** and choose to follow the story: a witness in town, a clue in any stage, a decision, then the next boss. The finished story leaves the hero 25 starting charge or a small shield, depending on the ending. Finished endings can be read again from the hero page.

## Guild quests

Open **Guild quests** in town. Each of the 50 guild heroes has a three-step recruit quest line: meet them at a named place, prove yourself (either of two deeds, such as winning at the Arena or opening a marsh chest), then finish their story at a second place. One line is tracked at a time and progress is kept from stage to stage. Finishing unlocks the hero for good. Places and deeds per guild are in `engine/petition.js`. Content guide: [docs/guilds.md](../docs/guilds.md).

## Balance, relics and levels

- Relics are rare: area bosses, chests, iron doors, some scenes and Moat Cup matches hold them. Ordinary fights leave a choice of HP or extra XP.
- `sim.js` calls `spark(ctx, id, unit)` whenever a relic does its work. `relic-fx.js` plays it over the fighter (each relic has its own move and bits), and the row under the battlefield lights up. `relic-art.js` draws the 24 pictures in code; put a file path in `PAINTED` to replace one with painted art.
- The bosses of small stages carry one of six traits from `content/traits.js` (rules in `sim.js`), shown at setup and in battle.
- The Villains' Reunion is stage 5-7; `hosts` in `engine/regions.js` draws its guardians.
- `content/relics.js` holds 24 relics in five families. The reward screen marks relics that work together. A party carries five, then has to swap one.
- `engine/levels.js` holds the XP curve. It runs to level 20; level 10 opens the Advance, level 15 starts fights with 25% more of the ultimate and level 20 keeps 40% of it after use. Each level costs more than the last and Arena practice teaches up to level 4 until the Moat Cup raises it. Journeys saved on the old curve keep their level.
- The formation screen shows who every foe is after (`foeAims`). After a battle `insight.js` explains the result in one to three lines, computed from the damage tallies.

## Vietnamese

`tr(en, vi)` covers screens. Rules text goes through `content/vi/words.js`, guild scenes through `content/vi/scenes.js`. `locale.js` swaps the names of heroes, foes, moves and styles from `content/vi/names.js` when the language changes. Add the Vietnamese text with any new English text: `tests/vietnamese.test.mjs` fails on untranslated moves, keywords and battle log lines.

## Checks and release

- `rtk npm test` runs the pilot and v2 rules checks. The browser test uses Playwright with an installed Chromium. Set CHROMIUM to override the executable.
- `tests/play.mjs` holds the helpers the browser tests share: a prepared save, a stage at any stop, screenshots.
- Run `rtk env GAME_URL=http://localhost:5180/ node tests/guilds-browser.mjs` for the new board. The tests use isolated browser storage.
- For a bundled preview, run `rtk npx vite build proto --outDir ../dist/mudwick-muster`, then `rtk cp -R proto/media dist/mudwick-muster/`. Serve with `rtk npx vite preview proto --outDir ../dist/mudwick-muster --port 5185 --host 127.0.0.1`. Vite's pilot build clears dist, so rebuild this preview after running the pilot build.
- For each game update, deploy the tested build to the existing Cloudflare Worker `mudwick-muster`. Use a clean staging directory named `mudwick-muster` and put the Vite build and media under `public/`. Run `rtk npx -y cf@1.4.0 deploy public --dry-run` from that directory. Confirm the Worker name in `.cloudflare/output/v1/workers/default/worker.config.json`, then deploy without --dry-run. Keep the existing custom domain.
- Compare live HTML at https://mm.hgnlab.org/ with the bundled JS and CSS filenames. If stale, purge only the site root and /index.html from Cloudflare cache. Run all five public browser checks with GAME_URL set to https://mm.hgnlab.org/ and confirm the new content is playable.
- Run `rtk env GAME_URL=http://localhost:5180/ node tests/presentation-browser.mjs` for desktop and narrow layouts. Run `rtk env SOURCE_URL=http://localhost:5180/ node tests/ultimate-browser.mjs` on the source server to exercise all caster assets, status badges and camera bounds. The latter test imports source modules directly.
- `node tests/stages-browser.mjs` plays areas and stages at three widths. `rtk env SOURCE_URL=http://localhost:5180/ node tests/effects-browser.mjs` checks every canvas recipe on the source server.
- Run `rtk env GAME_URL=http://localhost:5180/ node tests/chronicle-browser.mjs` for two personal stories.
- `rtk env GAME_URL=http://localhost:5180/ node tests/saga-browser.mjs` plays the whole main story at three widths. Set WIDTH to 1280, 375 or 800 for one of them.
- Before a release, run the browser checks on the bundled build as well as the source server. The source server also serves files that the bundle leaves out.
- Save key dm2 is local to this browser and origin. Reloading during combat restores the formation before that combat. Pending rewards and route choices survive reload. There is no cross-device sync, but a code carries a save to another device (see below).

The 50 guild heroes use individual WebP sprites with shared combat animation and skill effects. The five founders share the guild chibi style. Each has four pose files in media/founders and uses the idle pose in the roster. Wick, the reserve and ten enemy types use an illustrated atlas. Vietnamese covers menus, the main story, leader stories, guild scenes, combat text and relics. At level 10 a hero can Advance into one of two callings (`content/advance.js`).

## Dice checks and lost stages

Rules live in `engine/checks.js`. The player picks who tries: d6 + trade bonus (0 to 2) + level bonus (1 from level 4, 2 from level 8). A 6 always works and a 1 always fails. The chance on each button comes from the same function as the roll. After a failure only the hero who tried takes the damage, and gains 15 XP. Checks are used by town scenes, crawl meetings, the customs office and Wick's rescue.

A lost stage opens the next scene in Lily's parlour (`content/story/falls.js`, 8 scenes, then 3 short visits in rotation) and leaves one gift for the next stage. The save gains an optional `falls` record. Run `node tests/falls-browser.mjs` for the whole path at three widths.

## Creature, place and Advance art

Keep the order in `content/bestiary.js` and `content/expeditions.js` stable. Each set of 20 entries contains six trios followed by two bosses. The first boss guards the first three locations, the second guards the last three. Creature art lives in `media/foes/<key>.webp` and location art in `media/dungeons/<id>.webp`.

For each of the 56 heroes who can Advance, `media/advance/<key>-0.webp` and `-1.webp` follow the order in `content/advance.js`. Each branch uses a single cutout with the shared battle motion and effects. The five founders keep their four original poses before Advance. Run `rtk env GAME_URL=http://localhost:5180/ node tests/stages-browser.mjs` for areas, stages, rewards and new heroes.

Callings used to be shared by class. On first load `engine/save.js` moves picks made then from `advances` to `oldAdvances` and sets `callings` to 2, so each hero can choose again once. A code brought from an older version goes through the same step.

## Side storylines and the beast book

The first six stages of each area form one of five storylines, each for one person: Fen Reed, Brine, Marrow Gold, Dean Quill and Cog Seven. Text is in `content/story/errands.js`, rules in `engine/errands.js`, screens in `errands-ui.js`. Places can be cleared in any order, so every ask and every outcome must stand alone.

Finishing all six opens an ending and leaves lasting help (`engine/perks.js`). The daily stage ignores all of it. Clears are read from `state.stages`.

The beast book has one page for each of the 100 creatures in `content/bestiary.js` (`content/story/beasts.js`, same order). `state.beasts` counts wins per creature. On load, places cleared before the book existed fill in their boss and its two guards. Run `node tests/errands-browser.mjs` for the whole path at three widths.

## The Moat Cup

The Arena offers ten matches against visiting teams, one win at a time. A win counts once and `state.cup` keeps the number of wins for good. Visitors grow by three levels per relic carried (`cupUp`). Four house rules change a match: visitors start early, lamps out, extra padding, and five against three. Wins pay XP in full, some add a relic, and matches 3, 6 and 10 raise the level practice can teach from 4 to 5, 6 and 7 for good. A defeat costs only HP. The daily stage has no cup and keep the old practice.

From the second day practice partners change every day and stay one level below the strongest hero. Text and teams are in `content/story/cup.js`, rules in `engine/cup.js`, screens in `cup-ui.js`. With random parties at the suggested level the simulated win rate falls from about 92% in the first match to 69% in the last.

## Signature moves

Every guild hero has their own skill (two versions, one per fight style), ultimate and pair of fight styles, all in `content/arts.js`. A move is a short rule such as `aim@1-3 behind hit80 slow`; the simulation runs the rule and both languages are written from it, so the text cannot drift from the effect. The six founders keep the hand-written moves in `content/abilities.js`, and no recruit shares them. `tests/arts.test.mjs` fails if two heroes end up with the same skill, ultimate or style, ignoring numbers.

Fight styles differ by movement (hold, kite, rush, strike and step back, get behind), home tile and who they aim at. Silence also removes the extra effect of a basic attack, because foes have no skills to lose.

## The town ledger

**To do** at the top of the town lists seven long-running strands with progress, the next step and a button that goes there. The percentage gives each strand the same weight. Nothing new is saved: `engine/ledger.js` reads the records that already exist, and `suggest` picks one row. The main story comes first. After it, the ★ banner shows the suggested row and opens the ledger. The daily stage has no ledger.

## Friendships

Two heroes who are both standing at the end of a won battle gain a shared win (`engine/bonds.js`, saved in `state.bonds` as `"a+b": {wins, habit}`). At 2 wins they have a talk and the player picks one of two habits for the pair. At 6 wins the habit gets stronger. Friendships carry over for good and never go down. Talking again changes the habit. Habits have no effect in the daily stage.

Talks and habits are in `content/story/bonds.js`: 10 written for pairs of founders and 28 by trade, so any two heroes have one. Add a talk for an exact pair to `PAIRS` with the hero ids as its key. The battle reads `opts.habits` in `sim.js`. Run `node tests/bonds-browser.mjs` for the whole path at three widths.

## Bosses

`content/bosses.js` gives each of the 14 bosses an ultimate (three keep their older one) and a turn. The turn comes once, right after the action that takes the boss below half HP: it drops harmful effects, applies its rules, and swaps its basic attack until the end. The simulation writes it as a frame of kind `turn`; the stage shows a red cut-in with the boss's line and leaves a glow. The setup screen lists both moves before the fight (`bossCard` in `insight.js`). Bosses do not get the 15% extra HP other foes have. The texts are written by hand, so change them together with the rules. `tests/bosses.test.mjs` and `tests/bosses-browser.mjs` cover this. Bosses without large art use their field cut-out in the cut-in; `media/foes/inspector.webp` is cropped from `cast.webp`.

## Animations

Animations follow the device's Reduce Motion setting until the player picks "Always on" or "Fewer" in Settings (`settings.motion`, absent means follow the device). `applyMotion` in `main.js` puts the class `still` on the root element; style sheets use `:root.still`, not the media query. When the device asks for less motion, the title screen says so and offers a button. Check: `tests/motion-browser.mjs`.

## Specialties

Every hero has one rule of their own that nobody else has, in `content/fortes.js`: a name, a short tag for the cards, the full text, and when it goes off. It works by itself during the auto-battle, on top of the attack, skill and ultimate. Reginald jumps in front of friends, Cap piles up Poison, Lily brings someone back once.

- `on` names the moment (`attack`, `hurt`, `foeSkill`, `palLow` and so on). `need` counts up to it, `cd` is the rest in turns afterwards and `when` narrows it down. The rules after it use the words of `content/arts.js`. `stir` in `sim.js` sets them off. A specialty never sets off another in an endless row.
- Three statuses came with it: Poison (hurts every turn, stacks to 5), Doom (a heavy blow when the time is up) and Veil (cannot be aimed at while others can, and the first blow from hiding is stronger).
- `forte-ui.js` shows the tag on cards, the full text on hero pages, and in battle a portrait the first time, the name in gold afterwards, and dots over heroes who are counting up.
- Foes grew with it: `GRIT`, `HEFT` and `BITE` in `sim.js`. `tests/fortes.test.mjs` checks that every specialty is unique, works in ordinary fights, and says the numbers it uses.

## Help before a hard fight

The odds beside Fight come from 30 rehearsals (`engine/rehearse.js`). When they are not good, the same box is a button: `case "coach"` in `main.js` asks `engine/lesson.js` for the one change of place or style that wins the most, makes it, and keeps the old line-up for "Undo".

## Whom to bring

`engine/scout.js` tries every owned hero in the team against the boss of a stage: five rehearsals each, then fourteen for the best twelve, then thirty for the best six. `openScout` in `main.js` runs it a few fights at a time and `scout-ui.js` shows the result behind "Change" on the stage card.

## Who comes next

`waiting` in `engine/collection.js` settles the three heroes at the end of the next area (`nextFinal` in `engine/areas.js`) and keeps them in `state.eyeing`; `promise` then offers the same three. `heroes-ui.js` shows them, with everyone else folded away by guild.

## Laws of the areas

From Hard on, `content/laws.js` gives each area one rule for both sides, applied in `sim.js` through `opts.law`. After changing one, measure win rates again and adjust `TILT` in `engine/areas.js`.

## Under the field

`crew.js` shows the next six turns and a card per fighter during a battle. The order is a forecast from `engine/turns.js`; keep it free of anything that has not happened yet.

## The second fight of a stage

It always shows a foe the first fight did not, in one of four situations (`TWISTS` in `content/traits.js`): sleepers who lose their first turn and wake up cross, three relatives who hit harder while the others stand, an ambush where every foe starts hidden, or a single giant. The situation is told before the fight. After changing a number, play whole stages with mixed parties again, because these fights count towards how hard a stage is.

## Show fights

`engine/demo.js` picks a short fight that shows one hero's skill, specialty and ultimate. It runs on the real rules, costs nothing and saves nothing. When a new hero or a changed skill fails `tests/demo.test.mjs`, the hero never gets to their ultimate within the show; give the search more room there instead of changing the hero.

## How a blow looks

`content/moves.js` gives every hero three lines: the basic attack, the skill and the specialty, each as "body flight prop hit colour". No two share a prop and a hit. Bosses have a line before and after they turn. Other foes strike with the prop of their skill, in the way their attack reaches.

- `acts.js`: what the fighter's own figure does, 13 ways. The blow lands at .56 of the time. A fighter whose blow takes it to another tile is there when it lands (`arrive`).
- `movefx.js`: the heroes' props, cuts, slams and flights, drawn in code, on top of those in `foefx.js`. `aimMove` puts a blow on whoever was struck and a gift on friends.
- `audio.js` makes a sound for every hit and flight, and 15 kinds of prop add a voice of their own (`VOICED`). All of it is synthesised. `reactionTo` in `acts.js` is how the struck figure takes the blow.
- `stage.js` joins them: trails behind fast bodies, a blink of standstill when a blow lands, a shake for heavy ones. With less motion the figures stay still and nothing is drawn.

## Hero strength

Heroes are meant to stay within about 20 points of the average win rate, so that every hero on offer is worth taking. `tests/heroes.test.mjs` plays five fights with random companions for each hero and fails when one drifts further. Each class has one trait (`TRAITS` in `content/keywords.js`), shown on the hero page. Brandishers take 20% less damage (`GUARD` in `sim.js`, party side only).

The two fight styles of a hero should both be worth picking. The same test file plays each hero with both styles in the same fights and fails at a gap of 17 points or more.

## Foe skills

`content/tricks.js` gives each of the 108 ordinary foes one skill of its own, written in the rule language of `content/arts.js`. No two share the same rules, and none stuns. The texts are generated by `describeRules(rules, i, true)`, which speaks from the player's side: creatures are "foes", the party are "heroes". A slow creature waits one action before the first use, a fast one two. Silence and longer-cooldown effects now work on ordinary foes; bosses still have no skill, so a cooldown effect takes action points from them.

The setup screen lists the skills under "What the foes can do" (`foeSkills` in `insight.js`), a violet bar under each foe fills until a "!" shows the skill is ready, and the beast book has the skill on every page. Extra HP for ordinary foes went from 25% to 15% (`GRIT` in `sim.js`) to pay for the skills. `tests/tricks.test.mjs` and `tests/tricks-browser.mjs` cover this.

## Ultimate scenes

After the cut-in, `Replay.unleash` in `stage.js` darkens the field and `spectacle.js` plays one of nine scenes (breath, meteor, tide, slash, vortex, pillar, stamp, storm, rain). `scenes` in `ultimate.js` gives each caster a scene; no two casters may share both scene and symbol. Everything is drawn in code. The scene runs with the cut-in setting off too. Reduced motion skips the drawing, flash and shake. The preview button on the setup screen plays the same scene and changes nothing.

Turning a phone rebuilds the field between two actions (`Replay.refit`), and at once on the setup screen. `tests/rotate-browser.mjs` covers it on the source server.

An ultimate never misses. The party starts each battle with 30 gauge, and ordinary foes have 15% more HP than their sheet (`GRIT` in `sim.js`) to balance the stronger ultimates. Every foe, bosses included, deals 8% more damage than its sheet (`BITE`); hits measured in max HP are not affected.

## Playing on another device

Settings has **Play on another device**. It turns the whole save into a text code (`engine/transfer.js`: JSON, gzip, base64url and a checksum, usually a few thousand characters) that can be copied or saved as a file. Nothing is uploaded. On the other device the player pastes the code or opens the file, compares both saves, then confirms. A new player also finds this on the title screen.

- The save that was replaced stays in `dm2-before` and can be brought back from the same screen. Sound and display settings stay with the device.
- `unpack` refuses cut codes and codes with heroes, foes, relics or regions this version does not have. It strips markup from saved text, because that text is shown on the page. Extend the `known` checks when a save gains a new kind of id.
- If an imported save cannot be opened, the next load puts the earlier one back.
- Run `node tests/transfer-browser.mjs` for two separate browsers at three widths.

`preloadFoes` in `stage.js` fetches foe pictures and their ultimate art when a floor is shown, so they are ready before a battle on a slow connection. `preloadScenes` fetches the town map on the title screen, and the night, marsh and dungeon art once the player is in town.

The battlefield has two shapes, set in `SHAPES` in `stage.js`: a wide one, and an upright one for screens under 560 px where fighters are larger. The shape is picked each time a stage is drawn, so read `SW` and `SH` instead of assuming 1000 by 520. `PACE` in the same file sets the pauses around each action at 1×.

## Foe skill effects

`content/looks.js` gives each of the 108 foes one line: how the skill flies, its prop, its hit and its colour. `foefx.js` draws them from code, without images.
