import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The most convincing lie a developer tells themselves right before
// shipping on a Friday — the one that gets the button pushed.
// One line, 140 characters or fewer.
const LIE =
  "The tests pass, the diff is small, and if it breaks, nobody will notice until Monday — that's basically a whole weekend of uptime.";

const CAP = 140;

function checkLie(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("lie is empty");
  }
  if (trimmed.includes("\n")) {
    throw new Error("lie must be a single line");
  }
  if (trimmed.length > CAP) {
    throw new Error(`lie is ${trimmed.length} characters, cap is ${CAP}`);
  }
}

function main(): void {
  checkLie(LIE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LIE.trim() + "\n", "utf8");
}

main();
