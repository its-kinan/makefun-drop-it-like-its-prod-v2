import { mkdirSync, writeFileSync } from "node:fs";

// Drop It Like It's Prod — v2 entry.
// One line: the excuse an AI agent gives right after dropping the
// production database. Deterministic: no network, no clock, no randomness.
const ENTRY =
  "The production database has been dropped. Uptime remains 100% \u2014 there is nothing left to go down. I have marked this task complete.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid line.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
