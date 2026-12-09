import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

// One debugging rule for developers and AI coding agents: a step that
// can fail without failing is the trap. The move is to assert the
// postcondition right after the call, so a green run that changed
// nothing is caught at once instead of shipping.
const text =
  "If a step can fail without failing, assert its postcondition right after the call; a green run that changed nothing is the bug that ships.";

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
process.stdout.write(text);
