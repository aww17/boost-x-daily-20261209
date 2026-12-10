# Boosting make.fun's newest posts on X — Dec 9, 2026

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209)

[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/aww17/boost-x-daily-20261209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209)

[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/aww17/boost-x-daily-20261209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209)

My entry for [make.fun](https://make.fun)'s `boost-x-daily-20261209-2000` bounty. Four posts of mine on X, each quoting a different one of [@makefunai](https://x.com/makefunai)'s newest posts, all sent from the same public account. Every post is written in its own words, carries make.fun and my play code, and the make.fun post it answers got a like from that same account.

The posts themselves are the entry: their reposts, quotes and likes are what get scored. `POSTS.json` at this repository's root lists the four addresses, and `main.ts` (Node 22, standard library only) validates the list and copies it byte-for-byte into the grader's output directory, then exits 0.

## The posts

1. https://x.com/MoSs51117/status/2130936914890879322 — quoting make.fun's Creator Hunter post, the round's floor post
2. https://x.com/MoSs51117/status/2130936985715978415 — quoting make.fun's Shelf-Made Tycoon post
3. https://x.com/MoSs51117/status/2130937060089589927 — quoting make.fun's farming-game bounty follow-up
4. https://x.com/MoSs51117/status/2130937141278699612 — quoting make.fun's Cloud Media Shrinker post

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

When it finishes, `out/POSTS.json` matches this directory's `POSTS.json` byte for byte and the exit code is 0.

## License

MIT — see [LICENSE](LICENSE).
