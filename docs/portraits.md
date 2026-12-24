# Citizen portrait library

**Settled.** Generate a library of expressionist citizen portraits with AI during development. The browser uses static artwork. Story text and dialogue remain handcrafted. The existing [art comparison](reference/art-directions.png) is a planning reference. Four [pilot portraits and prompts](../art/pilot/README.md) are ready for review. The wider library has not been produced.

## Proposed production plan

1. **Pilot four faces.** Use the ferry operator, guild inspector, dock clerk and smuggler from the [ferry dispute](district.md). Show the three starting candidates together, then swap one for the smuggler. Verify the faces are easy to distinguish at roster size.
2. **Establish a style reference.** Follow the middle panel of the comparison. Use expressive brushwork, directional light, deep teal shadows and warm highlights. Keep the eyes and silhouette clear at small sizes. Avoid embedded text, UI, revealing faction marks and permanent props that become misleading when jobs change.
3. **Generate and review in batches.** Use the same reference and framing while varying facial structure, age, hair, clothing and posture. Compare portraits side by side. Reject close lookalikes, anatomy errors, inconsistent framing and accidental spoilers. Review on phone and desktop before expanding toward 30 faces.
4. **Prepare static assets.** Preserve original masters, prompt history and reference provenance outside the browser bundle. Export optimized WebP files with consistent framing. Include a neutral illustrated fallback. Ship only approved files and public metadata.
5. **Integrate and test.** Follow the assignment rules below and run [V15](verification.md). The game must keep working when no unused portrait matches.

## Proposed ownership and data

| Owner | Responsibility |
| --- | --- |
| Art | Maintain a production inventory with stable ID, source, prompt or revision, reference, review state and export path. Never replace an existing ID with a different face. |
| District | Assign a compatible portrait once per citizen. Exclude faces held by living citizens, including those outside the current roster. Keep identity independent of artwork. |
| Persistence | Save the portrait ID with the citizen. Retain historical references across export, import and content updates. A missing file uses a fallback without rewriting the saved ID. |
| Interface | Resolve the ID through the static catalog. Show a visible name alongside every portrait. Keep accessible text free of secrets. |

The public catalog only needs stable IDs, asset paths, framing data and appearance tags needed for assignment. Private production notes stay out of the game. Use a separate random sequence for cosmetic choices so adding art cannot alter dice outcomes or story events.

## Exhaustion and identity

Thirty portraits for thirty residents leave no spare faces. Serve a neutral illustrated fallback with the citizen’s name when the pool runs out. Never block the next roster, resurrect a resident or silently replace an older portrait to resolve a shortage.

## Portrait reuse

**Settled.** Reserve each played citizen’s portrait for the lifetime of that district, even after death. A minor NPC’s portrait can return only after death and a cooldown measured in completed runs. Preserve historical records and use a neutral fallback when no face is available. Tune the cooldown during playtesting.

**Proposed implementation.** Mark a citizen as played when their run starts. A roster appearance alone does not count. When a minor NPC dies at the end of run D, reserve the face for the next N complete runs. After run D + N settles, the face may be assigned to a newcomer. Reloading or waiting in real time does not advance this clock.

Keep the citizen ID and portrait ID separate. A new holder never inherits memories or traits from a past holder. Check all reservations before assigning a face. Preserve them in backups even if older event history is condensed. If a minor NPC becomes playable, permanent protection takes priority from their first run onward.
