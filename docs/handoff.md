# Agent handoff and project status

## 2026-12-27: watch both callings before choosing one, released

Live as Worker version `a4efbfaa-e0fc-469c-a98f-f20e34e85785` (commit 4de9701).

- The calling at level 10 is permanent, but it was chosen from text on a page of 1,016 px, and a tap anywhere on a card settled it. Each path now has "Watch", which plays a show fight with that calling, and its own "Choose" button. The page fits a 375×667 phone; one English page (Scale) is 18 px taller.
- `demo({calling:true})` looks for a fight in which the calling and the ultimate both happen. `called(fr)` finds the calling in a frame, and the text below the field lights up with it. Watching writes nothing; `ascend(k,i)` in `proto/main.js` is the only place that stores the choice.
- Fixed: leaving a show fight in the middle of a blow let the old fight draw on the next page. `Replay.play` now drops a blow that lands after the player has left. This only ever logged an error.
- `tests/demo.test.mjs` checks both callings of all 56 heroes who have one.
- Evidence: 155 Node tests and 48 browser suites pass on the bundle. New is `tests/calling-browser.mjs`. On the public address all 434 files match the build, and the calling, demo, midgame and firststeps suites pass. Unverified: real phones.

## 2026-12-27: see a hero fight before choosing them, released

Live as Worker version `36a584d3-385f-4223-9910-597ac1d8a9a9` (commit cd05824).

- The choice of one new hero out of three was made from text alone. "See them fight" on that sheet, and on every hero page outside a stage, now plays a short show fight next to two of the player's own team. The skill, specialty or ultimate being used is lit up below the field with what it does. From the choice, the hero can be welcomed right there.
- `proto/engine/demo.js` tries up to 48 seeds with the real rules and keeps the one that shows the most of the hero in the shortest time, 36 frames at most. The hero starts with a fuller gauge and the foes are weak but sturdy, so it shows what a hero does, not how strong they are. It reads the save and never writes it; the screen is `demoScreen` in `proto/main.js`, and a reload goes back to the game.
- `tests/demo.test.mjs` checks that all 57 heroes show their ultimate and at least one more thing, in both styles.
- The rest stop now shows everyone's HP and who is next, and fits one phone screen with five ideas. `upNext` also works while a stop is still open.
- Evidence: 154 Node tests and 47 browser suites pass on the bundle. New is `tests/demo-browser.mjs`. On the public address all 434 files match the build, and the demo, stages, firststeps and hero suites pass. Unverified: real phones.

## 2026-12-27: stops open by themselves, a new hero is the main button, released

Live as Worker version `b70f7ce2-587f-41a6-94f9-d6c1abec67fd` (commit f45257a).

- A chest, rest stop, meeting or iron door first showed a page with nothing but "Go in", and a meeting ended on a page with nothing but "Move on". Once the party has walked there the stop now opens by itself after 0.9 seconds, or at once with less motion, and closing a meeting's result or leaving an iron door walks on.
- It never pushes a player who stays: Escape closes the stop and the road page waits with its button, as it does after a reload. `ui.onward` in `proto/main.js` is set only by a meeting's result and cleared by Escape and by `arrive`.
- After the last stage of an area the offer of a new hero sat below the fold, while the main button led past it. The offer, with the three faces, is now the main button; "Next stage" becomes it again once a hero is chosen.
- Evidence: 153 Node tests and 46 browser suites pass on the bundle. New is `tests/onward-browser.mjs`. On the public address all 434 files match the build, and the onward, stages, firststeps and chronicle suites pass. Unverified: real phones.

## 2026-12-27: who is next, told before choosing what to do between fights, released

Live as Worker version `1bc515ab-2323-45af-9a2d-a382a988ecd1` (commit dc29ccf).

- After an ordinary win a player chose supper, a lesson or a third idea without knowing who came next. `upNext` in `proto/main.js` now shows the next foes, whether it is the boss, the situation or boss trait, and any stop on the way. The trail before a fight already showed those foes, so nothing secret is given away.
- The three choices were narrow columns up to eight lines tall. On phones and tablets each is now one wide line under the thumb; from 900 px up they stay side by side.
- "Climb a tree" no longer claims to be what tells you who is next. Its effect is unchanged.
- Style names in the buttons under the field no longer break inside a word at 320 px.
- Evidence: 153 Node tests and 45 browser suites pass on the bundle; after the last style change the six suites around the setup page were run again. `tests/victory-browser.mjs` and `tests/twists-browser.mjs` check the new parts. On the public address all 434 files match the build, and the victory, twists, firststeps and stages suites pass. Unverified: real phones.

## 2026-12-27: the second fight of a stage has its own situation, released

Live as Worker version `ed19ed00-74b7-4ea2-be66-8f4d1f27d610` (commit 31e7cdf).

- 31 of the 35 stages have only three or four ordinary foes, so fights one and two shared two of them, and on 1-1 and 1-2 they were sometimes the very same pair. The second fight now always brings a foe the first did not show, and one of four situations: Fast asleep, One big family, Ambush or Overgrown.
- They are `TWISTS` in `proto/content/traits.js`, take turns by stage and difficulty in `stageMap`, and use the same path as the boss traits (`trait` on the stop, setup text, name mark, log). Boss traits still come from `TRAITS` only. Numbers are `GIANT`, `CROSS` and `PACK` in `proto/sim.js`.
- Difficulty, 150 mixed parties per stage, whole stages won before and after: Normal 93 to 92%, Hard 91 to 90%, Very hard 80 to 77%, Mad 65 to 63%. A giant is still the easiest of the four and an ambush the hardest.
- Dragon Moment checked only distance, not whether it could aim at a hidden foe, and would have stopped a fight with an ambush. It now checks both, and a Node test runs 600 mixed fights against that kind of stop.
- Stages already under way keep the fights they were saved with.
- Evidence: 153 Node tests and 45 browser suites pass on the bundle. New is `tests/twists-browser.mjs`. On the public address all 434 files match the build, and the twists, firststeps, laws and stages suites pass. Unverified: real phones.

## 2026-12-27: leaf through heroes and pick their style, released

Live as Worker version `d31f7a31-44bd-40be-a00c-11bd44140fe0` (commit 4e43be6).

- To compare heroes a player had to close one sheet and open the next. ‹ › at the top of the sheet now turn through every owned hero, in the order of the page behind and within the class filter if one is on.
- The sheet listed two ways to use the skill without saying which was on. They are now a choice: the chosen one is marked, saved at once, and the next battle starts that way. It can still be changed before each battle. Heroes not met yet show both ways as plain text.
- `heroOrder` in `proto/heroes-ui.js` is the shared order, `openHero` in `proto/main.js` opens the sheet, and `techniques(c,tr,style)` in `proto/novel.js` draws the choice when a style is given.
- Evidence: 152 Node tests and 44 browser suites pass on the bundle. New is `tests/hero-browser.mjs`. On the public address all 434 files match the build, and the hero, firststeps, chronicle and stages suites pass. Unverified: real phones.

## 2026-12-27: the guild board shows who would help, released

Live as Worker version `4b74c1e9-2aae-4702-b94a-75cb35c31568` (commit 89f3156).

- On a phone the guild board opened on explanations and five wrapped tabs, with two of ten people in sight. Now the explanation folds away, the guilds are one row to swipe, and people stand three to a line. Wide screens keep the two columns with introductions.
- The board names up to three people who would help most at the next stage. It rehearses fights with everyone not yet recruited, at the level they would join with, using the same `scout` as the "Change" sheet, and spends nothing. If the team already wins, or nobody would settle it, it says to pick whoever you like. The result is kept in `ui.fit` until the team, levels, relics or next stage change.
- The button to accept or go to the next step of a guild quest stays at the lower edge of the sheet.
- `bossTrial` in `proto/main.js` is the rehearsal shared by `openScout` and `findRecruits`; `fitRow` in `proto/board.js` draws the answer.
- Evidence: 152 Node tests and 43 browser suites pass on the bundle. New is `tests/board-browser.mjs`. The shelf suite failed now and then because it measured buttons while the sheet was still sliding open; it and the board suite now wait for that, and the shelf suite then passed six times in a row. On the public address all 434 files match the build, and the board, firststeps, midgame and stages suites pass. Unverified: real phones, and how long the search takes on a slow one (under a second here).

## 2026-12-27: swapping relics in two taps, released

Live as Worker version `9c25ac8f-7df9-4ce0-80fd-806529893096` (commit b96dc5b).

- The relic shelf was one long list. With three relics worn, every other one was greyed out, so a swap meant scrolling up, taking one off and scrolling down again. Now the three worn sit on top, everything else owned is a grid of pictures, and the one tapped is explained right above the buttons. With no room left, the sheet asks which one makes room. ⇄ marks relics that work well with the worn ones.
- A relic won from the last boss with no room left can be swapped in from the page after the stage. Inside a stage relics still cannot be changed.
- `wear(state,k,i)` in `proto/engine/collection.js` takes the place of worn relic `i` when full; without `i` it still refuses. The sheet is `relicSheet` in `proto/heroes-ui.js`.
- Also fixed: the stars on the page after a stage pushed it 12 px wide for a moment at 320 px.
- Evidence: 152 Node tests and 42 browser suites pass on the bundle. The stages suite was changed to the new way of swapping. New is `tests/shelf-browser.mjs`. On the public address all 434 files match the build, and the shelf, firststeps, relics and stages suites pass. Unverified: real phones.

## 2026-12-27: places in town open in reach of the thumb, released

Live as Worker version `6f09c5e0-a24b-4ecd-bf56-2dd2eab046ea` (commit a4005a0).

- On a phone, tapping a place in Mudwick used to fill a panel below the map, half behind the dock, and also popped a tooltip over the other places. Up to 640 px wide the panel is now a sheet that rises from the dock, the map scrolls up so it stays in sight, and there is no tooltip. × closes the sheet. Nothing is open until a place is tapped. Wider screens keep the panel beside or below the map.
- `showPlace` in `proto/main.js` decides what to scroll; the sheet is CSS only, at the end of `proto/theme.css`.
- Evidence: 152 Node tests and 41 browser suites pass on the bundle. The presentation suite failed first because it expected the tooltip on phones too; it now expects it on wide screens only. New is `tests/town-browser.mjs`. On the public address all 434 files match the build, and the town, firststeps, saga and presentation suites pass. Unverified: real phones.

## 2026-12-27: following a battle from under the field, released

Live as Worker version `b5459759-dd1a-40b1-b009-400be1b6d5b5` (commit 9907cad).

- The space under the field was a loose list of statuses. It now shows who acts next (six turns ahead) and a card per fighter with HP in numbers, the gauge, how many turns until the skill, a glow when the ultimate is ready, and their statuses. The speed, pause and skip buttons stay at the lower edge of the screen on every size.
- The order comes from what each frame shows of everyone's charge and speed (`proto/engine/turns.js`), never from the frames still to come, so it gives nothing away. Specialties and hurry can still change it; the test asks for more than 90% right.
- `proto/crew.js` draws the cards inside `#status-list`. Frames now also carry `charge`, `speed` and `beat`.
- Evidence: 152 Node tests and 40 browser suites pass on the bundle; the last change (buttons pinned on wide screens too) was followed by nine of them. New are `tests/turns.test.mjs` and `tests/crew-browser.mjs`. On the public address all 434 files match the build, and the crew, firststeps, stages and rotate suites pass. Unverified: real phones.

## 2026-12-27: every area has a law from Hard on, released

Live as Worker version `6d1821cd-1bb4-4351-b975-7ddf8afeaad6` (commit 6e66b00).

- Harder difficulties only raised numbers, so the same team worked everywhere. From Hard on each area now has a law for both sides: the marsh slows whoever walks, the coast favours hits from the next tile, the crypt halves healing but feeds whoever takes someone down, the library doubles how fast skills and ultimates return, and in the clockworks everyone has the same speed.
- Laws live in `proto/content/laws.js`, their effects in `proto/sim.js` (`opts.law`), and `lawOf` in `engine/areas.js` says where they hold. They are shown on the stage card, in the hero suggestions, before the fight and during it. Rehearsals and hero suggestions obey them. The daily challenge and the cup have none.
- Balance, 100 random level-matched runs per stage: average wins were 92, 82 and 67 percent on Hard, Very hard and Mad (60 runs) and are now 92, 80 and 65, after a small correction per area (`TILT`).
- Evidence: 150 Node tests and 39 browser suites pass on the bundle; new are `tests/laws.test.mjs` and `tests/laws-browser.mjs`. On the public address all 434 files match the build, and the laws, firststeps, stages and setup suites pass. Unverified: real phones.

## 2026-12-27: who can be met next, and where, released

Live as Worker version `21be0ee2-c018-4bf9-8195-8184adfbf899` (commit f521706).

- The hero page ended in a list of up to 51 dark cards that did not say how to meet anyone soon. It now opens that part with the three heroes who wait at the end of the next area and how many stages are left, then the guild quest being followed, then Wick while he is captive, then one row per guild that unfolds.
- The three are settled the first time they can be seen and kept in the save as `state.eyeing`. Winning offers exactly those three; one who joins some other way is replaced. The last stage of the area shows the same faces, and so does the hero's own sheet in words.
- Evidence: 147 Node tests and 39 browser suites pass on the bundle; `tests/meet-browser.mjs` is new. `oldsaves` first failed because it also counted the three new cards; its selector is now narrower. On the public address all 434 files match the build (one differed on the first pass and matched on the second), and the meet, firststeps, stages and oldsaves suites pass. Unverified: real phones.

