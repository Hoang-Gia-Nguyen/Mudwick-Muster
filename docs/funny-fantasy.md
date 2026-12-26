# Funny fantasy theme and the Muster Book

The Main, Laid up, Wary and the three offered leaders on this page were replaced on 27 December 2026. See [the v2 guide](../proto/README.md).

[Design](design.md) · [Rules](rules.md) · [District](district.md) · [Portraits](portraits.md) · [Roadmap](roadmap.md)

**Status · Proposal for review. No code has changed.** The person asked for a funny fantasy theme, a collectible character system with quest-based unlocks and no rarity levels, a cheaper way to make art, and then reshaped the game into a party of three that fights automatic battles on a grid. The person's own requirements are marked **Settled**. Every rule, name and number below is **Proposed** or **Example** until playtested. Where a proposal collides with a settled rule in [design](design.md), the collision is flagged under [Open decisions](#open-decisions).

## 1. The theme

**Pitch.** *The Daily Misfortune* stays the title, and it becomes the name of the town paper of **Mudwick**, a walled fantasy town built on the back of a retired dragon's former hoard. Everyone has heard of the Chosen One. Mudwick has the Chosen One's overdue library books. Adventuring is a licensed trade with insurance forms, heroes are employees, and every prophecy has a small-print clause.

**Tone.** Warm, absurd and bureaucratic, in the spirit of Terry Pratchett, with Disco Elysium's inner voices kept as the dice. Jokes come from people taking silly rules seriously. Cruelty is never the punchline, and nothing is mocked for what it is. Stakes stay real: a failed job still reshapes the district, and the simulation never sits out of the jokes.

**What stays.** The simulation owns the facts. The newspaper reports the public version while private motives stay hidden. A run is 10 to 15 minutes. Three acts, dice scenes and four outcome tiers stay as in [rules](rules.md), with the lead character's dice. Battles join them as the second kind of encounter. The district advances exactly once after every run. Saves stay local.

**What changes.** A reskin of content, a new character layer (Callings, section 3), a party of three, and a new encounter type: the grid battle (section 4).

| Pilot element | Funny fantasy version (Example) |
| --- | --- |
| Canal city | Mudwick, a walled town beside the Moat of Mild Inconvenience |
| Ferry dispute | The Moat Ferry. Its ferrywoman charges a toll on a drawbridge that is always up, and the guild wants the franchise |
| Merchants' Guild | The Honorable Guild of Adventuring Merchants, known as HGAM |
| Free Hands | Pickpockets Local 12, a very polite union |
| House of Mercy | The Sisters of Perpetual Casserole |
| Dock clerk, inspector, smuggler | Moat clerk, Guild Inspector of Quests, a smuggler of "unlicensed potions" (mostly soup) |
| Bakers, debtors | Bakers of the Enchanted Loaf, tenants in debt to a dragon |
| Death warning | "This may end your career and your pulse. Proceed?" |
| Newspaper | Same paper, same public/private split, more classified ads |

The seven inner voices stay as dice (Reason, Empathy, Instinct, Vice, Ego, Delusion, Solidarity). Renaming them is a string change only. The Vietnamese strings in `t()` calls need matching jokes, not literal translation, so budget a translation pass for every content change.

## 2. The Muster Book

The **Muster Book** is the collection. Its entries are **Notables**, hand-authored characters, each with one **Calling** that is their theme. A Notable is a normal citizen of Mudwick who also happens to be recruitable.

### Rules of the collection

