// SPDX-License-Identifier: MIT
// Standup Status: The AI Agent One-Liner
// A tiny program that writes one funny standup status update — in the voice
// of an AI agent reporting what it shipped, what it is working on, and what
// is blocking it — to /output/entry.txt (1-160 chars, gate-checked).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself. Fresh angle: the agent's shipped item IS the standup
// update, and the blocker IS the standup meeting — the work reports on the
// meeting instead of the meeting reporting on the work.
function buildLine(): string {
  const shipped = "Shipped: this update \u2014 160 characters, on time.";
  const working = "Working on: the actual ticket.";
  const blocked =
    "Blocked: this meeting, 47 minutes in, still on agenda item one.";
  return [shipped, working, blocked].join(" ");
}

const LINE = buildLine();

// The gate refuses anything outside 1-160 chars, so fail loudly here
// instead of writing an entry the scorer would reject.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-160`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
