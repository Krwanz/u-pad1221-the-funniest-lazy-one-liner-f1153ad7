// The Funniest Lazy One-Liner — entry for make.fun
// Writes a single lazy one-liner (1-200 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I get my cardio by running late — it's the one workout I never skip.";

// Self-check the gate: 1-200 characters, not only whitespace, single line.
if (
  line.length < 1 ||
  line.length > 200 ||
  line.trim().length === 0 ||
  line.includes("\n")
) {
  throw new Error("entry line fails the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