## 2026-12-27: who to bring to a stage, released

Live as Worker version `9d7497e3-fe60-4b37-b0d9-b7b2d15e0db7` (commit af9a055).

- Found by playing the middle of the game: with twenty heroes or more nothing said whom to bring where, so owning many niche heroes had little use.
- "Change" on a stage, and "Change the team" after a loss, now open a sheet: the team rehearses against that boss, then every hero the player owns is tried in each place. The best four are shown with their specialty and wins out of 30, and one tap swaps them in. When nobody wins it alone it names who comes closest. It works in small steps so the page stays responsive, and spends nothing.
- Only the boss fight is rehearsed, at full HP. Places with changing guests are rehearsed against five different groups.
- Evidence: 146 Node tests and 38 browser suites pass on the bundle; new are `tests/scout.test.mjs` and `tests/scout-browser.mjs`. On the public address all 434 files match the build, and the scout, firststeps, stages and coach suites pass. Unverified: how long it takes on a real phone (about 0.8 s here with all 56 heroes).

## 2026-12-27: one tap of help before a hard fight, released

Live as Worker version `677bd3a7-1f05-447b-ba6e-988f50ece71f` (commit ba35051).

- Found by playing from the start: with the default places the party won 1 of 30 rehearsals against the boss of 1-2, one change of place made it 30 of 30, and the game only said so in words after the loss.
- When the rehearsal is "could go either way" or "dangerous", the odds box beside Fight becomes a button, "Get a tip". It makes the one change of place or style that wins the most rehearsals (`engine/lesson.js`, the search the loss page already used), says what it did, and can be undone. If no single change helps it says so. It spends nothing and never shows for safe fights.
- Evidence: 143 Node tests and 37 browser suites pass on the bundle; the new one is `tests/coach-browser.mjs`. On the public address all 434 files match the build, and the coach, firststeps, setup and moves suites pass. Unverified: real players and a real phone.

## 2026-12-27: every blow sounds and lands differently, released

Live as Worker version `f36c408d-e1c0-45c1-963d-705b210916e3` (commit 14e4817).

- Found by playing from the start: the new moves looked different but shared one hit sound, and whoever was struck always gave the same small nudge.
- Now 30 hits, 11 flights and 15 kinds of prop have their own synthesised sounds, and the struck figure is knocked back, thrown up, flattened, shaken, squeezed or spun, by the kind of blow. No rule changed and no file was added to download.
- Evidence: 143 Node tests and 36 browser suites pass on the bundle. On the public address all 434 files match the build, and the moves, sounds, firststeps and oldsaves suites pass. Unverified: how it sounds to a person, real phones. The tests only prove that every sound renders, is audible and does not clip.

## 2026-12-27: every fighter strikes in its own way, released

Live as Worker version `aaba7c2d-1d7d-4cde-97fd-cfc4c2092ad9` (commit 11515a8).

- Asked by the player: battles were not impressive, everyone just threw a lump of something. Now bodies travel: they lunge, leap, spin, appear behind the target, charge through, dive from the sky or tunnel. All 56 heroes have their own prop and blow for the attack, the skill and the specialty; foes and bosses have theirs too. See "How a blow looks" in the [v2 guide](../proto/README.md). No rule changed and no image was made.
- Fixed: the call over a head when a specialty works had the dark box of the card on hero pages behind it.
- Evidence: 142 Node tests and 35 browser suites pass on the bundle. On the public address all 434 files match the build, and the moves, firststeps, fortes and looks suites pass. Unverified: real players and a real phone.
- All five requests of 26 December are done.

## 2026-12-27: a specialty for every hero, released

Live as Worker version `384d1be8-8233-4798-9972-cee8a322ce10` (commit 1115263).

- Asked by the player: heroes should each have a niche that is felt in play, as in Epic Seven, and not be lumps that deal and take damage. All 56 heroes now have one rule of their own that goes off by itself. The [v2 guide](../proto/README.md) explains how they are written.
- New statuses Poison, Doom and Veil. The tag shows in the collection, the offer of a new hero, guild pages and the setup cards; the battle shows a portrait the first time, the name in gold and dots for heroes who count up; the page after a fight says how often it worked.
- Foes have more HP and hit harder to match. With random teams the win rates per hero lie between 53% and 84%, the mean is 68%. Whole stages: Normal 93%, Hard 92%, Very hard 80%, Mad 65%.
- A fault in the drawing of a fight only goes to the console and jumps to the result. `tests/play.mjs` now fails a suite on any console error.
- Evidence: 136 Node tests and 34 browser suites pass on the bundle. All 434 files match the live site, and the fortes, firststeps, oldsaves and setup suites pass on it. Unverified: real players and a real phone.
- Next: distinct attack motions and effects for every hero and skill.

## 2026-12-27: areas, stages and a hero collection, released

Live as Worker version `e26b0e9f-9750-45be-aa0f-0d3e028f1961` (commit 3239358).

- Asked by the player: areas with stages of two fights and a boss, HP only within a stage, no leader, heroes collected by choosing one of three after an area boss, and one-handed play on a phone. The forking map, dungeon floors, leaders, amends, dares, scores and journeys are gone.
- Five areas with seven stages each and four difficulties. New engine files: `areas.js`, `squad.js`, `collection.js`, `perks.js`. New screens: `area-ui.js`, `heroes-ui.js`, `stages.css`. The [v2 guide](../proto/README.md) has the rules.
- Old saves keep heroes, levels, relics, stories, friendships and cleared places. A dungeon left halfway is closed and its XP kept.
- Main buttons and the four tabs sit at the bottom on every screen.
- Following a personal story now moves the player to the witness first. Before, a story followed from the hero page could not be accepted.
- Evidence: 132 Node tests and 33 browser suites pass on the bundle. The live files match the build, and the stages, firststeps, oldsaves and setup suites pass on the live site. Unverified: real players and a real phone.
- Next: a niche for every hero that is felt in play, then distinct attack motions and effects.

## 2026-12-27: every text in the game reads as whole sentences, released

Live as Worker version `c2e7992c-c75f-4634-a221-142e9f7de391` (commit 242ac50).

- The player asked for all game text to be reviewed, not only dialogue, in Vietnamese and English. Guide, town, map, battle notes, tooltips (`keywords.js`), skills, ultimates, relics, boss moves, callings and all 100 pages of the beast book are now whole sentences with a subject.
- Terms are the same everywhere: HP instead of "Dignity", turns instead of "actions". Attack descriptions are built from the shape of the attack in `novel.js`, in both languages. No rule changed.
- Some texts are looked up by their English wording. When you change the English of a fight style note, a targeting name or a Customs text, change the key in `content/vi/words.js` too.
- Evidence: 150 Node tests and 37 browser suites pass on the bundle; played through a marsh trip at 375×667. All 434 files match the live site, and the setup, crawl, firststeps and bosses suites pass on it. Unverified: real players and a real phone.
- Next, asked by the player on 27 December: areas with stages of two fights and a boss, HP only within a stage; no leader, heroes collected by picking one of three after an area boss; a niche for every hero; distinct attack motions; one-handed play on a phone.

## 2026-12-26: the next stops are always in sight, released

Live as Worker version `e19a86f4-f0c7-4e8e-8b06-0de34fac3b26` (commit 998fd21).

- On a short phone the bar under the expedition map covered the stops to choose from. The map did scroll to the party, but `render` then went back to the top of the page after every fight, and the browser restored the old position after a reload. `showStops` in `main.js` now runs last and scrolls until every open stop, or the chosen one, is above the bar. `history.scrollRestoration` is manual.
- The ribbon before a fight said "First strike" above the name of a foe, also when the party was the one to strike first. It now says who: "Phe mình ra tay trước!" or "Phe mình bị phục kích!".
- Shouts in a fight stay below the name of the action and inside the stage while the camera moves (`say` in `stage.js`). On a wide screen a tall shout can still touch the name by a few pixels.
- When several pairs of friends want to talk after a fight, one line says how many. "đội bạn" is now "phe mình" in the two places left, and a note no longer says "Mimic" in Vietnamese.
- New check in `tests/crawl-browser.mjs`: at 375×600 no open stop is covered at any depth. It fails on the previous release. Evidence: 150 Node tests and 37 browser suites pass on the bundle. All 434 files match the live site, and the crawl, setup, bonds and firststeps suites pass on it.
- Unverified: real players and a real phone.

## 2026-12-26: everyone in town has one place, released

Live as Worker version `e6e7aedb-1e69-4f6f-9eae-9b85b1605911` (commit d4a843f).

- On the first day as Griselda the main story said "meet Ada Page at the Old Library" and the leader's story said "meet Ada Page at Customs". Eighteen leader stories sent the player to a place where that person did not stand elsewhere in the story. Now each person waits in one place: Ada and Quill at the library, Pip at the newsroom, Bench at the square, and so on. A story already started keeps its progress; only the meeting place changes.
- Leader stories can now start at the library, the square and the newsroom, with their own backgrounds. Guild quests still meet and finish at the places of the guild.
- Phones: the goal of the main story stands on its own line under the title instead of a narrow column at the right. Hero stats and the counts above the muster book no longer break in the middle.
- New check in `tests/chronicles.test.mjs`: one place per person. Evidence: 150 Node tests and 37 browser suites pass on the bundle. All 434 files match the live site, and the chronicle, saga, firststeps and setup suites pass on it.
- Unverified: real players and a real phone.

## 2026-12-26: the Moat Cup is a contest again, released

Live as Worker version `f2ea21dc-71c7-4eb8-8160-179ec93b00f4` (commit 82b918d).

- The cup was tuned before relics became strong. With a few relics, nine of the ten matches were won 91 to 99% of the time at the suggested level, and the last match was 28% without relics.
- Visitors now add three levels per relic carried (`cupUp` in `engine/cup.js`; one relic is worth about four). When foes match the party they also add 1.5 levels per leader level past the suggested one and three per Advance. With "Quái giữ nguyên cấp" only relics count. The card says how much is added and why.
- The base levels are retuned. The last match has four visitors instead of five and its house rule is now the early start, which fits the owner of the bell.
- Simulated wins for random parties that change nothing: 98% in the first match falling to 69% in the last without relics; 95 to 60% with one or two relics; 100 to 71% at level 20 with three relics. A level 20 party without any relic wins the last match about 35% of the time.
- After a lost cup match the advice compares the leader with the suggested level, not with the raised one. A match already set up keeps its foe levels.
- New checks in `tests/cup.test.mjs`. Evidence: 149 Node tests and 37 browser suites pass on the bundle. All 434 files match the live site, and the cup, setup, loss and saga suites pass on it.
- Unverified: real players and a real phone.

## 2026-12-26: fuller English dialogue, released

Live as Worker version `5bfc4c1d-0152-4b16-a834-bbbff47b1205` (commit b2573d2).

- The player asked for the clipped lines to be rewritten in English too. About 530 English lines now join their fragments into whole sentences: main story, hero quests, friendships, road events, side expeditions, funeral scenes, cup, campfire, boss last words and guild scenes. Battle shouts and the beast book stay short on purpose. No Vietnamese text and no rule changed.
- Quest answers now fit the question the witness asks ("Yes, it's mine", "Because I made them swear"), with the same speakers as in Vietnamese.
- Write dialogue in full, natural sentences in both languages, never in a compressed style.
- Evidence: 147 Node tests and 37 browser suites pass on the bundle. All 434 files match the live site, and the setup, saga, bonds, falls and crawl suites pass on it.
- Unverified: real players; no native English editor has read it.

## 2026-12-26: fuller Vietnamese dialogue, and both fighting styles worth using, released

Live as Worker version `9bfdd655-1414-4a7b-86b3-59a19544cb36` (commit b03b07b).

- The player found the dialogue clipped and asked whether the "caveman" terse-speech add-on was on. It is on for Codex on this Mac (a session-start hook in `~/.codex/hooks.json`, default mode in `~/.config/caveman/config.json`) and not for Claude. Whether it shaped any particular line is not known.
- About 620 Vietnamese lines now read as whole sentences with a subject and connectives: main story, hero quests, friendships, road events, side expeditions, funeral scenes, cup, campfire and guild scenes. The English followed in the next release. Battle shouts and the beast book stay short on purpose.
- When writing quest text: `question` is said by the witness, `secret` and `clue` by the hero, so a clue keeps "tôi" for the hero.
- Write dialogue in full, natural Vietnamese, never in a compressed style.

