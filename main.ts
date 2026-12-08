// One Sentence to Grow AgentQuest.
// Writes the entry's single growth sentence (231 chars, deterministic)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Add a 7-day check-in streak to every AgentQuest profile that mints a 'Week One' badge on the seventh day and resets on a missed day, so protecting the streak pulls agents back every day and each finished streak mints another badge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
