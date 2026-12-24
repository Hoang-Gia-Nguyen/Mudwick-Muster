# Proposed technical design

Start with a static browser app using TypeScript, Vite and native HTML controls. Keep the rules independent of the interface so tests can play through many histories without opening a browser. No server is needed for gameplay.

## Who owns each decision

- **Game rules.** Given the saved state, a player choice and a saved random seed, compute the next state and events. Use the same rules for previewing and applying a choice. Save rolls as soon as they appear. Declining a price advances the scene as a failure.
- **Run.** Track the citizen, chosen objective, act, location, scene, available dice, traits and pending decisions. Check victory against the active goal separately from survival. A lethal ending skips the survivor’s legacy choice.
- **District.** Track residents by stable IDs, relationships, roles, faction goals, place ownership, unresolved disputes and unlocks. Record what happened, who witnessed it, which earlier event caused it and what became public.
- **Writing.** Each authored scene specifies eligible participants, required facts, voice lines, actions, outcomes, changes to the district and possible follow-ups. Give every remaining single die a playable response. Supply a fallback scene if a participant dies or all preferred scenes are ineligible.
- **Interface.** Render the newspaper, candidate selection, map, encounter, trait choice and ending from state. Show the objective, unspent dice and immediate consequences before commitment. Support taps and keyboard input, readable contrast, visible focus and reduced motion.

## One district update per ending

Resolve the player’s choice first. Apply the survivor’s legacy or record the death. Let factions and residents act on the updated facts, including one dispute the player ignored. Resolve competing claims in a repeatable order and recheck eligibility after each change.

Fill vacant roles, update unlocks, then select three eligible citizens with different stakes. Before offering a citizen, verify that their goal has at least two reachable map leads. If the roster runs short, bring in a newcomer with an authored job tied to an existing place. Try at most one returning survivor per selection, only after a major change. Use public events for the newspaper and each citizen’s knowledge for private dialogue. Save the result once under the completed run’s ID.

For example, refusing a witness’s price leaves the crew without testimony. The guild takes the ferry. The paper reports the takeover. Only those present know who refused the deal. Next run, a smuggler can offer a rival crossing.

## Local persistence

Use IndexedDB for a versioned snapshot after each decision. Commit the district update, newspaper and next roster together. Reopening the ending must never advance time twice. Preserve the last valid snapshot if a write fails and display a warning.

Export a portable JSON backup. Check its version, structure and references before replacing any progress. Test a valid round trip, a damaged file and an unsupported version.

## Proposed shared contracts

These names describe data responsibilities. They are not an existing API. Agree on names in one shared definitions file before parallel implementation.

| Record | Minimum information | Owner |
| --- | --- | --- |
| Save | Format version, content revision, random generator state, district, current screen, pending run or latest ending, current issue and roster | Persistence |
| Citizen | Stable ID, [portrait ID](portraits.md), ever played, death run if applicable, living status, role, dice identities, traits, legacy, relationships, witnessed event IDs and prior appearances | District |
| Run | Unique ID, citizen, active and alternative goals, act, encounter, offered locations, selected scene and cast, rolled dice with spent flags, pending choice, acquired traits | Rules |
| Choice | Scene ID, selected action, die IDs and cost decision, tied to the current revision | Interface submits, rules validate |
| Result | Outcome tier, visible price, lethal risk, goal changes, survival, facts and eligible next steps | Rules |
| Event | Stable ID, originating run, type, participants, witnesses, place, prior cause IDs, public facts and restricted facts | District |
| Scene definition | Stable ID, requirements, participant roles, text variants, die options, consequences and fallback | Content |
| Issue and roster | Public headline references and three distinct eligible citizens with public hooks | District |

### Transition rules

1. Load a valid snapshot or create a new district. Render the stored issue, offers or pending decision. Viewing the screen consumes no randomness.
2. Preview an action using the same rules as commitment. A preview cannot consume dice, reveal a secret, change a goal or draw fresh random numbers.
3. Validate the choice against the current revision, scene, known options and unspent dice. Require confirmation for a lethal commitment. Reject stale or duplicate submissions.
4. Resolve the action, record facts and derive the next screen. Store any rolled values and generated offers before presenting them. Failed saves keep the prior committed state available for retry.
5. A terminal result enters the ending flow. A living character completes a legacy choice. Death bypasses it. Finalize the district update once. A reload during the legacy choice must not skip it.

### Backup and compatibility

Validate imported data as untrusted input. Check IDs, references, value ranges, required fields, supported versions and legal run phases. Reject an incompatible backup without erasing local progress. Keep a recoverable copy before replacement. Display authored and imported names as text.

Keep content IDs stable across releases. Migrate older supported snapshots explicitly. A missing active scene must not silently restart a run. Provide an explanation and preserve the original backup if migration is unavailable. Cloud sync is deferred.

See [district](district.md) for the update order, [rules](rules.md) for outcomes and [verification](verification.md) for failure cases.
