import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: gravity is mandatory, winter lasts half the year, and the other tenants keep setting the shared kitchen on fire.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

function validate(line: string): void {
  if (line.trim() !== line) {
    throw new Error("Review must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `Review must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
  if (!line.endsWith(".")) {
    throw new Error("Review must end with a period.");
  }
}

validate(REVIEW);

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, `${REVIEW}\n`, "utf8");
}

main();
