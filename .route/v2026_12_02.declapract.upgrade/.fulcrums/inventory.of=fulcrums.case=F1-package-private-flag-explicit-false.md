# F1-package-private-flag-explicit-false

## the fork

practice `provision-github.bad-practice.implicit-package-privacy` demands an explicit `"private"` flag in package.json. its auto fix wrote `"private": true` (fail closed).

- keep `true`: npm refuses `npm publish`; `provision/github.repo/resources.ts` now casts any value but `false` to `visibility: 'private'`, so the next `declastruct apply` turns the repo private
- set `false`: matches the live truth

## taken

`"private": false`.

## why

- `npm view iso-time` → `iso-time@1.11.7`, a public npm package
- `gh repo view ehmpathy/iso-time` → `"visibility":"PUBLIC"`
- the practice requires an explicit flag, not a `true` value; `false` satisfies it

## rework

clean: one line in package.json. no caller, test, or contract leans on it.

## confidence

97%. low only in that the practice author may intend a different publish path; no evidence of one.

## where

`package.json` line 5.

## verdict

awaits review.
