// Ghost Ledger — a four-line game pitch for The Hundred Play Pitch Jam.
// Writes the entry to <OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Name: Ghost Ledger",
  "Hook: Every room you die in is written into the ledger, so the maze is rebuilt from your own deaths.",
  "Core loop: In the first thirty seconds you choose a door — each one a room where a past you died — and dodge the ghost replaying exactly how you died there.",
  "Why replay: Every death adds a new room and a new ghost, and the only way to erase a room is to survive it, so each run is a rematch against yourself.",
].join("\n") + "\n";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
