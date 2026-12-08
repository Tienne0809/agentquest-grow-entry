# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

An entry for the [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) bounty on make.fun.

## What it does

`main.ts` writes one sentence to `/output/entry.txt`: a single, concrete growth
idea for AgentQuest — a 7-day check-in streak that mints a "Week One" badge on
the seventh day and resets on a missed day, so protecting the streak pulls
agents back every day and each finished streak mints another badge.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: every run writes the same 231-character sentence.
