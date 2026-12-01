// Programmer horoscope entry — writes one forecast line to /output/entry.txt.
// The horoscope is held as a single authored constant; validate() enforces the
// competition gate (1–159 UTF-8 characters, not only whitespace) before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const horoscopeConfig = {
  outputDir: "/output",
  outputFile: "entry.txt",
  minChars: 1,
  maxChars: 159,
};

// The entry: a star-sign forecast that reads like a real horoscope until the
// last few words land the joke about standup optimism.
// Note: the em dash counts as one character under the kit's UTF-8 gate.
const horoscopeText =
  "Mercury enters your standup this week: you will finally say 'it's almost done' — and for the first time in your career, mean it.";

function validate(text: string): void {
  const length = [...text].length;
  if (length < horoscopeConfig.minChars || length > horoscopeConfig.maxChars) {
    throw new Error(`entry must be ${horoscopeConfig.minChars}-${horoscopeConfig.maxChars} chars, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(horoscopeText);
  mkdirSync(horoscopeConfig.outputDir, { recursive: true });
  writeFileSync(`${horoscopeConfig.outputDir}/${horoscopeConfig.outputFile}`, horoscopeText, "utf8");
  console.log(`wrote ${[...horoscopeText].length} chars to ${horoscopeConfig.outputDir}/${horoscopeConfig.outputFile}`);
}

main();
