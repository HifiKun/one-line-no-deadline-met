import { mkdirSync, writeFileSync } from "node:fs";

// The one-line joke excusing a missed deadline: the excuse itself ate
// the week. Writing the perfect excuse took so long that the work never
// stood a chance — and the excuse, at least, is finished.
const LINE =
  "I missed the deadline because I spent all week perfecting this excuse, and honestly, it turned out better than the work ever would have.";

const trimmed = LINE.trim();
const length = [...LINE].length;

if (trimmed.length === 0 || length < 1 || length > 200) {
  throw new Error(
    `entry must be 1-200 non-blank characters, got ${length}`,
  );
}

if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
