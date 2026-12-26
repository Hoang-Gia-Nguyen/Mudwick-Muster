# Game design

This page describes the first pilot in `src/`. The current game, Mudwick Muster v2, follows the player's direction of 27 December 2026: areas and stages, a hero collection without a leader, no permanent death. Its rules are in [the v2 guide](../proto/README.md).

Players finish a 10–15 minute browser adventure through one citizen’s eyes. The next citizen lives with the consequences. The first test is whether a player can explain how yesterday’s failed job created today’s opportunity.

## Experience

The player takes one citizen's side in a local dispute. Later they can play someone hurt by their own success. The district retains the consequences of both lives. A satisfying run answers a personal question and leaves a visible change for somebody else.

**Settled scope.** Examples illustrate the rules. Numeric tuning remains subject to playtests.

## The district and its citizens

- **Start with one deeply simulated district.** A small population shares places, relationships and conflicts. Changes must carry across runs and affect what other citizens can do.
- **Aim for 10–15 minutes per browser run.** Give players time to roleplay and develop a character build within each adventure.
- **Choose from three generated citizens at the start of each run.** Each has a distinct personality, starting dice, personal problem and ties to current events. Show enough to compare their goals and play styles while keeping secrets hidden.
- **Win by completing the chosen objective.** Each citizen starts with a clear goal. Discoveries can unlock alternatives. The player can keep the original goal or choose a new one. For example, a bounty hunter who recognizes the target as their daughter can switch from capturing her to helping her escape.
- **Warn before a lethal choice.** Death can end a run at any point. A dead citizen remains dead and cannot return to the playable pool. Completing the chosen objective still counts as victory, even if the character dies.
- **Bring former characters back rarely.** Survivors continue living independently. A major turning point can put one back among the three choices, with memories intact and a personality shaped by what happened since.
- **Keep the district populated through natural arrivals.** Existing citizens persist. Introduce newcomers through immigration, inheritance or vacant roles as needed to maintain three playable choices. For example, a baker’s heir may take over the shop and face its creditors.

## Dice, encounters and character growth

- **Give each die a voice.** Each die represents a personality that comments on choices and can develop new traits during a run.
- **Let players allocate rolled dice.** Players see the values before choosing which dice to spend on an action and which to save for later.
- **Pair personalities for greater narrative impact.** One die tackles an immediate obstacle. Spending two unlocks an ambitious action with wider consequences. Reason can pick a cell lock. Reason and Vice together can forge a release order that also clears the prisoner’s record.
- **Refresh dice every act.** Roll a fresh pool at the start of each two-encounter act. Only unspent dice carry into the second encounter, keeping their values.
- **Choose a location on an illustrated district map each act.** Offer two or three places tied to the current objective. Open a portrait-led encounter at the chosen location. The player can miss events elsewhere.
- **Choose one of three traits after each act.** The actions the player took determine which traits appear. For a survivor, the final choice sets a long-term motivation.
- **Keep every acquired trait.** Once the player moves on, the citizen’s traits influence how they pursue their chosen legacy. For example, a habitual forger seeking redemption might erase a neighbor’s debt by altering the bank’s ledger.
- **Balance risk across four outcomes.** Aim for frequent compromises and recoverable setbacks. Start playtesting pairs with a severe cost on 2–4, a minor cost on 5–6, clean success on 7–10 and extraordinary success on 11–12. For a single die, try 1, 2–3, 4–5 and 6 respectively.
- **Let players decline a cost.** Show the immediate price before committing. Players can pay it or accept failure. Either outcome moves the story forward.

## What carries across runs

- **Let stories emerge from the city.** Citizens pursue goals, form relationships and clash. The consequences of one character’s choices shape another’s opportunities. There is no central plot.
- **Assemble handcrafted stories procedurally.** The simulation selects authored encounters, dialogue, personality reactions and newspaper text based on current events and what each citizen knows. The game runs without AI generation or an AI service.
- **Advance the city once after every run, win or lose.** Conflicts can progress or resolve without player intervention. Real time away from the game has no effect.
- **Report public events in a newspaper after each run.** Players discover private motives, betrayals and other secrets through play. A headline can report a disappearance while leaving its cause unknown.
- **Use woodcuts for the newspaper and expressionist paintings for portraits.** The paper captures the public version of events. Painted faces convey the private experience of the citizen living through them.
- **Use an AI-generated portrait library.** Generate expressionist citizen portraits during development and ship them as static assets. Keep each citizen recognizable across encounters, saved games and rare returns. Gameplay requires no image generation service. See the [portrait plan](portraits.md).
- **Protect memorable faces.** A played citizen keeps their portrait forever within the district. Minor NPC portraits may be reassigned only after death and a cooldown.
- **Unlock content through city history.** Events permanently unlock new dice, traits, professions, encounters and factions. Progression expands the variety of future runs without granting every citizen a power bonus.
- **Adapt unlocks to current conditions.** Unlocked roles remain playable as their abilities, risks and stories change. For example, a ban on necromancy could turn a licensed practitioner into a fugitive.
- Draw inspiration from Dungeons & Dragons and Disco Elysium.
- **Save locally and resume mid-run.** Autosave the district, history, active encounter and rolled dice without requiring an account. Support export and import of portable backups. Use a versioned format so future sync can read older saves.

## From one run to the next

| Moment | Player decision | What survives |
| --- | --- | --- |
| Newspaper and roster | Pick one of three lives | Other citizens continue to act |
| Map | Follow a lead | Unvisited conflicts can progress |
| Encounter | Spend a die or pair, accept a cost or fail | Changed facts and witness memories |
| Act break | Select one of three traits | A changed build and future NPC behavior |
| Ending | Resolve the chosen goal and choose a legacy if alive | Survivor or permanent death, plus public and private consequences |
| Next issue | Read the news and choose a new perspective | Exactly one district update |

## Deferred
- Cloud sync is optional future work. Revisit it if players need automatic cross-device saves.

See [rules](rules.md), [district](district.md) and [content](content.md) for examples. See [roadmap](roadmap.md) for proposed scope by milestone.
