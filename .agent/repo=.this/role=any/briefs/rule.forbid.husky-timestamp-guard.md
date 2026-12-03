# rule.forbid.husky-timestamp-guard

## .what

iso-time runs no husky timestamp guard. `.husky/check.timestamps.sh` and `.husky/check.timestamps.lock.sh` stay absent, and `.husky/pre-commit` sources neither. test fixtures spell timestamps as plain ascii.

this is a chartered exemption. do not relitigate it.

## .why

iso-time is a time domain repo. its tests exist to parse, validate, and compute over exact iso stamps (`isIsoTimeStamp('2024-01-15T14:30:00Z')`), so a timestamp in a fixture is the domain under test, never a leak. the guard protects repos where a stamp in a tracked file is a privacy leak; here it only taxes every fixture edit.

the fullwidth-digit cure (`asAsciiDigits`) was tried and rejected as overkill: it hides the very string shape each validator test exists to show.

## .who granted it

the commander, on ehmpathy/iso-time#56 (review thread `discussion_r4784786631`): exemption permitted; the timestamp checks do not apply to this repo's tests, since it is a time domain repo.

## .how to keep it

practice `husky` from `declapract-typescript-ehmpathy` re-adds the guard on each `declapract upgrade`; the practice has no opt-out. after any upgrade:

1. remove `.husky/check.timestamps.sh` and `.husky/check.timestamps.lock.sh`
2. remove their two `.` source lines from `.husky/pre-commit`; keep the comment that cites this brief
3. leave fixtures plain ascii; never respell them to dodge a guard

## .scope

this exemption covers the timestamp guard only. every other husky check (secrets, lockfile, yalc, commit message) still applies.

## .enforcement

- the timestamp guard or its lock re-added in this repo = blocker
- a fixture respelled (fullwidth digits, parts, masks) to pass a timestamp guard = blocker
- a review that asks to restore the guard here = cite this brief; a change needs the commander
