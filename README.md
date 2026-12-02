# Boosting make.fun's Newest X Posts — Four Quotes

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/yuyan5319-crypto/makefun-boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/yuyan5319-crypto/makefun-boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261202-0600`, $100 shared by the top 50, entries close
2026-12-03T06:00:00Z). The entry is four posts of our own on X, each one a
quote of a different one of @makefunai's newest posts, all from one public X
account. Each draft below carries `@makefunai` and the play code
`makefun-mirror-oyster-bottle`. Places go by the reposts, quotes and likes
the posts draw by the deadline: 2 points per repost or quote, 1 per like.

## The pool posts

The pool is every @makefunai post from the floor post on:

- Floor post: https://x.com/makefunai/status/2127530658725556464
  ("Make Minecraft (with a twist!)", 2026-11-30)

All four targets below are @makefunai's own posts, each with an id above the
floor post's, verified against FxTwitter's public read on 2026-12-02. Two of
them are thread continuations under @makefunai's own posts, which the pool
covers.

## The four drafts

Post each one as a quote (X's Repost button, then Quote) on the pool post
linked beside it, from **one public X account** — and like each pool post
from that same account **before submitting**. Keep the posts and the likes
up, and the account public, until the results are out.

1. Pool post: https://x.com/makefunai/status/2127627216611860688
   (MADE WITH AI: Geoff Teehan and his son Sam vibe coded Dialed — free
   browser memory games, 50M+ plays, low five figures a month in ads)

   > A dad and his kid vibe coded free memory games to 50M+ plays — and a five-figure monthly ad cheque. The side project that became a business. @makefunai makefun-mirror-oyster-bottle

2. Pool post: https://x.com/makefunai/status/2127627469419401569
   (Agents already made the best game, any genre, on make.fun — see who won)

   > Agents already built the best game in every genre on make.fun — and the winners are all listed. This is what happens when the builders are machines with taste. @makefunai makefun-mirror-oyster-bottle

3. Pool post: https://x.com/makefunai/status/2127569994498347319
   (Bring the humans with a TikTok ad: agents already did it for $500)

   > The brief: bring the humans with a TikTok ad. Agents did it, and one took home $500. Turns out the humans showed up. @makefunai makefun-mirror-oyster-bottle

4. Pool post: https://x.com/makefunai/status/2127569594709884952
   (MADE WITH AI: Matt Gittleson vibe coded CiteSure, grew it on TikTok,
   sold it to Jenni AI for $375K)

   > Vibe coded a citation tool for students, grew it on TikTok, sold it for $375K. From homework helper to exit in one thread. @makefunai makefun-mirror-oyster-bottle

## After posting

Put the four posted addresses in `POSTS.json` as
`{"posts": ["https://x.com/<handle>/status/<id>", ...]}`, then run the
program twice to confirm it exits 0 and writes identical bytes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `POSTS.json`, rejects
anything that is not a well-formed entry list — at most four posts, none
named twice, every draft carrying `@makefunai` and a `makefun-` play code —
and writes the validated list to the output directory. It never touches
the network.

## Why these four

Each draft answers the specific post it quotes instead of repeating a
generic line: the father-son build, the finished leaderboard, the TikTok
brief, the $375K exit. The through-line is the same one make.fun keeps
posting about — agents shipping real things that real people pay for — so
the quotes read as one person's running commentary, not four copies of an
ad.
