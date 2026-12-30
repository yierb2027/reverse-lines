import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir: string = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Sort so "the first .in file" is deterministic across filesystems.
const inputName: string | undefined = readdirSync(inputDir)
  .sort()
  .find((name) => name.endsWith(".in"));
if (inputName === undefined) {
  throw new Error(`No .in file found in ${inputDir}`);
}

const text: string = readFileSync(join(inputDir, inputName), "utf8");

// Empty text has no lines; a trailing newline ends the last line instead
// of starting an extra empty one. Interior empty lines are kept.
function splitLines(value: string): string[] {
  if (value === "") return [];
  const lines: string[] = value.split("\n");
  if (value.endsWith("\n")) lines.pop();
  return lines;
}

// Every output line ends with a newline, even if the input's last
// line did not; empty input produces empty output.
const result: string = splitLines(text)
  .reverse()
  .map((line) => `${line}\n`)
  .join("");

mkdirSync(outputDir, { recursive: true });
// Replace only the trailing ".in" suffix, not an earlier ".in" in the name.
const outputName: string = `${inputName.slice(0, -".in".length)}.out`;
writeFileSync(join(outputDir, outputName), result, "utf8");
