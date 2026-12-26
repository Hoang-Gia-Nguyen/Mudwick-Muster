# Working in this project

## Read before editing

1. Read [README](README.md) for status and [game design](docs/design.md) for the agreed experience.
2. Check [the handoff board](docs/handoff.md) for the current milestone, ownership and outstanding decisions.
3. Read [the roadmap](docs/roadmap.md), [technical contracts](docs/architecture.md) and the [checks](docs/verification.md) for your assigned work. Follow the links to your domain guide.
4. Inspect the actual workspace before assuming a file, command, package or milestone exists. The documentation is a plan. Start implementation only on an explicit implementation request.

## Shell and collaboration

- Follow the user's RTK instructions. Prefix every shell command and each segment of a pipeline or chain with `rtk`. Use `rtk proxy <command>` for unfiltered output. The original host also has `/Users/hoanggianguyen/.codex/RTK.md`.
- Coordinate ownership before editing shared files. Name the milestone, workstream, files and checks in the task handoff. Prefer one writer for shared contracts, setup files and the status board at a time.
- Keep existing user edits. Check changes before handing off. Do not overwrite another contributor's work to resolve a conflict.
- Keep the designated owner of each decision clear. If a proposal conflicts with a settled player rule, preserve the settled rule and flag the conflict.
- When a contract changes, update its guide, consumers, examples and relevant checks together. Tell dependent contributors which assumption changed.

## Rules every workstream must preserve

- The simulation owns facts. Authored scenes and UI read only what their characters or public audience may know.
- A preview cannot spend dice or advance time. A completed run updates the district exactly once. Death is permanent. Survival and victory are independent.
- In Mudwick Muster v2 (`proto/`) the player replaced two of these on 27 December 2026: there is no leader, and a fallen hero is back after the stage. See `proto/README.md`.
- Keep saves local and portable. Avoid dependencies on a live AI service or remote account.
- Use [the shared ferry dispute](docs/district.md) for the first integration check. Report actual evidence and anything unverified using the [handoff template](docs/handoff.md).

## Mudwick Muster deployment

After testing each requested game update, deploy the verified v2 build to the existing Cloudflare Worker `mudwick-muster` at https://mm.hgnlab.org/ by default. The user tests from other devices. Follow [the release guide](proto/README.md), check the live page loads the new build, and run the browser checks against the public URL. A localhost preview alone does not deliver a game update.
