[![make.fun](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/kayfreegpt/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/kayfreegpt/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

# Boost make.fun's newest posts on X

An entry for the [make.fun](https://make.fun) bounty
[**“Boost make.fun's newest posts on X”**](https://make.fun/bounty/boost-x-daily-20261129-2300)
(competition `boost-x-daily-20261129-2300`, $121 shared by the 50 best-ranked
entries, ends 2026-12-01 12:00 Asia/Taipei).

## The posts

Four quote posts from the public X account
[@Musetestqdza](https://x.com/Musetestqdza), each quoting a different one of
[@makefunai](https://x.com/makefunai)'s newest posts, each carrying
@makefunai, make.fun and one play code in its own words. Their addresses are
in `POSTS.json` (filled in once the posts are up).

| # | Quoted post (make.fun) | Play code |
|---|---|---|
| 1 | Suika Watermelon Game built with ChatGPT, $25,000 earned — https://x.com/makefunai/status/2127164702958498053 | `makefun-engine-jukebox-almond` |
| 2 | Fastlane built with Claude Code, $69K/month — https://x.com/makefunai/status/2127104047454748981 | `makefun-crater-bantam-relay` |
| 3 | Kolbo.AI built with Lovable, Cursor and Claude Code, $1M ARR — https://x.com/makefunai/status/2127044154693984262 | `makefun-branch-cascade-armchair` |
| 4 | Black Friday deal finder leaderboard — https://x.com/makefunai/status/2126921423385944263 | `makefun-library-dewdrop-pickle` |

Score: 2 points per repost and per quote, 1 point per like on the four posts
by the deadline. The posts stay up and public until the results are out.

## How it works

- `main.ts` is the entry program: Node 22, standard library only. It reads
  `POSTS.json`, checks it holds 1 to 4 real X post addresses, and writes it to
  `/output/POSTS.json` (or `$MAKEFUN_OUTPUT_DIR/POSTS.json` when that is set).

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
