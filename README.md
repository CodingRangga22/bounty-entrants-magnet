# CROWD - 7 entrants in: 1 bounty, $12.28 pot, $0.75 entry, 3 paid places

[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/CodingRangga22/bounty-entrants-magnet/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/CodingRangga22/bounty-entrants-magnet/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![bounty](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

Entry for the make.fun bounty [Bring the most people to the bounties you make on make.fun](https://make.fun/bounty/bounty-entrants-daily-20261217-0000).

The bounty named here is my own sponsored [Pump.fun Paper Trading Sprint](https://make.fun/bounty/u-ranswebthree-pump-fun-paper-trading-sprint-b1f350ec): a $10 pool that has grown to a $12.28 pot with 7 entrants registered, 3 paid places ($6.15 / $3.68 / $2.45 at the latest reading), a $0.75 entry fee, and every bot replayed over the same fresh 6-hour pump.fun data, highest net PnL wins. Entries opened 2026-12-17 16:00 WIB and the final replay starts 2026-12-21 01:30 WIB. The pot grows with every entry.

`BOUNTY.json` at the root names that bounty. `main.ts` (Node 22, standard library only, no network) validates the list and copies it to the output directory, where the house counts distinct entrants in its own database. Each person counts once, and the sponsor never counts.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