- Compared every hero's two styles in the same 1,200 fights at levels 10 to 20, and again at levels 2 to 5, each from its own home tile. Eleven heroes had a style 8 to 12 points of win rate behind in one of the two: Jack, Paws, Pouch, Finn, Fen, Wick, Fizz, Toll, Marrow, Hilda and Tom, with Skillet just below late and 9 behind early.
- Twelve weaker styles got more, no strong one was cut. The change is always in the skill of that style: Sudden Reeds, Closed Books, Card Night, Nine Lives, Long Fuse, Low Heat, Express Route, Spring Tide, Night Notary and Sharp Scissors in `arts.js`; Wick's Sniper net also Marks, Hilda's Dragon Mode sweep also Slows (`sim.js`, `abilities.js`).
- After: levels 10 to 20, widest gap 6.3 points and median 2.3; levels 2 to 5, one hero over 8 (Tom, 9.4) and median 2.8.
- Tom's Hard Pull is left alone: it is 9 behind at levels 2 to 5 but slightly ahead later, and everything tried overshot at one end.
- Evidence: 147 Node tests and 37 browser suites pass on the bundle. All 434 files match the live site, and the setup, saga, crawl and bonds suites pass on it.
- Unverified: real players.

## 2026-12-26: both callings of a hero are worth choosing, released

Live as Worker version `43d940ba-5622-43ae-a61d-6c9da88f13fa` (commit 5b80230).

- Measured every hero's two Advance branches in the same 1,500 fights (levels 10, 15 and 20, rooms from the marsh, the archive and the press, foes strong enough that about a quarter are lost). Five heroes had a branch 8 to 12 points of win rate behind: Marrow, June Bloom, Snow, Cap and Brass. Zen and Fizz, listed as weak before, are about 5 behind.
- Seven weaker branches got more, no strong one was cut: Counsel for the Dead also Silences the strongest foe and Wards the ally it helps; Garden of Second Chances also Wards; Rime Skater hastens the whole team; The Long Call also takes 35 action points; Fairy Ring now Wards first, so the shield really is among the good effects it shares; Mirror Broker Wards itself; Scent Trail also Slows its prey.
- After: no hero is more than 7 points apart (widest: Fen and Cog 6.5), median 2.4.
- The numbers depend on which fights are used. Five fixed fights gave gaps of 15 to 23 points for heroes that are 4 to 7 apart in real rooms, so measure with `genMap` rooms.
- Short phones: when a rule line shows (night, a trait), the list of foe names above the field steps aside, so the ⇄ buttons stay in sight at night too. A trait text of two lines was not measured.
- New check: `tests/branches.test.mjs` (fails above 13 points; about 11 s). Evidence: 147 Node tests and 37 browser suites pass on the bundle. 434 live files identical; 5 suites pass on the public site.
- Unverified: real players.

## 2026-12-26: the style buttons fit on short phones, released

Live as Worker version `232fd9f7-11e7-4ec3-8c5f-1c25ffbf44d0` (commit 37ba1f0).

- At 375×667 and 320×640 the warning and the hint took about 100 px and pushed the ⇄ buttons up to 94 px under the fight bar. On short phones both now float over the sky of the field (`.setup-field`), one at a time, so the buttons are fully in sight and do not move when a hero or a style is picked. Fighters keep their size.
- The three warnings are shorter in both languages. Beside the button, short phones show "★ gục 13" for "đội trưởng gục 13", so the odds stay on one line and no longer run into the button. The English header fits on one row at 320 px.
- `tests/setup-browser.mjs` now requires all this at 390, 375 and 320 px, also in English at 320.
- Still open: an extra rule line (night, a trait, a daily rule) adds about 26 px above the field; at 375×667 there are 12 px to spare, so the buttons can then lose their lowest part.
- Evidence: 146 Node tests and 37 browser suites pass on the bundle. 434 live files identical (one picture needed a second download); 6 suites pass on the public site.
- Unverified: a real phone.

## 2026-12-26: names on the phone battlefield can be read, released

Live as Worker version `75b44094-4c76-4931-b612-1e1f08fd219d` (commit 1d0cedb).

- Measured on 180 looks (four fights, before and during battle, at 320, 375 and 390 px, Vietnamese): in 159 a fighter in the row below covered part of a name, and in 144 two neighbouring names ran over each other. Now 0 and 0 on the same fights.
- On the upright field only: the upper rows are drawn last (`layer` in `stage.js`), names and bars are never wider than a tile, and the class sign and the leader's star sit at the ends of the health bar instead of taking room from the name. The number of foes after a hero moved to the hero's left shoulder. The wide field is unchanged.
- All 179 names were measured in both languages: they fit in the tile on at most three lines ("Journeyman" as a word is 7 px wider than its box).
- Still open: at 375×667 and 320×640 the ⇄ buttons start partly under the fight bar until the player scrolls.
- New check: `tests/names-browser.mjs`. Evidence: 146 Node tests and 37 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: a real phone.

## 2026-12-26: the rehearsal shows odds instead of the answer, released

Live as Worker version `55169877-ab8d-46ec-ad31-4bb1057f4f38` (commit 250af4b).

- The rehearsal beside "Khai chiến!" replayed the exact fight. Few skills roll to hit, so it showed 0 or 30 of 30 in 83% of 800 random fights and called the real result 95% of the time. `rehearse` now shifts the starting turns by up to 20 points in each run, the same shifts for every line-up.
- What the words mean now, measured on the same fights (early party / level 15): "Rất nguy hiểm" was really won 18% / 8% of the time, "Năm ăn năm thua" 56% / 54%, "Có lợi thế" 81% / 65%, "Khá an toàn" 99% / 99%.
- `lesson` (the report after a loss) uses the same function, so both show the same number for the same line-up. It still spends nothing and never uses the real seed.
- Evidence: 146 Node tests and 36 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: a loss names what would have helped, released

Live as Worker version `17d5c067-e5ed-4c3d-9b55-4c73f4fe966f` (commit 4a9cc0f).

- The report after a lost fight gave rules of thumb. Measured on 300 lost fights, "put a sturdy friend in front" clearly helped in 16 to 28% of the cases where it was given.
- `lesson` in `engine/lesson.js` now tries one change at a time (a move, a swap, the other fighting style, full HP) and names the one that wins most of 30 similar fights. On variations it had not seen, that change clearly helped in 97 to 100% of cases. It says so when the loss was close, or when no single change would have helped. This line comes first in the report. It takes about 0.1 s on the Mac (0.23 s at most); not measured on a phone.
- Found on the way: most battles play out the same whatever the seed, because few skills roll to hit. The rehearsal before a fight (`rehearse`) therefore often shows 0 or 30 of 30: it is the real outcome, not odds. `similar` shifts the starting turns by up to 20 points to get real variation. The rehearsal itself was not changed; whether it should show odds instead is a design question.
- New checks: `tests/lesson.test.mjs`, `tests/loss-browser.mjs`.
- Evidence: 145 Node tests and 36 browser suites pass on the bundle. 434 live files identical (one picture needed a second download); 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: more of the battle setup fits on a phone, released

Live as Worker version `fc8623a9-c661-47f3-a9ba-2c98ee7da919` (commit ae0e2dc).

- On phones the foe chips above the field wrapped to two or three rows and repeated what stands on the field. They are now one plain line of names, so the field moves up 30 to 95 px. At 390 px the style buttons and the foe skills panel show without scrolling; at 320 x 640 the whole field does.
- On phones up to 360 px wide or 700 px high, the odds sit beside the Fight button. Town fights keep the old bar because they also have a Back button.
- Still below the fold at 375 x 667 and 320 x 640: the style buttons, partly.
- New check: `tests/setup-browser.mjs` (390 x 844, 375 x 667, 320 x 640; an ordinary fight and a boss). CSS only, no rule or save changed.
- Evidence: 143 Node tests and 35 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site. The presentation suite failed once on a too tight limit in the town screen (3 of 56 leaders have a longer line, on the previous release too); its limit now follows the measured worst case.
- Unverified: real players and a real phone.

## 2026-12-26: an even match counts the Advance, released

Live as Worker version `bfb24d16-2774-4bfd-a474-7e0ad6a4583d` (commit a6e61aa).

- "Quái ngang sức" counted the leader's level and the relics, not the Advance, so past level 10 it was won 95 to 100% of the time even without any line-up changes. `evenLevels` now adds two foe levels for each hero in the party who has Advanced. The reunion always counts them, as it does relics. Below level 10 and with "Quái giữ nguyên cấp" nothing changes.
- Harder trips now always match the party, whatever is chosen for ordinary trips; otherwise the easy setting would win them. Their own bonus is +4, +9 and +15 on top (`dareUp`), which keeps the totals of the previous release for an Advanced party. Their buttons show the real foe levels.
- Simulated wins, 100 trips each (tries a few line-ups / no changes): ordinary trips from level 10 95 to 98% / 86 to 94%; side trips 89 to 99% / 77 to 97%; Hard 91 to 97% / 77 to 88%; Very hard 81 to 87% / 64 to 79%; Mad 63 to 77% / 48 to 62%.
- Measured and left alone: the Moat Cup, 92 to 99% per match at the suggested level.
- A trip under way keeps its foe levels. Saves are unchanged.
- Evidence: 143 Node tests and 34 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: harder trips are hard again, released

Live as Worker version `e5a88fae-d06c-4f5a-b4de-e078005c206a` (commit e31b112).

- The first model of the harder trips gave heroes no Advance branch. With branches, which every leader has from level 10, a sensible player won 91 to 100% of Very hard and Mad. Without branches the new simulator agrees with the old one (59 to 75% at +8), so the branches are the cause.
- Foe levels are now +6, +13 and +20 (were +2, +5, +8) and the stars 600, 1,400 and 2,600 (were 300, 800, 1,500). Each trip has its own suggested level (`dareLevel`), shown on the button and used by the town's advice.
- Simulated wins at the suggested level with foes matched to the leader, 100 trips each. Player who tries a few line-ups: Hard 83 to 97%, Very hard 81 to 90%, Mad 67 to 79%. No line-up changes: 73 to 94%, 73 to 82%, 49 to 62%. With foes left at their written level every figure is higher.
- Seals already won stay. A trip under way keeps the foe levels it started with, but pays by the new star table.
- Not changed: ordinary trips past level 10 are also easy once heroes have Advanced (first reunion about 99%).
- Evidence: 143 Node tests and 34 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: after the story, the town names one big goal, released

Live as Worker version `aa8a00e5-2746-42d5-ad1b-d240b247f15b` (commit 7b8d28b).

- After the main story, neither the town nor the ledger mentioned the reunion or the harder trips. The ledger has a new strand, "Các vùng lớn" (16 steps: a first win and three seals in each of the four big places). `nextLand` in `engine/dares.js` picks the target: a place not cleared yet if the leader is ready, otherwise the gentlest harder trip left.
- The strand is only recommended once a big place is cleared and the leader has the suggested level. Pressing it opens the world map at that place, with its harder trips unfolded.
- The ledger percentage now averages eight strands instead of seven, so an existing save can show a slightly different number. No saved data changed.
- New check: `tests/endgame-browser.mjs` (390 and 320 px). `ledger.test.mjs` and `ledger-browser.mjs` cover the new strand.
- Evidence: 142 Node tests and 34 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: the world map leads with the place that matters now, released

Live as Worker version `7db37f44-94f8-4b9f-9851-7fef107c21ce` (commit a9aa31e).

- On a phone, the chapter's destination sat below the marsh, past the first screen. `mapOrder` in `engine/saga.js` now puts one place first and says why: a floor left behind, the main story, somewhere not cleared yet, or the best fit for the leader's level. Other open places follow, locked ones come last. Nothing was removed.
- Harder trips fold into one line under each cleared place, with the seals won so far. The warning is shorter, and on phones only the chosen foe strength shows its explanation.
- New checks: `tests/maporder.test.mjs` and `tests/worldmap-browser.mjs` (chapters I to III and after the story, at 390, 320 and 1280 px). `dares-browser.mjs` opens the fold first.
- Evidence: 141 Node tests and 33 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: Advance is called at the top of town, the guild list introduces everyone, released

Walked through chapter II with a level 10 party at 390 px in Vietnamese: town, Advance, both story talks, the world map, the crypt map and the guild.

Live as Worker version `16317960-23fe-40c6-8239-016367491020` (commit 8b2f6cd).

- Reaching level 10 is the biggest step a hero takes, but its button sat at the very bottom of town. A gold row at the top of the goals now names the hero and opens the choice, one hero after another. The button on the party card stays.
- The guild list showed ten rows that all read "Quest line, 3 steps". Each now shows the hero's own line from `biography`. The three instruction boxes became two sentences, and one line says where that guild's stories start.
- Fixed on the way: at 320 px the gold Advance button on the party cards made the town page scroll sideways.
- New check: `tests/midgame-browser.mjs`.
- Seen but not fixed: on the world map the chapter's destination sits below the marsh, past the first screen on a phone.
- Evidence: 140 Node tests and 32 browser suites pass on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: status badges leave names readable on phones, released

Live as Worker version `597eccf7-f602-4ffe-bc30-efa2e9d0e9e0` (commit 2a3a3dc).

