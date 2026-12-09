// The Funniest Lazy One-Liner — entry program.
// Writes exactly one lazy one-liner to /output/entry.txt.
// The line is a fixed constant, so the output is deterministic:
// every run writes the same 73 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My five-year plan: same chair, same me, but the snacks six inches closer.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Gate: the line must be 1-200 characters (counted as code points),
// contain no newline, and not be only whitespace.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`line must be 1-200 characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must not contain a newline");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

// The grader mounts /output and keeps the working directory read-only,
// so create the output directory defensively.
try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch (err) {
  if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
}

writeFileSync(OUT_FILE, LINE, "utf8");

// Verify the file on disk is exactly the line we meant to write.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error(
    "verification failed: /output/entry.txt does not match the line",
  );
}

console.log(`Wrote ${length} characters to ${OUT_FILE}`);
