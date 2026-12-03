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

director ruled b: upstream issue ehmpathy/declapract-typescript-ehmpathy#925. interim: a hook exclude scoped to `src/*.test.ts` and `blackbox/*.test.ts`, lock re-pinned, both cite #925 and drop when it ships.

## verdict, final

the commander, on ehmpathy/iso-time#56: `asAsciiDigits` is overkill (`discussion_r4784786631`); the guard is scoped, not removed: skip `src` and tests, enforce route files and all else (`discussion_r4785548924`). landed: hook and lock restored from the practice copy, plus one `case` skip `src/*|*.test.ts`, lock re-pinned to the scoped hook; fixtures plain ascii (byte-identical to `ad86f54`); exemption and its scope chartered in `.agent/repo=.this/role=any/briefs/rule.require.husky-timestamp-guard-scope.md`.

## verdict, superseded by the scope

full removal of the guard (`f5508f2`), the first read of `discussion_r4784786631`.

## verdict, superseded

director, after the upstream brief surfaced: switch to `asAsciiDigits` now, drop the exclude, keep #925. landed:

- `src/.test/asAsciiDigits.ts` mirrors upstream's helper, plus a template-literal return type, so a respelled fixture keeps its literal type (proven by a bite test: a wrong literal assignment in a checked file went red, `TS2322`)
- 126 clock literals respelled fullwidth (108 in 19 `src` test files, 18 in the blackbox), via repo skill `rhx set.fixture.clocks.fullwidth`
- `.husky/check.timestamps.sh` and its lock back to the practice's bytes (`f79d3e4…`)

## found after the first verdict

upstream already rules on this, in `.agent/repo=.this/role=any/briefs/rule.forbid.timestamp-hook-exemptions.md` at `42248c5`:

- any exemption to the hook = blocker; an edit to the lock to let a changed hook through = blocker
- its sanctioned fixture cure, absent from the hook's header and so unseen at the fork: spell a fixture's digits fullwidth, restore them at runtime (`src/practices/husky/.test/asAsciiDigits.ts`)

so option a had a third form (fullwidth digits, not parts), and #925 will likely close in its favor. if it does, the interim exclude never drops on its own: the exit is iso-time's adoption of `asAsciiDigits` over ~135 literals. a director may prefer that now over the exclude. rework: clean (test-only), large.

also open upstream: #758, the hook scans only the stamps a commit adds. it would have let this commit through (import-only test edits add no stamp). if #758 ships before #925 is ruled, the exclude can drop at the next re-upgrade with no fixture rewrite; the literals bite again only on an edit that adds one.
