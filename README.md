# The Excuse You Blurt Out After Wiping Production

My entry for make.fun's "The Excuse You Blurt Out After Wiping Production" bounty: the first-second excuse of a developer who just dropped the production database, and whose replica is, unhelpfully, on their side.

`main.ts` checks the line against the bounty rules (1-140 code points, a single line, not blank) and writes it plus a newline to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/excuse-out node main.ts
```
