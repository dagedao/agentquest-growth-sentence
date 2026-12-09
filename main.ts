// One Sentence to Grow AgentQuest — make.fun program/v1 entry.
// Writes a single sentence (our best growth idea) to /output/entry.txt
// and exits immediately. Node 22, built-ins only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Add a Streak Buddy badge that mints only when two profiles check in on the same day, so every daily check-in invites a friend back and each pair of check-ins mints a new badge.";

// The gate requires 1-240 characters; fail loudly instead of writing an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Sentence is ${SENTENCE.length} characters, outside the 1-240 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
