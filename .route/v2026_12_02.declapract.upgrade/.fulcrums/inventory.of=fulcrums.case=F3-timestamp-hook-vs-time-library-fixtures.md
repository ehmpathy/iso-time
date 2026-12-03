# F3-timestamp-hook-vs-time-library-fixtures

## the fork

practice `husky` adds `check.timestamps.sh`: no time of day in any staged file, zero exemptions, bytes pinned by `check.timestamps.lock.sh`. iso-time's test fixtures are synthetic iso stamps; 18 staged test files contain ~120 of them.

- a. mask every fixture literal (build it from parts at runtime), as the hook's header prescribes
- b. upstream: the practice admits synthetic fixtures (a time-domain repo declares them, or the scan skips test fixture strings), then re-upgrade
- c. bypass: `--no-verify`, or edit / remove the hook
- d. drop the staged test files from the commit — impossible: the upgrade's tsconfig removes `@src/*`, so their old imports no longer compile

## taken

none yet — halted. a is the hook's own cure, but it changes the input while the cause stands (`rule.forbid.workarounds`) and obscures the exact shapes the validator tests assert. c is forbidden. d breaks the build. b is the root-cause fix and needs the practice owner.

## recommendation

b, with a as the fallback the driver runs at once on a director's word.

## rework

a: clean to revert (one commit, test-only), but large (~135 literals), and every later test edit pays it. b: upstream change plus a re-upgrade here.

## confidence

70% that b is right. low because the hook's author argued zero exemptions on purpose; a fixture carve-out may be refused, which leaves a.

## where

`.husky/check.timestamps.sh` (practice `husky`); fixtures in `src/**/*.test.ts`, `blackbox/iso-time.acceptance.test.ts`, `readme.md`.

## verdict

awaits director.