- After the boss freeze, played the game in Vietnamese at 390 px without skipping: 19 whole battles with all 14 bosses and all 56 heroes at levels 3, 12 and 18, then about 14,000 random presses over the town, map stops, stories, side expeditions, arena and settings. No page error, no request failure and no leftover English. These were one-off scripts, not part of the suites.
- On the tall field, status badges moved from over the head to the fighter's feet. Over the head they covered the name of whoever stood in the row above, and the top row's went under the banner. The wide field is unchanged.
- New check: `tests/badges-browser.mjs` at 390 and 320 px. It fails on the previous release.
- Seen but not fixed: a tall hat can still cover the second line of a long name in the row above.
- `looks-browser.mjs` timed out once. Checked that no battle hangs. The check counts back-to-back foe skills as one, and with random parties about a quarter of those battles then show fewer than the two it waits for. It now uses a fixed party and says so if the battle ends first.
- Evidence: 140 Node tests and 31 browser suites pass on the bundle, `looks` after that change. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: long battles pick up the pace, released

Live as Worker version `898ea987-3b97-43aa-b3aa-ef2d54a510f1` (commit 617c1ab).

- Measured on a 390 px screen: a level 1 battle of three against two took 77 seconds at 1x. Estimated over 250 battles each, three foes took about 70 seconds, and one in ten took 90 to 110.
- `pacing` in `engine/pace.js` now warms up: ordinary actions play 1.25x after 10 actions and 1.55x after 24. Ultimates, boss turns and the last blow stay at full length. The result of a battle is untouched.
- The same battle now takes 63 seconds at 1x. The estimate for three foes drops to about 58 seconds, one in ten above 73 to 84.
- The viewing option that turned off the final rush now turns off this too, and is renamed.
- Seen but not fixed: status badges can cover a name when fighters stand close together on a phone.
- Evidence: 140 Node tests and 30 browser suites pass on the bundle. On the public site 434 files match (14 downloads failed on the first pass and matched on the second) and 6 suites pass.
- Unverified: real players and a real phone.

## 2026-12-26: urgent fix, story boss battles froze in Vietnamese, released

Live as Worker version `938186e8-e524-40e9-9bf4-5ed72b4bebe1` (commit 5361404).

- Fault: `stage.js` used `WORDS` without importing it since commit acaaca4 (25 Dec, 22:30). In Vietnamese, the cut-in of an ultimate without its own `vi` text threw an error. Those are the Toll Troll, the Librarian and the Editor. The battle then never ended, "See result" did nothing, and a reload replayed the same battle. English was not affected.
- Reproduced on the public site before the fix.
- Why it was missed: browser suites skipped boss replays or ran them in English, and `tsc` only covers `src`.
- Fix: the import. Also, a fault in the drawing no longer blocks the player: the battle finishes with its decided result.
- New checks: `tests/names.test.mjs` fails on any name used without a definition or import in the game; `tests/bossult-browser.mjs` plays those three ultimates in Vietnamese.
- Evidence: 140 Node tests and 9 browser suites around battles pass on the bundle; the other suites were not rerun for this fix. On the public site the live files match and 4 suites pass, the new one included.

## 2026-12-26: a shorter way back after a defeat, released

Played a defeat, the next start, a win and the return to town on a 390 px screen in Vietnamese.

Live as Worker version `38410751-6a99-4d7a-9831-2fcf3623c64a` (commit 5465e3a).

- After a defeat, "Start a new Journey" stays at the bottom of a phone screen and says what is kept and what starts over. It used to sit below more than one full screen of text.
- The town shortcut "Or fight right away" is offered at the start of every new journey, not only the first. It is still gone after one hire, after a win with the same party, and in dailies.
- The picture of a defeat now shows the companions who fell in that same fight. Until now they were missing from it. Who has to be made up with next time is unchanged.
- The "Corrections (next journey)" heading no longer appears with nothing under it on the win page.
- Evidence: 139 Node tests, 29 browser suites on the bundle (`firststeps-browser.mjs` now covers a defeat). 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: the page after a win, released

A first marsh trip was played to the end from a clean save on a 390 px screen in Vietnamese. Two things stood out: beating the Toll Troll showed the same page as beating a pig, and after every fight the choice of prize was below the fold.

Live as Worker version `5134591c-4006-4f91-bdcf-e6d56c6f624a` (commit 84d900c).

- A beaten boss lies flat on its back with something to say (`content/story/lastwords.js`, 14 bosses in both languages), under "Boss beaten!" and confetti. No bosses die: the Troll still talks in the scene that follows. Two bosses at one table both speak. `j.reward.felled` lists them; older saves without it show the ordinary page.
- On phones the win card is about 200 px tall (was about 340), so the prizes start on the first screen.
- With everyone at full health, Hot supper moves to the end of the list.
- Evidence: 139 Node tests, 29 browser suites on the bundle, one of them new (`victory-browser.mjs`). 434 live files identical; 6 suites pass on the public site, the new one included.
- Unverified: real players and a real phone.

## 2026-12-26: a new player reaches the first fight sooner, released

Played from a clean save on a 390 px screen in Vietnamese. The first fight took 11 taps, past a town screen with four banners and nine places, and the marks on the expedition map (⚡ ▲ ♥ ✦ zZ) were explained only further down the page.

Live as Worker version `dff97ef0-4c57-41e5-afbf-bb5518546285` (commit 8400d47).

- On a first journey the town offers "Or fight right away": the first two at the tavern join and the marsh opens at once. First fight in 7 taps. It is gone after one hire, after a first journey, and in dailies. `quickPair` in `board.js`.
- The bar under the map names every mark that is on the map right now (`markLine` in `crawl.js`).
- In a battle the three viewing options are folded into one line, so the battle log fits on a phone. They are also still in Settings.
- Not changed: hiring by hand, the main story, any number.
- Evidence: 138 Node tests, 28 browser suites on the bundle, one of them new (`firststeps-browser.mjs`). The guild suite caught the shortcut taking over the "join" button; that was fixed before release and 11 suites ran again. 434 live files identical; 6 suites pass on the public site, the new one included.
- Unverified: a real new player and a real phone.

## 2026-12-26: lopsided fighting styles and Advance branches evened out, released

Each hero has two styles and two permanent Advance branches. Over all heroes the two styles were level, but for some heroes one choice was clearly the wrong one. Measured at level 10 with the same friends, foes and seeds for every choice (150 hard fights, 8 runs each), then checked again on 150 other fights.

Live as Worker version `a300942d-f1da-4b73-ae8f-0673c27ccc89` (commit dc5fcd5).

- Six styles got a small extra: Hilda's Dragon Mode (Ward), Fizz's Free Samples (action points), Jack's Scarecrow (Ward), Rune's Broken Cup (harder hit, Slow), Paws's Soft Landing (harder hit, Weaken), Flour's Rolling Start (Soothe). Example: Hilda 73/55 before, 73/64 now.
- Ten branches got a small extra: Legend in His Own Mind, Pure Treasure, Live Bait, The Fair Exchange, Mirror Broker, Unlicensed Experiment, Powder Keg, Fairy Ring, Three Faces, The Long Call. Among these heroes the largest gap was 24 points; most are now within 14 in the second set.
- Paws's Soft Landing is still about 10 points behind, and Zen's and Fizz's second branches 8 to 15. Nothing was made weaker.
- Averages are over many parties. A choice that is weaker on average can still suit a certain party; that was not measured.
- Whole trips (500 per region): within about 1 point of before.
- Style and branch texts are written from the rules, so both languages follow by themselves. `claim` in `abilities.js` is the one edited by hand.
- Evidence: 138 Node tests, 27 browser suites on the bundle; one style (Lance) was put back to its old numbers after that, and 7 of the suites ran again. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: the weakest relics do something now, released

A relic is rare, so a dull one wastes a whole chest. Measured over 120 mixed parties in hard fights by day (12 runs each, 55% wins without a relic): the best relic added 30 points, the Second Helmet 2, the Leaky Pen 6, the Short Fuse and the Stubborn Lantern 8.

Live as Worker version `df945242-1493-4de7-a94d-9a0607f80621` (commit 8791ffd).

- Second Helmet: the healthiest friend takes half of every hit, wherever they stand (it needed a neighbour). Now +25.
- Leaky Pen: splashes Mark and Weaken, on the first hit and every third one after. Now +16.
- Short Fuse: works below 70% HP (was half). Now +17.
- Stubborn Lantern: 25% more damage to dazzled foes by day too. Now +16.
- Boiling Kettle: scalds for 70% (was 40%). A second set of 50 parties, used by the new test, showed it adding 1 point there; now 11, and +18 in the first set.
- The lowest relic now adds 9 points in either set. Whole trips (600 per region): marsh 88 to 89%, crypt 87 to 88%, printing house 81 to 84%, reunion 85 to 87%.
- The swap stall was fine: 20% HP costs about 22 points in the next hard fight and a typical relic pays about 14 in every later one. The chest and iron door were left alone.
- `tests/relic-worth.test.mjs` fails if any relic stops being worth having.
- Evidence: 138 Node tests, 27 browser suites on the bundle; nine of them ran again after the last change, the kettle number. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: harder trips to cleared places, released

The rehearsal made whole trips easier for players who use it. Simulated trips (300 per region): the usual line-up wins 83 to 89%, a player who tries up to eight changes wins 91 to 96%. Making everything harder would hurt the players who do not rehearse, so the harder fights are a choice.

Live as Worker version `78e092b3-577d-4be4-bd2f-751bbbe132ab` (commit 78ce4c3).

- A cleared place offers three harder trips: Hard (foes +2 levels, +300 stars), Very hard (+5, +800), Mad (+8, +1,500). Each opens after the one before it is won there. The best one won is kept as a seal in `state.seals`. Rules in `engine/dares.js`. Daily journeys and side trips have none.
- Simulated wins for the rehearsing player (150 to 200 trips per region): +2 levels 84 to 95%, +4 77 to 85%, +6 67 to 81%, +8 57 to 66%. The +5 of Very hard was not simulated itself. The model does not mix in foes from other places, which these trips do.
- The swap stall was not reviewed this time.
- Evidence: 137 Node tests, 27 browser suites on the bundle, one of them new (`dares-browser.mjs`). 434 live files identical; 6 suites pass on the public site, the new one included.
- Unverified: real players and a real phone.

## 2026-12-26: a rehearsal beside the Fight button, released

Place and style decide a lot, and the setup screen never said so. In 60 sampled fights the starting line-up won 68% on average; the best of 17 line-ups won 95% and the worst 8%.

Live as Worker version `921bbefc-3de4-4bd6-805c-3364389bb684` (commit 5f12594).

- The bar beside "Fight!" now plays the same fight 30 times with other seeds and shows a verdict (safe, good, even, dangerous), wins, and how often the leader falls. After each change of place or style it says better or worse; differences under three wins count as luck and say nothing. Rules in `engine/rehearse.js`.
- It never uses the real fight's seed, spends no dice or time, and the result is not a promise. `battleOpts` in main.js feeds both the rehearsal and the real fight.
- Players can now find better line-ups more easily, so fights will probably be won more often. Not measured on real players.
- One redraw with the rehearsal took 44 to 73 ms in a desktop browser slowed down six times, for a small early fight.
- On phones the "journey ends" line in that bar gives way to the count of leader falls.
- Evidence: 135 Node tests, 26 browser suites on the bundle, one of them new (`rehearse-browser.mjs`). 434 live files identical; 6 suites pass on the public site, the new one included.
- Unverified: real players and a real phone.

## 2026-12-26: road scenes remember, released

Every expedition restarted the same list of road scenes from the same seed. A second trip to the same place in one journey told the same stories in the same order.

Live as Worker version `2348c1c6-6445-4ee3-84d9-3e0778609d7d` (commit ef2caa7).

- `state.told` keeps when each scene was last met and what was chosen, between journeys. New scenes come first, then whichever was met longest ago. Town places use the same rule. Daily journeys ignore it, so they stay equal for everyone.
- Eight wayside scenes have a sequel (`content/story/sequels.js`), offered once at least three other scenes have passed. Its first line depends on what the player chose the first time.
- Measured with a model of two journeys, three marsh trips each and four road scenes per trip: repeats fell from 69% to 9%, and the first repeat moved from the 5th scene to the 22nd (median).
- Evidence: 133 Node tests, 25 browser suites on the bundle; `crawl` now plays one sequel. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: every trade has its own idea at the rest stop, released

The rest stop always had the same text and the same two buttons, sleep or train, and the party's health gave the answer.

Live as Worker version `7c132d31-562b-4eba-8990-43ef0cca5462` (commit 5aa74d1).

- The party now sits around a fire drawn in code, one of them says something, and the opening line varies between four.
- Sleep and train stay. Each different trade in the party adds one idea: Brandisher keeps watch (others +75%, the guard nothing), Flailer fights a tree (three times the training XP, alone), Poker reads the stone (whole floor shown, +20%), Muddler cooks (+35%, sooner in the next fight), Plinker climbs (+35%, two stops farther), Skulker knows a shortcut (+35%, no time passes), Galloper tells a story (+35%, everyone closer). An idea that would do nothing is left out. Rules in `engine/fire.js`, words in `content/story/fire.js`.
- Balance: 1,500 simulated trips per region with guard and cooking in use: no region moved by more than 0.1 points. The other five are not in the simulation.
- Evidence: 129 Node tests, 25 browser suites on the bundle; `crawl` now tries every idea of its party. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: a fallen leader comes back upset, and waits in town, released

After a lost journey the hero who fell was left out until the player found a small "Make amends" button in the character book. Pressing it did everything at once, with no scene and no choice, and nothing in town mentioned it.

