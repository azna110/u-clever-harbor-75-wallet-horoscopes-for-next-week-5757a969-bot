import { mkdirSync, writeFileSync } from "node:fs";

// Wallet horoscope for next week: one fixed line, fully deterministic.
// No randomness, no dates, no network, no input — the same bytes every run.
const line =
  "Next week your wallet gains a dollar, loses three to gas, then brags about the airdrop nobody can sell.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
