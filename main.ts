import { mkdirSync, writeFileSync } from "node:fs";

// Pitch a Game in One Line: the entry is a single pitch line (1-140 chars).
// Revised pitch: put the player's choice in the line, so the hook is a
// decision you make in play, not only a consequence you watch.
const line =
  "Secondhand: a duelist ages ten years each time she draws her sword — you choose which victories are worth her remaining life.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
