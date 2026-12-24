# Implementation roadmap

Build in this order. Each milestone ends with a playable check or a test that can stop the next expansion.

## 1. Prove two lives can intersect

Start with the ferry dispute, three starting candidates and a fourth resident ready to enter the next roster, two locations and one two-scene act. Use a simple interface and one authored conflict. Include a visible roll, a single action, a pair, a bargain, a failed path and a public headline. Persist the result locally.

**Pass when** accepting and declining the same bargain produce different opportunities for the next citizen. Reloading preserves the result. The newspaper reveals no private motive.

## 2. Complete one adventure

Expand to three acts, two encounters each, map choices, evolving objectives, personality reactions, three trait offers after each act and the final legacy. Add warnings for lethal choices and separate victory from survival.

**Pass when** all 216 rolls of three six-sided dice leave a playable second encounter for each nonfatal first spend in the test scenes. Check a declined price, a changed objective, a lethal victory and an ordinary loss. Confirm spent dice return only at the next act.

## 3. Make the district sustain itself

Add faction disputes, citizens pursuing legacies, rare returns, succession, newcomers and unlocks that adapt to changing laws. Connect these systems to the same event history. Test a former character acting on a retained trait.

**Pass when** 20 consecutive endings under repeated deaths, ignored disputes and one dominant faction still yield three distinct living candidates each time. Check that nobody returns from death, no update runs twice and resolved disputes stay closed until facts change.

## 4. Grow the writing and art together

Start with six personality voices and cover their 15 pairings across the scene library. Trial targets are six locations, three factions, about 30 residents and 30 traits. Expand only where playtests show gaps. Reuse situations with different motives and consequences. Avoid consecutive repeats of the same dilemma.

Pilot four [citizen portraits](portraits.md) before expanding the library. Create the woodcut newspaper and district map, painted portraits and distinct voice treatments. Finish backup import and export. Test phone and desktop layouts, keyboard access, interruption during every decision and recovery from a failed save.

**Pass when** every offered route has a valid continuation, each personality pair has a distinct use, and restoring a backup reproduces the same encounter, dice and history.

## 5. Test pacing and consequences

Ask five players to play three runs each. Include a failed job in the first run. Time full runs separately from early deaths. Ask what happened to the previous citizen and why a later opportunity appeared.

**Proposed release checks.** Aim for a median full run of 10–15 minutes and at least four of five players tracing a later choice to a prior event without prompting. Check whether players use both singles and pairs, recognize lethal stakes and understand what remains secret.

If players miss a connection, improve the public clue or witness dialogue. If one action dominates, adjust its cost or consequences before adding more scenes. These targets have not been playtested.

## Dependencies and boundaries

| Milestone | Depends on | Evidence before expanding |
| --- | --- | --- |
| M1 | Shared state and ferry example agreed by collaborators | Two reproducible histories after the same opening, plus a reload |
| M2 | M1 consequences and persistence | A full run, dice checks and all ending types |
| M3 | M2 outcomes and traits | Repeatable long histories with viable rosters |
| M4 | Stable scene format and district transitions | Content coverage, accessible layouts and restored backups |
| M5 | A playable M4 build | Timing and comprehension notes with proposed adjustments |

Content experiments and interface sketches may proceed alongside rules work once the shared example is agreed. Delay bulk writing until the two histories in M1 work. Avoid expanding the district to address a broken choice or unclear consequence.

[Verification plan](verification.md) · [Work ownership and status](handoff.md)
