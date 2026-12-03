# F2-acceptance-keyrack-mode-deferred-to-usekeyrack

## the fork

acceptance halts at globalSetup: `useKeyrack({ env: access, mode: 'strict' })` demands every key the role keyracks list, `OPENROUTER_API_KEY` among them, which no iso-time test reads.

- a. drop `mode: 'strict'` in `jest.acceptance.prepare.ts`; `useKeyrack` decides: strict under declared aws auth, else lenient
- b. drop the role entries from `.agent/keyrack.yml` `extends` — `rhachet init` rewrites them on every `prepare`; not durable
- c. fill `OPENROUTER_API_KEY` in the host keyrack and in ci — a human lever; adds a secret no test needs to a public repo
- d. leave it red until the practice changes upstream

## taken

a, plus a reseed dream to fix the practice template upstream.

## why

- `useKeyrack` declares its own mode policy in its `.note`; the explicit `strict` overrides it
- `jest.integration.prepare.ts` already omits `mode` and passes on the same keyrack — a makes the two symmetric
- repo still fails loud on an absent aws key: `useKeyrack` forces strict when `declapract.use.yml` declares `awsAccountId`
- proof: same command red before the one-line change (`OPENROUTER_API_KEY status: absent`), green after (25 / 25)

## rework

clean: one argument in one file. a revert restores `mode: 'strict'`.

## confidence

80%. low because the file is practice-owned: the next `declapract apply` may restore `strict` until the upstream practice changes; and the practice author may want strict for a reason not on record.

## where

`jest.acceptance.prepare.ts`, the `useKeyrack` call.

## verdict

awaits review.