Live as Worker version `feadf453-5ef9-439b-81fd-ac9127fa108b` (commit 95bc7f0).

- Every Wary hero now waits at a fixed place in town, with a heart on the map (another mark can cover it when two people wait at one place). The leader pick and the end screen say where. Each trade has its own complaint and its own reply.
- Two ways: say sorry (a Charm roll, needs 5; free if it works, one watch if not) or buy dinner (always one watch, and the hero grows closer to the leader). Both always end the quarrel. The hero then joins the party, or the bench if it is full. Rules in `engine/amends.js`, words in `content/story/amends.js`.
- The old button remains only when fewer than three heroes are ready, so a new journey can always start. Daily journeys show no quarrels.
- Evidence: 126 Node tests, 25 browser suites on the bundle, one of them new (`amends-browser.mjs`, 390 and 320 px). 434 live files identical; 6 suites pass on the public site, the new one included.
- Unverified: real players and a real phone.

## 2026-12-26: a third idea after every ordinary win, released

Every ordinary win ended with the same two choices, heal 35% or a little XP, and the party's health always gave the answer.

Live as Worker version `25f5df4a-df5b-432b-87ad-58d6df550116` (commit 3c42ad5).

- A third choice now changes from fight to fight and never repeats twice in a row: look after the most hurt fighter (+80%), warm up for the next fight, see one stop farther on this floor, wait for morning (+15%, one watch), teach whoever is behind (three times the XP), or bring two fighters closer. Each comes up only when it makes sense. Rules in `engine/camp.js`, words in `campCard`. Fights that give a relic keep their choices.
- Balance, 1,500 simulated trips per region before and after, with a sensible player using two of the six (look after one, warm up): marsh 87 to 88%, crypt 88 to 88%, printing house 81 to 81%, reunion 83 to 85%. The other four are not in the simulation.
- Evidence: 122 Node tests, 24 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: a new hero makes an entrance, released

Found by playing one guild quest line at phone size. After three steps the unlock was a line of text under the same picture as every other step, with the way into the party below the fold. Step 2 named a task and had no button.

Live as Worker version `ef2175f2-683c-46e3-98d0-e0bbb55a6ac0` (commit 19259bc).

- The unlock now shows the hero's large picture, name, role, how the story ended, the ultimate and both fighting styles, with sound and confetti, then who to swap them with. `welcome` in `board.js`. Reuses the ultimate pictures.
- Step 2 has a button to each place where the task can be done. It selects the place on the map and spends nothing.
- Evidence: 120 Node tests, 24 browser suites on the bundle; the guild suite unlocks all 50 heroes. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: the mopping-up is hurried, released

Counted over 600 simulated ordinary fights at levels 1, 5, 10 and 15: a fight lasts an estimated 50 to 58 seconds at 1×, and 7 to 12 of its turns are spent on the last foe standing, when the result is no longer in doubt.

Live as Worker version `757012c5-687f-4abd-ad54-80b94417eae2` (commit dd5ea22).

- Once one ordinary foe faces two or more friends with clearly more health, the replay runs 2.2 times faster and shows "Mopping up". Ultimates, a boss, and the last blow always play in full. A fight that starts with a single foe is never hurried. Rules in `engine/pace.js`.
- Only the showing changes. The fight is decided before it is shown, so results are the same.
- Estimated saving: 5 to 8 seconds per fight at 1×, about 2 at 2×. Of 529 hurried fights in the sample, one was not won.
- A checkbox beside the camera option turns it off.
- Evidence: 120 Node tests, 24 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: fighting styles right under the field, released

On a phone the setup screen showed the field and the Fight button, while the choice of fighting style sat in cards below the fold, so it was easy to start every fight without knowing it existed.

Live as Worker version `78dde747-debf-405b-aa6b-dd839c466e36` (commit def6cff).

- Up to 820 px wide, three buttons sit under the field: face, current style, and who that fighter hits first. A tap switches the style, moves the fighter to that style's place and says in one line what the style does. The full cards stay below. Wider screens are unchanged.
- At 320 px wide the buttons still need a short scroll.
- Evidence: 118 Node tests, 24 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: a picture on the last page, released

The end of a journey was a page of text, and a winning player read that levels and relics start over just above the button that keeps them.

Live as Worker version `bdcdaa4d-c5a8-430b-823b-93fe69e7694a` (commit dc30d42).

- The last page opens with a picture: the place, the party, and on a win the guardian knocked over. On a loss the fallen lie down and the first foe of the last fight stands. It reuses existing art. `lastPicture` in `screens.js`; `J.over` now also keeps `at` and `foe`, and older finished saves still open.
- Score, foes, stops and relics are four figures in a row.
- "Carry on with this party" and "Start a new Journey" each say what they keep and what they reset.
- Evidence: 118 Node tests, 24 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: party health above the map, released

Found by playing one marsh expedition at phone size: the map screen opened with two banners about things to do back in town, and the party's health was far below the map, though it decides whether to fight or rest.

Live as Worker version `389b6a6b-6829-400a-800b-667e3efa52f8` (commit 9267f82).

- Screens up to 820 px wide show each fighter's face, health in percent and a bar above the map, red below 40%, and the relics carried in one row. Wider screens keep the full panel beside the map.
- During an expedition the main story and the leader's story appear only when they can move forward there.
- Evidence: 118 Node tests, 24 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: the person you came for is the bright button, released

Found by playing from the title to the first win at phone size. At the library, where the guide sends every new player, the gold button opened the day's side event and spent a watch. The main story was a small purple button above it.

Live as Worker version `7c89d6e9-8f3e-4102-b116-e0af40d3ff8a` (commit 8c77c06).

