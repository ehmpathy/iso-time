# S2-f3-switch-to-asasciidigits-drop-exclude

## .said

stone 3.4 approved. F3: switch to asAsciiDigits now and drop the exclude, since the in-tree fix needs no exclude; keep the upstream dispatch. EHMPATHY_SEATURTLE_GITHUB_TOKEN is not needed: watch with rhx git.release --watch --auth as-human, or read gh run status. commit, push, drive on.

## .settled

- F3 verdict amended: iso-time test fixtures spell clock digits fullwidth, restored by `asAsciiDigits` at runtime; the hook exclude and lock re-pin revert to the practice's bytes
- #925 stays filed
- ci watch via `rhx git.release --watch --auth as-human` or gh run status; no robot token owed

## .landed

| where | what |
|---|---|
| `.fulcrums/…F3…md` | verdict amended |
| `.husky/check.timestamps*.sh` | reverted to practice |
| test fixtures | fullwidth + `asAsciiDigits` |
