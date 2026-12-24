# Verification plan

These are planned checks. See [pilot status](handoff.md) for the subset exercised by automated tests. Record actual evidence separately using [the handoff template](handoff.md).

## Acceptance scenarios

| ID | Milestone | Exercise | Expected result |
| --- | --- | --- | --- |
| V01 | M1 | Start [the ferry dispute](district.md) twice with the same rolls. Pay once and decline once. | Different ferry ownership and next playable action. Both histories retain the cleared fines. |
| V02 | M1 | Read the next newspaper and inspect each candidate's hook. | Three distinct citizens. Neither public text nor accessible labels disclose the private bargain. |
| V03 | M1 | Reload before the witness decision and after settlement. Attempt to settle twice. | Same pending dice, one new issue, one district update. |
| V04 | M2 | Enumerate 216 ordered rolls. Try every legal first spend in the test scenes. | Every nonfatal path has an affordable second action or a meaningful failure choice. No die is spent twice. |
| V05 | M2 | Check every single face and every pair total against [the outcome table](rules.md). Preview, cancel, then commit. | Accurate tiers and prices. No mutation during preview. Commitment matches the preview. |
| V06 | M2 | Switch the chosen goal, then exercise all four survival and victory combinations. | Only the chosen goal determines victory. Warn before lethal commitment. Dead citizens get no legacy choice. |
| V07 | M2 | Take different actions and compare trait offers. Advance to the next act. | Choose one of three relevant traits, refresh dice and retain traits. The last choice for a survivor sets a legacy. |
| V08 | M3 | Run 20 endings per stress case with repeated deaths, neglected conflicts and a dominant faction. | Three eligible leads for play through three different citizens each turn. Each has at least two map choices. No dead citizen returns. |
| V09 | M3 | Follow an old character with a known trait and legacy. Trigger a major turning point. | Their behavior reflects both. A rare return keeps memories. A successor has no inherited private knowledge. |
| V10 | M3 | Unlock a profession, reverse the enabling law and follow a related conflict. | The profession remains available in an adapted form. Closed disputes need a new cause to recur. |
| V11 | M4 | Inspect scene eligibility after a participant dies. Check every location and all 15 personality pairs. | A valid continuation exists, pairs have distinct impact and no scene requires an unavailable speaker. |
| V12 | M4 | Export, import, refresh and resume at each decision. Simulate a failed write, malformed backup and unsupported version. | Valid imports reproduce rolls, decisions and history. Failures warn and preserve the last valid save. |
| V13 | M4 | Complete a run by keyboard and touch at desktop and phone widths, with reduced motion. | Visible focus, readable text, accessible map choices, usable dice and clear warnings independent of color. |
| V15 | M4 | Compare the [pilot portraits](portraits.md) across a roster change, return, reload and backup restore. Exhaust the library and simulate a missing file. | No two living citizens share a named face. Saved identities remain stable. A fallback keeps all three choices playable without an AI service. |
| V16 | M4 | Kill a played citizen and a minor NPC in separate runs. Restore a backup just before the NPC cooldown expires and advance one run. | The played face remains reserved. The minor face becomes eligible only at expiry. Old records still identify the original citizens. |
| V14 | M5 | Run the playtest below. | Measure comprehension and timing before revising content counts or balance. |

## Dice sanity check

For each triple of values from 1 through 6, consider each die as the single. Count the triple once if that die is at least 4 and the other two sum to at least 7. Expect 93 qualifying triples. At threshold 8, expect 66. This verifies the baseline arithmetic only. Actual scenes limit legal allocations.

## Playtest protocol

Recruit five players for three runs each. Include a first-run failure. Record start and end times, early deaths, single versus paired actions, accepted prices, ignored leads, confusing UI and repeated text. Ask players what changed for the next citizen before explaining the causal chain.

Aim for a median of 10–15 minutes for full runs. Report early deaths separately. At least four of five players should independently connect a later opportunity to an earlier decision. Check whether a player could predict lethal stakes and distinguish public news from personal knowledge.

If an observation misses the target, record the affected scene and facts. Change the smallest relevant cause and repeat the same check. Keep playtest findings separate from proposed design goals.
