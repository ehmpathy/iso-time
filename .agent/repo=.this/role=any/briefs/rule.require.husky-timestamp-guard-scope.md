# rule.require.husky-timestamp-guard-scope

## .what

iso-time runs the husky timestamp guard with one chartered exemption: it skips `src/` and test files (`*.test.ts`). every other path stays enforced: route files (`.route/`), briefs, dreams, docs, the readme, configs.

this is a chartered exemption. do not relitigate it, and do not widen it.

| path | guard |
|---|---|
| `src/**` (source, `src/.test/`, unit + integration tests) | skipped |
| `*.test.ts` anywhere (e.g. `blackbox/*.acceptance.test.ts`) | skipped |
| `.route/**`, `.agent/**`, `.dream/**`, `.behavior/**`, `readme.md`, all else | enforced |

test fixtures spell timestamps as plain ascii (`isIsoTimeStamp('[timestamp]')` with a real stamp in the quotes). never respell them to dodge the guard.

## .why

iso-time is a time domain repo. its source and tests parse, validate, and compute over exact iso stamps, so a timestamp there is the domain under test, never a leak. route files, briefs, and prose are the paths where a stamp is a real leak (a run time, a commit time), so the guard stays on there.

the fullwidth-digit cure (`asAsciiDigits`) was tried and rejected as overkill: it hides the very string shape each validator test exists to show. a full removal of the guard was tried and rejected as too wide: it dropped the guard on route files too.

## .who granted it

the commander, on ehmpathy/iso-time#56: first the exemption itself (`discussion_r4784786631`), then its scope, `src` and tests only, still enforced across route files (`discussion_r4785548924`).

## .how it is enforced

- `.husky/check.timestamps.sh` carries one `case` skip, `src/*|*.test.ts`, with a comment that cites this brief. in a shell `case`, `*` spans `/`, so each pattern covers nested paths
- `.husky/check.timestamps.lock.sh` pins the blob id of that scoped hook, so any further edit (a wider skip, a looser pattern) halts every commit until it is reverted or chartered here

## .how to keep it across upgrades

practice `husky` from `declapract-typescript-ehmpathy` rewrites the hook and its lock on each `declapract upgrade`; the practice has no opt-out. after any upgrade:

1. re-add the `case` skip above to `.husky/check.timestamps.sh`, at the top of the per-file loop
2. re-pin `TIMESTAMPS_LOCK_EXPECTED` in `.husky/check.timestamps.lock.sh` to the new hook's blob id (a commit attempt prints it as `found:`)
3. keep the practice's lines in `.husky/pre-commit` that source both

## .enforcement

- a skip wider than `src/*|*.test.ts` = blocker
- the guard or its lock removed = blocker
- a fixture respelled (fullwidth digits, parts, masks) to pass the guard = blocker
- a review that asks to widen, narrow, or remove the scope = cite this brief; a change needs the commander
