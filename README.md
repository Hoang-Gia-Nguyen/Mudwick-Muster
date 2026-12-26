# Mudwick Muster

A funny-fantasy hero collector for the browser. Send out any three heroes, clear areas stage by stage, choose who joins next, and find out why the town newspaper prints disasters the day before they happen. English and Vietnamese.

Play at [mm.hgnlab.org](https://mm.hgnlab.org/). To run it locally with Node 24 or newer:

```bash
npm run proto
```

Then open http://localhost:5180. The game is in `proto/`. See the [v2 guide](proto/README.md) for play, content files, tests and release, and the [guild guide](docs/guilds.md) for its 50 recruitable heroes.

## Earlier pilot: The Daily Misfortune

The rest of this page covers the first pilot in `src/`, a dice roguelite in a persistent city.

Players finish a 10–15 minute browser adventure through one citizen’s eyes. The next citizen lives with the consequences. The first test is whether a player can explain how yesterday’s failed job created today’s opportunity.

**Playable pilot · The Daily Misfortune.** Open the standalone HTML in dist or run the browser app locally. Use Save to export a backup before switching browsers, moving a local file or changing ports. Browser storage is local to the origin.

## Run and verify

Use Node 24 or newer and npm. Keep the same local URL for a continuing campaign.

- `rtk npm ci` installs locked dependencies.
- `rtk npm run dev` serves the game on localhost.
- `rtk npm test` exercises the rules and save replay.
- `rtk npm run build` checks types, builds the site and creates `dist/The Daily Misfortune.html` with fonts and images embedded.
- `rtk npm run test:browser` uses Playwright and the running dev server on port 5173. Install Chromium with `rtk npx playwright install chromium` or set CHROMIUM to an existing executable. GAME_URL overrides the test URL.

See [pilot status](docs/handoff.md) for differences between the implementation and the design targets.

## Start here

1. Read [the game design](docs/design.md) for the player experience and settled decisions.
2. Read [the roadmap](docs/roadmap.md) for milestone order, scope and exit criteria.
3. Check [the handoff board](docs/handoff.md) and [agent instructions](AGENTS.md) before taking a workstream.

| Working on | Read next |
| --- | --- |
| Dice, objectives, traits and endings | [Rules and examples](docs/rules.md) |
| District simulation, news, citizens and unlocks | [District rules](docs/district.md) |
| Browser app, shared data, persistence and integration | [Technical design](docs/architecture.md) |
| Authored scenes, voices and visuals | [Content and art guide](docs/content.md) |
| Funny fantasy theme, collectible Notables and Callings | [Funny fantasy proposal](docs/funny-fantasy.md) |
| Citizen portrait production and reuse | [Portrait library](docs/portraits.md) |
| Acceptance tests and playtesting | [Verification plan](docs/verification.md) |

## Decision status

The [planning brief](https://chatgpt.com/space/page_5c5ae75237ec81918b57f79abcb89d7e) is the source for this local edition. These files include its full scope, technical proposal and roadmap, plus working examples and coordination notes. They can be read without access to the Page.

**Settled** means selected during planning. **Proposed** means a working recommendation for review or testing. **Example** means illustrative fiction, values or names. The title, district name, cast and story examples are provisional. The [four pilot portraits](art/pilot/README.md) are available for review.

Each topic has one owning document. Update that document when a decision changes and record the impact in [handoff](docs/handoff.md). This copy does not automatically synchronize with the Page.
