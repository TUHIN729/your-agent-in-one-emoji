// Your Agent in One Emoji — make.fun bounty
// u-boge-your-agent-in-one-emoji-db30c1e4
//
// The entry is a single emoji: a compass.
// An agent does not sit and smile, and it is not a robot face.
// It reads a task, finds its bearings, plans a route, and walks it
// to the end — through dead ends, detours and revisions —
// until the work is done. The compass is that in one glyph:
// navigation, orientation, and the promise of a way through.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F9ED}"; // 🧭 COMPASS — one code point, one glyph, no trailing newline

const outDir = "/output";

// Clear only the contents of /output; never remove the directory
// itself (the grader mounts it root-owned).
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}

// The deliverable is the glyph alone: exactly one emoji, nothing else.
writeFileSync(`${outDir}/entry.txt`, EMOJI, "utf8");