1. **No gacha.** Nothing is random, bought or timed. You never receive duplicates, you never roll for characters, and nothing is lost for missing a window. The first ten Notables are available from the start. Every other Notable is earned by an authored quest, a rescue in a delve or a world event ([progressive unlock](#progressive-unlock-ten-at-the-start)).
2. **No rarity.** Notables are not ranked. Every Calling spends the same design budget (section 3). Unlocking someone new adds variety, not power, which matches the existing rule that unlocks expand variety without granting every citizen a bonus.
3. **Quests come from the district.** A recruitment quest is a **Petition**: three steps, each a condition over events already recorded in the district history. Any citizen can advance a step, not only the one the player was playing when it began. Failed runs count too.
4. **Clues are public.** The newspaper gains a **Classifieds** column. Step 1 appears there as an ad ("Knight seeks gentle employment. No dragons."). Later steps appear as leads on the map or as headlines. A player can always find out what the next step needs, and never has to guess a hidden trigger.
5. **Never permanently locked out.** Each step has at least two routes. If the district changes so that a step becomes impossible, the quest offers a fallback step. V17 checks this.
6. **Recruiting happens at settlement.** The Petition tracker runs once inside the single district update after a run, in the order given in [district](district.md). Reloading cannot double-count.
7. **Collecting is for playing.** There is no currency and no completion reward. The reward is a new way to play, plus a **Chapter** system for each Notable (below).

### The Main, recruitment and the party of three

**Settled by the person.** A run is played with a party of three. The run starts with **one chosen character, the Main**, picked from three random unlocked characters. The party of three forms early and members can be swapped smoothly as the run goes.

**Recommendation: the Main is fixed, the other two slots are a Bench you can reshuffle at safe places.**

**1. Pick the Main.** At the start of a run the game offers three random unlocked characters (seeded and saved, so a reload shows the same three) and the player takes one. Random here only means which unlocked characters are offered. Nothing can be won, bought or duplicated, so it is not a gacha. The Main's Calling and dice govern the roleplay scenes, the Main's personal problem sets the run's goal, and the run ends if the Main takes a lethal result (see below).

**2. The party forms in the first minute, with no Moves spent.** The Main begins at the Tavern, which is a Rest node. The game then seeds the **Candidates** for this run: three more random unlocked characters who are eligible (not Laid up or Wary, not the Main).

- Two of them are **sitting at the Tavern** when the run starts. Hiring is a click, costs nothing and spends no Move. The player can fill both companion slots before the first step, so the first battle is already three against the enemy.
- The third is at a **Haunt**, a node one short walk from the start, with a visible banner on the map.
- **More arrive during the run.** At the start of each act a new Candidate appears at a Haunt in a region you have unlocked, up to five known Candidates in a run. Candidates are seeded, so a reload shows the same ones. This is the reason to explore.
- If fewer than three characters qualify, the Tavern offers a **Journeyman**, a plain citizen with no Calling and one fight style, so the slots are never empty. A new campaign begins with ten Notables unlocked so this does not happen early.
- The player may leave a slot empty. Battles scale to the party size.

**3. Swapping is free at safe places, never during a fight.** The party can be changed at any **Rest node, Landmark or Tavern**. The swap screen is the Muster Book view: it shows each known Candidate, their Calling, their two fight styles, and what their Knack would open on the map. Swapping costs nothing, uses no Moves and can be done any number of times. It is not available during a battle, or after a battle starts. A companion who is swapped out waits where they were, and can be hired again at any Rest node later in the run.

- **Why this is smooth.** The player sees a gate they cannot pass, walks back to the nearest safe place, swaps in the character whose Knack fits, and walks on. Both ends of that loop are visible on the map.
- **Why the Main is fixed.** Changing the Main would change the roleplay Calling, the goal and the dice in the middle of a story, and doubles the authoring. The Main can only be replaced by ending the run.
- **Rosters stay small.** At most two companions are in the party, and up to three known Candidates wait on the Bench. Five known characters in a run is the most the screen needs to show.
- **Optional hook.** Each Notable can have one line of **Terms** shown at hire, a joke that reads as a roleplay hook and not a cost. For example Hilda: "Rent is due on the first of every act."

**4. Roleplay.** Only the Main's Calling resolves dice scenes. **Assist (Proposed):** once per act, a companion's Boon can be used as an assist in a dice scene, without its Bane.

**5. The pilot's generated citizens.** Ordinary Mudwick citizens stay as the district's population: shopkeepers, witnesses, foes and Journeymen. They are no longer the playable roster.

### Two kinds of recruitment: meeting and hiring (Proposed)

The earlier text used one word for two things. They are now separate.

1. **Meeting (the first time, once per campaign).** For the ten characters who start unlocked this is the **First Meeting**: it is played the first time you hire or choose them, and the character is not locked behind it. For every later character it is also the unlock. The final step of a character's recruit [Petition](#petitions-example) is a scene where the player **meets and wins them over**. It happens as an **event** (a dice scene), as a **battle**, or **either**, depending on that character's backstory. This is what unlocks the character and puts them in the Muster Book.
2. **Hiring (every run after that).** An unlocked character who is a Candidate in the run is hired with a free click at the Tavern or a Haunt, as above. It does not repeat the meeting.

**Meeting types by backstory.**

| Notable | Meeting | Why | The scene | Other route (costlier) |
| --- | --- | --- | --- | --- |
| Reginald | **Event** | Fighting him only makes him run | Coax him out of the broom cupboard with Empathy | A battle where he cannot be hit (he only retreats) |
| Griselda | **Event** | A scholar, not a fighter | Proofread the spellbook with a pair that includes Reason | A battle against her runaway spell (a duck) |
| Bardolph | **Event** | A performer | Open-mic night: Ego and Delusion together | A heckling battle with the crowd |
| Mugwort | **Event** | Calm, hungry | Bring him a snack with Solidarity | A sparring battle he treats as breakfast |
| Nib | **Event** | He is trapped by paperwork | Free him from prison or smuggle out the ledger | A battle in the debt office |
| Lucky | **Event** | A gambler | Lose a hand on purpose with Vice | A cheating duel in the street |
| Pip and Gary | **Battle** | Gary attacks first | A skirmish against Gary with Pip behind him (Gary's own kit as the foe) | A union-card event at the gravedigger's shed |
| Hilda | **Battle** | A dragon respects strength | A boss fight on Hoard Hill, a level-6 enemy. Hard on purpose, a big XP payoff | A tribute event: a pair spent at her door |
| Chester | **Battle** | It ambushes from a crate | Open the crate and the Mimic fights, then joins | An event proving personhood with two dice |
| Prunella | **Either** | Etiquette has both a tea and a duel | Tea: a pair of Reason and Ego, or a formal duel (a battle in the Duelist style) | Whichever of the two the player did not choose, at a higher price |

**Rules.**

- Every meeting still has **two routes**, so a player is never stuck. The backstory sets which route is the natural one. The other is costlier: a higher dice threshold, a tougher enemy, or an extra price.
- A **meeting battle** uses the character's own kit as the foe, a fixed level for that character (the level shown on the node) and the usual XP. The defeated character is Flustered and joins. A lost meeting battle ends the fight with a fallback and can be tried again, because nothing is lost for good.
- **Meeting events** are dice scenes and follow the usual tiers. A poor roll still leaves a way forward, with the price offered.
- Meeting a character earns the same quest XP as any Petition step.

### Recruitment, Laid up and Wary

How the new recruitment connects to the rules in [Laid up and Wary](#laid-up-and-wary):

| Situation | What happens |
| --- | --- |
| A Wary Notable is unlocked | Never offered as a Candidate or at the Tavern. They stand at their Haunt as Wary and refuse to join. The Making Amends step can be done on that Haunt in the same run, and then they can be hired like anyone else |
| A companion falls in a delve | They are **Fallen** and leave the fight. The slot stays empty. A Clause 7 Shrine in the same delve can restore them once. If the party leaves the delve first, they are **Deceased** for the rest of the Journey, and **Wary** in the next |
| The Main falls in a delve | **The Journey ends at once.** The Main is Deceased, then Reissued and Wary in the next Journey. The goal result and the world update follow the usual rules |
| A character is Humiliated in a battle in a safe area | They are out of battles until the next Rest node or dawn, and not Laid up. If all three are Humiliated the scene takes its fallback outcome |
| A Deceased Notable at the next Journey | Reissued and Wary: not offered as a Main or Candidate until Making Amends. The Wary rules apply |

Every Notable has a personal problem that depends on the district's state. It supplies the run's goal when that Notable is the Main, the same way ordinary citizens did. A Notable who is not in your party keeps living in the district and shows up as an NPC, often at a Haunt.

### Levels, XP and the Advance

**Settled by the person.** Leveling is **XP-based**. XP is earned from **battles** and from **accepting and completing quests**. Players who take risks (fight harder enemies) or find a smart way to fight or finish a quest advance faster and get a **level advantage in later fights**. At level 10 a character **Advances** into one of two branches, and each branch still has two fight styles to choose from before each battle.

**Superseded by [section 4f](#4f-the-world-towns-delves-and-the-world-map): levels reset when a Journey ends, and the Advance branch stays.** The paragraph below describes the earlier proposal, where levels persist across runs.

**Earlier proposal. Levels persist across runs** (this answers the earlier open question). Each Notable keeps their own XP and level. Every character grows by the same table, so no Notable is ahead by design, and a new Notable starts at level 1.

**Enemies have fixed levels**, set by the place and the danger of the node, and **not scaled to the party**. This replaces the earlier idea of monsters that follow the party's level, which would have cancelled out the advantage the person asked for. Each node shows its enemy level and a recommended level, so a player can choose to take a risk knowingly. Example ranges: the docks 1 to 3, the market 2 to 4, the guildhall 3 to 5, the crypts 4 to 7, Undertown 3 to 8, Hoard Hill 6 to 9, the Editor's Desk 10 and up. The gates from the map ([section 4b](#4b-the-map-point-and-click-free-to-roam)) already hold the dangerous regions back, so the player meets harder enemies as they open the map.

**What a level gives.** Each level adds the same small amount to Dignity, Power and Speed for every character (illustrative: +8 percent Dignity and Power, +3 percent Speed). A level never adds a new rule. Position and style still matter more than one level, see V35.

#### How XP is earned

Each character in the party at the end of an encounter earns XP, whether or not they were Humiliated. A Journeyman earns none and fights at the Main's level. Benched Candidates and Laid up characters earn none.

`XP = value × clamp(1 + 0.4 × (enemy level − own level), 0.25, 2.0)`

It uses **each character's own level**, so a low level character gains faster (a built-in catch-up for new recruits) and a character who outlevels a place gains little there (a stop on farming easy fights). The XP curve: the XP from level `n` to `n+1` is `25 + 12n`, about 765 in total to reach level 10. These are Example numbers. The target is that a character fielded in every run reaches level 10 after about **6 to 8 runs**.

| Source | Value | Notes |
| --- | --- | --- |
| **Battle** | About 30 per enemy at their own level, more for bosses | **Risk pays.** An enemy 3 levels above gives up to 2 times the XP. **Taking a risk also costs:** a bigger chance of a Humiliation, which ends the fight with a fallback |
| **Clever solution** | At least the XP of the fight it avoids at a fair level, plus 25 percent | **Smart pays.** Any non-obvious route counts: a Tie option, a Knack that skips a battle, a Spotlight reveal used, an Extraordinary dice result that ends the encounter. It carries no risk of Humiliation, so it is steady, while a hard fight can pay more |
| **Clean fight bonus** | +20 percent for no Humiliated member, +10 percent for a quick win | Rewards positioning and style, not a bigger party level |
| **Quest accepted** | 10 percent of the quest's value | Counts when the player takes the quest up, such as reading the ad and starting the first step. Once per quest |
| **Quest step** | 20 percent each, three steps | |
| **Quest completed** | 30 percent | So a quest pays 100 percent of its value in total. A quest's value is 40 plus 10 per quest level |
| **Storyline chapter** | As a quest, and the Main earns 1.5 times | Gives players a reason to play someone as Main, not only recruit them |

The clever route and the fight are meant to be **both good**: a fight at a higher level pays the most but risks a Humiliation, a smart route pays steadily and keeps the party healthy. A player who does only one falls behind the player who mixes.

**Level advantage for later fights.** Because enemies are fixed, XP turns into real strength when the player returns to an area or opens a harder one. This also supports the metroidvania map: a gate opens a new region, and the levels you gained take you through the tough fights there.

**The Advance and the cap.** Level 10 is the first cap. XP keeps accumulating once a character reaches level 10, but the character stays at level 10 until the Advance (Chapter 4 of their storyline) is done. Banked XP is then applied at once, so nobody is punished for being early. After the Advance, levels 11 to 20 follow the same table, as a proposed extension. Chapter 3 needs level 5 and Chapter 4 needs level 10, so XP and story pace each other. Branch choice is permanent, with an optional late Chapter ("Second Thoughts") listed as an open question.

**Conflict with an earlier rule.** [Design](design.md) says unlocks expand variety without granting every citizen a power bonus. Levels are a power gain. Two things limit it: levels belong to individual Notables, not to the whole campaign, and the formula above gives low level characters faster growth. If the person wants no power creep at all, the alternative is that levels reset every run and the Advance happens by story alone.

- **The Advance is a story beat.** It is each character's fourth storyline Chapter (see [section 2b](#2b-spotlight-and-storylines)). Both branches express one real dilemma about who the character is (staying calm or letting the madness take over, honesty or the lie, discipline or appetite). Neither branch is the strong one. V18 tests both.

### Chapters

Each Notable has a five-chapter **storyline** that is played as the Main. It replaces the earlier idea of three Chapters tied to level. See [section 2b](#2b-spotlight-and-storylines).

### Laid up and Wary

> **Update:** in a Journey ([section 4f](#4f-the-world-towns-delves-and-the-world-map)), "laid up" means **Fallen** (in a delve) and then **Deceased**, and "Wary" is the next Journey's **Reissue**, explained there.

**Settled by the person.** Notables do not die. A lethal result (after the usual warning) becomes a **Legendary Mishap**, and it changes how the Notable can be reached.

1. **Laid up.** The Notable is out of play for the rest of that run. The run ends as it would for any death: the goal result and the one district update follow the existing rules. The Notable cannot be offered as a Main or Candidate next run.
2. **Wary.** After that, the Notable returns to Mudwick as a Wary citizen. They are still in the Muster Book, but they are not offered and are harder to reach: every lead that involves them needs a bigger effort (a spend that is one step higher than before, or one extra price), and a one-step Petition called **Making Amends** must be completed to sign them again. Its step is authored per Notable, with two routes, and follows the same public-clue and fallback rules as any Petition.
3. **Not permanent.** Wary clears when Making Amends completes. Nothing expires, so the player is never locked out, which keeps rule 5 of the collection intact. Chapters, level and branch already earned stay.
4. **Ordinary citizens** are unchanged. Death remains permanent for them, and the rule that a dead citizen never returns still holds.
5. **Only lethal results count.** Being Humiliated in a battle, a refused price and ordinary failure do not make a Notable Wary. Only a scene the author marked lethal can.

Implementation note: add a `wary` flag to the Notable record and a run counter for `laidUp`. Both are set in the same settlement step that records the death, so reloads cannot apply them twice.

### The loop

| Moment | What the player does | What persists |
| --- | --- | --- |
| Newspaper | Reads Classifieds and headlines | Petitions in progress show in the Muster Book |
| Start | Picks the Main from three random unlocked characters, hires two companions at the Tavern | The Main's Calling shapes the dice scenes |
| Map | Roams freely, opens gates with the party's Knacks, spends two Moves per act | Revealed nodes, opened gates, found Secrets and Items |
| Run | Plays dice scenes, then sets up and watches battles | Events and XP recorded with tags |
| Settlement | Petition steps are evaluated once | A step advances, or a Notable signs |
| Next issue | A new Notable appears in the Muster Book with a problem | A district that remembers who they are |

## 2b. Spotlight and storylines

**Settled by the person.** (1) Each character has a specific trait that is active only while they are the Main, to encourage exploring their storyline and not just recruiting them. (2) Each character has a storyline quest series that unlocks their background, their secrets and even the world's secret.

### Spotlight: the trait that is active only for the Main (Proposed)

Each character has one **Spotlight** trait. It is active only while the character is the **Main**. It is not a combat bonus. It changes **what the Main can see and find**, so a run with them as Main feels like their story, and the player has a reason to pick them for the story and not only to recruit them for a slot.

**How it differs from the Boon.** The Boon is a dice-scene mechanic (Withdraw, Spells, Palm). The Spotlight is a perspective trait: it reveals things and opens extra options on the map and in scenes. Both are active for the Main only, but they work in different places. Companions give neither (they give their Knack, their kit and a once-per-act Assist).

**Spotlight grows with the story.** It has three ranks. Rank 1 on signing. Rank 2 after Chapter 2. Rank 3 after Chapter 4, the Advance, in a form that depends on the branch. Ranks widen what it reveals. They add no power, which keeps the no-rarity promise.

| Notable | Spotlight (rank 1) | At rank 3 (Advance form, branch 1 or 2) |
| --- | --- | --- |
| Reginald | **Old Soldier's Eye.** Danger nodes show their enemy formation before you enter | *The Prudent:* also shows every retreat route. *The Reckless Paladin:* also marks the toughest fight on the map |
| Griselda | **Proofreader's Eye.** Misprinted signs show hidden doors and nodes | *The Proofreader:* a typo shows what a sealed door needs. *The Madness:* a typo opens a sideways route |
| Bardolph | **Ear for Rumors.** Rumor and hint lines appear for nearby Ties | *Honest Troubadour:* hints are exact. *Legend in His Own Mind:* more hints, some of them false |
| Mugwort | **Quiet Hours.** Reveals nodes that only open at the eleventh hour of an act | *Enlightened:* shows when a node opens. *Eleventh Hour Feast:* opens one extra late node each act |
| Nib | **Fine Print.** The preview shows hidden costs and which scenes leave a Debt | *Honest Auditor:* exact costs. *Loan Shark:* also shows who owes money to whom |
| Lucky | **Counts Cards.** Shows which scenes are rigged and which option cheats | *Quit While Ahead:* shows the safest route. *Double or Nothing:* shows the highest-stakes route |
| Pip and Gary | **Dead Man's Directions.** Marks crypts and graves, and where something died | *Licensed:* marks legal burial sites. *Dread:* marks haunted ground |
| Hilda | **Hoard Sense.** Items and Secrets nearby glint on the map | *Mortgage:* shows who owns each place. *Full Dragon:* shows everything in the region |
| Chester | **Smells Contents.** Crates and doors show what is inside before you open them | *A Person at Last:* also shows who is lying. *Pure Treasure:* also shows traps |
| Prunella | **Protocol.** Shows who must be greeted first and, with it, relationships: the Tie web for places you have visited | *Etiquette:* exact. *Gloves Off:* also shows rivalries |

### Storylines: five chapters each (Proposed)

A **storyline** is a chain of five **Chapters**. Each chapter is a quest in the same style as the recruit [Petitions](#petitions-example): public clues, steps over district events, two routes per step, no timers, nothing missable for good. The difference is that a chapter is always played **as the Main**, because its key scene is a Main-only Tie (see [section 4c](#4c-ties-secret-offers-that-depend-on-the-party)) on that character's own haunt. That is the incentive: recruiting someone gets you a companion, and playing them as Main gets you their story.

| Chapter | Name | Unlocks | Needs |
| --- | --- | --- | --- |
| 1 | **Who They Were** | Background: where they came from, their first Tie, a new haunt | The character is signed |
| 2 | **What They Hid** | A personal **secret**, a Spotlight rank, a gate or an Item | Chapter 1 |
| 3 | **A Piece of the Truth** | One **Truth Page** about the world (below), a new region route | Chapter 2 and level 5 |
| 4 | **The Fork** | The **Advance** choice scene. Ends with the branch | Chapter 3 and level 10 |
| 5 | **Aftermath** | A branch-specific epilogue, a second **Truth Page**, Spotlight rank 3 | Chapter 4 |

- **Chapters last one to three runs.** A chapter has three steps and each step is a node. Progress saves when a run ends, so a step finished in a run that ends badly still counts.
- **Levels are a soft guard.** Only Chapters 3 and 4 need a level, and any battle raises it, so the guard never needs grinding.
- **A chapter can set the run's goal.** If the Main has an open chapter, the start screen offers two goals: **a story goal** from the chapter, and the **district goal**, the standing one. Winning either counts as victory.
- **Cross-character pages are optional.** A chapter may add an optional bonus step that needs a second Notable in the party (a Duo or Trio Tie). A chapter itself is always possible with the Main alone and any companions, including Journeymen.

### The world secret: the Truth Board

Each character's Chapters 3 and 5 each give one **Truth Page**: that character's angle on one shared mystery. The pages go on a **Truth Board** in the Muster Book. Twenty pages (plus the Old Party bonus page) group into **five Revelations**, each needing pages from at least two characters, so no single character holds the answer and players are pushed to learn different people's stories. The last Revelation opens the finale. Either version of a branch page counts, and the other version can be read from the same Tie later.

**Example secret** (for the person to confirm or replace): the town paper, *The Daily Misfortune*, does not report the news, it prints tomorrow's. Mudwick's misfortunes are what the editors choose. Each character once met that editor, and each page is that meeting seen from their side. The finale is a visit to the Editor's Desk, a final map region that opens when the last Revelation is complete. It fits the pilot's rule that the newspaper is public, and the district's private truth sits behind it.

| Notable | Chapter 1: background | Chapter 2: secret | Truth Page angle |
| --- | --- | --- | --- |
| Reginald | A knight who fled the one famous battle | He was never afraid of the dragon, only of the paperwork afterwards | The armor he left at the forge was ordered by the paper |
| Griselda | A hedge witch who failed her exam by one letter | The typo in her book is on purpose | Her first misprint was a headline |
| Bardolph | A bard who has not finished a song in years | Every ballad is based on a lie he was paid to tell | The paper paid for the lies |
| Mugwort | A monk who joined for the snacks | The monastery bell is a signal | The Order delivers the paper by bell |
| Nib | A goblin whose accounts never balance | The books balance if you include the Moat | The paper buys its ink on credit |
| Lucky | A halfling who won a town in a game and lost it back | She cheated, and someone let her | The game was a front page |
| Pip and Gary | An apprentice and a skeleton in a poor trade | Gary remembers his own funeral notice | The obituary was printed before the death |
| Hilda | A dragon who bought a building to hide in | She is not the first dragon here | The hoard is the paper's printing fund |
| Chester | A mimic who copied a passport | It copied it from the editor | The editor's face is a copy |
| Prunella | A tutor of manners for a court that no longer exists | Her pupil is now powerful | The editor was her pupil |
| Reginald, Griselda and Bardolph (the Old Party Trio Tie) | The party that retired | They split when the paper named them | A bonus twenty-first page, the Trio's reward at Hoard Hill. The Old Party was a headline too |

### How this connects to what exists

| Part | Connection |
| --- | --- |
| **Recruit Petitions** | Unchanged. The three-step Petition still gets a Notable signed. Signing is what opens Chapter 1, so a Petition is the front door of the storyline |
| **Ties** | A storyline chapter's key scene is a Main-only Tie on a haunt. Optional cross-character steps are Duo or Trio Ties. Truth Pages are Tie rewards |
| **The Advance** | Chapter 4 is the Advance scene. It needs level 10 and Chapter 3. The branch chosen there decides the Chapter 5 epilogue, the Truth Page version and the rank 3 Spotlight form |
| **Laid up and Wary** | A Laid up Main ends the run as before, and chapter progress made earlier in that run is kept. A Wary Notable cannot be Main, so their storyline pauses until Making Amends |
| **Levels** | A chapter gives XP. Chapters 3 and 4 require a level, as above |
| **The map** | A chapter adds a haunt node and sometimes a shortcut. Spotlight reveals more nodes |

### Which characters are offered as Main: weighted toward open story (Proposed)

**Settled by the person.** The random characters offered as Main prioritize characters with more open chapters. This replaces the earlier Story Pin idea.

**Open chapter.** A character's chapter is *open* when its requirements are met (the previous chapter is done and any level guard is met) and it is not finished. **In progress** means at least one of its steps is done.

**Weight of each eligible character** (not Laid up, not Wary, unlocked):

`weight = 2 + 4 × (has an open chapter) + 2 × (that chapter is in progress)`

| Character state | Weight |
| --- | --- |
| No open chapter (all done, or waiting on a level) | 2 |
| An open chapter, not started | 6 |
| An open chapter, in progress | 8 |

**How the three offers are drawn.** Seeded and saved, so a reload shows the same three. No character appears twice.

1. **Slots 1 and 2:** a weighted draw, without replacement, using the weights above.
2. **Slot 3:** a uniform draw among the characters left, ignoring weight. This is the guarantee of randomness, so a character with no open story is still offered often and a run is never only a to-do list.
3. If fewer than three characters qualify, Journeymen fill the rest.
4. The draw uses its own seed derived from the campaign seed and the run number, so it never advances the main seed and old saves keep working.

**What this does in practice** (a simulation of 200,000 draws; Example numbers, tune after playtests). Ten eligible characters, three with an open chapter (one in progress):

| Character | Chance to be offered in a run |
| --- | --- |
| Open chapter, in progress | about 51 percent |
| Open chapter, not started | about 43 percent |
| No open chapter | about 23 percent |
| With no story open at all (control) | about 30 percent for everyone |

So an open storyline is offered about every second run, and nobody is ever below about one run in four. A player who wants a different character can still reach them. Chapters last one to three runs, so a chapter in progress usually appears again within one or two runs.

**Why weights and not a guarantee.** A guarantee would turn the choice into a fixed order. A weight keeps it a draw and still makes story the most likely thing to see. If playtests find the story characters appear too rarely, raise the 4 and the 2, not the rule.

### Conflicts with earlier decisions

1. **Chapters.** Earlier text said three Chapters tied to level (3, 6, 10). This replaces it with five quest-based Chapters, with levels as a soft guard on two of them. Updated in section 2.
2. **The Advance.** Was described as the third Chapter. Now Chapter 4.
3. **Roleplay.** The Boon is still Main-only. Spotlight is added beside it and is clearly a different kind of trait.
4. **Random offer.** The Main is still offered at random, now weighted toward characters with an open chapter. Slot 3 stays uniform. This is settled by the person, with the weights proposed.
5. **"Unlocks do not give power."** Kept. Spotlight and Chapters give information, options, Items and story, never stats.

## 3. Callings: how a theme changes roleplay

A Calling is a small data record. It does not add new dice or hidden numbers. It edits the existing outcome pipeline at named hooks.

**Pipeline.** Rolled dice, then Calling **dice hook**, then base tier from [rules](rules.md), then trait modifiers, then Calling **tier hook**, then **price hook**, then narration lines keyed by tier and Calling. Preview and commit call the same function, as the settled preview rule requires. All hooks are deterministic over dice values and recorded facts. No hook draws a random number, so a preview never changes the seed.

**Design budget (the no-rarity guarantee).** Every Calling has exactly:

- one **Boon** that bends how dice or tiers work,
- one **Bane**, a limit that is easy to feel and easy to state,
- one **kit** for battle with two fight styles (section 4), which the Advance rewrites,
- scene **affinity tags**, which add flavor lines and an extra option in tagged scenes, never a better result than the base rules allow.

The Boon and Bane must roughly cancel. V18 enforces it numerically. A Calling that wins more often than the others over all 216 rolls is retuned, not left alone as "rare".

### Sample Notables (Example content)

Ten characters. This table lists the roleplay half. Fight styles and Advance branches follow in section 4.

| Notable | Calling | Roleplay Boon | Bane |
| --- | --- | --- | --- |
| **Sir Reginald Wobbleton**, cowardly knight | The Reluctant | **Strategic Withdrawal.** Once per act, after seeing a preview in a scene tagged danger, withdraw. A Severe result becomes Minor and a Minor price disappears, but the scene's goal is postponed to a follow-up scene next act | Ego dice count 1 less |
| **Griselda Thistle**, hedge witch with a typo-prone spellbook | The Miscast | **Spells.** A pair is a spell. Even sum: the intended effect plus a harmless absurd rider ("the ferry is a duck until Thursday"). Odd sum: a *sideways success*, a different but useful outcome the scene's author supplies. A spell is never worse than Minor | Single dice cap at Clean |
| **Bardolph the Unready**, bard | The Embellisher | **Embellish.** After a result, spend one leftover die: the newspaper reports one tier better and the town sees a legend. Privately nothing changes | Embellished facts become Rumors. A witness can later expose them, which costs a Minor price in a future scene |
| **Brother Mugwort**, monk of the Order of the Eleventh Hour Snack | The Vow | **Vow.** At each act start, forswear one rolled die (it locks). The remaining dice each count +1, to a maximum of 6 | With one die locked, no pairs are possible. Breaking the Vow (spending the die anyway) gives a Severe price but an Extraordinary effect |
| **Nib Ledgerhook**, goblin accountant | The Ledger | **Put it on the Tab.** Accept a price now, defer it. It returns next act as an Overdue complication, one step worse. An open Tab at run end becomes a Debt fact a faction may collect from the next citizen | One Tab per act |
| **Lucky Quickfingers**, halfling gambler | The Palm | **Palm.** Once per act, flip one unspent die to its opposite face (7 minus value) or swap two unspent dice | In a watched scene, palming creates a hidden Cheat fact. A Severe price cannot be declined (double or nothing) |
| **Pip Ossuary** and **Gary**, apprentice necromancer and the skeleton who does the real work | The Assistant | **Gary.** A fourth die fixed at 3 each act, usable alone or in a pair, never modified by traits. Spending him in a scene leaves him in pieces until next act | Gary is unavailable in scenes at the Casserole sisters' hospice. If a necromancy ban is in force, a witness may report him |
| **Dame Hilda Embershaw**, dragon in a landlady's cardigan | The Hoard | **Claim.** Spend a die at a place to mark it Hoarded: +1 to your next scene there, and at settlement the district records the landlord change, which can flip ownership of that place | Temper. Every Severe result also leaves collateral: a singed place fact that closes a lead for the next run |
| **Chester**, a mimic who has applied for citizenship | The Copycat | **Copy.** At scene start, copy one public trait from any citizen present for this encounter, visible in preview | In a scene with nobody else present, every tier is one lower (minimum Minor) |
| **Lady Prunella Vane**, elf etiquette mistress | The Protocol | **Formality.** Pairs gain +1 to their sum, and a pair may invoke a Rule of Order: it turns a battle into a formal duel (a one-on-one lane in which the foe's actions are fixed and visible) | Singles count 1 less, and Instinct dice count 1 less |

Notes on distinct roleplay. Reginald avoids pain and delays. Griselda plays pairs for style. Bardolph plays the newspaper. Mugwort plays one die at a time. Nib trades now for later. Lucky rewrites the dice. Pip's play changes the dice pool. Hilda moves the map. Chester borrows from the scene. Prunella wants pairs and structure. Each verb touches a different part of the existing system, which keeps them apart without any power gap. Battles then separate them again by position and style.

### Petitions (Example)

Step 3 is the **meeting**: an event, a battle or either, per [the meeting table](#two-kinds-of-recruitment-meeting-and-hiring-proposed). Step conditions use the district event tags the simulation already records plus a few new ones (`scuffle`, `withdrew`, `embellished`). Each step has two routes, so a player is never stuck.

| Notable | Classified ad | Step 1 | Step 2 | Step 3 |
| --- | --- | --- | --- |
| Reginald | "Knight seeks gentle employment. No dragons." | Finish an act with no battle started | A citizen resolves a danger-tagged scene with Empathy, or by paying a price | Tavern lead: spend Empathy 4 or more to coax him out of the broom cupboard |
| Griselda | "Spellbook proofreader wanted. Experience with ducks an asset." | Visit the printer and spend a pair that includes Reason | An erratum appears in the paper after a Fine Print trait is used | Duck lead: undo a mishap with a pair |
| Bardolph | "Heroic ballads composed. Facts extra." | A headline credits a deed to the wrong citizen | Someone declines a price and the tavern mocks them | Open-mic lead: spend Ego and Delusion together |
| Mugwort | "Monastery seeks replacement for gong." | Play two encounters in one act with one die each | A bakery dispute closes in any way | Bring him a snack: spend Solidarity at the bakery |
| Nib | "Auditor needed. Dragon's hoard in disarray." | Have a debt dispute resolve in any direction | A citizen defers or accepts three prices across the campaign | Prison lead: free him or smuggle out the ledger |
| Lucky | "Cards, midnight, bring your own dice." | Gain the Loaded Dice trait on any citizen | A smuggler wins a bargain | Tavern lead: spend a Vice die and let her win |
| Pip | "Bones, gently used. Apply within." | A gravedigger role is active in the roster | A necromancy law is passed, or repealed | **Battle:** a skirmish against Gary, then Pip joins (or a union-card event) |
| Hilda | "Rent overdue since the Third Age." | An ownership change at any place | A Severe result involving fire occurs | **Battle:** the boss fight on Hoard Hill (or a tribute event at her door) |
| Chester | "Chest found eating a customs official." | A citizen ends up in a scene with a customs official | A trait is copied or stolen | **Battle:** open the crate and fight the Mimic (or an event proving personhood) |
| Prunella | "Etiquette tutor wanted. Savages encouraged." | An act where a battle was avoided by talking | A faction dispute resolves without a refused price | **Either:** tea (a pair of Reason and Ego) or a formal duel |

## 3b. The seven classes

**Settled by the person.** Characters are classified into seven classes in the spirit of the Fate series' seven-class system, so that class-based events can be added later. This doc keeps the idea (seven fighting archetypes) and uses its own funny-fantasy names and flavor, not the originals.

### The seven classes (Proposed)

| Archetype | Class | Flavor | What it does on the grid | Class passive |
| --- | --- | --- | --- | --- |
| Sword | **Brandisher** | Waves something sharp, mostly with confidence | Melee and Sweep, holds the front column | **Guard.** An adjacent ally behind takes less from Lance hits |
| Bow | **Plinker** | Throws, flings and sprays things from far away | Lob and light Lance, back column | **Over the Top.** Arc shots ignore blocking by front units and gain 1 maximum range |
| Spear | **Poker** | Jabs from a respectable distance | Lance and row control, middle and back | **Reach.** A Lance also hits a second unit in the row at half strength |
| Mount | **Galloper** | Rides goats, ducks, skeletons or good luck | Rush and Flank, moves fast | **Mounted.** Moves two tiles per step, and the first hit after a charge is stronger |
| Magic | **Muddler** | Casts spells that mostly work, sort of | Burst, status effects, back column | **Spellcraft.** Statuses last one action longer |
| Stealth | **Skulker** | Wasn't here, and also took your keys | Flank, marks, goes for the unit alone | **Backstab.** Hits from behind or on an isolated unit do extra damage. **Night sight:** no night penalty ([section 4e](#4e-day-and-night)) |
| Berserk | **Flailer** | Loses it, loudly | Rush and Sweep, front column | **Frenzy.** Power rises as Dignity falls, but targeting is fixed to the nearest foe |

The class passive is the only rule a class adds. The kit and the two fight styles stay the character's own. A kit may borrow a reach pattern from another class, so a Muddler can hold a Lance. Classes are a **theme and a handle for events**, not a new set of stats.

### The ten characters (Example)

| Notable | Class | Why |
| --- | --- | --- |
| Sir Reginald | Brandisher | Shield and sword, a front liner who would rather not be |
| Lady Prunella | Brandisher | A rapier and strict rules of engagement |
| Griselda | Muddler | Spells, mostly misprinted |
| Bardolph | Muddler | A ballad is a spell if it works on a crowd |
| Brother Mugwort | Poker | He fights with a quarterstaff. His normal attack becomes *Staff Jab* (Lance, one tile) |
| Nib | Skulker | Marks, ledgers and getting to people from behind |
| Chester | Skulker | A chest that ambushes |
| Lucky | Plinker | Thrown cards |
| Pip and Gary | Galloper | Pip rides on Gary's shoulders |
| Hilda | Flailer | A dragon in a landlady's cardigan, losing her temper |

**Thin classes.** **Plinker, Poker, Galloper and Flailer** have one character each. Brandisher, Muddler and Skulker have two. A class with one member means that a party with that class always has the same person, and a class-based event for it would reward only one character. Recommendation: the next four Notables written should fill the thin classes (for example a goblin slinger, a mop-wielding janitor, a very large goat rider and a furious accountant). Until then, keep class events broad enough that the thin classes are not shut out.

The Advance does not change a character's class. A branch can change how the class passive is used, but a class is part of who the character is. (Open question.)

### The counter web (Proposed)

Each class is strong against two classes, weak against two and neutral against the rest. This is what a player learns from reading an enemy formation, along with position.

| Class | Strong against | Weak against |
| --- | --- | --- |
| Brandisher | Skulker, Galloper | Plinker, Flailer |
| Plinker | Brandisher, Poker | Galloper, Skulker |
| Poker | Galloper, Flailer | Plinker, Muddler |
| Galloper | Plinker, Muddler | Poker, Brandisher |
| Muddler | Flailer, Poker | Galloper, Skulker |
| Skulker | Muddler, Plinker | Brandisher, Flailer |
| Flailer | Brandisher, Skulker | Poker, Muddler |

There is no numeric bonus for being strong. Counters come from the **passives and the grid**: a Pole punishes a charging Galloper (it hits at 2 before the Galloper arrives), a Galloper closes the gap on a Plinker (whose Arc cannot hit adjacent targets), Guard stops a Skulker, Over the Top ignores the Brandisher's guard and out-ranges its Touch, and so on. V39 checks that the web shows up in the battle results, that no class dominates and that position can beat a counter.

### Where classes plug in

**1. The grid and the fight styles.** A class sets the **default reach pattern, the default home column** and the passive. A fight style can move away from the default (a Skulker that Kites), but the passive still applies. **Foes have classes too.** An enemy formation is written by class, shown on the node preview as small class badges, so players can read it.

**2. Class-based events.** Nodes and scenes get **class options**: an extra option that appears when **any party member has a class** (as the Main or a companion). The class options are visible and greyed out when no one qualifies ("needs a Flailer"), because they are not secrets. They differ from Ties (which are hidden and character-specific) and from Knacks (which are one character's traversal skill and open gates).

| Class | Class option (Example) |
| --- | --- |
| Brandisher | *Hold the door* until the crowd has passed |
| Plinker | *Shoot the bell rope* to ring the alarm from far away |
| Poker | *Prod the sleeping guard* without waking the dog |
| Galloper | *Ride across* the broken bridge on whatever is there |
| Muddler | *Explain it to the lock* with a spell |
| Skulker | *Lift the keys* |
| Flailer | *Smash it* and take the consequences |

A class option always gives a fixed good result with a price that suits the class (the Flailer's smash leaves a wreck that a later scene must deal with). It is **never required**, and a gate always has another way through, as before.

**Party shape.** A party of three of one class ("Mono") or three classes that are all different ("Full House") can trigger a small flavor event, as a new Tie kind. Use it for jokes, not for power.

**Factions.** Each faction leans toward a class (the Pickpockets favor Skulkers, the Guild favors Brandishers, the Sisters of Perpetual Casserole favor Muddlers). A class event can then offer a bonus with the faction and a problem with its rival.

**3. Ties.** The tag in a Tie's `requires` can now be `class:` plus a class name. The existing "Calling kind" Ties can use either a creature tag (`dragon`) or a class. Add the **Party shape** kind. The rules about one Tie per node entry and tells stay as in section 4c.

**4. Relics.** Relics gain one more reach, between the party and the individual.

| Reach | Who it affects | Example |
| --- | --- | --- |
| General | The whole party | *Moat Water in a Jar* |
| **Class** | Party members of one class | *Pointy Hat of Mild Authority* (Muddler statuses last longer), *Oversized Doormat* (Guard also covers the diagonal), *Extendable Pole* (Reach hits the third unit), *Saddle with a Cupholder* (a charge hits harder), *Pigeon-Feeding Sling* (Lob hits twice at small strength), *Squeaky Shoe Polish* (Backstab is silent), *Calming Tea (Ironically)* (Frenzy rises more slowly) |
| Unique | One character | The ten in section 4d |

A class relic is active only while the party contains that class. It is the one place where the relic rule "affects all party members" is bent: it affects the members of one class. It is a proposal, not something the person asked for. A class relic is offered with higher weight when the party has that class, and is never forced.

**5. Offers and the Muster Book.** The Muster Book can be filtered by class. Optional rule: the three Main offers contain **at most two of one class**, to keep the choice varied. It should be checked against the weighting in section 2b.

### Art

Each class gets a **badge** from the reusable library (a frame plus a glyph and a tint, 7 of them), shown on cards, the field and the node preview. Foe formations reuse the same badges. The class badges are part of the icon recipes in [section 5b](#5b-reusable-effects-library).

### Code and checks

- New `src/classes.ts`: the seven passives, the counter table and class tags, read by `battle.ts`, `map.ts` (class options), `ties.ts` and `relics.ts`. `class` goes on the character record and on foe records.
- **V39:** run the round-robin with each class against every other. The counter web shows in the results, no class wins more than the stated band against the field, and the best position for a weak class beats the worst position for the strong one more than half the time.
- **V40:** every class option is reachable, is shown greyed when unmet, and never gates a goal. Check Mono and Full House parties. A party with a Journeyman satisfies nothing.

## 4. Grid battles: auto-fought, won by position and style

**Settled by the person.** The field is a 3 by 3 grid on each side. Characters are placed on their own side and can advance freely once the battle starts. Battles are automatic. Position and fight style have the major impact on the result. Each character has two fight styles. The player picks one per character before each battle.

**Settled by the person (confirmed):** the field is a **6 by 3 field of 18 tiles**, 3 by 3 per side, with **at most 3 characters per side**. Enemy formations therefore have one to three units, and 9 tiles for 3 units leaves room to move, which is why position matters.

### The field

Columns 1 to 3 belong to the party and columns 4 to 6 to the enemy, three rows tall. Column 3 and column 4 face each other across the middle line. One unit stands on a tile. A unit may step onto any empty tile, including the other side, by spending an action on it (see [Range and position](#range-and-position-proposed)). Distance is counted in orthogonal steps (|column difference| + |row difference|), so diagonal tiles are 2 apart and "adjacent" means distance 1. Standing on the other side is **Exposed**: the unit takes more damage but its attacks reach further back into the enemy formation. This is the Mega Man Battle Network feel without the player's hands on the controls.

### Auto battle (Proposed)

1. **Setup.** The player sees the enemy formation and its next action types, then places the three characters on their nine tiles and picks one fight style each. This takes no randomness and spends no dice.
2. **Roleplay carries in.** The last dice scene's tier sets how the battle starts. Extraordinary leaves one enemy already Flustered. Clean gives one free placement swap after the enemy is shown. Minor gives nothing. Severe gives the enemy a head start on charge. Unspent dice become **Prep**: a leftover die can start one unit with a quarter of its charge already filled.
3. **Time.** Battle runs in discrete ticks. Each unit has Speed and acts when its charge fills. On its turn a unit follows its style and does exactly one thing: it uses an attack or skill that has a target **in range**, or it spends the turn moving one tile (two for a Galloper).
4. **Kit and style.** Every character has a **kit** of four things: a **movement style**, a **normal attack**, a **skill** and an **ultimate**. The two **fight styles** are two ways of running that one kit (see below). Nothing in a style needs a decision during battle.
5. **Every attack and skill has a range and a shape, and positioning is the point.** A target out of range cannot be hit, so a unit with nothing in range spends its turn walking. Melee must be adjacent (range 1). A long melee weapon such as a spear reaches 2. Ranged attacks have a maximum range and some a minimum. Shapes, ranges and blocking are in [Range and position](#range-and-position-proposed). Hits from behind do extra damage. A unit that stands on a tile blocks that tile for everyone.
6. **Stat budget.** Every character has the same stat total at each level (Dignity, Power, Speed), spent differently. This is what keeps rarity out of the grid.
7. **Ending.** An enemy at 0 Dignity is **Flustered** and leaves the field. A party member at 0 leaves the field too. In a **safe area** that is **Humiliated**: if all three are Humiliated the scene takes its fallback outcome, and nobody dies unless the scene is tagged `lethal`. In a **delve** ([section 4f](#4f-the-world-towns-delves-and-the-world-map)) a companion at 0 is **Fallen**, and **the Main at 0 dies and the Journey ends at once**. If time runs out the battle is a standoff with a partial result.
8. **Determinism.** (At night some skills can miss, see [section 4e](#4e-day-and-night).) Battle uses its own seed derived from the saved seed and the encounter ID, so it never advances the main seed and a reload replays the same battle. The simulation is a pure function of the setup, which lets tests run thousands of battles with no browser. A speed control (1x, 2x, skip) shows the replay.

All numbers are illustrative. Tune them in the headless round-robin first, then with players.

### The kit (Proposed)

Answering the design questions, with a recommendation for each.

**One kit per character.** Each character has:

| Part | What it is | Who sets it |
| --- | --- | --- |
| **Movement style** | How the unit walks: Hold, Step up, Kite, Rush or Flank, plus its home tile | The fight style |
| **Normal attack** | The default action, with a reach pattern and a small effect or utility that matches the theme (a push, a mark, a heal) | Fixed for the character (the Advance adds a rider) |
| **Skill** | A cooldown ability, the character's signature | One of **two versions**, chosen by the fight style |
| **Ultimate** | A gauge ability that fires once the gauge is full and its condition is met | Fixed for the character, replaced by the Advance |

**Do the two fight styles give three different skills, or minor tweaks? Recommendation: neither extreme.** A style changes **three things**: the movement style (and home tile), the **target priority**, and which **version** of the one Skill the unit uses. The two versions have the same name and the same theme but a different shape, for example a guard on his row versus a swap that leaves a taunt behind. The normal attack and the ultimate stay the same. Reasons:

- A style that is only a tweak (+10% here) is invisible on the grid and does not feel like a choice.
- Three different skills per style triples writing, art and balancing, and blurs who the character is.
- Position and priority already make the biggest difference to results, so the style choice has the most effect through where the unit stands and who it hits. The skill version supports that.
- Authoring cost per character is small and fixed: 1 normal attack, 2 skill versions, 1 ultimate, 2 movement styles.

**The Advance rewrites more.** At level 10 each branch gives the character a **new ultimate**, **two new skill versions**, **two new movement styles**, a **rider on the normal attack**, and a new roleplay Boon (see below). The two branches are therefore two real alternatives for how the character plays, not a stat bonus.

### Auto-battle order and target priority (Proposed)

**What a unit does on its turn,** in order, using the first that applies:

1. **Ultimate** if its gauge is full and its condition holds with a valid target **in range** (for example, at least two enemies in the shape).
2. **Skill** if it is off cooldown and it has a valid use in range (a valid target, or a valid tile).
3. **Normal attack** if any enemy is in its range.
4. **Move** one free tile horizontally or vertically on the first action without a target. Take the first step along a shortest route to a tile that allows a ready Ultimate, then a Skill, then a normal attack. Movement spends the entire action.
5. **Scuffle** at half damage if an enemy is adjacent and no legal step can restore range.

The gauge fills from time, from damage taken and from damage dealt. An ultimate needs a full gauge **and** a finished cooldown (see [Cooldowns](#cooldowns-proposed)). The old rule of one ultimate per battle is replaced by that pair, so a long battle can see a second one.

**How a target is chosen.** Targeting is deterministic and always shown to the player.

1. **Hard limits first.** Range, shape and blocking decide which enemies can be hit at all (a Line only reaches the first unit in its row, and only within its maximum range). If the unit has several actions that could hit, it checks the action chosen by the order above, then applies the lists below to the targets that action can reach. A **Taunt** on an enemy overrides everything else for one action.
2. **Style priority list.** Each style carries an ordered list of up to three keys from one shared set: *Nearest*, *Same row*, *Front-most*, *Back-most*, *Lowest Dignity*, *Lowest Dignity percent*, *Highest Power*, *Marked*, *Support units first*, *Last attacker* (grudge), *Isolated* (no neighbors). The first key that separates the candidates wins. Healing uses *Lowest Dignity percent* of allies.
3. **Tiebreakers.** Still tied: nearer, then the lower row number, then the lower unit ID. No randomness.
4. **Retarget every action.** Targets are not locked, except by a grudge or a taunt.
5. **Area skills choose a tile**, not a unit: the tile that covers the most enemies, then the lowest-Dignity unit among them.

**Where the player sees it.** In setup, each unit shows an arrow to its first target for the current formation. The style card lists its priority list in plain words. The battle log says why a target was picked ("Griselda hit Mort: lowest Dignity"). That is how a player learns what a position or a style did.

### Range and position (Proposed)

This section **wins where it disagrees with the earlier Example kits.** Those tables keep their pattern names for flavor, but every attack and skill now has a range as set here. Settled by the person: melee needs adjacency, long melee reaches 2, ranged has a maximum, and a unit spends a turn moving into range. Everything else is proposed.

**Distance.** Orthogonal steps on the 6 by 3 grid. One move is one tile, orthogonal, onto an empty tile (a Galloper moves 2). Moving ends the unit's action. A unit may swap with an adjacent ally that is idle (not mid-charge), which is how a squeezed party stays unstuck.

**Shapes and ranges** (each action lists one):

| Shape | Range | What it hits | Blocking |
| --- | --- | --- | --- |
| **Touch** | 1 | One adjacent unit | None |
| **Pole** | 1 to 2 | First enemy on a straight line (row or column) | The first unit on the line stops it. Poker passive: a second unit behind takes half |
| **Line** | 1 to 3 | First enemy along its row | The first unit stops it |
| **Arc** | 2 to 4 | One tile, with a minimum range of 2, so it cannot hit an adjacent unit | Ignores blocking |
| **Burst** | centre within 1 to 3 | A plus shape around the centre | Does not hit its user's allies unless a branch says so |
| **Sweep** | adjacent column | Every unit in the column right ahead | None |
| **Aura** | self or allies within N | Buffs and heals | None |
| **Global** | whole field | Only ultimates, and only ones that are not damage to a single foe | None |

Allies never block their own side's shots, but a unit blocks every enemy line that passes through its tile.

**Movement styles, with range.** The style sets where the unit stops, never whether the range matters.

- **Hold.** Stay on the tile the player placed it on while any enemy is in range. Move on the first out-of-range action.
- **Step up.** Advance until an action is in range, then stop.
- **Kite.** Keep a distance equal to its own maximum range (not "as far as possible"). Steps back only when an enemy is closer than that, and fights when cornered.
- **Rush.** Close to Touch range of its priority target.
- **Flank.** Move to a tile beside or behind the target (for Backstab and rear hits), then attack.
- **Follow** (supports). Stay within the support range of its priority ally.

**Fight-style stand positions.** Each style's home tile still comes from the setup, now with a range check: the setup screen draws the range of each unit's best action as an overlay, shows the first target, and prints in words "Hex Bolt reaches 3 in a straight line, blocked by the first unit".

**Status interplay.** *Root*: the unit cannot move, so out-of-range units simply wait. *Slow*: fewer actions, so a Slowed unit moves into range later. *Taunt*: if nothing is in range, the taunted unit's movement goal becomes the taunter. *Silence* removes Skill and Ultimate, so the unit falls back to its normal attack and Scuffle. *Stun* skips an action, nothing else.

**Stalemate and lock protections (these are the flagged conflicts, with fixes).**

1. **Out-of-range movement (settled).** Even a Hold unit immediately seeks a useful tile if no action reaches a target. Two full Hold lines cannot wait each other out.
2. **Kite is bounded.** A Kite unit keeps exactly its own max range and fights when cornered, so Kite and Kite cannot run around forever.
3. **Scuffle.** Every character has a weak Touch fallback at half damage. A Plinker or Muddler with a minimum range cannot be made helpless by an adjacent enemy.
4. **Pathing.** Breadth-first search around blockers, swap with an idle adjacent ally, and a repeated-position detector (the same arrangement 3 times ends in a Standoff).
5. **Pressure timer.** After 12 actions by the fastest unit, every unit gets **Hurry** (forced Step up and Haste). At about 20 the battle ends in a Standoff with a partial result.
6. **Control is finite.** Root, Slow and Stun already have Tenacity ([section 4a](#4a-status-effects)), so a pinned unit is not pinned forever.
7. **Support ranges are bounded.** Auras and Follow have a fixed number, so an all-support party that cannot deal damage still ends in a Standoff, not an endless loop, and the designer gets a test (V54).

**Ranges for the ten examples (Example content).**

| Notable | Normal attack | Skill | Ultimate |
| --- | --- | --- | --- |
| **Sir Reginald** | Shield Bash: Touch, pushes back 1 | Shield Up: Aura, allies in his row within 2. Retreat style: swap with the unit behind | Please Don't: hits the enemy row within 3 |
| **Lady Prunella** | Fan Strike: Sweep, the column ahead | Duelist Rapier: Pole 1 to 2. Challenge: Taunt and Root one foe within 2 | Receiving Line: front enemy column within 3 columns |
| **Griselda** | Hex Bolt: Line 1 to 3, leaves a Typo mark | Duck Charm: careful, Arc 2 to 4 single. Wild, Burst centred 2 to 4 | Grand Typo: any two tiles within 4 |
| **Bardolph** | Strum: Burst 1 to 2, light | Rousing Chorus: Aura, allies within 3. Heckle: Taunt, range 3 | Epic Ballad: Global, allies |
| **Brother Mugwort** | Staff Jab: Pole 1 to 2 | Elevenses: self, Ward, or adjacent allies 1 | Eleventh Hour: allies within 3 |
| **Nib** | Mark: Line 1 to 3 | Collect: Arc 2 to 3, or Touch in Collections style | Final Notice: Global, marked foes only |
| **Lucky** | Thrown Cards: Arc 2 to 4, may Dazzle | Shuffle: swaps two foes within 2 to 4 | House Wins: Global, allies |
| **Pip and Gary** | Zap: Line 1 to 3. Gary: Touch | Raise Gary: adjacent or self | Overtime: self, Gary acts 3 times |
| **Dame Hilda** | Eviction Notice: Touch, scorches the tile | Claim: a tile within Arc 1 to 3, or Sweep in Dragon style | Dragon Moment: a row and a column through a target within 3 |
| **Chester** | Snap: Touch | Mimic: copies a foe within 3 | Personhood: copies a foe's ultimate within 3 |

**What each class now means in positions.** Brandisher (Touch, tanky, wants to be adjacent), Plinker (Arc, wants to stay 2 to 4 away), Poker (Pole, a reach of 2 that hits before a rusher arrives), Galloper (moves 2, closes a Plinker's gap), Muddler (Line and Arc, support Aura), Skulker (Flank to Touch from behind), Flailer (Rush, Touch, then Frenzy).

**Flagged conflicts.**

- The earlier text said "a Lance hits the first unit in its row". That now has a maximum of 3, so a distant back-row unit is out of reach until someone moves.
- An Arc user in a corner next to an enemy cannot use its skill at all. Fix: Scuffle, and the Kite style steps away to restore range.
- A full party of Hold and Kite units could wait forever. Fix: immediate movement and the Pressure timer.
- A Rooted unit out of range does nothing. That is a deliberate cost of Root, bounded by Tenacity.
- Class counters now come from ranges instead of "Lance punishes Galloper", so the Brandisher is weaker against Plinker and stronger against Poker. Check that again in the round-robin before trusting it.

### Cooldowns (Proposed)

Settled by the person: everything except the normal attack has a cooldown. The normal attack has none, so a unit always has something to do when it is in range.

**Counting.** A cooldown is a number of the unit's **own actions**, the same unit statuses use. It starts when the skill is used. An action spent moving, using a normal attack or a Scuffle counts down by one. A Stunned or Slowed unit counts down only on actions it really takes, so control also delays its skills. Cooldowns never run on the clock, so speed and cooldown stay consistent and tests do not depend on tick length.

**How the Ultimate's gauge and cooldown work together (recommendation).** The ultimate keeps its gauge, because the gauge is what makes position and taking hits matter. The cooldown is a **floor under the gauge**, not a second system:

1. The ultimate fires only when the **gauge is full and its cooldown is 0**.
2. It **starts on cooldown** (opening cooldown, usually 3 actions) so nobody opens a battle with an ultimate from Prep alone. Prep can still start the gauge a quarter full, as before.
3. After firing, the gauge empties and the **cooldown starts** (usually 6 to 8 actions). The gauge can refill meanwhile, but the ultimate waits for the cooldown. This replaces "once per battle", and it stops a unit that takes many hits from firing every other action.
4. The setup screen shows both: a bar for the gauge and a number for the cooldown. If the gauge is full and the cooldown is not 0, the icon shows the number.

**Order of actions.** Cooldown is part of the check in step 1 and 2 of the [action order](#auto-battle-order-and-target-priority-proposed): an item that is on cooldown is skipped, and the unit goes on to the next item. A **Silenced** unit's cooldowns still count down, so Silence costs the use, not the delay. **Haste** and **Slow** change how often the unit acts, so they change real-time cooldown but not the numbers. A hard control that ends does not reset cooldowns. Skills that say "refreshes" (a few relics and Advance branches) set the cooldown to 0 and nothing else.

**Cooldown values (Example content).** First number is the skill, second the ultimate, then the ultimate's opening cooldown. Style B of a character may add or remove 1 from its skill.

| Notable | Skill (cooldown) | Ultimate (cooldown, opening) |
| --- | --- | --- |
| **Sir Reginald** | Shield Up 4 | Please Don't 8, opening 3 |
| **Lady Prunella** | Challenge 5 | Receiving Line 8, opening 3 |
| **Griselda** | Duck Charm 4 | Grand Typo 8, opening 4 |
| **Bardolph** | Rousing Chorus 5 | Epic Ballad 9, opening 4 |
| **Brother Mugwort** | Elevenses 3 | Eleventh Hour 8, opening 4 |
| **Nib** | Collect 3 | Final Notice 7, opening 3 |
| **Lucky** | Shuffle 4 | House Wins 8, opening 3 |
| **Pip and Gary** | Raise Gary 5 | Overtime 9, opening 4 |
| **Dame Hilda** | Claim 4 | Dragon Moment 8, opening 3 |
| **Chester** | Mimic 3 | Personhood 9, opening 4 |

Guide numbers: a hard control skill (Taunt plus Root, Stun) should cost 5 or more, a heal or shield 3 or 4, a damage skill 3, a global ultimate 8 or 9. Strong effects cost more cooldown instead of more stats, which keeps the stat budget the same for every character.

**Relics and statuses.** A relic can say "minus 1 cooldown". It cannot go below 2, so a skill is never free. A new status is not needed. The unit card shows each skill as ready, or a number.

### Keywords and tooltips (Proposed)

Settled by the person: skill text highlights keywords, and pointing at one shows a tooltip box with its description.

**Markup.** Text in the data uses a marker such as `[[Root]]` or `[[range:Pole]]`. The text renderer turns each marker into one highlighted span with a dotted underline and the keyword's colour. The shared keyword table owns the description, so a number is written once. The English and Vietnamese strings both live in that table, and a missing Vietnamese string is a test failure.

**Keyword groups and starter list.**

| Group | Keywords | Colour and icon |
| --- | --- | --- |
| **Statuses** | Stun, Slow, Silence, Root, Taunt, Dazzle, Mark, Weaken, Haste, Ward, Empower, Soothe | The status icon from [4a](#4a-status-effects) |
| **Ranges and shapes** | Touch, Pole, Line, Arc, Burst, Sweep, Aura, Global, Range, Adjacent | Shape glyph |
| **Battle terms** | Cooldown, Gauge, Ultimate, Scuffle, Exposed, Flustered, Fallen, Humiliated, Prep, Tenacity, Hurry, Standoff, Night sight, Taunt priority | Neutral |
| **Classes** | Brandisher, Plinker, Poker, Galloper, Muddler, Skulker, Flailer | The class badge |
| **Character terms** | Typo mark, Bill, Boon, Bane, Calling, Spotlight, Tie, Relic | Neutral |

**Tooltip format.** A box with a heading line (icon and name, and its group in small type), one sentence of rule text with real numbers read from the data ("Cannot move. Lasts 3 of its actions."), an optional "Also see" line of up to three further keywords, and, for a status, who is immune. It stays under 40 words. A keyword inside a tooltip is highlighted too, but only one level deep, so there is no endless nesting.

**Use on touch screens.** There is no hover on a phone, so:

- A **tap** on a keyword opens the tooltip anchored near it. A tap anywhere else, or the back gesture, closes it. Tapping a second keyword inside it replaces the box.
- In a battle the replay keeps running while a tooltip is open unless the player has chosen a pause. A tap on a keyword in the battle log or in a unit card pauses the replay until it closes, so a tooltip is never missed.
- A **long press** is not needed, and a tap does not trigger the skill, since skills are never tapped in auto-battle.
- On a desktop, hover opens after a short delay (about 250 ms), keyboard focus opens it too, and Esc closes it. Pointer and touch share one component.
- The tooltip text is also in an `aria-describedby` element so screen readers read it, and a **Glossary** page in the Muster Book lists every keyword for reading in one place.
- The box is positioned inside the screen edges, never covered by the bottom bar on a phone.

**Code and checks.** A pure `src/keywords.ts` (the table, the marker parser, the tooltip builder) and a small view in `main.ts`. Tests: V55 checks that every `[[marker]]` in the content resolves, every keyword has both languages, tooltip numbers equal the numbers the rules use, and the text stays under the limit. V56 checks cooldown rules.

### Ultimate cut-ins (Proposed)

Settled by the person: an ultimate pops the character's artwork onto the screen and plays an animation that is unique to that character.

**Two tiers of art (recommendation).** The goofy small **battle sprite** (idle, hit, Humiliated) is what fights on the grid, so the field stays readable. The **cool dark artwork** is a separate painted piece per Notable, the same one used for the portrait in the Muster Book, the storyline and the Spotlight, and it is what the cut-in shows. This costs one extra pose per Notable, the "ultimate pose": a three-quarter or half-body crop of the artwork on a transparent background, so the cut-in can be a slice of the existing portrait set at first and a dedicated pose later. Generation follows [section 5](#5-cheaper-art), with the Advance branches reusing the base pose and a different tint, frame and stinger.

**Timing.** Total about 1.4 seconds at 1x speed:

| Beat | Time | What happens |
| --- | --- | --- |
| Freeze | 0.0 to 0.15 s | Battle replay stops. The field dims by about 40 percent and the other units' timers hold |
| Cut-in | 0.15 to 0.65 s | The artwork slides in from the side of the party that owns the unit (enemy ultimates from the right) over a diagonal colour band. The ultimate's name appears in the character's colour, with keywords highlighted like any skill text |
| Hold | 0.65 to 0.85 s | A short beat, with a shake on the first frame |
| Animation | 0.85 to 1.4 s, then part of the fight | The artwork slides off and the unique animation plays on the field. The effects land with hit-stop on the first strike |

The animation, hit-stop and damage numbers follow the cut-in, so the result is identical whether the cut-in is shown or not.

**Skip and settings.** A tap or key (Space, Esc) skips the cut-in and goes straight to the animation. The settings offer: **Full** (every ultimate), **Short** (0.6 seconds, no hold), **First time only** (the full cut-in once per character per battle, then Short), **Off**. The 2x speed uses Short, and the Skip button of the battle (skip to result) shows no cut-ins at all. A **reduced-motion** setting replaces the slide with a fade and removes the shake and flash. Enemy and boss ultimates get the same treatment with a red band, so the player recognises a threat.

**Deterministic replay.** The cut-in is **presentation only.** The simulation produces the same event log with or without it, and the view reads an `ultimate` event from that log. No cut-in time, skip or setting is ever fed back into the simulation. The setting is in local storage, not in the save, and a replay from the seed looks the same except for the skipped parts. Headless tests run with cut-ins off. A test (V57) checks that the final state and log are identical with Full, Short and Off.

**Animation spec per character (Example content).** Each ultimate is a recipe of the [effects library](#5b-reusable-effects-library): a list of primitives, particles, camera moves and timings, plus at most one new painted detail where the recipe fails review. The artwork also gets one **flourish** (a shake, a glow, or a pop-up prop) applied by code.

| Notable | Cut-in band and flourish | Field animation (recipe) |
| --- | --- | --- |
| **Sir Reginald** (Please Don't) | Grey band. The artwork rises from below, hands out | A Wave from his row outward, with the enemy row pushed back a tile. Particle: paper scraps (the apology letters) |
| **Lady Prunella** (Receiving Line) | Purple band. A curtsy zoom | A column of Sparkle and Ring on the targeted column, tile by tile in order |
| **Griselda** (Grand Typo) | Green band. The text of the name shows with a typo, then corrects itself | Two Zap and Splash on two tiles. Ink-blot particles, a quick screen wobble |
| **Bardolph** (Epic Ballad) | Gold band. Musical note glyphs fly across | A Wave across the whole party, hearts and stars as particles |
| **Brother Mugwort** (Eleventh Hour) | Warm cream band. A clock glyph at eleven | Plus signs rise from each ally, a Ring, then a slow heal Sparkle |
| **Nib** (Final Notice) | Red band. A stamp slams down on the artwork | A Beam from Nib to each marked foe, a coin burst on payment |
| **Lucky** (House Wins) | Teal band. Cards fall across the artwork | Sparkle over every ally, a card particle fan |
| **Pip and Gary** (Overtime) | Violet band. Gary pops up from the bottom | Gary Poof three times with Slash arcs, bone particles |
| **Dame Hilda** (Dragon Moment) | Orange band. Ember glow behind the artwork | A flame Beam along a row, then a column, with a Poof of embers and a scorched tile |
| **Chester** (Personhood) | Brown band. The chest opens, the artwork comes out | The copied foe's own recipe is replayed in Chester's tint |

**Cooldown and gauge tie-in.** The cut-in plays at the moment the ultimate fires, so the full gauge and the end of its cooldown (see [Cooldowns](#cooldowns-proposed)) are its only conditions. A second ultimate in the same instant (two units ready) plays in the order of the action order, one after the other, not stacked.

**Code and checks.** A view-only `src/cutin.ts` (timing, skip and setting handling) reading the event log, a recipe field for each ultimate in `src/world.ts`, and an art slot for the ultimate pose. Checks: V57 for determinism, and an asset check that every Notable has a pose or the fallback crop.

### Turn camera and acting-unit emphasis (Proposed)

Presentation only. It reads the run log, never writes to it, and cannot spend dice or advance time. Every setting below is skippable, and the final state is the same with the camera on or off. Prototype: `proto/assets/index.html`, "Chạy một vòng lượt".

1. **Turn start.** A banner slides across the top ("LƯỢT: name", teal for allies, red for enemies). The acting unit grows about 13%, gets a brighter highlight, plays a short ready hop and shows a marker above its head. The camera eases in to about 1.5x on that unit in roughly 0.3 s.
2. **Follow the action.** If the unit moves, the camera follows it. For a melee or ranged attack that stays on the unit's own row, the camera pans across to the target and back. For an area skill, it pans to the target's centre. For a projectile, it tracks the projectile from launch to impact.
3. **Zoom out at once.** The camera eases back to full view as soon as the action resolves (about 0.4 s), with no dwell on the result. Any pause between turns comes after the zoom-out, never before it.
4. **Parallax.** Sky, far hills, near hills and the field scale at different rates during zoom, so depth reads.
5. **Skipping and accessibility.** Esc or the stop button cancels the sequence and resets the camera. "Reduce motion" removes easing and sliding: the camera jumps and the banner fades. A player setting turns the camera off, and the field then stays at full view.

### Roleplay styles: does each character get two? Recommendation: no

Keep **one roleplay Boon and one Bane per character**. Reasons: the dice already give the player choices (which die, single or pair, take the price or not), the Assist already adds a second source, and a second roleplay mode doubles the lines for every scene and tier. Instead:

- **The Advance changes the roleplay Boon too,** so the major choice shows up in both parts of the game. For example, Griselda's Proofreader branch makes her spells reliable (the odd and even results narrow to one) and her Madness branch makes them wilder (a third sideways option). Both stay equal in value.
- **Parked option for playtests.** If dice scenes feel samey, add a per-act choice of a **Manner**, two flavors of the Boon, chosen at the start of an act. Do not build it first.

### Example kits (Example content)

| Notable | Normal attack | Style A | Style B | Ultimate |
| --- | --- | --- | --- | --- |
| **Sir Reginald** | Shield Bash: melee, pushes the foe back a tile | **Bulwark.** Hold at row 2, column 3. Priority: Nearest, Same row. Skill *Shield Up*: guards his whole row, blocking Lance | **Tactical Retreat.** Kite from the back column. Priority: Lowest Dignity, Nearest. Skill *Shield Up*: swap places with the unit behind him and leave a taunt | *Please Don't*: a scream that Rattles every foe in his row (they skip an action) |
| **Griselda** | Hex Bolt: Lance, leaves a Typo mark | **Careful Casting.** Kite, back column, row 1. Priority: Marked, Lowest Dignity. Skill *Duck Charm*: one foe becomes a duck and skips two actions | **Wild Magic.** Step up to the middle. Priority: Highest Power, Nearest. Skill *Duck Charm*: a Burst, each foe skips one action | *Grand Typo*: swaps two units' tiles, which two depends on the tick parity |
| **Brother Mugwort** | Staff Jab: Lance, one tile | **Stillness.** Hold at the front. Priority: Nearest, Same row. Skill *Elevenses*: deflects the next hit and counters | **Snack Break.** Hold in the middle. Priority: Lowest Dignity percent (allies). Skill *Elevenses*: heals adjacent allies | *Eleventh Hour*: heals every ally by a third and clears effects |
| **Nib** | Mark: Lance, adds to the foe's Bill | **Audit.** Kite from the back. Priority: Marked, Highest Power. Skill *Collect*: pays a Bill as damage from range | **Collections.** Rush. Priority: Marked, Nearest. Skill *Collect*: a melee hit that deals double on a marked foe | *Final Notice*: every marked foe pays its Bill at once |
| **Lucky** | Thrown Cards: Lob | **Marked Cards.** Kite from the back. Priority: Back-most, Lowest Dignity. Skill *Shuffle*: swaps two foes | **All In.** Rush. Priority: Isolated, Nearest. Skill *Shuffle*: swaps herself and a foe | *House Wins*: the next three allied hits cannot miss and deal extra |
| **Pip and Gary** | Zap: Lance | **Bone Wall.** Gary in front, Pip behind. Priority: Same row, Nearest. Skill *Raise Gary*: Gary guards | **Puppeteer.** Gary rushes in. Priority: Nearest, Lowest Dignity. Skill *Raise Gary*: Gary lunges | *Overtime*: Gary acts three times in a row |
| **Dame Hilda** | Eviction Notice: melee, scorches the tile | **Landlady.** Hold in front. Priority: Nearest, Same row. Skill *Claim*: marks a tile that burns whoever stands on it | **Dragon Mode.** Rush. Priority: Front-most, Nearest. Skill *Claim*: a Sweep over a column | *Dragon Moment*: a flame across a row and a column |
| **Chester** | Snap: melee | **Chest.** Hold, never moves. Priority: Last attacker, Nearest. Skill *Mimic*: copies the Skill used on him last | **Impression.** Flank. Priority: Highest Power, Nearest. Skill *Mimic*: copies the nearest foe's Normal attack | *Personhood*: copies a foe's Ultimate |
| **Lady Prunella** | Fan Strike: Sweep | **Formation.** Hold in the middle. Priority: Same row, Nearest. Skill *Order of Precedence*: allies act in row order | **Duelist.** Step up to match a foe. Priority: Highest Power, Same row. Skill *Order of Precedence*: locks her and one foe into their row | *Receiving Line*: the front enemy column skips an action |
| **Bardolph** | Strum: Burst, light | **Ballad.** Hold at the back. Priority: Lowest Dignity percent (allies). Skill *Rousing Chorus*: fills allies' charge | **Heckle.** Step up. Priority: Nearest, Highest Power. Skill *Rousing Chorus*: taunts one foe and heals him less | *Epic Ballad*: every ally gets extra Power for the rest of the battle |

### Advance branches (Example content)

The Advance is each character's major choice. The two branches are written to be equal in strength and different in what they ask the player to accept. Each branch rewrites the ultimate, the two skill versions, the two movement styles, adds a rider to the normal attack, and changes the roleplay Boon.

| Notable | The dilemma | Branch 1 | Branch 2 |
| --- | --- | --- | --- |
| Reginald | Afraid, or charging anyway? | **The Prudent.** Counter-hits, never leaves his tile. Ultimate: *Fortress* | **The Reckless Paladin.** Rushes in, stronger as his Dignity falls. Ultimate: *Last Stand* |
| Griselda | Stay calm, or let the madness win? | **The Proofreader.** Reliable single-target spells. Ultimate: *Errata*, which undoes the last foe special | **The Madness.** Typos spread, even to her side. Ultimate: *Typo Storm* |
| Mugwort | Keep the Vow, or feast? | **Enlightened.** Never moves, deflects often. Ultimate: *Quiet Tea* | **Eleventh Hour Feast.** Heals by hitting. Ultimate: *Buffet*, which feeds the party and costs him the rest of the battle |
| Nib | Fair interest, or a loan shark? | **Honest Auditor.** Open books, bounded Bills. Ultimate: *Open Books* | **Loan Shark.** Bills grow. Ultimate: *Balloon Payment* |
| Lucky | Quit while ahead, or double or nothing? | **Quit While Ahead.** Safe, steady. Ultimate: *Cash Out* | **Double or Nothing.** Bigger swings. Ultimate: *Last Hand* |
| Pip and Gary | Licensed necromancer, or dread apprentice? | **Licensed.** Many small skeletons. Ultimate: *Union Skeletons* | **Dread.** One huge one. Ultimate: *Bone Colossus* |
| Hilda | Stay in the cardigan, or full dragon? | **Mortgage.** Control tiles. Ultimate: *Foreclosure* | **Full Dragon.** Overwhelming reach, no more disguise. Ultimate: *Hoard Breath* |
| Chester | A person at last, or pure treasure? | **A Person at Last.** Develops its own moves. Ultimate: *Own Moves* | **Pure Treasure.** Lures foes in. Ultimate: *Jackpot* |
| Prunella | Etiquette, or gloves off? | **Etiquette.** Rule-bound and precise. Ultimate: *Court Rules* | **Gloves Off.** Savage. Ultimate: *Rage Quit* |
| Bardolph | The honest troubadour, or a legend in his own mind? | **Honest Troubadour.** Accurate, modest buffs. Ultimate: *True Tale* | **Legend in His Own Mind.** Big buffs that sometimes backfire. Ultimate: *Tall Tale* |

Pip and Gary's Gary is an attached unit with a shared Dignity pool. See [Open decisions](#open-decisions).

### Why this stays fair

- **No dominant style.** The headless round-robin pits every style, kit and Advance branch against a fixed set of enemy formations and against each other. No style or Advance branch may win much more often than the rest, with the tolerance set in the first run (V23).
- **Position tests.** The same three characters in different tiles must give visibly different outcomes. If they do not, the grid is decoration (V24).
- **Counters.** Lance punishes a lone front unit. Burst punishes bunching. Rush punishes a thin front. That gives each style a reason to exist and a style that beats it.

## 4a. Status effects

**Settled by the person.** Battles get a **status system**. It adds depth, and it lets some characters be pure crowd control or buff and support, so a kit does not always revolve around damage.

### Roles (Proposed)

Every kit has a **damage budget**: damage kits spend nearly all of their power on damage, hybrids split it, and pure control or support kits spend most of it on statuses. **No kit does zero damage**: every normal attack does at least 1, so a party of supports can still finish a fight, slowly. Roles are shown as small **role badges** in the Muster Book and the setup screen: *Damage*, *Control*, *Debuff*, *Support* and *Tank*. They are separate from the class ([section 3b](#3b-the-seven-classes)).

| Role | Damage share | Spends its power on |
| --- | --- | --- |
| Damage | about 100 percent | Hits, with perhaps a rider |
| Hybrid | about 60 percent | Hits plus one status |
| Control, Debuff | about 25 percent | Stun, Slow, Silence, Root, Dazzle, Mark and Weaken |
| Support | about 25 percent | Haste, Ward, Empower, Soothe and cleansing |
| Tank | about 40 percent | Taunt, Ward and holding the line |

### The twelve statuses (Example numbers)

Durations count the **afflicted unit's own actions** and tick down when its action ends (or is skipped by a Stun). A status ends at the end of the battle. Names can be reskinned by a character for flavor (a Stun can look like a duck), but the rule is the same.

| Status | Kind | Effect | Duration | Stacking |
| --- | --- | --- | --- | --- |
| **Stun** (Rattled, Ducked) | Control | Skips its next action | 1 action | Refreshes, does not stack |
| **Slow** | Control, soft | Charge gain down 40 percent | 3 actions | Refreshes |
| **Silence** (Tongue-tied) | Control | Cannot use its Skill or Ultimate. Normal attacks still work | 2 actions | Refreshes |
| **Root** (Stuck) | Control | Cannot move. It can still act where it stands | 3 actions | Refreshes |
| **Taunt** | Control, soft | Enemies' targeting is forced onto the taunter if it is in reach. Overrides the priority list | 2 actions | The most recent taunter wins |
| **Dazzle** | Control, soft | Hit chance down 30 points, on every action | 3 actions | Refreshes |
| **Mark** (Typo, Bill) | Debuff | Takes 25 percent more damage from every hit | Until used up or 3 actions | Up to 2 stacks |
| **Weaken** | Debuff | Power down 25 percent | 3 actions | Refreshes. Cancels Empower |
| **Haste** (Rousing) | Buff | Charge gain up 40 percent | 3 actions | Refreshes. Cancels Slow |
| **Ward** (Guard, Deflect) | Buff | Absorbs the next hit entirely | Until hit, or 3 actions | Up to 2 charges |
| **Empower** | Buff | Power up 25 percent | 3 actions | Refreshes. Cancels Weaken |
| **Soothe** | Buff | Heals 5 percent of max Dignity at the start of each of its actions | 4 actions | Refreshes |

The existing kits map onto these: *Rattle* and *Duck Charm* are Stun, *Deflect*, *Shield Up* and *Guard* are Ward, *Typo mark* and *Bill* are Mark (the Bill pays out as damage), *Rousing Chorus* is Haste, *Elevenses* is Soothe plus a cleanse, and *Taunt* is Taunt.

### Rules that keep it fair and deterministic

1. **Application.** A status from an enemy-targeting skill is applied only if the skill **hits**. A buff or a heal on yourself or an ally **always lands**. There is no separate resist roll, so the only randomness is the hit chance the battle seed already provides (section 4e).
2. **No stacking, with two exceptions.** The same status from any source **refreshes to the longer duration**. Mark stacks to 2, and Ward to 2 charges. **Opposites cancel:** Haste with Slow, Empower with Weaken. Applying one removes the other and neither is applied.
3. **Tenacity (so control cannot lock a unit).** After a **hard** control (Stun, Root or Silence) ends, the unit has **Tenacity for 2 of its actions**: new hard control on it lasts half as long (at least 1 action) and Stun cannot be applied again. Slow, Taunt and Dazzle are soft and ignore this. V52 checks that no unit loses more than about half of its actions to control.
4. **Cleanse and dispel.** **Cleanse** removes all debuffs and control from allies, **Dispel** removes buffs from enemies. A skill states which it does. Tenacity is not removed.
5. **Bosses and elites.** Bosses **halve** control durations (at least 1), and an enemy can carry **immunity tags** (a statue cannot be Stunned). Immunity is shown in the setup screen.
6. **Order within a tick.** When several units act on the same tick they act by charge, then by unit ID (as in section 4). At the start of a unit's action: Soothe heals, then Stun skips the action, otherwise the unit chooses an action, then its durations tick down. Applying, cancelling and refreshing are all resolved in that order, so the result never depends on listing order. A test shuffles the unit order (V50).
7. **Preview.** The setup screen shows each unit's statuses it can apply, with their durations and the target arrows. It never rolls anything.

### How statuses work with target priority (section 4)

The priority list from section 4 gains a few keys, and a few implicit filters.

| Key or filter | Meaning |
| --- | --- |
| *Ultimate ready* (new key) | Prefer a unit whose ultimate gauge is full. Stun and Silence use it to interrupt |
| *Acting soonest* (new key) | Prefer the unit with the most charge. Stun and Slow use it |
| *Buffed* (new key) | Prefer an enemy with a buff. Dispel uses it |
| *Needs cleanse* (new key) | Prefer an ally with control or a debuff. Cleanse uses it |
| *Unmarked* (new key) | Prefer a target without Mark. Markers use it so they do not stack on one unit |
| **Taunt** | A forced target if in reach, ahead of the whole list. If the taunter is not in reach (a Lance is blocked), the list is used |
| **Implicit filter** | A skill never picks a target that already has its status with more than one action left, unless nothing else is left. A heal never picks a full Dignity ally |
| **Fallen taunter** | A taunt ends when the taunter falls |

Silence removes the Skill and the Ultimate from the unit's action choices, and Root removes the Move choice. The unit then follows the next item in the action order from section 4 (Skill, normal attack, move), so it never gets stuck.

### Statuses, day and night, and classes

- **Night and Dazzle.** The hit chance of an action is `100, minus 30 points if it is a Skill or an Ultimate at night with no night sight and no lit tile, minus 30 points per Dazzle, never below 30`. Night sight removes only the night part. So **control skills are hit hardest at night** (they are Skills, and they must hit), and **self and ally buffs and heals are not affected**, because they always land. Night is therefore a good time for support kits and a bad time for control kits without night sight, which gives the night cycle a second meaning. Dazzle matters in the day too.
- **Classes** keep a soft **status identity** and the counter web from section 3b explains itself through it:

| Class | Leans toward | Hook |
| --- | --- | --- |
| Brandisher | Taunt, Ward | Guard also gives Ward to the adjacent ally behind |
| Plinker | Slow, Dazzle | Lob statuses ignore blocking |
| Poker | Root, Mark | **Mounted units (Galloper) take Root and Slow for one action longer**, which is part of why Poker beats Galloper |
| Galloper | Haste (on self and allies) | Mounted: a charge applies Slow to its target |
| Muddler | Stun, Silence, Weaken, Soothe | **Spellcraft** (statuses last one action longer) applies to statuses a Muddler applies. **Flailers take control one action longer** and cannot be cleansed by Frenzy, which is part of why Muddlers beat Flailers |
| Skulker | Mark, Silence, Dazzle | Backstab does extra damage to a unit that is Silenced or Rooted, as well as to one hit from behind |
| Flailer | Empower on self | Frenzy: fixed to the nearest target, so Taunt is wasted on it, but it takes the longer control |

### Which existing characters change roles (Recommendation)

This table wins where it disagrees with the Example kits in section 4.

| Character | Role | What changes |
| --- | --- | --- |
| **Griselda** | **Pure control** | Hex Bolt applies Mark. *Duck Charm* is a Stun on one target (Careful), which lasts 2 actions because Muddler Spellcraft adds one, or an area Slow (Wild). The *Madness* branch adds area Silence, the *Proofreader* branch adds precise, longer Stun |
| **Prunella** | **Control, tactical** | *Challenge* is Taunt plus Root on one foe, *Order of Precedence* gives Haste in row order. Her Fan Strike is light |
| **Lucky** | **Control, hybrid** | *Thrown Cards* apply Dazzle, *Shuffle* swaps two foes and applies Slow. *All In* is her damage style |
| **Bardolph** | **Pure buff support** | *Strum* is a token hit. *Rousing Chorus* is Haste. *Heckle* is Taunt plus Weaken. *Epic Ballad* is Empower for the party |
| **Brother Mugwort** | **Support, healer** | *Staff Jab* is light. *Elevenses* is Soothe plus Cleanse, *Stillness* gives Ward. *Eleventh Hour* heals and cleanses everyone |
| **Reginald** | **Tank** | *Shield Up* gives Ward to his row, and *Retreat* leaves a Taunt behind. *Please Don't* is a Stun on his row |
| **Pip and Gary** | **Tank, hybrid** | *Bone Wall*: Gary taunts and takes Ward. *Puppeteer*: Gary rushes and applies Root. *Raise Gary* gives Gary's Ward back |
| **Nib** | **Debuffer** | Mark with stacks (the Bill), Weaken, and a payoff in *Collect* |
| **Chester** | **Hybrid, ambusher** | *Snap* applies Silence to the unit that stepped next to him. *Mimic* copies a buff or a debuff |
| **Hilda** | **Pure damage** | Kept as the contrast: Empower on herself and fire on tiles. No control, so a party needs help to deal with the enemy's front line |

Unlockable characters ([section 4f](#progressive-unlock-ten-at-the-start-proposed)) fit in: Dr. Optimist (Muddler) is a healer, Sister Casserole (Brandisher) a Ward and Soothe tank, Wick (Plinker) a Slow and Dazzle sniper, Marge (Poker) a Root and Mark controller, Boris and Biscuit (Galloper) a Haste carrier, and Ledgerina (Flailer) a damage dealer.

### Relics that touch statuses (Example)

A new group in the general relic pool of section 4d: *Cleansing Spoon* (the party is cleansed at the start of a battle), *Earplugs* (immune to Silence), *Pocket Watch, Wound Down* (every status you apply lasts one action longer, capped), and *Sticky Tape* (a Root you apply is one action longer). They obey the same caps.

### Art: statuses from the shared library

Status icons and effects come from the [reusable library](#5b-reusable-effects-library) and are recolored by code:

- **Icon.** A small frame plus a glyph from the particle atlas plus a tint, with **duration pips** drawn by code. Examples: Stun, orbiting stars (and a duck skin for Griselda); Slow, a bubble; Silence, an ink blot; Root, a splash at the feet; Taunt, a plus-sign flash; Dazzle, a sparkle burst; Mark, a ring; Weaken, a drooping feather; Haste, a wave; Ward, a shield frame; Empower, a flame; Soothe, a heart.
- **Shape and text, not only color.** Each status has its own shape, its name in the battle log ("Mort is Stunned, 2 actions left") and a label in the tooltip. Color only tints it. Reduced motion uses static icons.
- **Skins.** The same status can be given a character's flavor (a biscuit Ward for Mugwort, a duck Stun for Griselda) by swapping the glyph, with no new art.

### Code and checks

- New pure module `src/status.ts`: the twelve statuses as data, `apply`, `tick`, `cancel`, `cleanse` and `dispel`, Tenacity and immunity. `battle.ts` calls it. The new priority keys go in the shared vocabulary of `battle.ts`. Statuses are cleared at the end of a battle, so nothing new is saved between battles.
- **V50** Statuses: each status applies, lasts exactly its duration, refreshes, stacks only where stated, cancels its opposite, and ends with the battle. Shuffle the order in which units are listed and get the same result. Same seed, same battle.
- **V51** Accuracy: hit chance at day, at night, with night sight, on a lit tile and with Dazzle, including the floor of 30. Buffs and heals always land. Control skills at night without night sight are hit hardest.
- **V52** Roles and fairness: a party of two control or support kits can finish a fight through minimum damage, no unit loses more than about half its actions to control, bosses halve it, immune enemies cannot be affected, and the role damage shares are within the stated bands. The class counters still show in the results of V39.

## 4b. The map: point and click, free to roam

> **Superseded in part by [section 4f](#4f-the-world-towns-delves-and-the-world-map).** The map is now split into town node maps (this section's rules), randomly generated delves, and a world map. Moves and acts are replaced by watches and floors. Read 4f first.

**Settled by the person.** The game combines maps whose places lead to events, battles and secrets. The map is point and click, in the style of Slay the Spire, but it is not a one-way climb up. It is metroidvania-style.

### What it is (Proposed)

The pilot offers two or three map leads each act, then moves on. This proposal replaces that with **one persistent map of Mudwick**: a connected graph of about 24 nodes in 6 regions, with loops, dead ends, shortcuts and gates. You click a node and the party walks there. There is no fixed forward direction and no layer you cannot return from.

- **Nodes.** *Event* (a dice scene), *Battle* (a grid battle), *Secret* (hidden until revealed, then a one-time find), *Rest* (patch up, read the Classifieds, swap the party), *Landmark* (a hub for travel and the region's gate), and *Gate* (blocked until opened).
- **Free backtracking.** Walking is free, can be repeated, and has no time limit. You can go back to a node in any direction.
- **A cost for acting, not for walking.** An act still ends after **two Moves**. A Move is entering an Event, Battle or Secret node. Each Move also moves the day and night clock ([section 4e](#4e-day-and-night)). Nodes you have already finished this run still show but cannot be taken again. This keeps a run at 10 to 15 minutes and keeps the three-act structure. Because walking is free, the player can look around, plan and backtrack with no penalty.
- **Leads.** The run's goal still highlights two or three nodes as leads, so a player who wants only the story can follow them. Everything else is optional exploration.

### What persists, and what does not

The map is part of the district, so it follows the same rules as the rest of the history.

| Scope | State |
| --- | --- |
| Across runs, saved once at settlement | Revealed nodes, opened gates, built shortcuts, found Secrets, owned Items, which regions the district's factions control |
| Within one run | Party position, nodes entered this run, Moves left in the act |
| Refreshes each run | Events and Battles available at a node, chosen from the district's current facts and factions |

A Secret is found once and then stays as lore. A new run does not lock you out of areas you have opened. The district can still change the map: if the guild takes the ferry, a toll gate appears at the dock, and a union victory can remove it. That keeps the persistent simulation visible on the map.

### Gates, Knacks and Items (the metroidvania part)

Each character with a Calling has one **Knack**, a traversal skill tied to their theme. The **party's three Knacks together** decide which gates can be opened on this run. So the party you recruit decides the route, and unlocking a new Notable opens new places, not more power.

| Notable | Knack | What it opens |
| --- | --- | --- |
| Sir Reginald | Back Door | One-way shortcuts and safe exits from Battle nodes |
| Griselda | Sideways Door | Sealed doors, which open in an odd way (through a duck) |
| Bardolph | Work the Crowd | Guarded gates, and reveals hidden nodes from rumors |
| Brother Mugwort | Hush | Sleeping guardians and alarmed corridors |
| Nib | Paperwork | Permit gates and Ledger rooms |
| Lucky | Lockpick | Locks and hidden compartments |
| Pip and Gary | Bone Bridge | Crypts, graves and gaps |
| Hilda | Meltdown | Heated or sealed iron doors, and ash-covered walls |
| Chester | Crate | Crates and smuggler routes |
| Prunella | Invitation | Formal gates, such as the ball or the opening ceremony |

**Items** are found objects that act as keys, such as a Stamp of Approval, a Soup Ladle of Passage or a Library Card (overdue). Items belong to the district and persist. They are not rarity tiers and never add power. They open gates, as an alternative to a Knack.

**No soft-locks.** Every gate has at least two ways through: a Knack, an Item, or a longer route. An objective's lead node must be reachable by every legal party of three. Secrets may need one particular Knack, because a Secret is never required for the goal.

### Example region (Example)

*The Moat docks.* A ferry landing (Landmark), a customs house (Event), a tavern (Rest and Classifieds), a dockside brawl (Battle), a toll gate (Gate: Paperwork or the Stamp), a rowboat under the pier (Secret: Bone Bridge), and a drain to Undertown that links to three other regions (Shortcut, opened from the inside, which is why the player returns after getting a new Knack).

*Undertown.* A sewer that connects regions in loops. It has few quest scenes and lots of gates, so it rewards a varied party.

### Screen

An illustrated map of Mudwick with fog over unrevealed regions. Click a node and the party's marker walks there. A side panel previews the node (type, a hint, which Knack or Item would help, and for a battle the enemy level and the recommended level) before you enter. The preview spends nothing. Node icons come from the reusable library in [section 5b](#5b-reusable-effects-library): one icon per type, tinted by region or faction. Keyboard access is a list of the same nodes in reading order with a visible focus, and a text description of each route. Provide reduced-motion walking.

## 4c. Ties: secret offers that depend on the party

**Settled by the person.** Events and NPCs can have secret interactions that appear only when a specific character is in the party. For example, a blacksmith makes a secret offer when his old friend is in the party at that time.

### What a Tie is (Proposed)

A **Tie** is a hidden extra on a map node, an NPC or an event, shown only when the right character (or characters) is in the **current party**. It is the same system as Knacks and gates: the party you recruit decides what the world offers.

| Kind | Needs | Example |
| --- | --- | --- |
| **Old friend** | One named Notable in the party | The blacksmith's offer when Reginald is in the party |
| **Duo** | Two named Notables together | Prunella and Hilda at the Guild banquet |
| **Trio** | All three party members named | The Old Party reunion on Hoard Hill. Use sparingly |
| **Main only** | The named Notable is the Main | Hilda as Main in the tenants' debt dispute |
| **Calling kind** | Any character with a tag, such as `dragon`, `undead` or a class like `class:flailer` ([section 3b](#3b-the-seven-classes)) | Anyone with a `dragon` tag can talk to the sleeping wyrm |
| **Party shape** | A party of three of one class, or three different classes | A joke event for a Mono or Full House party |
| **Grudge** | A named Notable who must **not** be present | An NPC refuses to deal while Hilda stands there, and offers more when she is gone |

A Tie never gives power or rarity, except an Heirloom Tie ([section 4d](#4d-relics-no-equipment-five-slots)), whose run-scoped relic is the one exception. A reward is one of: a **new option** in a dice scene with a fixed outcome, a **different battle** (the blacksmith refuses to fight), a **gate key or Item**, a **shortcut**, a **Secret**, a **Chapter scene**, or a **Petition step** for another Notable. Ties are optional, as Secrets are. No goal needs one, and none is the only way through a gate.

### Authoring

A Tie is a data record on a scene or NPC, in the content files with the rest of the writing, like this (names illustrative):

- `id`, `where` (node, NPC or scene)
- `requires`: `all` (named characters), optionally `any`, `main` (named Main), `tag` (Calling kind), `notPresent` (grudge). Journeymen never count. Laid up and Wary characters cannot be in a party, so they cannot satisfy a Tie
- `tell`: a line shown at the node when the Tie exists and is not met (see hints)
- `offer`: the extra option or scene and its reward
- `when`: `day`, `night` or `any` ([section 4e](#4e-day-and-night))
- `memory`: `campaign` (found once ever, then stays as lore), `run` (offered again every run) or `always`
- `badge`: text for the map once the Tie is known

**Rules for writers.**

1. Each Notable has **at least three** Ties with Mudwick NPCs, **one** Duo with another Notable, and appears in **one** Trio. About 30 Ties for the first release.
2. Every Tie has a **tell**. The tell never names the character or the reward.
3. Every Tie's offer has a **plain-language reason**, written from the relationship: why this NPC would trust this person.
4. At most **one Tie offer per node entry**. Most specific wins: Trio, Duo, Main only, Old friend, Calling kind. A tie is broken by ID. A Tie that did not show is not lost: it can appear at the next visit.
5. A Tie must be possible. It may not require two characters who can never be in one party, or a Notable who cannot be unlocked.

### Hinting without spoiling

The offer is hidden, but the player must be able to find it by thinking. Three layers, from vague to specific:

1. **World clues.** Rumors, Classifieds and Muster Book bios hint at relationships, never at the offer. For example, "Grum the blacksmith has not touched a hammer since a knight left his armor 'for a quick fix' eleven years ago."
2. **A tell at the node.** On a first visit with no matching party, an NPC shows a short, vague line: *Grum looks at you for a long moment, as if waiting for someone.* A node whose Tie is unmet shows no map badge until the player has seen this tell. That reveals that something exists, and nothing else.
3. **The reveal.** With the right party, the offer appears inside the scene with a labeled flourish ("Old friends"). From then on the Tie is **known**: the node shows a small text badge and the node preview names who it needs, so the player can plan a swap. The Muster Book gets a **Ties** page with each Tie's pair and reward once found.

Before a Tie is found, the Muster Book shows only a counter per character ("Ties found: 2 of 4"). Nothing else spoils it.

### How Ties work with swapping

- **The party is checked when you enter the node,** and again every time the party changes at a safe place. The party cannot change while you are in a scene or a battle, so a Tie cannot flicker on and off during an event.
- **Known Ties help the swap plan.** A known Tie shows who it needs. The player can walk to the nearest safe place, hire the Candidate it names and come back. That is the same walk-swap-return loop as a gate and a Knack.
- **Hunting for unknown Ties is fine.** Free swaps mean a player can try parties in front of a node. Because a Tie is only revealed when you enter the node with the right party, trying costs a visit, and a visit is a Move if the node is an event, so guessing has a price. Looking at the preview costs nothing and shows only known badges.
- **If a companion is Laid up mid-run,** Ties that needed them cannot be found that run. No Tie is lost for good, because Laid up ends with the run.
- **A Journeyman never satisfies a Tie,** so the plain filler cannot spoil authored moments.

### Persistence

A Tie found with `campaign` memory is recorded at settlement with the other district facts and stays found. Rewards that matter during a run (an Item, a gate, a battle that does not start) apply to that run at once and become district facts at settlement, the same as Secrets. Reload and backup restore keep both.

### Examples from the ten characters (Example)

| Where | Needs | The tell | The offer |
| --- | --- | --- | --- |
| **Grum Anvilbottom, blacksmith**, Moat docks | Sir Reginald (old friend) | Grum looks at you as if waiting for someone | Grum admits he never fixed the armor, only kept it for him, and gives the Overly Polite Gauntlet, an Item that opens the iron door in Undertown. He will not fight in a Battle node here |
| Grum's forge | Hilda must not be in the party (grudge) | "I'll talk when the landlady is out of earshot" | A second, bigger offer: the forge's heat vents, which open the Meltdown route without Hilda's Knack |
| **Pickpockets Local 12**, foreman | Bardolph (old friend) | The foreman hums half a tune | A reunion duet: a backstage shortcut from the market to the guildhall |
| The bakery counter | Nib and Mugwort together (duo) | The baker keeps two ledgers | Nib audits Mugwort's snack account and finds the Missing Recipe, a Secret Item for the bakery dispute |
| Tavern card table | Lucky and Griselda (duo) | A table is always one seat short | A bet on a typo-spell with a fixed Clean outcome and a Petition step for Chester |
| Gravedigger's shed | Pip (old friend), or any `undead` tagged character | The shed door has a very polite note on it | A union card for Gary: Union Skeletons becomes available early as a battle style hint, and a crypt shortcut opens |
| Customs house | Chester (old friend) | An official keeps looking at a crate | Chester is recognized as the lost luggage, which skips the customs fine |
| Guild banquet | Prunella and Hilda together (duo) | The seating chart has two blank names | Prunella taught the dragon manners, so a formal request replaces a Battle node, and a Guild gate opens |
| The tenants' debt dispute | Hilda as Main (Main only) | A notice addressed "to the landlord" | A new option in the dice scene: "I am the landlord", a Clean outcome that shifts ownership |
| Hoard Hill, the sleeping wyrm | Reginald, Griselda and Bardolph together (trio) | The wyrm snores in three-part harmony | The Old Party reunion: a Chapter scene for each of the three, and the Hill's gate opens |

### Code and checks

- New `src/ties.ts` with the data records and one pure function: given the party and the node, return the matching Tie or none. No randomness, so previews stay free.
- Scene and node definitions get a `ties` field. Add the Ties page and the Tie badge to the Muster Book and the map preview.
- **V31:** every Tie references a real node and NPC, is satisfiable by a legal party, never needs a Wary or Laid up character, and has a tell. Check precedence with two Ties matching. Reload, restore a backup and change parties at every safe place. Previewing never reveals an unfound Tie.

## 4d. Relics: no equipment, five slots

**Settled by the person.** There is **no equipment**. Each run has **five relic slots** whose effects apply to **all party members**. Relics are **collected during the run**. There are also **unique relics** that boost **only one character**. A unique relic can appear only while that character is in the party, with a chance and not a guarantee, in an event or battle that rewards it. The player must **succeed** at that encounter to get it.

### What a relic is (Proposed)

Characters carry nothing: no weapon, armor or trinket slots. Strength comes from levels, kit, position and relics. A **relic** is a funny object with one effect and a name that makes it sound more important than it is ("Overdue Library Card", "Lucky Spoon").

- **Journey scoped.** Relics are found during a Journey ([section 4f](#4f-the-world-towns-delves-and-the-world-map)) and are lost when the Main dies. (The earlier text said they were lost at the end of a run, which would now mean a 15 minute delve.) This keeps relics from becoming permanent power on top of levels.
- **No rarity tiers.** Relics are not labeled common or rare, and there is no gacha. A unique relic is special because of **who** it belongs to, not because of a tier.
- **Not the same as Items.** An **Item** (Stamp of Approval, Soup Ladle of Passage) is a map key that opens gates and belongs to the district for good. A relic is a run effect with no gate use.
- **Capped.** All relics together may raise one stat by no more than 20 percent, and each effect type has its own cap, so no loadout breaks the battle or dice rules. V37 checks the caps.

### Slots, the Shelf and swapping

1. **Five slots** are the run's **loadout**. Their effects apply to the whole party.
2. **The Shelf holds the rest.** A sixth or seventh relic is not thrown away. It goes on the **Shelf**, which has room for all the relics of the run.
3. **Equip and unequip freely at safe places.** On the same screen as the party swap (the Tavern, a Rest node or a Landmark), the player moves relics between the Shelf and the slots. It costs nothing and spends no Moves. It is not available during a scene or a battle.
4. **A unique relic takes a slot.** It is active only while its character is in the party. If that character is benched, Laid up or swapped out, the relic is **dormant**: it does nothing, the slot stays filled, and the relic shows as grayed. The player can move it to the Shelf at a safe place and put a general relic in the slot. When the character returns, they put it back. So choosing a party and choosing relics is the same planning step.
5. **Laid up characters.** If a character is Laid up mid-run, their unique relic goes to the Shelf automatically.
6. **Journeymen** have no unique relics.

### General relic pool (Example)

About 30 general relics in the first release. They are grouped by what they change. Never more than a fixed number per group at once (the cap above).

| Group | What they change | Examples |
| --- | --- | --- |
| **Battle stats** | Dignity, Power or Speed, party wide, small | *Moat Water in a Jar* (+10 percent Dignity). *Mismatched Socks* (+5 percent Speed) |
| **Battle events** | A once-per-battle effect | *Emergency Casserole* (heal everyone 20 percent when the first member falls below half). *Rubber Chicken* (the first Humiliation each battle leaves that unit on 1 Dignity) |
| **Dice and roleplay** | Dice scenes for the Main | *Quill of Retractions* (once per act turn a Severe result into a Minor one). *Lucky Spoon* (the lowest die each act counts one higher) |
| **Map and exploring** | What the map shows or how it can be used | *Torn Map Fragment* (reveals one hidden node each act). *Overdue Library Card* (one Secret per run costs no Move) |
| **XP** | How XP is earned | *Clipboard of Efficiency* (+10 percent XP from clever solutions). *Participation Ribbon* (a Humiliated unit still earns full XP) |
| **Start of battle** | Placement and setup | *Squeaky Boots* (the enemy's first action is delayed). *Laminated Plan* (one free placement swap) |

How they are obtained:

- **Elite and boss battles** give a choice of one of three relics, drawn from a pool for that region. Elite nodes are marked on the map preview with a relic icon and a skull level.
- **Some events and Secrets** give one fixed relic, found once.
- **At most about one relic per act,** to keep the Shelf small and every pickup a choice.
- **Seeded and saved.** The three offered are decided by a derived seed, so a reload shows the same three. No relic is offered twice in a run.

### Unique relics: boost one character (Proposed)

A **unique relic** boosts one character's kit and nobody else's. Each of the ten has one.

**When one can appear (the chance).**

- Each unique relic has **three hook nodes**, Events or Battles in the world.
- When the player **enters a hook node while the owner is in the party** (as Main or companion), the game rolls once: **30 percent** on the first hook visited that run, **45 percent** on the second, **60 percent** on the third. Each owner's Spotlight rank adds 5 percent. A unique relic appears **at most once per run** per character.
- Rolls use their own seed derived from the campaign seed and the run, so they never advance the main seed. A reload shows the same result. Entering a hook node with the owner absent never rolls.
- So a unique relic is likely over a run that visits two or three hooks, but never certain.

**What it looks like when it hits.** The encounter changes into its **Heirloom** version with a clear flourish ("Heirloom") and a warning that it is harder: an Event needs a **Clean or better result on the keyed step** (a Minor or Severe result fails it), and a Battle is an **elite fight** at two levels above the node. The player may **decline and walk away**, which costs no Move. The Heirloom stays at that node for the rest of the run, so declining does not lose it.

**What counts as success.** An Event: a Clean or Extraordinary result on the keyed step. A Battle: win the fight. Humiliations during a won fight do not matter. If the player fails, no relic is given, the usual outcome of the encounter still happens, and the Heirloom is gone for this run. Success gives the relic, the usual XP (more for an elite), and a line of story.

**Rules.**

1. **One Heirloom per node entry.** A Duo or Trio [Tie](#4c-ties-secret-offers-that-depend-on-the-party) that matches the node goes first. The Heirloom then waits and keeps its roll for the next hook.
2. **At most two Heirlooms per run,** so a run stays at 10 to 15 minutes.
3. **The effect only works through the owner's kit,** and never applies to anyone else.
4. **The Advance changes it.** After the Advance, a unique relic has two **branch riders**, one per branch, so it stays relevant.
5. **No relic is required** for any goal, gate or chapter.

**Unique relics (Example).**

| Owner | Relic | Effect (owner only) | Hook and success |
| --- | --- | --- | --- |
| Reginald | *Grandfather's Dented Helmet* | *Please Don't* Rattles for one extra action | The old armory. Event: succeed in a polite argument with the quartermaster |
| Griselda | *Spellbook, Second Edition (Errata Included)* | *Duck Charm* lasts one more action, and the odd and even result is shown in setup | The printer's. Battle: the runaway spell, an elite |
| Bardolph | *Slightly Cracked Lute* | *Rousing Chorus* also heals 10 percent | The open-mic stage. Event: win the crowd with Ego |
| Mugwort | *The Eleventh Biscuit* | *Elevenses* is 50 percent stronger | The bakery. Event: share the last biscuit with Solidarity |
| Nib | *Abacus of Interest* | Bills grow one extra point per tick | The debt office. Battle: an elite tax collector |
| Lucky | *Seven-Faced Die* | *Shuffle* swaps three units | The tavern table. Event: win a hand with Vice and Delusion |
| Pip and Gary | *Gary's Spare Rib* | Gary comes back once per battle after being out | The gravedigger's shed. Battle: an elite undead janitor |
| Hilda | *Tenancy Agreement (Signed in Fire)* | Claimed tiles last longer and burn harder | Hoard Hill. Battle: an elite bailiff |
| Chester | *A Real Passport* | *Mimic* copies a second thing | The customs house. Event: pass inspection with two dice |
| Prunella | *Fan of Precedence* | *Order of Precedence* also gives the party the first action | The banquet hall. Event: win an argument over seating |

### How this fits the rest

- **Ties.** An Heirloom is a **probabilistic Tie**: it has a required character (the owner), a tell (a glint or hum, vague, no name), and the same one-offer-per-entry rule. It differs because it rolls. This is an **exception to the rule** in section 4c that a Tie gives no power: the reward is a run-scoped relic, so it is gone at the end of the run. The Muster Book records that a character's Heirloom was found, with its story, but gives no power in later runs.
- **Spotlight and storylines.** Spotlight rank raises the chance. A chapter step can reveal where a hook node is.
- **Swapping.** One screen handles party and relics together. Moving a unique relic to the Shelf when its owner leaves is part of the same loop as walking back to hire a Knack.
- **XP.** An elite Heirloom battle pays more XP, a clever Heirloom event pays the clever bonus.
- **Persistence.** The loadout, Shelf, Heirloom roll state and declined Heirlooms are part of the run state and saved with it. Only the "found" record goes into the district at settlement.

### Relic art from the shared library

Relic icons come from the [reusable library](#5b-reusable-effects-library) so 40 relics do not need 40 paintings. Each general relic is an **icon recipe**: a **frame** (6 frames: round, shield, scroll, key, jar, hat), a **glyph** from the particle atlas (star, heart, coin, feather, bone, crumb, ink blot, flame, bubble), a **tint** and an optional small sparkle. With 6 frames, 20 glyphs and 8 tints this gives hundreds of distinct icons from one atlas. The **ten unique relics** get their own one-off icons (small painted or generated silhouettes), because each has a story, and they also have a recipe for the aura around the owner's tile in battle (a ring primitive in the owner's color). A dormant relic uses the same icon desaturated. Relic procs reuse effect recipes (Poof, Sparkle, Plus sign). Text names the effect so color is never the only cue.

## 4e. Day and night

**Settled by the person.** The old background color is easier to read, so it stays. A **day and night system** is added: each action on the map cycles the time between day and night. In battle, night lowers skill accuracy unless the character has a **night sight** tag.

### The clock (Proposed)

> **Update:** with grid maps, the unit of time is the **watch** ([section 4f](#4f-the-world-towns-delves-and-the-world-map)): a town action, a world map leg or 12 forest turns. Dungeons are always dim.

- **One Move per phase, strictly alternating.** Every Move (entering an Event, Battle or Secret node, as in [section 4b](#4b-the-map-point-and-click-free-to-roam)) moves the clock from day to night or night to day. Walking is free and never moves the clock.
- **Each act starts at dawn.** The first Move of an act is **Day** and the second is **Night**. So every run has three day Moves and three night Moves, and a player always knows which phase comes next. Dawn at the start of the act resets the clock.
- **A strip shows the next two phases** (sun and moon icons with the word Day or Night) on the map, so the player plans which node to take in the day and which to take at night.
- **Camp costs a Move.** At a Rest node the player can **Camp**: it uses the current phase without entering an encounter, heals Humiliated members and passes the clock. It is how a player skips a night battle. It cannot be used to change the phase without spending a Move, so the clock cannot be gamed.
- **A free Move does not advance the clock.** The *Overdue Library Card* relic makes one Secret cost no Move, and so no time passes.
- **Why one per phase and not two.** One per phase matches what was asked (each action cycles it), gives day and night the same weight and keeps planning simple. Two per phase (day, day, night, night) is listed under [Open decisions](#open-decisions).

### Night in battle (Proposed)

A battle takes place in the phase in which it was entered, and the field is shown in that light.

| Rule | Day | Night |
| --- | --- | --- |
| Hit chance of a **Skill** or an **Ultimate** | 100 percent | **70 percent** |
| Hit chance of a **normal attack** | 100 percent | 100 percent |
| A character with **night sight** | 100 percent | **100 percent** |
| A target or actor on a **lit tile** | 100 percent | **100 percent** |

- **It applies to both sides.** Enemy skills and ultimates are also at 70 percent at night, unless the enemy is **nocturnal** (a night-sight foe). So night adds uncertainty for everyone, and night-sight characters and nocturnal foes get the edge. Night is a risk to plan for, not a pure penalty on the player.
- **Misses use the battle seed.** Whether a skill hits is decided by the battle's own derived seed (see section 4), so a reload replays the same battle and a preview never draws random numbers. At night the setup screen shows the hit chance beside each unit's first target.
- **Lit tiles.** A tile can be lit: by a torch in a node, by Hilda's scorched tiles (Cinders and Claim burn, so they glow), or by a relic such as a *Hurricane Lantern* that lights the party's front column. A skill aimed at, or fired from, a lit tile is not penalized. So position again matters at night.
- **A missed ultimate still spends its gauge.** This is a real cost, which is part of why night sight matters.
- **Tuning.** 70 percent and the choice of which actions are affected are Example numbers. V41 checks that night changes win rates by a small, stated amount and does not decide fights.

### Who has night sight (Recommendation)

Night sight is a **tag**, with four of the ten characters:

| Character | Why |
| --- | --- |
| **Nib** | A goblin, with the class below |
| **Chester** | A mimic that lives in dark crates, with the class below |
| **Pip and Gary** | Gary's eye sockets glow |
| **Prunella** | An elf, and keeps the old hours |

- **The Skulker class has night sight.** It is added to the Skulker passive in [section 3b](#3b-the-seven-classes). It covers Nib and Chester and any future Skulker.
- **Pip and Gary and Prunella have it as personal tags.** It is not a class rule, so classes stay about archetypes.
- **Who does not have it:** Reginald, Griselda, Bardolph, Mugwort, Lucky and Hilda. Hilda gets the **lit tile** counterplay, because her fire lights the field. Griselda and Bardolph can be given a light relic. The point is that a party without night sight has a way to deal with night: a Lantern relic, a lit tile, a camp, or going at night when the foes are not nocturnal.
- **Spread.** The four are in three classes (Skulker, Galloper, Brandisher), so no class is shut out and none gets it as a whole, except Skulker.

### Interactions

| System | How day and night works with it |
| --- | --- |
| **Moves** | The clock is the Move count. Day is Move 1 of an act, night is Move 2. Camp costs a Move. A free Move does not advance the clock |
| **Gates** | A gate can be **day-only** (the Guildhall and the market are shut at night) or **night-only** (the crypt opens after dark). Every gate still has a second way through, as before: a Knack, an Item, or the other phase. Each act has both phases, so a gate that is open in only one phase is reachable in every act. Examples: Prunella's *Invitation* opens a day-only formal gate after hours, and *Hush* opens an alarmed night door |
| **Secrets** | Some Secrets are **night-only**: they appear only if you enter the node at night (fireflies, ghosts, a window with a light). A character with night sight sees one extra hint for each. A day-only Secret exists too (a shop that closes). None is required |
| **Ties** | A Tie record gets a `when` field: `day`, `night` or `any`. The same NPC can offer different Ties at different times. Examples are below. The tell can also change (the blacksmith "looks tired" at night). The one-offer-per-entry rule is unchanged |
| **Class options and relics** | Some class options are time-based (the Skulker's *Lift the keys* is night-only). A relic may light tiles or change how long night lasts for the party |
| **Heirlooms** | A hook node can ask for a phase, for example a night-only Heirloom. This is rare and is always shown after the first find |
| **XP** | A night battle gives no extra XP, to keep the rule simple. Nocturnal foes are normal foes with a night-sight tag |

### Night-only (and day-only) content (Example)

| Phase | Content |
| --- | --- |
| **Night** | The tavern after hours: an open-mic night for the dead, and a card table that only plays after midnight. The crypt and graveyard open. The moonlit market of smugglers. **Nocturnal foes**: owl-eyed burglars, bats in cardigans, a janitor who is also a ghost. A Secret under the moon (a spoon in the moat). The **printing press room** at the paper, where tomorrow's *Daily Misfortune* is printed, which is the only way to reach the last Truth pages. A night-only Spotlight reveal for Griselda (misprints glow) |
| **Day** | The market, the guildhall and its permits, the Casserole Abbey open hours, the court, the customs house office. Day-only Ties such as the blacksmith with Reginald. Day foes that hate the dark: a vampire in a sun hat |

**Tie examples with time.** Grum the blacksmith (Reginald) at **day** only, because the forge is shut at night. The gravedigger's shed (Pip) at **night**, when the shed is open. The tavern's card table (Lucky and Griselda) at **night**. The customs house (Chester) at **day** only, office hours. The banquet (Prunella and Hilda) at **night**, a ball.

### Look and feel: keep the old background

- **The old background color stays as the Day look.** The pilot's existing palette is the base for every screen and for Day. This is the player's choice and it is the safest option for readability.
- **Night is a second look made from the same palette, not a new design.** Night uses the shared tint curve from [section 5b](#5b-reusable-effects-library) (the one for day, dusk and night). The background darkens and cools a little, text and focus rings stay at least as readable as in Day (a contrast check in V41), and moon and star particles are used lightly.
- **A setting to turn off the tint.** Players who find the night look harder to read can choose **No night tint**: the screens keep the old Day colors, and Night is shown only by the moon icon, the word "Night" and the hit-chance badges. The rules do not change.
- **Never color only.** Phase is always shown with an icon and a word as well.
- **Reduced motion.** Day and night changes cut, not fade, when reduced motion is on.

### Code and checks

- New pure helpers in `src/map.ts` (or `src/clock.ts`): `phase(moveIndex)`, the strip, Camp as a Move, and phase checks for gates, Secrets, Ties, class options and Heirloom hooks. The clock is part of the run state and saves with it.
- In `src/battle.ts`: hit chance by phase, night sight, lit tiles and the battle seed for misses. Add the `night sight` tag to character and foe records, and `lit` to tiles.
- In `src/ties.ts`: the `when` field.
- **V41:** (a) The phase sequence for a full run is D, N, D, N, D, N, and walking, previewing and a free Move never advance it. Camp advances it and costs a Move. A reload and a restore keep it. (b) Night battles: Skills and Ultimates hit at 70 percent for characters and foes without night sight or a lit tile, and at 100 percent for those with. The rate over many battles matches, with the battle seed. Normal attacks are unaffected. The same battle replays identically. (c) Every gate and every goal node is reachable in at least one phase in every act, with the second way through intact. (d) The night look keeps text contrast, and No night tint keeps the old colors. (e) Night changes win rates by a small amount and does not decide battles on its own, with the tolerance set in the first run.

## 4f. The world: towns, delves and the world map

**Settled by the person.** This section is a major redesign of the map. The person asked for: day and night variants of events and secrets; safe areas (castle towns) with free movement between locations; dangerous areas (forests, dungeons) as randomly generated multi-floor grid maps with fog of war and monsters that move in turns; random chests, locked gates, keys and healing spots; retreat only by returning to the current floor's entrance; a world map that links safe and dangerous areas, with teleport unlocked midgame; and a game that ends when the Main dies, while the explored map and the known world events persist and the next Main inherits that knowledge, starting again at level 1, with a believable story reason.

The rest of this section is the recommended way to make those fit together. Where it changes an earlier decision, the change is listed in [Conflicts and how this resolves them](#conflicts-and-how-this-resolves-them).

### Three words (Proposed)

| Word | Meaning | Length |
| --- | --- | --- |
| **Journey** | One Main's whole game, from level 1 until that Main dies (or the story ends) | Hours, with autosave anywhere |
| **Delve** | One trip into a dangerous area: from its entrance to the exit or a retreat | About 10 to 15 minutes. This is the original "run" of the pilot |
| **Watch** | One tick of the day and night clock | A town action, a world map leg, or 12 turns in a forest |

The person's wording uses "run" for a trip into a dangerous area ("retreat from that run") and "game" for the whole thing ending at the Main's death. So a **delve is the run, and a Journey is the game**. This keeps the original 10 to 15 minute target for a run.

### Safe areas: castle towns

A town is a **node map with free movement**, as in [section 4b](#4b-the-map-point-and-click-free-to-roam), now one per town (about 10 to 12 locations each, so Mudwick is a town and not the whole world). Click a location and the party walks there. There are no random battles in town and nothing can kill the party, because a defeat in town takes the scene's fallback outcome as before. Towns hold the Tavern (hire the party, read the Classifieds), the inn, shops, NPCs, Ties, Secrets, Knack and class gates, Waystones and the exits to the world map.

- **Time.** Each location action that has content (an Event, a Battle, a Secret) advances the clock by one **watch** (Day, then Night, alternating, as in [section 4e](#4e-day-and-night)). Walking is free. Sleeping at the **inn** passes to dawn, heals everyone, refreshes the dice pool and lets the town reset its events. This replaces the pilot's "two Moves per act" limit in towns.
- **Shops.** Barter shops, not coins: trade a relic or a supply from the Shelf for a choice of three. There is no currency, which keeps an earlier rule. If the person wants coins, say so (open decision).
- **Dice pool.** The Main's dice refresh at dawn and on entering a new floor of a delve.

### Day and night changes what a location does (Proposed)

This is optional per location and event, written by authors where it helps. It uses the `when` field from [section 4c](#4c-ties-secret-offers-that-depend-on-the-party) and a small set of **tags** so common cases are cheap.

| Tag | Effect | Example |
| --- | --- | --- |
| `shop` | Open by day, closed at night. A closed shop shows a sign, and a Knack or a Tie can still open it (Lucky lifts the lock, Hush enters quietly) | The market stalls and the Guild office |
| `crowd` | Busy at night, nearly empty by day. A busy place has more NPCs, more Ties and louder noise (a sneaking option is harder). An empty one has fewer events but a private-talk option | The tavern: lively at night, nearly empty at noon |
| `guarded` | **Guards are laxer at night.** Options tagged *sneak* or *pass* are **one tier better at night** (a Severe result becomes Minor, and so on), but guards also hold shorter conversations (no persuasion options) | The city gate, the vault, the Guild archive |
| `nocturnal` | Only exists at night | The ghost janitor, the moonlit market |
| `diurnal` | Only exists by day | The vampire in a sun hat, a court hearing |
| `quiet hours` | A special event at dawn or dusk | The bell ringer at dawn |

Each node can also hold a full `day` and a full `night` variant of its scene. Most nodes do not. Treat it as a spice, not a requirement: roughly one location in four has a time variant.

### Dangerous areas: delves

A **dangerous area** (a forest, a dungeon, a sewer, a hill) is a **randomly generated grid map**, redrawn every time it is entered. Each has several **floors** (a forest has 2 or 3 stages that run from one side to the other, a dungeon has 3 to 6 floors that go down).

**The map.** About 13 by 9 cells per floor. The party is one token that moves one cell per **turn** (up, down, left, right). **Fog of war** hides cells until they are within sight. Sight is 3 cells by day outdoors, 2 in dim light and 1 in the dark. A character with night sight (see [section 4e](#4e-day-and-night)) adds 1. Cells you have seen stay revealed until you leave. Dungeons are always **dim** and their lit rooms have torches, so night accuracy rules ([section 4e](#4e-day-and-night)) apply in dungeons except in lit rooms. Forests follow the clock: 12 turns are one watch.

**Monsters move in turns.** After the party moves one cell, every monster takes its turn. **If a monster and the party touch, a battle starts.** Each monster type has its own movement behavior:

| Behavior | What it does | Example (funny) |
| --- | --- | --- |
| **Wanderer** | Moves at random, does not notice the party until adjacent | A goblin intern with a clipboard |
| **Chaser** | Chases the party if it sees it (within 3 cells), gives up after 5 turns out of sight | A Guild bailiff |
| **Skittish** | Flees when the party is in sight and fights only when cornered. Catching one pays a bonus drop | A greased piglet carrying a purse |
| **Sentry** | Does not move until the party comes within 2 cells | A statue that is definitely not watching |
| **Patroller** | Walks a fixed loop. The loop is visible in fog as you scout | A skeleton on the night shift |
| **Ambusher** | Disguised as a chest or crate and reveals itself when adjacent | A mimic (Chester's cousin) |
| **Prowler** | Moves only at night, or twice as fast at night | An owl-eyed burglar |
| **Heavy** | Moves every second turn but hits hard | A very large stone troll |

- **Who starts the battle.** If the party touches a monster that has not noticed it (a Wanderer or Sentry), it is a **sneak attack** and the party starts with a head start of charge. If a monster reaches a party that had not seen it, it is an **ambush** and the enemy starts with one. Seen and expected is a normal start. These match the tiers from the dice scenes in section 4's setup.
- **Packs.** Monsters that noticed the party and are within 2 cells join the battle, **up to 3 on a side**. Any extra stay on the map and may join after.
- **Formations are authored by class** ([section 3b](#3b-the-seven-classes)). Monsters have fixed levels set by the area and the floor, with deeper floors higher, and the XP rules of section 2 apply.
- **Player knowledge.** Watching patrols, sentries and chasers is how a player plans a route. Spotlight and Knacks show more (Hoard Sense makes chests glint, Smells Contents shows what a chest holds, Dead Man's Directions marks graves and traps).

**Random but fair features.** Generated each time from the delve's seed:

- **Chests.** Relic offers, supplies and Items. Ambushers imitate them. Some are locked.
- **Locked gates and their keys or mechanisms.** A colored key, a lever, a pressure plate, a riddle. The generator places each key **before** its lock along a reachable path, so a floor can always be finished. **Knacks are an alternative:** Lockpick opens a lock, Hush passes a sentry's room, Bone Bridge crosses a gap, Meltdown melts an iron door. A Knack is a shortcut, never the only way.
- **Healing spots** (a Casserole Fountain: heals the party once per floor), usually one or two a floor. Camping is allowed only at a healing spot.
- **Shortcuts that open from the inside**, hidden **Secret rooms** (found with Spotlight, night sight or by walking into them), and **Tie rooms** and **Heirloom rooms**. A Tie room is placed when its requirements are met by the current party, and an Heirloom room (section 4d) rolls its chance when the owner is in the party.
- **A boss** on the last floor of a dungeon, or at the far side of a forest.

**Floors and the Retreat Gate.** Each floor starts at an **entrance**, which is a **Retreat Gate**, and has an exit (stairs down, or the next stage). Dice refresh on entering a new floor, and the player picks one of three traits for the Main (the old "act break"). Going down is one way: the floor above is gone.

- **Retreat is only possible at the Retreat Gate of the floor you are on.** Walking back to it through the fog, through monsters that are now awake, is the cost of retreating. Retreating takes you out of the delve to where you came in, keeps your XP, relics and loot, and costs a watch.
- **After a retreat the area is drawn again.** Entering it again starts at floor 1 with a fresh random map, unless a Waystone is active on a deeper floor (below).
- **No other way out** (no escape items, no teleport from the middle of a floor). It keeps the risk real.

**Death in a delve (Settled by the person).** **Only the Main's death ends the Journey, and it ends it immediately, even if both companions are alive** and even if they were about to win. If the Main reaches 0 Dignity in a delve (or dies in an authored lethal scene), the fight stops, the Main dies and the Journey ends. No altar, relic or skill can restore a dead Main. There is no "all three Humiliated" rule in delves: a companion falling never ends the Journey on its own.

- **Warnings.** A delve's entrance warns "If the Main falls here, this Journey ends." The setup screen of every battle in a delve shows the Main's Dignity first, and the target arrows show who is aiming at the Main.
- **Safe areas are different.** In a town the Main at 0 is Humiliated, not dead, as in the earlier rules. Only an authored lethal scene can kill there, and it is warned.
- **Companions: Fallen.** A companion at 0 Dignity in a delve is **Fallen**: out of that fight and not back up when it ends. The slot stays empty and the party goes on with two (battles scale to the party size). Healing spots heal Dignity but do **not** raise the Fallen.
- **Restoration, only inside a delve.** See the next section.
- **Leaving with a Fallen companion.** If the party leaves a delve (retreat, exit, or the end), each Fallen companion is **carried out and is Deceased**: out of the party for the rest of the Journey. Nothing in a town, an inn or the Abbey can restore them. The Retreat Gate warns about this before the player confirms.

### Restoration, only inside a delve (Proposed)

**Settled by the person.** Resurrection never happens in any form outside a delve. Inside one, it is possible, as a scarce and risky thing.

- **Clause 7 Shrines.** A **Restoration Altar** is a special room the generator places about once every two floors (at least one in every dungeon, and one in a forest of three stages), always reachable. A Fallen companion can be restored at one: choose one Fallen, they return at **half Dignity**, and the shrine is **used up** (its sign reads "Restoration performed. No refunds"). It takes no Move and no watch.
- **Once per delve per character.** A restored character is marked **Restored**. If they fall again before the delve ends, they are Deceased on the spot and no shrine can help.
- **Costs and choices.** A shrine's **Fine Print** is a small choice shown before use: *Sign the clause* (the restored character returns at half Dignity, and the next shrine on this delve is a floor later), or *Decline* (nothing happens, and the shrine stays for later in the delve).
- **Skills and relics follow the same rule.** A relic such as the *Unsigned Death Certificate* (restore one Fallen companion, once per Journey) works only in a delve, and does nothing in town. Pip's *Overtime* does not restore anyone. Any new restoring effect carries the same limit, and a test enforces it (V48).
- **The Main cannot be restored,** by any means.
- **Why only in a delve.** It is the story of Clause 7, below.

### Why the dead come back in later Journeys (Proposed)

The comic law of Mudwick is that **death is a matter of paperwork**. It joins up with the inheritance story from the Archive, using the same paper.

1. **Clause 7.** Mudwick is built on the hoard of a retired dragon, and every delve lies on the hoard's land (the "Premises"). The dragon's old lease, which Hilda can quote, includes Clause 7: *"Any adventurer who expires upon the Premises shall be restored for the purposes of continued liability."* So inside a delve the shrines work, because the Premises is where the clause applies. The towns are Common Land, where Clause 7 does not apply, which is why no one is ever restored there.
2. **The Corrections column.** A hero carried out of a delve dead is genuinely dead for the rest of that Journey. When the Journey ends, the Guild's **Reissue Department** files *Form 7-B (Posthumous Continuation)* for every registered adventurer who died. The Daily Misfortune prints it in its **Corrections** column: *"We regret to report that the death of Sir Reginald Wobbleton, reported on Tuesday, was premature. He has been reissued."* The reissue takes a full print cycle, which is why the dead stay dead during a Journey and come back the next one.
3. **Wary.** Everyone who died (the Main and any Deceased companion) returns in the next Journey **Wary**: they remember the paperwork and want an apology. They are not offered, and they need *Making Amends* (the form to withdraw the complaint) before they can be a Main or a Candidate again. This is the "laid up this run, harder next run" rule, now with a reason. A character who never died is never Wary.
4. **One paper, three columns.** The **Cartography Corner** keeps the maps, the **Previously** column keeps what the world learned, and the **Corrections** column returns the dead. The Understudy System (a new Main, level 1) reads all three. The paper is the machine that makes the world repeatable, which fits the world secret in section 2b (the paper decides tomorrow's news). A time loop remains the other option (open decision).
5. **Levels.** Reissued characters start the new Journey at level 1, like everyone.

**On the screen.** The start of a Journey shows the front page, with the Corrections column listing who came back and why they are annoyed.



### World map

A **world map** joins the towns and the dangerous areas: a graph with **towns** (safe), **wilds** (delves) and **roads**. A road between two towns can run **through** a wild: to go from town A to town B the party must cross the forest between them, as a short delve (2 or 3 stages) that enters on one side and leaves on the other. Some roads are safe and cost only watches.

Example (Example content): Mudwick connects by the **Moat Marsh** (a forest) to **Lower Dribble** (a town), which connects to the **Crypt of Mild Regret** (a dungeon, 4 floors). **Hoard Hill** (a dungeon, 5 floors) and **Undertown** (a sewer, 3 floors) hang off Mudwick. These are the old Mudwick regions turned into delves.

**Teleport (unlocked midgame).**

- **Unlock.** A story milestone gives the party the Guild's **Waystone Charm**: for example, the first Truth Revelation, or defeating the first big boss. Before then, travel is on foot.
- **Waystones.** Each town has one, and each floor entrance (Retreat Gate) of a delve can be **activated** by stepping on it with the Charm. The Charm teleports to **any activated Waystone**. It costs one watch.
- **Limits.** It works only from a town or from a Retreat Gate, never from the middle of a floor. Teleporting to a floor entrance starts a fresh random map of that floor at its entrance. The recommended level of the destination is shown before the jump, so a low level party is warned.
- **Why this is good with the retreat rule.** A retreat from floor 4 can return to floor 4 with the Charm, so the player does not repeat floors 1 to 3 but still has to reach the gate.
- **Persists** across Journeys (see below).

### When the Main dies: the Archive

The Journey ends when the Main dies. The player sees the front page of the paper, a short epitaph, and the Archive. Then a new Main starts a new Journey at level 1.

**The story reason (recommended).** Mudwick's Guild of Adventuring Merchants runs the **Understudy System**: there is always a Chosen One, and a queue of replacements ready to take over the moment one is "retired". Every failure is not wasted. The **Daily Misfortune** prints it all: the **Cartography Corner** draws every route a hero took, the **Previously column** lists every event they learned of, and the Guild keeps the **Archive of Misadventures** in the paper's basement. A new Main starts as a green understudy (level 1) but **reads the Archive** during the Guild's briefing, so the map and the facts are known, not magically remembered. A hero also leaves hardware behind: opened shortcuts, lowered drawbridges and activated Waystones are still there when the next one arrives. This also feeds the world secret: the Archive keeps tomorrow's news, which is why the paper is always one step ahead. (The other option is a **time loop**: the day resets and everyone but the Main forgets. It explains level reset too, but it makes the inheritance feel like magic and clashes with the paper's role. Open decision.)

**What persists after a Main dies** (the Archive and the world):

| Persists | Resets |
| --- | --- |
| The Muster Book: unlocked characters, storylines, Chapters done, Truth Pages, found Ties and Secrets, Spotlight ranks, the **Advance branch choices** | Levels and XP (everyone starts at level 1) |
| The world map: revealed towns, roads and areas, activated Waystones, the Waystone Charm | Delve layouts, monsters, chests (always random anyway) |
| World events known: bosses defeated, laws changed, disputes settled, factions' standing | Relics, the Shelf, supplies and run Items |
| Permanent changes: shortcuts opened from the inside, bridges lowered, gates opened with a story key | The party and the dice pool |
| Hints: Tie tells and Secret locations are marked as known (still must be done again to claim the reward, except one-time lore) | The Main's traits |

- **The Advance after a level reset.** The branch chosen is part of the story and stays. When a character reaches level 10 again in a later Journey, the Advance applies at once with the saved branch (no new choice). A character's chapters stay done, and level guards on Chapters 3 and 4 matter only the first time.
- **The dead Main becomes Wary** (see below). **The world update** (the old "district advances once per run") now happens **once when a Journey ends**, and key events (a boss falls, a law passes) are recorded as they happen.
- **A short epitaph choice** (the old legacy choice) lets the player choose one motive for how the dead Main is remembered. It feeds the world update and the Wary text.
- **Wary and Laid up.** Every Notable who died in the Journey, the Main and any Deceased companion, is **Reissued** and **Wary** in the next Journey (see above). Companions who survived are not Wary. Making Amends works as before. A companion who takes an authored lethal result mid-Journey is Deceased like a Fallen one.

### Progressive unlock: ten at the start (Proposed)

**Settled by the person.** At the beginning there are about **ten playable and recruitable characters**. The rest are unlocked gradually through quests, accidental rescues in delves and similar events.

**The starting ten** are the ten sample characters: Sir Reginald, Lady Prunella, Griselda, Bardolph, Brother Mugwort, Nib, Chester, Lucky, Pip and Gary, and Dame Hilda. They cover all seven classes, mix event and battle meetings, and give the Knacks for most gates in the first towns. Their recruit [Petitions](#petitions-example) become **First Meetings** (played the first time you hire or pick them) and their storylines start at once.

**Unlocking the others (Example content, about ten more for the first release).** They use the pilot's cast and fill the thin classes. After this the roster is twenty, with at least two characters in every class.

| Character | Class | Trigger | Type |
| --- | --- | --- | --- |
| **Wick Slingshot**, goblin slinger | Plinker | Netted by frogs in the second stage of the Moat Marsh. Free him | Rescue in a delve |
| **Marge Mopworth**, janitor-knight | Poker | Classifieds: "Spill in the Crypt, urgent". Reach floor 2 of the Crypt, clean the spill (event), beat what the spill became | Quest |
| **Boris and Biscuit**, rider and a very large goat | Galloper | Caught in a hunters' snare in the forest. Beat the hunters | Rescue in a delve |
| **Ledgerina Furyfist**, furious accountant | Flailer | Introduced in Nib's Chapter 2 (his old boss) | Another character's story |
| **Dr. Optimist**, plague doctor who sees the bright side | Muddler | The town's sneezing outbreak event ends. He arrives at the Abbey | World event |
| **Sister Casserole**, abbey cook with a ladle | Brandisher | The Sisters' faction quest "Soup for the Siege" | Quest |
| **The Ferry Operator** | Poker | The ferry dispute resolves in the crew's favor | World event |
| **The Smuggler** | Skulker | Held in a Undertown cell. Free her | Rescue in a delve |
| **The Dock Clerk** | Plinker | Revealed by Chester's customs Tie (he kept the lost luggage) | Tie |
| **The Guild Inspector** | Brandisher | The Crypt's first boss falls, and the Guild sends an inspector | World event |

**Rescue rooms ("accidental rescues").** If an area has a locked character, the generator may add a **Captive room**: a cage, a net or a cell with a muffled voice and a polite note.

- **Chance, not certainty.** About 35 percent per delve entry to an area that has a captive. After three eligible delves without one, the next is guaranteed (a **pity rule**), so nobody waits forever. At most one per delve. It uses its own seed, so a reload shows the same room.
- **The rescue is the character's meeting.** It is an event (untie, pick the lock) or a battle against the captors, as their backstory says, with the usual two routes.
- **Guest.** A rescued character offers to join for the rest of the delve as a **Guest** and takes an empty slot (for example a Fallen member's), without a swap. They leave at the end of the delve. From then on they are unlocked, appear in the Muster Book and can be hired as a Candidate in later Journeys.

**Other triggers** (a short list for writers): finishing a world event, defeating a boss, another character's Chapter, a Tie reward, reaching a new town for the first time (a resident Notable who lives there), a Heirloom story, a Truth Revelation. Use all of them, so the roster does not feel like one quest list.

**How unlocking works with the rest.**

- **Main offers.** The draw ([section 2b](#which-characters-are-offered-as-main-weighted-toward-open-story-proposed)) only uses **unlocked, eligible** characters. A newly unlocked character has an open Chapter 1, so the weighting makes them likely to appear soon. A locked character is never offered.
- **Recruitment.** Only unlocked characters appear as Candidates at the Tavern and Haunts. A locked character appears in the world only as a captive, a Classifieds ad, a resident of a town you have not reached, or a rumor. The Wary and Reissue rules apply to unlocked characters only.
- **Storylines.** Chapter 1 opens at the unlock. The Truth Board needs pages from several characters: the first Revelations can be completed with pages from the starting ten, so a player can always progress. Later Revelations need pages from unlocked characters, which is a reason to unlock them.
- **Muster Book.** Locked characters show as **silhouettes** with their class badge and a one-line hint ("Heard in the marsh"). The count of unlocked characters is shown. There are no rarity labels.
- **Levels and XP.** A new unlock starts at level 1 like everyone, and is unaffected by the reset at a Journey's end.
- **Pace.** A Journey often unlocks none or one. The first character should arrive during the first Journey, and the rest across the next few.
- **Persists** across Journeys, like the rest of the Muster Book.

### Conflicts and how this resolves them

The earlier design was built around a **single persistent map of about 24 nodes**, **two Moves per act and three acts per run**, and **levels that persist per character**. The new request changes all three. The recommended resolution is as follows.

| Earlier decision | Conflict | Recommendation |
| --- | --- | --- |
| One persistent map of about 24 nodes in 6 regions ([4b](#4b-the-map-point-and-click-free-to-roam)) | Now there are towns, generated delves and a world map | Split it. Each town is a node map (10 to 12 locations). Mudwick's old regions become Mudwick plus three delves. The gates, Knacks, Items, Secrets and Ties of 4b stay in towns and inside delves |
| Two Moves per act, three acts per run | Delves are turn based and floors are the new "acts" | A **floor** is the new act (dice refresh, trait choice). A **watch** replaces a Move for the clock. A Move limit is dropped in towns. The 10 to 15 minute target applies to a delve |
| Day and night alternate once per Move ([4e](#4e-day-and-night)) | Grid maps have turns, not Moves | One phase per **watch**. A town action is a watch, a world leg is a watch, 12 forest turns are a watch. Dungeons are always dim |
| Levels persist per Notable across runs (section 2) | The next Main starts at level 1 | **Levels reset at the end of a Journey.** The XP formula and the 6 to 8 run target no longer apply. Retune so that level 10 is reached during one Journey of a few hours, and keep the Advance branch choices permanent |
| Relics are gone at the end of a run (4d) | A run is now a delve, which would drop them every 15 minutes | Relics are kept for the **Journey** and lost when the Main dies. The Shelf stays |
| The Main takes a lethal result: Laid up, then Wary | Now the Main's death ends the Journey at once, and companions can fall | **Only the Main's death ends the Journey.** Fallen companions are Deceased if carried out of a delve and Reissued as Wary next Journey. Restoration works only inside a delve |
| The district advances once per run | A Journey is much longer than a run | Once per Journey end, plus events recorded as they happen |
| Moves and gates reset per run (4b) | Persistence of opened gates | Story gates stay open, run keys do not |
| Ties and Heirloom hook nodes (4c, 4d) | Nodes are now also generated rooms | Ties attach to town NPCs and to **Tie rooms** and **Heirloom rooms** added by the generator when the owner is in the party |
| No currency | Shops | Barter, no coins. Open decision |
| Original design: 10 to 15 minute run, one citizen, city simulation | A long Journey and a world map are a different game shape | Keep the 10 to 15 minute **delve**, keep the paper and the simulation (it advances at Journey end), and flag that this is a larger change than a reskin |

### Code and checks

- New pure modules, all deterministic from a seed so replays and saves stay small: `src/overworld.ts` (the world map, travel, teleport), `src/town.ts` (town graph, time variants), `src/delve.ts` (generator, fog, turns), `src/monsters.ts` (behaviors, contact). The generator seed is `hash(campaign seed, area, entry count)`, so a reload shows the same floor and a retreat and re-entry gives a new one. Monster turns use a derived seed per turn.
- The Archive is district state saved at Journey end and read at the start of the next. The pilot's replay save format needs a version bump.
- Rendering: a grid canvas with fog, monster markers, and an optional log. Keyboard play with arrow keys, and a text list of what is in sight, for accessibility. Reuse the effects and icon library ([section 5b](#5b-reusable-effects-library)).
- **V42** Generator: many seeds per area. Every floor is finishable, every key is reachable before its lock, entrance and exit connect, chests and healing spots are placed, and the same seed gives the same floor. No Knack is required.
- **V43** Monsters: each behavior over many turns. Wanderers wander, Chasers chase and give up, Skittish flee and fight when cornered, Sentries stay, Patrollers loop, Ambushers reveal, Prowlers move only at night. Touching starts one battle with at most 3 per side. Sneak attacks and ambushes give the right start.
- **V44** Retreat and floors: retreat works only at the current floor's Retreat Gate, keeps XP, relics and loot, redraws the area, and costs a watch. Going down is one way. A Waystone returns to a deeper floor. Teleport is blocked mid-floor.
- **V45** World map: every town is connected, a forest crossing joins its two towns, teleport is locked before the milestone and works after, and the destination warning shows the recommended level.
- **V46** Death and the Archive: the Main's death ends the Journey at once, even with both companions alive, and nothing can restore a dead Main. A companion falling never ends it. Levels, relics and the party reset. The map, world events, Muster Book, Waystones and Advance branches persist. Everyone who died is Wary next Journey and nobody else is. Restore a backup after death. The world update happens once.
- **V47** Time variants: shops closed at night, crowds at night, laxer guards at night (one tier better on sneak and pass options), nocturnal and diurnal content, and Knack or Tie ways in. No variant is required.

## 5. Cheaper art

**What was asked.** "Maybe local Imagen." Imagen is Google's hosted model and has no downloadable weights, so it cannot run locally. The closest equivalent is an **open-weight local model**. That makes images cost electricity instead of per-image fees, in exchange for setup and quality tuning.

**Candidates** (from a secondary 2026 survey; confirm the licenses and numbers on the model pages before relying on them, and check your own machine's memory because that article assumed NVIDIA GPUs and did not cover Apple Silicon):

| Model | Notes from the survey |
| --- | --- |
| SDXL | Commercial use allowed under OpenRAIL++-M. The largest ecosystem of LoRAs and ControlNets. Best choice for holding one style or character steady |
| FLUX.1 schnell | Apache 2.0. Four steps, fast. Fewer LoRAs than SDXL |
| FLUX.2 klein 4B | Apache 2.0, about 13 GB VRAM. The 9B variant is non-commercial |
| FLUX.1 dev | Non-commercial. Avoid for shipped art |
| Z-Image Turbo | Apache 2.0, 6B, about 16 GB VRAM, eight steps |

**Recommendation.** Start with **SDXL plus a small style LoRA** in ComfyUI, or an equivalent app that runs on the current computer. Use the four existing [pilot portraits](../art/pilot/README.md) plus reviewed new ones as training data. Check that the provenance of those pilot images permits training. Fall back to FLUX.2 klein 4B if SDXL cannot hold the look.

**Pipeline.**

1. Choose a funny fantasy style reference. The pilot's darkly comic expressionism is a good base, but warmer, brighter and more caricatured is better for this tone. Generate three candidate directions and let the person pick one.
2. Train or prompt one style. Keep the [common prompt structure](../art/pilot/README.md) so framing stays 4:5 with eyes near 40% of height.
3. Per Notable, generate a batch of 8 to 16 with fixed seeds, pick one, and record the seed, prompt and model hash in `art/` next to the master PNG. Keep the existing export: PNG master, WebP at quality 88, 768 × 960.
4. Review at 96 × 120 on the roster screen. Reject lookalikes.
5. Add two optional variants per Notable (humiliated, triumphant) using img2img on the approved master. Chapters can unlock them.
6. Keep the settled rules from [portraits](portraits.md): stable IDs, reservations, fallback.

**Cost check.** Log time per approved portrait and the number of rejected tries. Compare against the pilot's hosted workflow before deciding whether hosted generation is kept for hero pieces only.

## 5b. Reusable effects library

**Settled by the person.** Reuse the asset library as much as possible for environment effects and skill effects, and vary the results with code.

**Rule (Proposed).** A new skill, foe or location ships with **no new art** unless its recipe fails design review. Art is made once as a small set of neutral **primitives**. Code turns them into many looks. The count of primitives is the budget, not the count of skills.

### The four layers

| Layer | Made once (art) | Varied by code |
| --- | --- | --- |
| Skill effect primitives | About 12 grayscale sprite sheets of 6 to 8 frames: slash arc, impact burst, ring, beam, projectile, puff, sparkle, plus sign, splash, zap, wave, poof. Each is a white-on-transparent mask | Tint, scale, rotation, flip, opacity, frame rate, repeat count, delay, easing, blend mode, and a trail of copies |
| Particles | One atlas of about 10 small glyphs: star, heart, coin, paper scrap, feather, bone, crumb, ink blot, flame, bubble | Generated at run time from a few numbers: count, spread, gravity, lifetime, color, spin |
| Environment | 6 location backdrops, one neutral floor tile with 2 edge variants, about 10 props. Painted in grayscale tonal values | Tint by district, faction or weather. Overlay fog, rain or embers as particles. Scatter props by seed. Day, dusk and night as one color curve (Day is the pilot's existing palette, see [section 4e](#4e-day-and-night)) |
| Status icons and effects | The same atlas and primitives: a small frame, a glyph, and an aura (Ring, Sparkle, Splash, Wave) for each of the twelve statuses | Tint, glyph skin per character, duration pips and the shape of the aura. Never color alone |
| Relics, class badges and icons | 6 frames, the particle atlas used as glyphs, and one set of 10 unique relic silhouettes | Tint, glyph, frame and a sparkle: hundreds of icons from one atlas, plus the seven class badges. Dormant icons are desaturated |
| Characters and foes | Per Notable: idle, hit and Humiliated. For foes: 6 body shapes with swappable hat and prop overlays | Palette swap, squash and stretch, shake, flash, hit-stop, flip. Foe variants from body plus palette plus overlay |

Portraits stay painted one-offs as in [portraits](portraits.md). This library is for what is repeated many times in battles and scenes.

### Recipes: effects as data

A skill's look is a **recipe**: an ordered list of layers, each naming a primitive and its parameters, plus a flavor token that picks a palette. Recipes live in a data file, not in art.

- **Flavor tokens** set tint and particles for a family: `soup`, `ink`, `fire`, `ghost`, `coin`, `duck`, `hex`, `holy casserole`, `paperwork`. Griselda's Duck Charm and Hilda's Cinders use the same Burst primitive with different tint, count and particle glyph.
- **Timing** comes from game state. Effects stretch with the unit's charge, hit strength and the 1x, 2x and skip speed control. Extraordinary results add an extra ring and a longer hit-stop.
- **Combos** chain up to three layers: a wind-up (Sparkle), the hit (Slash or Beam) and an aftermath (Puff or Drip). Two units acting on the same tick can also combine, for example Hex plus Cinders gives a purple flame, by blending their flavor tokens.
- **Environment reacts.** Tiles can be tinted for Hilda's claimed tiles or scorched tiles, and a tile can show Bardolph's lyrics as particles. This reuses the same tint and particle code.

| Skill (Example) | Recipe |
| --- | --- |
| Hex Bolt | Beam, tint violet, thin, plus 3 star particles |
| Duck Charm | Sparkle (yellow), then Poof, then a feather particle burst |
| Cinders | Sweep wave, tint orange, ember particles along the path |
| Raised Shield | Ring, tint steel, scale 0.6, short hit-stop |
| Elevenses | Plus sign, tint cream, 6 crumb particles falling |
| Repossess | Slash, tint gold, coin particles on impact |

With 12 primitives, 9 flavors, and chains of up to three layers, the library supports several hundred distinguishable skills. The check is that any two skills differ in at least one visible way, not that the count is large.

### How the art is made cheaply

Procedural first. Effect primitives and particles are simple shapes, so draw them as **SVG or canvas code**, not with a generative model, which is poor at consistent frames. Use the local image model from section 5 only for the painted backdrops and foe bodies, then convert them to grayscale tonal masters so tinting works. Pack everything into one atlas of WebP files. Tinting happens at run time, so one gray sheet serves every color, and the standalone HTML build stays small. Honor reduced motion by cutting particles and shake, and keep every effect readable without color (shape and text log).

### Code and checks

- New `src/fx.ts` plays recipes on a canvas layer over the field, with no dependency. A recipe is a pure description, so tests can validate it without rendering.
- Recipes and flavor tokens in a data file next to `src/world.ts`.
- **V27:** every skill, every relic icon and every environment state has a valid recipe. No recipe references a missing primitive. No two skills share an identical recipe unless declared. Effects play identically at 1x, 2x and skip, and are readable with reduced motion on.

## 6. Plan to change the existing code

Do not start before the person accepts this document. The pilot's save format replays a seed plus a list of actions (`src/save.ts`), so any change to rules or content order changes old saves. The handoff board already warns about this.

| Step | Work | Files | Check |
| --- | --- | --- | --- |
| F0 | Decide the [open decisions](#open-decisions). Choose the style direction | docs | Person's answer |
| F1 | Reskin content only: places, issues, factions, roles, names, goals, lines, pairs, skills, consequences, newspaper copy, in English and Vietnamese. Keep array lengths and order so outcomes are unchanged | `src/world.ts`, `src/language.ts`, `index.html` | Existing six Node tests pass. Browser run still completes |
| F2 | Version the save. Bump `Save.version` to 2 and keep v1 replay under a legacy rules flag where Callings are inert | `src/save.ts` | Old exports still replay to the same final state |
| F3 | Add `calling` and `notable` to `Citizen`, plus `muster` and `petitions` to `State`. New `src/callings.ts` holds data and hooks. Make `preview()` run the hook pipeline | `src/game.ts`, new `src/callings.ts` | V18: all 216 rolls for each Calling stay playable and balanced |
| F3b | Classes. New pure module `src/classes.ts`: passives, the counter table and class tags. `class` on characters and foes, class options on nodes and scenes, class relics | `src/classes.ts`, `src/battle.ts`, `src/map.ts`, `src/ties.ts`, `src/relics.ts` | V39 and V40 headless |
| F4f | Statuses. New pure module `src/status.ts`: the twelve statuses, Tenacity and immunities, the priority keys and filters, hit chance with Dazzle and night, status icons from the shared library, role badges | `src/status.ts`, `src/battle.ts`, `src/fx.ts`, `src/main.ts` | V50 to V52 headless |
| F4g | Range and position. Pure `src/range.ts` (distance, shapes, blocking, BFS pathing, Scuffle, immediate movement, Hurry and Standoff), range overlay in setup, range text in the style card | `src/range.ts`, `src/battle.ts`, `src/main.ts`, `src/style.css` | V53, V54 |
| F4h | Cooldowns and keywords. Cooldown counters in battle state, ultimate gauge plus cooldown, keyword table and tooltip view with touch support | `src/battle.ts`, `src/keywords.ts`, `src/main.ts`, `src/style.css`, `src/world.ts` | V55, V56 |
| F4i | Ultimate cut-ins. View-only cut-in with timing, skip and settings, per-character recipes, the ultimate pose art slot | `src/cutin.ts`, `src/main.ts`, `src/style.css`, `src/world.ts` | V57 |
| F4e | The world: `src/overworld.ts`, `src/town.ts`, `src/delve.ts`, `src/monsters.ts`, the Archive and Journey end, a save version bump, the grid renderer with fog and the town and world map screens | `src/overworld.ts`, `src/town.ts`, `src/delve.ts`, `src/monsters.ts`, `src/game.ts`, `src/save.ts`, `src/main.ts` | V42 to V47 headless |
| F4d | Day and night. The clock in the run state, phases on Moves and Camp, hit chance by phase with night sight and lit tiles, `when` on Ties and gates, night-only content, the second palette and the No night tint setting | `src/map.ts`, `src/battle.ts`, `src/ties.ts`, `src/main.ts`, `src/style.css` | V41 headless and a contrast check |
| F4c | Relics. New pure module `src/relics.ts`: the pool, the five slots, the Shelf, caps, unique relics with owner checks, the Heirloom roll with its own seed and the success checks. Run state saves the loadout and Shelf. Relic icons use the recipe layer | `src/relics.ts`, `src/game.ts`, `src/map.ts`, `src/fx.ts`, `src/main.ts` | V37 and V38 headless |
| F4a | Levels and XP. `Citizen` gains `xp`. A pure XP function in `src/battle.ts` or `src/xp.ts` for battles, clever solutions and quests, with enemy levels set per node. Stats come from one shared level table | `src/xp.ts`, `src/game.ts`, `src/map.ts` | V35 |
| F4 | Battle engine. New pure module `src/battle.ts`: field, ticks, styles, reach patterns, own derived seed. `Citizen` gains `level`, `xp`, `branch`, `styles`. `State` gains the party, the Candidates and the current battle. New action keys: `main*`, `hire*`, `swap*`, `place*`, `style*`, `fight`. Add a fight-tagged scene type | `src/battle.ts`, `src/game.ts`, `src/world.ts` | V23 and V24 headless. Dice checks V04 still pass |
| F4b | Map graph. New pure module `src/map.ts` with nodes, edges, gates, Knacks and Items, plus per-run position and Moves. Persist opened gates, shortcuts, Secrets and Items in the district state. Replace `leads()` and the `map` phase | `src/map.ts`, `src/game.ts`, `src/world.ts`, `src/save.ts` | V28 and V29 headless. Existing places still reachable |
| F5 | Petitions: new `src/quests.ts` evaluates steps inside the existing `settle()` so it runs once per run. Add Classifieds to the newspaper | `src/game.ts`, `src/quests.ts`, `src/main.ts` | V17: no double counts, no dead ends. Reload test |
| F5c | Storylines and Spotlight. New pure module `src/story.ts`: chapters as quests, Truth Pages, the Truth Board, Spotlight reveals (read-only effects on the map and preview), the weighted Main offers and the story goal at run start | `src/story.ts`, `src/quests.ts`, `src/map.ts`, `src/game.ts`, `src/main.ts` | V32 and V33 headless |
| F5b | Ties. New pure module `src/ties.ts`, a `ties` field on scenes and nodes, found Ties in the district state, and the map badge and preview names | `src/ties.ts`, `src/map.ts`, `src/game.ts`, `src/world.ts` | V31 headless |
| F6 | UI: map screen with fog, node preview and walking, Muster Book (with the Ties page), start, party and relics swap screens, Calling badge, 6 by 3 field renderer (CSS grid, keyboard placement), style picker, battle playback with 1x, 2x, skip, Embellish, Palm and Withdraw buttons. A text log for screen readers | `src/main.ts`, `src/style.css` | V13 accessibility. Phone and desktop. Check the 6 by 3 grid on a narrow screen |
| F7 | Art: ten Notable portraits, a style-matched fallback, and the shared library of section 5b (12 effect primitives, particle atlas, 6 backdrops, tile and props, Notable and foe sprites). Add `src/fx.ts` and the recipe data. Update the portrait catalog | `art/`, `docs/portraits.md` | V15 and V16 extended to Notables |
| F8 | Playtest. Five players, three runs each. Watch whether players can explain why a battle went how it did | docs/verification.md | Comprehension and balance notes |

**Risks.**

- `preview()` hardcodes scene positions (`s.loc === 4`, `s.act === 2`) so authored scenes should move to data before hooks can read tags.
- `act()` takes string keys, which suits new actions. Add new keys, never renumber existing ones.
- `add()` assigns dice from `id % 6`. Recruit Notables by appending to `people` at settlement, never by changing that formula, so old campaigns do not shift.
- The pilot's roster is three generated citizens (`roster`, `add()`). The Main pick and the Tavern Bench replace it. Keep the old path for v1 saves.
- Roster generation in `fresh()` and `settle()` uses the shared seed. Adding a draw changes later rolls, so add Notable logic that consumes no random numbers, or gate it behind version 2.

### New verification cases (proposed additions to [verification](verification.md))

| ID | Exercise | Expected result |
| --- | --- | --- |
| V17 | Run every Petition from fresh with each route. Reload at each step. Make a step impossible and continue | Each Notable can be recruited. No double count. A fallback step appears when needed |
| V18 | For each Calling, enumerate all 216 rolls and every legal spend in the test scenes. Compare tier distributions. Run the battle round-robin in V23 | Every roll has a playable continuation. Mean outcome between Callings differs by no more than a stated tolerance (set in the first run) |
| V19 | Preview, cancel, commit for every Boon: Withdraw, Spell, Embellish, Palm, Copy, Claim | Preview mutates nothing and matches the commit |
| V20 | Enter a battle after a Severe, a Minor, a Clean and an Extraordinary dice result, with and without leftover dice | The setup matches the tier. The battle always ends in a win, a Humiliation or a standoff with a continuation. Nobody dies without the lethal warning |
| V21 | Settle a run with an open Tab, an Embellished fact and a Hoard claim, reload and restore a backup | Each district effect appears once and is restored exactly |
| V22 | Trigger a Legendary Mishap on a Notable. Check the next run's offers, reload, restore a backup, complete Making Amends | Notable is absent from the next run's offers, then Wary with harder leads. Each effect applied once. Amends clears Wary. Ordinary citizens still die permanently |
| V23 | Headless round-robin: every kit, style and branch against fixed enemy formations and against each other, many battles each | No style or branch above the stated win-rate band. The same inputs give identical battles. A reload replays the same result |
| V24 | Place the same party in different tiles, then change only one style. Check that no side ever exceeds 3 units | Outcomes differ meaningfully. Lance, Burst and Rush each have a counter |
| V25 | Pick a Main, hire at the Tavern, find later Candidates, swap at every kind of safe place and never in battle. Reload at each step. Include Laid up and Wary characters and fewer than three eligible | Same offers after reload. Ineligible characters never appear. Swaps cost no Moves and cannot happen in battle. A companion Laid up mid-run cannot return that run. Journeymen fill gaps |
| V26 | Level a character to 10 and take each branch. Back up and restore. Try to change the branch | Both branches work and are saved once. Each branch offers two styles and no others |
| V30 | Target choice: formations with ties, taunts, blocking and area skills. Repeat with the units listed in a different order | The same target every time. The log's reason matches the rule. No unit targets something its reach cannot hit |
| V27 | See [section 5b](#5b-reusable-effects-library). Validate every recipe, check reduced motion and speed control | Each skill and environment state has a distinct, valid recipe with no new art |
| V28 | For every legal party of three and every run goal, find a path from the Tavern to each lead node. Close each gate one way at a time | Every lead is reachable. Every gate has a second way through. No softlock |
| V29 | Open a gate, find a Secret and build a shortcut. Reload, restore a backup, start a new run, then change the district so a gate closes | Each persists once. Walking and previewing spend no Moves. The act ends after two Moves. A district change adds or removes the right gate |
| V32 | Play each character as Main and as a companion | Spotlight is active only as Main. It changes information and options only, never a stat. Rank rises only on the stated chapter |
| V33 | Walk every chapter of each storyline with every route. Reload and restore at each step. Lay the Main up mid-chapter. Make the story goal | Each chapter completes once and saves once. Progress survives a bad run. Pages never repeat. The Truth Board needs at least two characters per Revelation. |
| V34 | Draw Main offers for many seeds and many campaign states: all characters with no open chapter, three with an open chapter (one in progress), characters Laid up or Wary, and fewer than three eligible. Repeat each seed | The same offers for the same seed and after a reload. Always three distinct eligible characters, Journeymen only as filler. Open-chapter characters are offered about 2 times as often as the rest and the in-progress one is highest. Every eligible character is offered at least 20 percent of the time. With no open chapters, everyone is offered about equally. The draw never advances the main seed |
| V35 | Run the XP rules and the level table in a simulation. Mirror fights at equal levels, one level apart and three levels apart, with good and poor placement. Compare XP from a hard fight, a fair fight, a clever skip and a quest | Equal levels near 50 percent. One level shifts the win rate by 10 to 20 points. A good placement two levels down still beats a poor placement at equal level more than half the time. Harder enemies pay more, up to 2 times. A clever route pays about 1.25 times the fair fight. Low level characters gain faster. A character at level 10 banks XP until the Advance. XP saves once |
| V36 | Meet every character by each route (event, battle, either, and the costlier route), losing and retrying, and then hire them in the next run | Each character can be unlocked by both routes. A lost meeting battle loses nothing. Meeting happens once. Hiring is a free click afterward. Meeting battles use the character's own kit |
| V37 | Fill all five slots, collect a sixth and seventh relic, swap at each safe place, bench an owner, lay up an owner, and try to equip in a scene or a battle. Check caps with the strongest legal loadout. Reload and restore | Five slots only. Extras go on the Shelf. Swaps are free and never in a scene or battle. Dormant unique relics do nothing and can be shelved. Laid up owners' relics go to the Shelf. No stat exceeds the cap |
| V38 | Enter hook nodes for many seeds with the owner in the party and with the owner absent. Succeed and fail the Heirloom, decline it, take two Heirlooms in a run, and reload. Include a node with a matching Duo or Trio Tie | Never rolls with the owner absent. About 30, 45 and 60 percent on the first, second and third hook. Never twice per owner per run and at most two per run. Needs a Clean or better result or a win. Declining costs no Move and keeps the Heirloom. A matching Tie goes first. The roll never advances the main seed. Relic is gone when the Journey ends and recorded as found |
| V39 | Class round-robin with all seven classes and varied placement. Compare to the counter table | The counters show up in the results. No class is above the band. Position can beat a counter |
| V40 | Check every class option, Mono and Full House parties, parties with a Journeyman | Every class option is reachable and greyed when unmet. None gates a goal. A Journeyman satisfies nothing |
| V41 | See [section 4e](#4e-day-and-night). The phase sequence, Camp, night accuracy, night sight, lit tiles, gates in both phases, the night palette and the No night tint setting | As listed in that section |
| V42 | See [section 4f](#4f-the-world-towns-delves-and-the-world-map). Generator solvability and determinism | Finishable floors, keys before locks, same seed same floor |
| V43 | Monster behaviors and contact | As listed in 4f |
| V44 | Retreat, floors and Waystones | As listed in 4f |
| V45 | World map and teleport | As listed in 4f |
| V46 | Death and the Archive | As listed in 4f |
| V47 | Time variants of locations | As listed in 4f |
| V48 | See [section 4f](#4f-the-world-towns-delves-and-the-world-map). The Main reaches 0 in a delve with both companions alive, with and without a shrine nearby. A companion falls, is restored once, falls again. Leave a delve with a Fallen companion. Try every restoring effect (shrine, relic) in a town. End a Journey with deaths and start the next | The Main's death ends the Journey at once. Nothing restores the Main. A Fallen companion is restored once per delve at a shrine at half Dignity. Leaving makes them Deceased. No restoring effect works outside a delve. The dead return Wary next Journey and nobody else is Wary |
| V49 | See the progressive unlock section in [4f](#4f-the-world-towns-delves-and-the-world-map). A new campaign. Each unlock trigger. Captive rooms over many seeds, including the pity rule. Guest joins and leaves. The Main draw with new and locked characters | Exactly ten are available at the start. A locked character is never offered, hired or a Main. Each trigger unlocks once and persists. Captive chance and pity match. Guests leave at the delve's end and are unlocked afterwards |
| V50 | See [section 4a](#4a-status-effects). Each status, duration, stacking, cancelling and the end of a battle. Shuffled unit order. Same seed | As listed in 4a |
| V51 | See [section 4a](#4a-status-effects). Hit chance by phase, night sight, lit tile and Dazzle, with the floor. Buffs always land | As listed in 4a |
| V52 | See [section 4a](#4a-status-effects). Roles, minimum damage, Tenacity, bosses and immunities | As listed in 4a |
| V53 | See [Range and position](#range-and-position-proposed). Min and max ranges, shape and blocking, Scuffle, pathing and swaps, same seed same battle | Pure functions, no browser |
| V54 | Stalemate detection: all Hold, all Kite, min-range lock, Rooted units and supports-only formations always end inside the limit | Thousands of seeded battles |
| V55 | See [Keywords and tooltips](#keywords-and-tooltips-proposed). Every marker resolves, both languages, numbers match rules, length limit | Pure functions |
| V56 | See [Cooldowns](#cooldowns-proposed). Skills and ultimates skip on cooldown, opening cooldown, the gauge plus cooldown pair, Stun and Slow delay, relic floor of 2, same seed same battle | Pure functions |
| V57 | See [Ultimate cut-ins](#ultimate-cut-ins-proposed). Same final state and log with Full, Short and Off. Every Notable has a pose or fallback | Pure functions plus asset check |
| V31 | See [section 4c](#4c-ties-secret-offers-that-depend-on-the-party). Validate every Tie and its precedence | Every Tie is satisfiable, has a tell, never reveals itself in preview, and persists once |

## Open decisions

1. **Death versus collecting. Settled by the person:** a Notable is laid up for the run in which a lethal result happens, and is harder to interact with and recruit again afterwards. See [Laid up and Wary](#laid-up-and-wary). Ordinary citizens keep permanent death.
2. **Recruitment.** Settled by the person: start with one Main, and a character is met by an event or a battle depending on backstory. Proposed details: the Main is fixed for the run, two companions are hired free at the Tavern, later Candidates appear at Haunts, and swaps are free at safe places. Say if the Main should be swappable, or if hiring should cost something.
3. **Companion assists.** Whether companions' Boons can be used as assists in dice scenes (proposed once per act), or only the Lead's Calling counts.
4. **Levels.** Settled by the person: XP based, from battles and quests, with risk and cleverness paying more. Proposed: levels persist per Notable, enemies have fixed levels, the Advance at level 10 waits for the storyline, and levels 11 to 20 follow. Say if you want a hard cap at 10, or levels that reset each run. The XP numbers are examples to tune.
5. **Attached units.** Gary and similar attached units need a rule: shared Dignity pool and an extra tile, or a status effect.
6. **Ordinary citizens.** They stay as NPCs and Journeymen (proposed), or some can also be recruited as plain characters.
7. **Saves.** Start a fresh version 2 campaign and keep v1 as legacy (proposed), or attempt migration.
8. **Art style.** Pick one of the three style candidates before F7, and decide if battle sprites are needed in the first pass. Hosted generation stays for hero art only, or is dropped.
9. **Map and Moves.** Replaced by section 4f: town node maps, delves and a world map, with floors and watches. Say if town maps should be smaller at first (one town and one dungeon), and if shops use coins or barter.
10. **Roleplay Manner.** Parked: a per-act choice between two flavors of a character's Boon. Add only if playtests find dice scenes samey.
11. **Ultimate rules.** Once per battle and a gauge that fills from time, damage taken and damage dealt are proposed. Tune in the headless round-robin.
12. **The world secret.** The Daily Misfortune prints tomorrow's news is an Example. Confirm it or give the real secret before the pages are written. Also the storyline length (five chapters).
13. **Tie count and spoilers.** About 30 Ties and a vague tell on each are proposed. Say if the tell should be dropped, which makes Ties fully secret but harder to find.
14. **Relics.** Five slots, a Shelf for the rest, unique relics taking a slot and the chances 30, 45 and 60 percent are proposed. Say if unique relics should not take a slot, if relics should persist in any way, and how many general relics to write first (about 30).
15. **Classes.** Seven classes with our own names are proposed (Brandisher, Plinker, Poker, Galloper, Muddler, Skulker, Flailer). Four classes have one character each. Confirm the names, whether the Advance may change a class, whether class relics are wanted, and whether the Main offers should hold at most two of one class.
16. **Day and night.** Proposed: one Move per phase, Day then Night in each act, Camp costs a Move, Skills and Ultimates at 70 percent at night, night sight for Nib, Chester, Pip and Gary and Prunella. Alternatives: two Moves per phase, a different accuracy penalty, or a night penalty on normal attacks too. Say which background you mean by the old one if it is not the pilot's palette.
17. **Journey and delve.** Recommended: a Journey is a Main's whole life (hours, autosave anywhere) and a delve is a 10 to 15 minute run. Confirm that the settled 10 to 15 minute run should now mean a delve, and the retreat rule (reaching the Retreat Gate of the current floor leaves the delve), the Main-only death rule, the story reason (Understudy System and the Archive, or a time loop) and where teleport unlocks.
18. **Death and return.** Settled by the person: only the Main's death ends the Journey, immediately, and restoration works only inside a delve. Proposed: Clause 7 Shrines (about every two floors, one use each, half Dignity), once per delve per character, and the Reissue story (Corrections column, everyone who died returns Wary). Confirm the story, the shrine cost and whether a Fallen companion should be carried out or left behind.
19. **Progressive unlock.** The starting ten are the ten samples. The ten unlockables and their triggers are examples. Confirm the starting ten, the 35 percent chance and pity rule for rescue rooms, and the Guest rule.
20. **Status effects.** Twelve statuses with the durations in section 4a are examples. Confirm the list, the Tenacity rule, that buffs always land (so support is strong at night), the role changes for the ten characters, and the minimum damage rule.
21. **Character list.** Ten samples are drafted. Confirm, cut or replace before writing Petitions and styles in full.
22. **Range numbers.** Confirm the distance metric, Pole 1 to 2, Line 1 to 3, Arc 2 to 4, Scuffle at half damage, the Pressure timer of 12 and 20, and that allies never block their own shots.
23. **Cooldown numbers and keywords.** Confirm that every Skill and Ultimate has a cooldown counted in the unit's own actions, that an Ultimate needs both a full gauge and a finished cooldown, the per-character values in the cooldown table, and the keyword list and tooltip format.
24. **Cut-ins.** Confirm the 1.4 second timing, the Short and First-time-only settings, one extra ultimate pose per Notable (a crop of the portrait to start with), and the colour bands.
