# Proposal: funny fantasy and collectible characters

**Proposed, not agreed.** Requested 2026-12-21: a funny fantasy theme and collectible characters earned through quests, with no gacha and no rarity. Each character has a theme that changes how they handle roleplay and battle. The settled rules in [design](design.md) stay in force until this is accepted.

## Tone

A canal city where heroics are licensed, dragons file noise complaints and the undead still owe rent. The jokes come from people taking absurd problems seriously. Stakes stay real, so consequences still matter.

## Getting characters

- A character joins the collection when the player finishes that character's personal quest.
- Every player can earn every character. There are no rolls, duplicates, levels of rarity or purchases.
- The collection screen shows a hint for each missing character, such as who to help or where to look.
- District events decide when a quest is available. A missed quest comes back in a changed form.

## Themes

A theme is one rule that bends the existing dice, used in both talk and battle. Battle is an encounter with an opponent who fights back, on the same dice, so there is no second combat system. No theme is stronger than another. Each one has a catch.

| Character | Theme | In roleplay | In battle | Catch |
| --- | --- | --- | --- | --- |
| Marge, ferrywoman | Refunds | Can demand back a favor or fee already given | Returns one enemy attack to sender | Must complain out loud, which alerts witnesses |
| Inspector Gravy | Paperwork | Turns a lie into an official fact with a pair | A pair stops an enemy until it completes a form | Cannot break a rule he can see written |
| Pim, dock clerk | Panic | A 1 or 2 makes him blurt a useful secret | Low dice dodge everything by accident | High dice make him overconfident |
| Saffy, smuggler | Snacks | Feeding someone replaces one die with a 4 | Throws food to redirect a beast | Limited pantry, refilled by quests |

These four reskin the [ferry dispute](district.md) cast, so the first integration check still applies.

## Open conflict: permanent death

The settled rule says a dead citizen never returns. Collected characters can therefore be lost for good.

**Recommended:** keep the rule. Make lethal choices rare and clearly warned. A dead character stays in the collection with their story, and cannot be played. The alternative is to replace death with a comic setback, which changes a settled rule and needs an explicit decision.

## Reusable assets

**Asked 2026-12-21:** reuse the asset library as much as possible, such as environment and skill effects, and vary it with code.

- Generate a small set of neutral pieces once: effect shapes (burst, splash, smoke, sparkle, slash, paper flurry) and environment layers (sky, skyline, foreground props, fog).
- Make them grey or white on a plain background, then cut out or blend them in the browser.
- Code varies them by tint, scale, rotation, mirroring, layering, timing and particle count. Motion such as rain, shake and flashes is pure code.
- A skill effect is data: which shapes, which theme color and which motion. A new skill needs no new image.
- Unique generated art is kept for character portraits.

## Asset tool options

| | Papercraft skill (code-drawn) | Local image model |
| --- | --- | --- |
| What it is | Installed Codex skill that draws pop-up paper scenes in code, MIT licensed | FLUX.2 klein 4B through mflux, not yet installed |
| Cost | No per-image fee or model download. Uses agent tokens to write pieces | Free per image after about 6 GB of downloads |
| Speed | Pieces draw in the browser. Each new kind must be authored | About 47 s per image in a published test, unmeasured here |
| Reusable sprites | Strong: recolor, resize and seeded variants come from code | Weaker: cutouts need background removal and drift in style |
| Portraits | Faces would be simpler, untested | Likely more expressive, untested |

**Recommended:** papercraft for environments and effects. Decide portraits after comparing samples. Adopting it changes the look to pop-up paper. Its 3D path loads three.js from a CDN, so the offline build would need that bundled, or use its 2D path.

## Art

Portraits are currently settled as [expressionist paintings](portraits.md). A funny theme may read better as a bold storybook cartoon. Compare samples in both styles before changing that decision.
