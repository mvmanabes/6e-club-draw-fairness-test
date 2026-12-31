# 6E Club draw test: is the colour draw fair?

[6E Club](https://6eclub.org/) has a free colour practice game. We ran its draw 10 million times and counted the results. Every digit from 0 to 9 came up almost exactly one time in ten.

| Check | Result | A fair draw stays under (95%) |
|---|---|---|
| Digits, chi-square | 9.81 | 16.92 |
| Pairs in a row, serial test | 86.7 | 113.1 |

After six or more misses in a row, green came up next in 49.91% of 156,981 cases. A colour does not become due.

## Run it
```
node draw-test.mjs
```
The draw is random, so your counts will differ a little each time. The counts of our run on 31 December 2026 are in `results.json`. This script reads random bytes in blocks to run faster; the digit rule is the one the game uses.

## What it does not prove
It covers the practice game only, on one computer. It says nothing about games played for money on other platforms.

## About
We run [6E Club](https://6eclub.org/) at 6eclub.org. More than one website uses the name; this test covers ours only. Read the [full draw test](https://6eclub.org/blog/draw-fairness-test/).