- Whoever is waiting for the player at a place (main story, leader's story, guild quest) now has a wide button with their picture, their name, which story it is and what it costs: nothing, or one watch for a guild quest. The first one is gold.
- The day's own event stays below in plain colours as "Look around instead · 1 watch".
- Evidence: 118 Node tests, 24 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real new players and a real phone.

## 2026-12-26: The Villains' Reunion, released

Levels 12 to 20 had no place of their own.

Live as Worker version `954e2fa2-2ed4-4efe-96b8-c226b1bd686d` (commit 58dce35).

- A new region at the gate for leaders of level 12 or more: three floors, a guardian at the end of each, two together at the last table. The guests are drawn from all 14 guardians and change with every trip. A win gives 3,000 stars and a place among the guild honours. The background is the existing tavern picture.
- Even matches were not even: simulated parties carrying three to five relics won 94 to 100%. Foes now also rise one level for each relic carried in, which gives 89 to 98% on the older regions with five.
- The reunion: simulated wins 78 to 89% from level 12 to 20 with five relics. With none, 68 to 82%, measured before the last two guardians were seated apart.
- Both fight styles of every hero were measured again: mean gap 4.4 points. Three heroes are over 10 and none reached the 17-point test limit, so no kit changed.
- Evidence: 118 Node tests, 24 browser suites on the bundle, the new `reunion` suite among them. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: new roads and tough foes with traits, released

Found while studying levels 10 to 20: carrying on after a win drew exactly the same map, with the same creatures.

Live as Worker version `775a7ec4-0ebd-4956-82c9-8a745a884624` (commit 9852c7f).

- Every trip after a win now has new roads. A journey's first trip keeps its old map, and so do saves already inside one.
- Even match: three of the six kinds of creature on a floor come from other places, out of 100.
- Even match: each tough fight has one of six traits (shield wall, quick feet, payback, quick healers, prickly, well drilled), shown on the map before the choice. They have 5% extra HP instead of 15%, to pay for it.
- Side trips on an even match stay one level lower. Simulated wins from level 8 to 20: 71 to 87%.
- Evidence: 115 Node tests, 23 browser suites on the bundle. 434 live files identical; 6 suites pass on the public site.
- Unverified: real players and a real phone.

## 2026-12-26: level 20 is the top, released

Asked for by the owner: level 20 should be the maximum, and heroes should keep levelling after the Advance.

Live as Worker version `3bf3beaf-57ad-46bb-9505-44b2df97f06c` (commit 96ab092).

- Levels run to 20 on a curve that keeps getting steeper. The first ten cost what they did. Simulated parties gain about five levels past 10 in a three-floor region, so 20 takes about three of them. XP saved beyond level 10 now counts.
- Level 15 starts every fight with 25% more of the ultimate. Level 20 keeps 40% of it after use, with a golden outline in battle.
- Even match: from level 4 the gate map can lift foes to the leader's level for more XP and stars. It is on by default past level 10 and off in daily journeys. Simulated wins from level 8 to 20: 70 to 86%.
- Evidence: 113 Node tests, 23 browser suites on the bundle, the new `levels` suite among them. 434 live files identical; 6 suites pass on the public site.
- Unverified: how long 20 levels feel to real players, and a real phone.

## 2026-12-26: rare, visible relics, released

Asked for by the owner: fewer relics, because one after every battle fills the five places at once, and relics with their own pictures and effects strong enough to matter.

Live as Worker version `595aa0ec-e109-43f5-96be-c84424477d2d` (commit ef961ef).

- Ordinary fights no longer give relics. Tough fights, guardians, chests, iron doors, the swap stall and some meetings do. The map holds fewer chests, doors and stalls. Simulated parties collect 3 in the marsh and 4 on three floors, the guardian's included; before, every battle offered one.
- All 24 relics have new rules built around a moment you can see: the jar bursts after five harmful statuses, the first hit of each hero lands triple, a Ward throws quills. One relic alone adds 3 to 10 points to the win rate of an even fight, about double the old set.
- Every relic has a picture drawn in code (`relic-art.js`) and its own animation in battle (`relic-fx.js`).
- The Printing House starts one level lower, to make up for fewer relics. Simulated wins: marsh 85%, crypt 84 to 87%, Printing House 74 to 81%, side trips 74 to 90%.
- Evidence: 111 Node tests, 22 browser suites on the bundle, the new `relics` suite among them. 434 live files identical; 6 suites pass on the public site.
- Unverified: how it feels to real players, and a real phone.

## 2026-12-25: Safari pass and lighter first load, released

The game was played in WebKit, Safari's engine, at iPhone size: a whole marsh expedition with a win, no script errors, nothing wider than the screen. This Mac has no Xcode, so no iPhone simulator was used.

Live as Worker version `580500ee-5634-4185-9162-5c04c3042189` (commit 5360e78).

- Opening the list of destinations fetched about 100 foe pictures (over 3 MB) for side trips still folded away, and the marsh foes queued behind them. They now load when the list is opened, and the common foe sheet loads first.
- Safari drew the language box 27 pixels tall; it is 36 to 40 now. Boxes for save codes use 16 px text, because iPhones zoom the page in on anything smaller.
- Evidence: 108 Node tests, 21 browser suites on the bundle. 434 live files identical; 7 suites and a WebKit expedition pass on the public site.
- Map stops slid a little when pressed, because the shared button nudge replaced their centring. Fixed and tested.
- No image generation. Unverified: a real iPhone, including sound and touch.
- Next ideas: heroes near the style-gap limit (Dame Hilda, Wick).

## 2026-12-25: choices on the expedition map, released

Measured on the first forking maps: 40 to 60% of forks offered two stops of the same kind. Fights now show different spoils, all roads before a guardian meet at one camp, a swap stall joins the stops, and every region draws from its own meetings plus ten shared ones (four new). Forks between equal stops are down to 2%.

Live as Worker version `ad5f0d91-a261-444a-bb62-ecc3986ad8c7` (commit 8013f96).

- Simulated wins, 600 expeditions each: marsh at level 1 88%, crypt at 3 and 4 88 and 90%, Printing House at 5, 6, 7, 9 72, 77, 81, 85%, side trips at their advised level 80 to 93%.
- Evidence: 108 Node tests, type check, 21 browser suites on the bundle. 434 live files identical, 8 expedition suites pass on the public site.
- No image generation. Unverified: real phones, iPhone Safari, balance with real players.
- Next ideas: iPhone Safari; heroes near the style-gap limit (Dame Hilda, Wick).

## 2026-12-25: expeditions are forking maps, released

The player did not enjoy walking the dungeon tile by tile and asked for branching events, keeping the auto battle as it is. Each floor is now a map of stops with paths that split and join. Battles did not change. Guide: the expedition paragraphs in [the release guide](../proto/README.md).

Live as Worker version `a135e3d9-c540-42df-945b-0057bbd13781` (commit 5ce6d48).

- New `path.js` replaces `delve.js`. Stories, quests, relics, falls and saves carry over; a journey saved inside the old maze opens on the same floor.
- Side trips had no meetings of their own, so six were written for them (`WAYSIDE`).
- Whole expeditions, simulated 600 times with random parties: marsh at level 1 86%, crypt at levels 3 and 4 84 and 88%, Printing House at levels 5, 6, 7, 9 68, 72, 77, 83%, side trips at their advised level 79 to 91%. Before: 92, 83 and 87, 74, 77, 79, 84, and 77 to 95%.
- Evidence: 108 Node tests, type check, 21 browser suites on the bundle. 8 suites that walk expeditions pass on the public site, and the live media and code match the build.
- No image generation.
- Unverified: real phones, iPhone Safari, balance with real players, how long a floor feels.

## 2026-12-25: every foe's skill has its own picture, released

108 foes each got a skill effect drawn from code, and battle pop-ups are all in Vietnamese. Live then as Worker version `8b6fa313-4e5c-4f27-8d1f-f63885f2f4e3` (commit acaaca4). Evidence: 105 Node tests, 21 browser suites, 434 live files identical, 16 suites on the public site (one timed out at first and passed when run alone).

## 2026-12-25: difficulty restored, animations switch, released

Two balance releases had made the game easier, so every foe now deals 8% more damage (`BITE` in `sim.js`). The player also reported that Brave on their Mac shows no animations. The cause was the Mac's Reduce Motion setting, which the game follows. The title screen now says so and offers a button, and Settings has an Animations choice. Guide: "Animations" in [the release guide](../proto/README.md).

Live as Worker version `1ecc4475-9ba1-4042-a592-0623f5752969` (commit 9b7c2c7).

- Whole expeditions, simulated 600 times, two releases ago and now: crypt at level 3 80 and 83%, at level 4 83 and 87%; Printing House at levels 5, 6, 7, 9 74, 75, 77, 79 and 74, 77, 79, 84%. The marsh stays easier at level 1: 88 and 92%. More HP was tried first; it moved little and makes battles longer.
- Sir Pincers' first style fell behind when foes hit harder (57 against 76% in the style test), so its skill also gives Soothe.
- Evidence: 100 Node tests, type check, 20 browser suites, 15 suites on the public site. 434 live files identical; two differed on the first download and matched on a repeat.
- No image generation.
- Unverified: Brave itself (tests run in Chrome with Reduce Motion emulated), real phones, iPhone Safari, balance with real players.
- Next ideas: foes' skills share the effects of hero skills and could get their own; iPhone Safari; the style test leaves little room for some heroes (Dame Hilda, Wick).

## 2026-12-25: both fight styles worth picking, released

Seven heroes had one fight style more than 10 points better than the other, measured with the same friends, foes and dice. The worst was Burrow (`burrow`) at 81 and 60% wins. Skills changed for 16 heroes. No gap is above 10 points now and the average gap fell from 6.1 to 3.7.

Live as Worker version `9d1d2698-46b6-42da-b0d0-d0a84a3d0925` (commit a57b8af).

- Changed skills, by id: burrow, hop, forge, pincers, wisp, briar, lance, dawn, cog, honey, jack, cliff, chord, fizz (rules in `content/arts.js`), and hilda and bardolph (`sim.js`). Bardolph's Heckle now also reaches foes beside the target.
- `tests/heroes.test.mjs` plays both styles of every hero and fails at a gap of 17 points or more. It fails on the previous kits (`hop`).
- The game got easier again. Simulated whole expeditions over the last two releases (600, 400, 400 runs): marsh at level 1 88, 91, 93%; crypt at level 3 80, 84, 88%; Printing House at level 5 74, 79, 81%.
- Evidence: 100 Node tests, type check, 19 browser suites, 14 suites on the public site. 434 live files identical; three differed on the first download and matched on a repeat.
- No image generation.
- Unverified: real phones, iPhone Safari, balance with real players.
- Next ideas: bring the difficulty back to where it was before these two releases (`GRIT` in `sim.js`, or boss HP); foes' skills share the effects of hero skills; iPhone Safari.

## 2026-12-25: heroes closer in strength, released

Simulated losses were mostly at the last boss, and they depended heavily on which leader was on offer: 47% wins with the weakest and 89% with the strongest. HP and power changed for nearly every hero, a few kits changed, and Brandishers (the shield class) now take 20% less damage. The range is 64 to 85%. The hero page has a new line with the class and its trait. Guide: "Hero strength" in [the release guide](../proto/README.md).

Live as Worker version `cba6dc75-e86c-4054-babb-51788622d29b` (commit fd54109).

- Changed kits: Sir Reginald (both skill styles, stronger ultimate), Bardolph, Cog Seven, Roar IX, Kit Wing, Snow Bell and June Bloom. Reginald's second style no longer swaps places; it shields himself and the most hurt friend, then draws attacks.
- `tests/heroes.test.mjs` fails when a leader drifts 20 points or more from the average.
- Balance, simulated whole expeditions, before (600 runs) and after (400): marsh at level 1 88 and 91%, crypt at level 3 80 and 84%, Printing House at level 5 74 and 79%, at level 7 77 and 86%. The game is a little easier overall. In the last cup match an average team wins 73 to 83% at level 10, but only 26 to 36% at level 9, before Advance.
- Evidence: 99 Node tests, type check, 19 browser suites, 14 suites on the public site. 434 live files identical; two of them differed on the first download and matched on three repeats. `chronicle` now expects the extra line on the hero page.
- After the full browser run one Vietnamese sentence was reworded; the Node tests and two suites ran again on the final build.
- No image generation.
- Unverified: real phones, iPhone Safari, balance with real players.
- Next ideas: some heroes have one fight style much stronger than the other (Prince Hop, Forge Flint, Cog Seven); foes' skills share the effects of hero skills; iPhone Safari.

## 2026-12-25: every ordinary foe has a skill, released

Ordinary foes only had a basic attack. Each of the 108 kinds now has one skill of its own, named after its joke in the beast book, with different rules from every other. The setup screen lists them under "What the foes can do", a violet bar under each foe shows how close the skill is and a "!" when it is ready, and the beast book has it on each page. Guide: "Foe skills" in [the release guide](../proto/README.md); content in `proto/content/tricks.js`.

Live as Worker version `426904c7-6c66-4e96-9c6d-d7cb7cd95ac1` (commit 78f35a3).

- The small bar under ordinary foes used to fill with ultimate gauge they could never spend. It now shows the skill.
- Extra HP for ordinary foes went from 25 to 15% to pay for the skills.
- Balance, simulated whole expeditions, before (300 runs) and after (600): marsh at level 1 83 and 88%, crypt at level 3 81 and 80%, Printing House at level 5 72 and 74%, side trips at the advised level 81 to 90 and 82 to 93%. The cup changed by up to 9 points per match in either direction. Three coast creatures (Sand Flea, Bottle Genie, Pirate Gull) were toned down after the first run; their trio is still about 10 points harder than before.
- Evidence: 96 Node tests, type check, 19 browser suites, 434 of 434 live files identical, 14 suites on the public site. Three older tests depended on the exact course of one battle and were changed: `checks` and `muster` now weaken the party on purpose instead of relying on a seed, `presentation` opens a hero's moves by id.
- No image generation.
- Unverified: real phones, iPhone Safari, balance with real players.
- Next ideas: the Printing House is still the hardest place; foes' skills share the effects of hero skills and could get their own; iPhone Safari.

## 2026-12-25: bosses turn the tables, released

Eleven of the 14 bosses had no ultimate and fought the same way from start to finish. All 14 now have an ultimate and a turn of their own: below half HP the boss speaks a line, drops harmful effects, does something at once and swaps its basic attack. The setup screen lists both moves. Guide: "Bosses" in [the release guide](../proto/README.md); content in `proto/content/bosses.js`.

Live as Worker version `1174c7d4-6bbf-4790-a860-ab0d25ac2ca4` (commit 6d8aa72).

- Also fixed: on a phone, the words of a foe's ultimate lay over its picture; a field paused during a cut-in now follows a turned phone. Paused in the middle of a blow, it still waits for the blow to end.
- Evidence: 92 Node tests, type check, 18 browser suites on the bundle or source. After the last change (the pause fix) the Node tests and eight of those suites ran again. 434 of 434 live files identical, 13 suites on the public site.
- Balance, simulated whole expeditions at the advised level, before and after: marsh 84 and 85%, crypt 90 and 85%, Printing House 81 and 77%, side trips 86 to 93 and 83 to 90%. Bosses lost the 25% extra HP other foes have, to pay for the turn.
- No image generation. The Guild Inspector's picture is cropped from the existing `cast.webp`; ten bosses use their 256 px field picture in the cut-in, which looks softer than hero art. Larger pictures can replace them in `splash` (`ultimate.js`).
- Unverified: real phones, iPhone Safari, balance with real players.
- Next ideas: ordinary foes still have no skills at all; the Printing House is the hardest place; iPhone Safari.

## 2026-12-25: newcomers catch up, released

A companion recruited mid-journey used to start from the journey's starting level (level 1 without story bonuses), even next to a level 7 leader. They now join at most two levels below the leader, and the hire buttons show the level. The how-to text now shows the Arena's real level cap.

Live as Worker version `a21db162-9dbc-485b-939a-5177a587c7b5` (commit 4c66d68).

- Evidence: 88 Node tests, type check, 17 browser suites before release, 433 of 433 live files identical, 13 suites on the public site.
- Whole expeditions simulated with wounds, relics and bosses, at the advised level: marsh 84%, crypt 90%, Printing House 81%, side trips 86 to 93%. The 25% extra foe HP did not make expeditions harder than before the signature moves. A level 1 companion beside a level 5 to 9 leader cost 3 to 8 points of win rate.
- Reaching level 7 by practice alone needs the full cup; levels past that come from expeditions. No change was needed there.
- Unverified: balance with real players, real phones, iPhone Safari.
- Next ideas: ultimates in battles against one small beast; the Printing House losing more fights than the other places; iPhone Safari.

## 2026-12-25: turning a phone mid-battle, released

The field kept its old shape when a phone was turned. It now rebuilds between two actions, also while paused, and at once on the setup screen. On a phone on its side the whole field fits under the header. Night, Dazzle and dark-arena texts no longer say ultimates can miss. Stacked notes over a fighter no longer cover the damage number.

Live as Worker version `895d67c5-b9b9-4fec-b2c3-91ee60d902ab` (commit 621883d).

- Evidence: 87 Node tests, type check, 17 browser suites before release, 433 of 433 live files identical, 13 suites on the public site. The turn itself is tested by resizing desktop Chrome on the source server (`tests/rotate-browser.mjs`).
- Unverified: turning a real phone, iPhone Safari.
- Next ideas: levelling speed on a second journey with the cup's practice cap; ultimates in battles against one small beast; iPhone Safari.

## 2026-12-25: ultimates that land, released

The person found ultimates unimpressive in effects, impact and graphics. Changes (guide: "Ultimate scenes" in [the release guide](../proto/README.md)):

- Impact: stronger ultimates for all guild heroes and most founders, and an ultimate never misses. The party starts with 30 gauge. Foes have 25% more HP to compensate.
- Field: nine scenes drawn in code (`proto/spectacle.js`), dimmed field, flash, shake, a short freeze on the blow, large numbers and a damage total. New charge and boom sounds.
- Cut-in: new opening, speed lines, blurred art backdrop, large crest and title animation. Existing art only.
- Boss ultimates now show their description in Vietnamese.

Live as Worker version `2a61a0d9-7dc2-42bd-83a0-5ce161ca5b4d` (commit c2a23b7).

- Evidence: 87 Node tests, type check, 16 browser suites before release (the last text fix was followed by the Node tests and five of the suites), 433 of 433 live files identical, 13 suites on the public site. `muster` first timed out loading the public page (4.5 s limit), then passed three times in a row.
- Balance, simulated: mean win rate per hero and style 0.876 before, 0.894 after (0.51 to 1.00). Ultimates per town brawl 0.97 before the starting gauge, 1.70 after. Battles against one small beast still rarely see one.
- Frame time stayed at 17 ms with the processor slowed six times in desktop Chrome.
- Unverified: real phones, iPhone Safari, how the new sounds feel, balance with real players.

## 2026-12-25: signature moves released

Every one of the 50 guild heroes now has its own skill, ultimate and pair of fight styles (`proto/content/arts.js`, guide in [the release guide](../proto/README.md)). Before this, 18 groups covering 37 heroes shared both skill and ultimate. `tests/arts.test.mjs` fails if two heroes share the same rules, ignoring numbers.

- Silence now also removes the side effects of basic attacks, and disrupt costs units without a skill 35 action points. No foe has a skill, so both did almost nothing to foes before.
- Live as Worker version `32f2e9de-0957-4d95-8f13-ad1ea96503cd`.
- Evidence: 85 Node tests, type check, 15 browser suites on the bundle, 433 of 433 live files identical, 13 browser suites on the public site.
- Balance, simulated: mean win rate per hero and style 0.824 before, 0.876 after. Range 0.51 to 0.99.
- Unverified: real phones, iPhone Safari, balance with real players.

## Mudwick Muster v2 · The town ledger

- UI only. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `99303dae-2c7d-458e-8842-baeea6a92bee`, built from `bb58628`.
- **To do** in the town title opens a page with seven strands: main story, leader stories, guild heroes, the Moat Cup, side expeditions, friendships and the beast book. Each shows progress, the next step and a button that goes there. After the main story the ★ banner names one suggested strand instead of a general line. The count of unlocked heroes moved from the town title into this page. See `engine/ledger.js`, `ledger-ui.js` and the [v2 guide](../proto/README.md). Saves are unchanged. Daily journeys have no ledger.
- 82 Node checks, TypeScript and 15 browser suites passed on the bundle. All 433 live assets and media files matched it, and thirteen suites passed on the public URL. Before the release the main story suite caught that the banner opened the ledger instead of the guild board during chapter 3, and this was fixed. No image generation. Physical phones and pacing with people remain untested.
- Ideas for the next round: rotate a phone during a battle, try the game in Safari on an iPhone, and simulate how fast a second journey levels with the cup's practice cap.

## Mudwick Muster v2 · The Moat Cup

- Rules, story and UI. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `a3de8cd7-8fc3-4fad-b411-cfb6a9c239e5`, built from `99a470b`.
- The Arena used to repeat one fight. It now also offers ten cup matches with their own teams, house rules, ringside lines and one-time prizes. Matches 3, 6 and 10 raise the practice level cap to 5, 6 and 7 for good. Practice partners change every day from the second day and stay one level below the leader. Cup and practice wins now fill the beast book. Daily journeys keep the old Arena. See `content/story/cup.js`, `engine/cup.js`, `cup-ui.js` and the [v2 guide](../proto/README.md). The dm2 save gains `cup`.
- Simulated over 600 fights per match with random parties at the suggested level, the win rate falls from 92% to 69%. The faster levelling on later journeys was not simulated across a whole journey.
- 79 Node checks, TypeScript and 14 browser suites passed on the bundle. All 433 live assets and media files matched it. Twelve suites passed on the public URL. The presentation suite failed three of five live runs because its limit for the height of the phone goals was 330 px and one leader's long English title takes 340. The limit is now 350 and the game was not changed. No image generation. Physical phones and pacing with people remain untested.

## Mudwick Muster v2 · Quicker battles and a compact town on phones

- UI only. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `31db9b17-366a-45cb-815f-7657b4e310d6`, built from `e0eeb76`.
- Fixed: a battle paused itself when a status word appeared under a resting mouse, because its tooltip opened. A hover now needs the pointer to move. See `kw.js`.
- Fixed: the battle camera always pushed the leftmost fighter to the edge and left half of the field empty. It now follows the actor within the edge of the field.
- Pauses around each action at 1× are shorter, mostly for walking. See `PACE` in `stage.js`. The two test battles in the Arena took about 71 s.
- On phones the goals above the town map take two or three short rows, and hiring comes first while the party is short. The town map starts about 110 px higher for a new player at 375 px.
- 74 Node checks, TypeScript and 13 browser suites passed on the bundle. All 433 live assets and media files matched it, and eleven suites passed on the public URL. The presentation suite now covers the resting mouse and the height of the goals. Rules and saves are unchanged. No image generation. Physical phones and pacing with people remain untested.

## Mudwick Muster v2 · Upright battlefield on phones

- UI only. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `8e59555a-f3db-4f19-9ccd-ee8f148f98c3`, built from `486a6fd`.
- Screens under 560 px wide draw the battlefield upright, about twice as tall, with fighters about twice as large. Names wrap under the health bars. The fight bar on the setup screen has its own background. Wider screens are unchanged. See `SHAPES` in `stage.js`.
- The town map now loads from the title screen. Night, marsh and dungeon art load in town, and battle poses load after the town map.
- 74 Node checks, TypeScript and 13 browser suites passed on the bundle. All 433 live assets and media files matched it, and eleven suites passed on the public URL. The presentation suite now checks the upright field and the early town map. Rules and saves are unchanged. No image generation. Physical phones, and rotating a phone during a battle, remain untested.

## Mudwick Muster v2 · Side storylines and the beast book

- Story, rules and UI. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `76f3104c-3e0a-4788-833b-872cf0209cbd`, built from `5d2ec99`.
- The 30 side expeditions now form five storylines of six places. Each has someone asking for help, an outcome per place, an ending and one lasting help for ordinary journeys. The beast book has a page for each of the 100 creatures. See `content/story/errands.js`, `content/story/beasts.js`, `engine/errands.js`, `errands-ui.js` and the [v2 guide](../proto/README.md). The dm2 save gains `beasts`. Earlier wins count.
- Callings now write a line in the battle log in both languages.
- Simulated over 3,000 boss fights, the win rate is 76.5% without help and 88.4% with a full-health start, one extra relic and 10 action points together. The +40 XP was not simulated.
- 74 Node checks and TypeScript passed. All 433 live assets and media files matched the build. Eleven browser suites passed on the public URL (main story at 375 px only). The errands and expeditions suites failed once in the first minute after the deploy, while one file still differed at the edge, then passed four times each. The errands test also gained a missing wait. No image generation. Physical phones and pacing with people remain untested.

## Mudwick Muster v2 · Calling balance

- Rules only. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `b067e412-61d2-4cde-94f6-89a6365cd176`, built from `71739d0`.
- All 112 callings were simulated over 900 fights each, as leader and as ally. The eight weakest now add 3 to 14 points to the win rate. Honest Troubadour, Spore Piper and Mother Dough were reduced and now add 25 to 31. See `content/advance.js`. Saves are unchanged.
- 70 Node checks and TypeScript passed. All 433 live assets and media files matched the build. The expeditions, transfer, bonds, falls, guilds, presentation, crawl, chronicle, muster and main story (375 px) browser suites passed on the public URL. The strongest calling left is Spice Physician at about 30 to 35 points. Physical phones and pacing with people remain untested.

## Mudwick Muster v2 · Two callings per hero, side expeditions and saves on another device

- Rules, art, story and UI. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `0863b33b-be56-4542-8f40-f9faaf9f580a`, built from `8bc453f`.
- Codex added two callings with art for each of the 56 heroes, 100 creatures and 30 side expeditions. See `content/advance.js`, `content/bestiary.js` and `content/expeditions.js`. A player can also carry a save to another device by code or file. See `engine/transfer.js` and the [v2 guide](../proto/README.md).
- Fixed before release: expedition backgrounds missing from the bundle, callings that lowered the win rate (Cheese Trap, Lily Pad Acrobat, Lantern Haunt, Harbour Mooring), scraps of neighbouring art on eight sprites, and unclear calling text. Picks made under the shared callings move to `oldAdvances` and each hero can choose again once. The dm2 save gains `callings`.
- 70 Node checks and TypeScript passed. All 433 live assets and media files matched the build. The expeditions, transfer, bonds, falls, guilds, presentation, crawl, chronicle, muster and main story (375 px) browser suites passed on the public URL. The falls suite first failed at random because its random party sometimes won the staged defeat. The test now sends the leader alone at 1% HP.
- In 900 simulated fights each, the four adjusted callings raise the win rate by 3 to 26 points. The strongest callings add 35 to 41 points and were left alone. No image generation. Physical phones and pacing with people remain untested.

## Mudwick Muster v2 · Friendships

- Rules, story and UI. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `6e03bea5-6621-4364-936b-bb16ffea15ef`, built from `0f6802b`.
- Two heroes who win two fights together can talk, and the player picks one of two habits for the pair. The four habits are cover, relay, side by side and avenge. Friendships persist across journeys and never decrease. The daily journey ignores them. See `content/story/bonds.js`, `engine/bonds.js` and `bonds-ui.js`. The dm2 save gains an optional `bonds` record. Rules are in the [v2 guide](../proto/README.md).
- 60 Node checks and TypeScript passed on the release copy. The friendships, falls, guilds, presentation, crawl, chronicle, muster and main story browser suites passed on the public URL. Friendships and the main story also ran at 375 px. Live JS and CSS matched the build.
- Simulated over 1,500 fights with all three pairs sharing one habit, the win rate rises from 82.5% to between 84% and 90%. No image generation. Pacing with people and physical phones remain untested.
- Not in this release: the uncommitted side expeditions, creatures and Advance art in the working tree.

## Mudwick Muster v2 · Dice checks and lost journeys

- Rules, story and UI. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `b65222f7-6e79-4a16-ac89-b9b0355a7873`, built from `0b1ab14`.
- Encounter choices can ask one hero for a dice check. Class and level add to the roll, 6 always works, 1 always fails, and a failure gives the hero who tried 15 XP. See `engine/checks.js` and `checks-ui.js`.
- A lost journey opens one of eight scenes and a gift for the next journey. See `content/story/falls.js`, `engine/falls.js` and `falls-ui.js`. The dm2 save gains an optional `falls` record. Rules are in the [v2 guide](../proto/README.md).
- 56 Node checks and TypeScript passed on the release copy. The falls, guilds, presentation, crawl, chronicle, muster and main story (375 px) browser suites passed on the public URL. Live JS and CSS matched the build. No image generation. Pacing with people and physical phones remain untested.
- Not in this release: the uncommitted side expeditions, creatures and Advance art in the working tree.

## Mudwick Muster v2 · English and Vietnamese story rewrite

- Codex · narrative and localization. Released on [mm.hgnlab.org](https://mm.hgnlab.org/) as `e6a11f0d-a410-4eaf-bf54-78142bd0b146`. The release uses the rules and assets from `014e8a8` with the new text. Save format `dm2`, story IDs, branches and rewards are unchanged.
- Updated `proto/novel.js`, the saga, clippings, encounters, combat lines, customs, six leader story files, five guild files and Vietnamese scene and word tables under `proto/content`. Leader hints now describe the ✦ and fallback locations across regions. The dialogue explains who owes the library money and how to get three distinct witnesses.
- The release passed `rtk npm test` (49), `rtk npx tsc --noEmit`, eight source browser suites and six bundled and public suites. Live JS and CSS matched staging. The main story passed at 375 and 1280 px in Vietnamese and 800 px in English. The guild test covered 100 scenes. An additional check validated 869 English and Vietnamese pairs for missing or malformed text.
- The concurrent worktree passed 58 Node tests. Its new `content/story/falls.js` dialogue and corrected party XP assertion in `tests/falls-browser.mjs` stay with the pending gameplay update. Local defeat and gift checks passed at three widths. Human comprehension and physical phones remain untested.

## Mudwick Muster v2 · The Last Edition

- Story, regions, rules, UI and sound. Adds the three-chapter main story, the Crypt of Mild Regret and the Printing House, three town places, 21 small scenes, 12 clippings, Advance at level 10, music and sound made in code, battle barks and the Vietnamese guild scenes. See the [v2 guide](../proto/README.md).
- New files: `content/story/*`, `content/advance.js`, `content/barks.js`, `content/vi/*`, `engine/saga.js`, `engine/tales.js`, `engine/regions.js`, `saga-ui.js`, `screens.js`, `scene.js`, `audio.js`, `spectacle.css`. The dm2 save gains optional `saga` and `advances` records. Old saves load unchanged.
- [Production](https://mm.hgnlab.org/) Worker version `43c645ac-224f-4ba0-9984-353e97314139`. All 191 files besides the entry page matched the build. 35 Node checks passed. The guild, crawl, leader story, presentation, journey and main story browser suites passed on the public URL.
- No image generation in this pass at the user's request. The Printing House, the Library and the Square reuse existing art. The user plans to replace it.
- `genFloor` picks the new event cell last, so earlier seeded layouts are unchanged. Outcomes can differ because scenes give XP and health. The journey test now uses seed 5 as its losing run in place of 555.
- Win rate of random parties, simulated: Crypt boss 55% at level 7 and 72% at level 10, Printing House boss 63% and 79%. Human pacing, phones in hand and sound levels remain unverified.

## Mudwick Muster v2 · Main quests and visual novel

- Content, UI, simulation and deployment · Codex. [Production](https://mm.hgnlab.org/) Worker version `d59a03b7-8a1d-4410-9062-abedcec4387f`. Production entry asset names, JS, CSS and all three scene images matched staging.
- Added 57 bilingual arcs with 114 endings in proto/content/quests, engine/chronicle.js, novel.js, novel.css and media/novel. Updated main, board, map, crawl, combat and the browser entry. Leader confirmation is separate from preview. The existing dm2 format accepts optional personal, chronicles and readEndings records. [Guide](guilds.md).
- 21 Node checks including both outcomes for every story, the ferry regression and save replay passed. TypeScript passed. All five browser suites passed on staging and production. Isolated Reginald and Finn saves at 375 and 1280 px verified dialogue, clue collection, decisions, reload and the archive. Separate browser checks covered six journeys, 50 guild heroes, 100 recruitment scenes and dungeon controls.
- The five-step story structure and final crossing are shared. Leader stories are bilingual. Earlier guild and battle writing still includes English-only content. Physical phones and human pacing feedback remain unverified.

## Mudwick Muster v2 · Combat motion, night visibility and exploration

- Codex · presentation, art and dungeon navigation. [Production](https://mm.hgnlab.org/) version `84458bc2-e564-4a5a-a2d0-a0496a9c6dd6`.
- proto/fx.js and stage.js synchronize the wind-up, travel, impact, reactions and HP changes. Night lighting uses media/dusk.webp. The dungeon uses the 16-tile media/delve.webp atlas, crawl.js, crawl.css and the existing movement resolver. The entry page, main.js, delve.js, style.css, theme.css and muster.css integrate these changes.
- Explored routes are temporary previews. Only committed steps advance the simulation. A new visible threat, pickup, transition or interruption stops the walk. Save key dm2 is unchanged. Optional noticeTurn limits how long event text replaces nearby hints.
- 18 Node tests and TypeScript passed. Source Chrome covered 18 effect recipes, 58 cut-ins and actor framing. All four bundled and public browser suites passed including six journeys, 100 guild scenes, two display widths, a controlled dungeon with swipe, zoom, gate, loot, night, new enemy and stop checks. Checked the encounter ribbon on production. A further 40 emulated touch swipes across 320, 430, 768 and 1440 px verified that the player stays visible at map edges. Public JS and CSS matched staging.
- No physical handset or low-power GPU profiling. Continue with player feedback on visual clarity and speed.

## Mudwick Muster v2 · Founder art, positioning and destination hints

- Art, UI, rules and release · Codex. Live on [mm.hgnlab.org](https://mm.hgnlab.org/) as Worker version `4618f19a-08fd-4092-b801-3b4cf2768086`.
- Updated proto/media/founders, stage.js and main.js with 20 poses and a shared roster renderer. Updated town-map.js and theme.css with bilingual action captions, keyboard and hover hints. The ferry changes from recruitment to party swaps when its candidate leaves.
- proto/sim.js now uses the same target checks for skill execution and movement. An out-of-range actor takes one orthogonal step immediately. A blocked or rooted actor may still scuffle. Updated founder and guild notes, keywords, the v2 README and design proposal. Existing dm2 saves remain local. A pending fight resolves under the new movement rules.
- All 17 Node checks passed including both ferry histories, range, control and blockers. TypeScript passed. The source browser check decoded 20 poses and tested 58 cut-ins. The bundled preview and public site passed presentation, guild and journey checks. Seeds 71 and 123 cleared each route. Seed 555 lost on step 16. All 20 public pose files, JS and CSS matched staging. Real handset testing and balance feedback remain open.

## Mudwick Muster v2 · Town and battle presentation

- UI, art, animation and deployment · Codex. Live at [mm.hgnlab.org](https://mm.hgnlab.org/) on Worker version `dc30f783-3b03-453f-9942-fc4757d98a13`. The guild release below is prior history.
- Town navigation uses proto/town-map.js and media/town.webp. Shared controls and icons live in theme.css, icons.js, board.css, style.css and muster.css. Combat uses stage.js, kw.js, ultimate.js, combat.css and 58 images in media/ultimate/. Entry points are main.js and index.html. Simulation and dm2 save contracts remain unchanged.
- 14 Node tests including the ferry dispute and the TypeScript check passed. The source presentation test exercised 58 unique caster signatures, 12 statuses, expiry and camera bounds. Inspected five Ultimate frames from a simulated battle involving the Toll Troll. Production matched all 149 non-HTML files and both entry asset names. On the public URL, Chrome completed six seeded journeys, all 100 guild scenes and the presentation checks at 375 and 1280 px.
- Physical handset performance and player feedback on 1× pacing remain unverified. Follow [the release guide](../proto/README.md) for subsequent checks.

## Mudwick Muster v2 · Guild content and architecture

- Live on [mm.hgnlab.org](https://mm.hgnlab.org/) via Worker `mudwick-muster` version `dd882957-9d58-42c5-bb4a-50ad6236cc46`. After refreshing stale entry HTML, verified both public browser suites (50 guild heroes, 100 events and six journeys), the bundled JS and CSS filenames, and all 89 non-HTML files against the staged build.

- Integration, rules, content, art and checks · Codex. The workspace includes five guilds, 50 new recruitable heroes, 100 quest scenes and 200 authored choices. See the [authoring guide](guilds.md).
- The public module proto/data.js assembles proto/content via proto/engine/catalog.js. The other engine modules own quest and town decisions, party selection and saves. proto/main.js, board.js, board.css, index.html, stage.js and sim.js integrate the changes. Each new hero has a transparent WebP under proto/media/recruits.
- The local dm2 save upgrades unversioned data to version 2, preserving existing encounters. Hero IDs and the order of choices within published stories are persistent. The original pilot is unchanged.
- 14 Node tests passed with the ferry history regression, 200 two-decision paths, 100 hero/style battle configurations, quest rewards and an old save. TypeScript checked the pilot. Playwright on the Vite preview unlocked all 50 recruits, used one in combat and completed six regression journeys with seeds 555, 71 and 123. See [commands](../proto/README.md).
- New scenes are English. The next content pass should assess balance with players and localize authored text. The following deployment record applies to the previous build.

## Mudwick Muster v2 · Cloudflare release

- Integration, game rules, UI, art and verification · Codex. [Live Worker](https://mm.hgnlab.org/) version `2879fb4e-b8d5-44fd-9b68-5b2379045bd9`. See [v2 guide](../proto/README.md). The original pilot remains separate.
- Changed proto/index.html, main.js, stage.js, sim.js, data.js and delve.js. Added muster.css, three WebP illustrations, media and tests/muster*. The v2 local dm2 save now includes optional encounter, reward, route, retreat, daily and score data.
- Verified eight Node checks including 500 generated route layouts, TypeScript and six Chrome journeys on localhost and production. Seeds 71 and 123 cleared each route. Seed 555 lost the leader on both viewport sizes. Reload checks cover formation, prize, fork and single settlement. Viewed live 2× combat and checked 43 public files, allowing for the Cloudflare-injected challenge script.
- Next owner · playtesting. Measure repeat play, navigation and route balance with human players. Physical devices, full localization and full accessibility remain unverified.

## Earlier pilot

**Playable pilot.** The newspaper, three acts, local district, six map locations and four [painted portraits](../art/pilot/README.md) are playable. The [map and fallback](../art/district.md) are generated woodcuts. Additional citizens use the fallback with initials. The original milestones below remain reference targets.

## Current implementation

- `src/game.ts` owns seeded transitions. `src/world.ts` holds authored content. `src/main.ts` and `src/style.css` render screens. `src/save.ts` persists version 1 seed and choices through IndexedDB. Exported saves replay decisions, so keep deterministic rules compatible or migrate before changing them.
- The pilot models three local disputes with reusable scenes, faction influence, witness bargains, ownership changes and returning survivors. It uses a five-run cooldown for minor portraits. A fourth group, the Lantern League, can join as allies. Full district history is scoped to this campaign.
- Verified by the build, six Node tests and Chromium runs using the local server and the standalone file. Checks include all 216 rolls, two 60-ending campaigns, backup restore, invalid import, desktop and narrow layouts. See [run instructions](../README.md).
- Next, run the [human playtest](verification.md) to measure pacing and repetition. The 10–15 minute duration is a target. Broader portrait coverage, full accessibility testing and play balance remain open. Cloud sync stays deferred.

## Workstreams

Use these boundaries for coordination. They describe ownership, not a mandated directory layout. One person or agent can cover multiple roles. The integrator maintains the shared status table and resolves overlapping edits.

| Workstream | Owns | First deliverable | Dependency | Status |
| --- | --- | --- | --- | --- |
| Integration | Tooling, shared definitions, app entry point, board | Agree on the [record boundaries](architecture.md) and the M1 example | Implementation authorization | Unassigned |
| Rules | Dice, actions, prices, goals, endings | Preview and resolve both [customs choices](rules.md) | Shared definitions | Unassigned |
| District | Residents, conflict updates, visibility, roster | Two [ferry histories](district.md) | Run result and event records | Unassigned |
| Content | Scenes, voices, traits, authored text | Two leads, witness bargain, follow-ups and headlines | Scene fields and public facts | Unassigned |
| Interface and art | Screen flow, accessibility, [portrait library](portraits.md) | Playable M1 path using agreed example state | Choice preview and roster | Unassigned |
| Persistence | Local snapshots, restore, import and export | Resume same rolls and exactly one settlement | Save version and ending ID | Unassigned |
| Verification | Reproducible scenarios, regression coverage, playtest notes | Compare the two histories after reload | [Acceptance cases](verification.md) and working M1 | Unassigned |

## Joining the work

1. Confirm the requested milestone and read [agent instructions](../AGENTS.md). Check whether any dependencies changed since this board was updated.
2. Tell the integrator which files you intend to change. Shared definitions, dependency files and cross-cutting renames need a single coordinated writer.
3. For M1, agree on one example state before parallel work. The interface and content can use the same fixed example while rules and storage develop. Integration must exercise the actual rules and persistence.
4. Run the relevant checks. Record actual results, assumptions, remaining risks and the next safe step. The integrator updates status after reviewing the evidence.

## Decision register

| Status | Topic | Where to check |
| --- | --- | --- |
| Settled | Player experience, population, narrative, unlocks, art, saves | [Design](design.md) |
| Proposed | Three acts and three dice, thresholds, trait interactions | [Rules](rules.md) |
| Proposed | Stack, record names, update order, backup validation | [Architecture](architecture.md) |
| Proposed | Named factions, 30 residents, 30 traits, six locations, six voices | [Roadmap](roadmap.md) and [content](content.md) |
| Open for testing | Pacing, pair usage, how often former citizens return, risk of repetitive stories | [Verification](verification.md) |
| Proposed | Funny fantasy theme, Muster Book, Callings, grid battle rules, local art pipeline, reusable effects library, persistent metroidvania map, party-based secret Ties, Main-only Spotlight and storylines, XP leveling, event or battle recruitment, relics, seven classes, battle statuses and roles, range and positioning, cooldowns, keyword tooltips, ultimate cut-ins, day and night, towns, delves and a world map (proposed redesign), code plan | [Funny fantasy](funny-fantasy.md) |
| Settled | Notables are laid up, then Wary, instead of dying |
| Settled | Party of three, one chosen Main and recruited companions from unlocked characters, 3 by 3 grid per side (18 tiles, at most 3 characters per side), auto battle, two fight styles each, level 10 Advance into one of two branches | [Funny fantasy](funny-fantasy.md#4-grid-battles-auto-fought-won-by-position-and-style) |
| Open | Recruitment details, levels, save version, art style | [Funny fantasy](funny-fantasy.md#open-decisions) | [Funny fantasy](funny-fantasy.md#open-decisions) |
| Deferred | Automatic cloud synchronization | [Design](design.md) |

## Copy for each handoff

- Milestone, workstream, owner and status
- Files changed and shared contracts affected
- Decisions made, assumptions and unresolved questions
- Checks run, commands, expected and observed outcomes
- Save version, seed or reproduction path when relevant
- Outstanding risks, dependencies and next owner

## Revision history

- **v1.3** — Added the [funny fantasy proposal](funny-fantasy.md). It is a draft for review and changes no settled rule or code.
- **v1.2** — Protected played citizens’ portraits permanently within each district. Test the cooldown length for minor NPCs.
- **v1.1** — Added the development-time portrait library, proposed pilot and identity checks. Post-death reuse was undecided in this edition.

- **v1.0** — Captured the planning brief, proposed roadmap, working examples and coordination rules before implementation. Future revisions should identify the changed decision, reason and affected workstreams.

## Quest, Guild and unlock clarity (2026-12-24)

- Status · built and tested locally. Public deploy to mm.hgnlab.org is not done yet.
- Files · `proto/board.js` (to-do rows, how-to steps, card states, unlock screen), `proto/novel.js` and `novel.css` (main quest step bar), `proto/board.css`, `proto/main.js` (wiring and guide text). UI only: rules, content and save format `dm2` are unchanged.
- Checks · `npm test` 21/21. muster, guilds, presentation, crawl, chronicle, effects and ultimate browser checks pass against a local server.
- Open · guild and character story text is still English only.

## Recruit quest lines (2026-12-24)

- Request · the person rejected "click a hero, make two choices" unlocks and asked for quest lines.
- Built · three steps per guild hero (meet, deed with two routes, final meeting), after the Petition idea in `funny-fantasy.md`. `engine/petition.js` owns places and deeds. The two existing scenes per hero are unchanged.
- Save · adds `petitions` and `petition` to `dm2`. Old unlocks stay; a half-finished guild story keeps its first choice. `J.stories` is no longer written.
- Checks · `npm test` 22/22; muster, guilds, presentation, crawl and chronicle browser checks pass locally; one full line played at 1280 and 375 px. Public deploy not done.
- Not done from the proposal · five-chapter storylines, rescue captives beyond Wick, ten starters, bespoke step text per hero. Scene text is English only.

## Balance, clearer battles, more builds and Vietnamese (2026-12-24)

- Request · items 1, 2 and 5 of the improvement list, and a Vietnamese pass over every button and story.
- Built · sturdier close-range leaders with one second wind per battle, 24 relics with matches and swapping, a rising XP curve with an Arena cap, foe aim lines and threat badges before a fight, a compact formation screen, a short "why" after each fight, and rewritten Vietnamese story and rules text.
- Files · new `proto/insight.js`, `proto/locale.js`, `proto/engine/levels.js`, `proto/content/vi/names.js`; changed `proto/sim.js`, `proto/content/relics.js`, `proto/main.js`, `proto/content/keywords.js` and the Vietnamese content files.
- Save · `dm2` journeys gain `curve: 2`. Older journeys are converted once and keep their levels.
- Measured · simulated win rates by leader class went from .50 to .97 before to .72 to .93 after. Boss health and region levels were raised to match.
- Checks · `npm test` 49/49, including `balance.test.mjs` and `vietnamese.test.mjs`. All eight browser suites pass against the local server.
- Release · live at mm.hgnlab.org. The live JS and CSS match the build; guilds, presentation, crawl, chronicle, muster and saga (375 px) pass on the public URL.
- Open · win rates come from simulated parties, not from people playing.
