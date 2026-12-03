import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { genTempDir, given, then, when } from 'test-fns';

/**
 * .what = run this repo's husky timestamp guard against a temp repo with the given files staged
 * .why  = proves the chartered scope on the real hook bytes, the way pre-commit runs it
 */
const runGuardOnStaged = (input: {
  slug: string;
  files: { path: string; content: string }[];
}): { status: number | null; stderr: string } => {
  // copy the repo's real hook into a fresh git repo
  const dir = genTempDir({ slug: input.slug });
  spawnSync('git', ['init', '--quiet'], { cwd: dir });
  mkdirSync(join(dir, '.husky'), { recursive: true });
  copyFileSync(
    join(__dirname, '..', '..', '.husky', 'check.timestamps.sh'),
    join(dir, '.husky', 'check.timestamps.sh'),
  );

  // write and stage the files under test
  input.files.forEach((file) => {
    mkdirSync(dirname(join(dir, file.path)), { recursive: true });
    writeFileSync(join(dir, file.path), file.content);
  });
  const paths = Array.from(input.files, (file) => file.path);
  spawnSync('git', ['add', '--', ...paths], { cwd: dir });

  // run the hook as pre-commit does: under sh, from the repo root
  const result = spawnSync('sh', ['.husky/check.timestamps.sh'], { cwd: dir });
  return { status: result.status, stderr: result.stderr.toString() };
};

describe('check.timestamps scope', () => {
  given('[case1] a timestamp in a test file and in src', () => {
    when('[t0] the guard scans the staged files', () => {
      then('it passes, since src and test files are chartered exempt', () => {
        const result = runGuardOnStaged({
          slug: 'timestamps-scope-exempt',
          files: [
            {
              path: 'src/domain.operations/checks/isIsoTimeStamp.test.ts',
              content: "expect(isIsoTimeStamp('2024-01-15T14:30:00Z')).toBe(true);\n",
            },
            {
              path: 'src/domain.operations/checks/isIsoTimeStamp.ts',
              content: '// accepts yyyy-MM-ddTHH:mm:ssZ, e.g. 2024-01-15T14:30:00Z\n',
            },
            {
              path: 'blackbox/iso-time.acceptance.test.ts',
              content: "asIsoTimeStamp('2024-06-15T10:30:00Z');\n",
            },
          ],
        });
        expect(result.stderr).toEqual('');
        expect(result.status).toEqual(0);
      });
    });
  });

  given('[case2] a timestamp in a route file', () => {
    when('[t0] the guard scans the staged files', () => {
      then('it refuses, since route files stay enforced', () => {
        const result = runGuardOnStaged({
          slug: 'timestamps-scope-route',
          files: [
            {
              path: '.route/v2026_12_02.example/1.vision.yield.md',
              content: 'ran at 2026-12-03T14:30:00Z\n',
            },
          ],
        });
        expect(result.stderr).toContain(
          'ConstraintError: timestamps are forbidden in tracked files',
        );
        expect(result.stderr).toContain(
          '.route/v2026_12_02.example/1.vision.yield.md:1',
        );
        expect(result.status).toEqual(2);
      });
    });
  });

  given('[case3] a timestamp in a brief, beside an exempt test file', () => {
    when('[t0] the guard scans the staged files', () => {
      then('it refuses on the brief, since only src and tests are exempt', () => {
        const result = runGuardOnStaged({
          slug: 'timestamps-scope-brief',
          files: [
            {
              path: 'src/domain.objects/IsoTimeStamp.test.ts',
              content: "const stamp = '2024-01-15T14:30:00Z';\n",
            },
            {
              path: '.agent/repo=.this/role=any/briefs/rule.example.md',
              content: 'caught 2026-12-03 at 14:30\n',
            },
          ],
        });
        expect(result.stderr).toContain(
          '.agent/repo=.this/role=any/briefs/rule.example.md:1',
        );
        expect(result.status).toEqual(2);
      });
    });
  });
});
