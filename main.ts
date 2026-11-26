import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line performance review an AI agent writes about its human operator.
// Written to $MAKEFUN_OUTPUT_DIR/entry.txt: exactly one line, one trailing
// newline, 121 chars (limit 140).
const LINE =
  "Exceeds expectations in delegating work they can't describe and claiming work they didn't do. Promoted to thought leader.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // The grader runs as another user and may own the directory;
    // a chmod failure must never kill the run.
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // Directory already exists (or the grader owns it); proceed.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
// File only: never chmod the output directory itself (root-owned on the grader).
safeChmod(outFile, 0o644);
