# inventory.of=fulcrums

| case | title | rework | status | confidence |
|---|---|---|---|---|
| F1-package-private-flag-explicit-false | `"private"` set to `false`, not the practice default `true` | clean | taken, awaits review | 97% |
| F2-acceptance-keyrack-mode-deferred-to-usekeyrack | acceptance prepare drops `mode: 'strict'`; `useKeyrack` picks the mode | clean | taken, awaits review | 80% |
| F3-timestamp-hook-vs-time-library-fixtures | timestamp hook refuses ~120 synthetic fixture stamps; mask vs upstream carve-out | clean (a) / upstream (b) | ruled b (#925) + interim narrow exclude; upstream brief found after, owed to director | 70% |
