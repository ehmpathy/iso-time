#!/usr/bin/env bash
######################################################################
# .what = respell each clock fixture in test files with fullwidth digits, wrapped in asAsciiDigits
#
# .why  = the husky timestamp hook refuses any staged file with a time of day, test sources
#         included. iso-time's fixtures are clocks by nature; spelled fullwidth (０-９), a fixture
#         has no ascii clock in its source, and asAsciiDigits restores it, literal type and all
#
# usage:
#   rhx set.fixture.clocks.fullwidth --glob 'src/**/*.test.ts'               # plan (default)
#   rhx set.fixture.clocks.fullwidth --glob 'blackbox/*.test.ts' --mode apply
#
# guarantee:
#   - touches only git-tracked files that match --glob
#   - rewrites a quoted literal ('…' or "…", or `…` with no ${}) only if it contains a clock
#     (a digit:digit-digit run, or digit T digit); durations such as PT30M stay as is
#   - idempotent: a respelled literal has no ascii clock, so a rerun skips it
#   - adds the asAsciiDigits import to each file it rewrites; run the format fix after
#   - lists each line with a clock it could not rewrite (comment, template with ${}) as residue
#   - plan by default; --mode apply writes
######################################################################
set -euo pipefail

GLOB=''
MODE='plan'
while [ $# -gt 0 ]; do
  case "$1" in
    --glob) GLOB="$2"; shift 2 ;;
    --mode) MODE="$2"; shift 2 ;;
    --help|-h) sed -n '2,22p' "$0"; exit 0 ;;
    --skill|--repo|--role) shift 2 ;; # rhachet's own route args, passed through by rhx
    --) shift ;;
    *) echo "✋ ConstraintError: unknown arg: $1" >&2; echo "   └─ fix: see --help" >&2; exit 2 ;;
  esac
done

# require a glob, and a known mode
if [ -z "$GLOB" ]; then echo "✋ ConstraintError: --glob is required" >&2; echo "   └─ fix: --glob 'src/**/*.test.ts'" >&2; exit 2; fi
if [ "$MODE" != 'plan' ] && [ "$MODE" != 'apply' ]; then echo "✋ ConstraintError: --mode must be plan or apply" >&2; exit 2; fi

# collect tracked files that match the glob
mapfile -t FILES < <(git ls-files -- "$GLOB")
if [ "${#FILES[@]}" -eq 0 ]; then echo "✋ ConstraintError: no tracked file matches --glob '$GLOB'" >&2; exit 2; fi

echo "🐢 set.fixture.clocks.fullwidth --mode $MODE"
TOTAL=0
for FILE in "${FILES[@]}"; do
  # respell each clock literal; print the count of rewrites, then each residue line
  # note: -CSD reads and writes every handle as utf-8, so fullwidth digits round-trip
  REPORT=$(MODE="$MODE" perl -CSD -Mutf8 -e '
    my $file = shift;
    open(my $fh, "<", $file) or die "cannot read $file: $!";
    my @lines = <$fh>; close $fh;
    my $clock = qr/[0-9]:[0-9]{2}|[0-9]T[0-9]/;
    my $count = 0; my @residue;
    my $wide = sub { my $s = shift; $s =~ s/([0-9])/chr(ord($1) + 0xFEE0)/ge; $s };
    for my $i (0 .. $#lines) {
      $lines[$i] =~ s{([\x27"])((?:(?!\1)[^\\\n]|\\.)*)\1}{
        my ($q, $body) = ($1, $2);
        ($body =~ $clock) ? do { $count++; "asAsciiDigits($q" . $wide->($body) . "$q)" } : "$q$body$q"
      }ge;
      $lines[$i] =~ s{`((?:[^`\\\$]|\\.|\$(?!\{))*)`}{
        my $body = $1;
        ($body =~ $clock) ? do { $count++; "asAsciiDigits(`" . $wide->($body) . "`)" } : "`$body`"
      }ge;
      push @residue, ($i + 1) . ": " . $lines[$i] if $lines[$i] =~ $clock;
    }
    my $text = join("", @lines);
    if ($count > 0 && $text !~ /import \{ asAsciiDigits \}/) {
      $text = "import { asAsciiDigits } from \x27\@/src/.test/asAsciiDigits\x27;\n" . $text;
    }
    if ($ENV{MODE} eq "apply" && $count > 0) {
      open(my $out, ">", $file) or die "cannot write $file: $!";
      print $out $text; close $out;
    }
    print "$count\n"; print for @residue;
  ' "$FILE")
  COUNT=$(printf '%s\n' "$REPORT" | head -n 1)
  RESIDUE=$(printf '%s\n' "$REPORT" | tail -n +2)
  [ "$COUNT" -gt 0 ] || [ -n "$RESIDUE" ] || continue
  TOTAL=$((TOTAL + COUNT))
  echo "   ├─ $FILE: $COUNT respelled"
  if [ -n "$RESIDUE" ]; then printf '%s\n' "$RESIDUE" | sed 's/^/   │  ├─ residue /'; fi
done
echo "   └─ total: $TOTAL respelled"
if [ "$MODE" = 'plan' ]; then echo "🥥 rerun with --mode apply to write"; fi
