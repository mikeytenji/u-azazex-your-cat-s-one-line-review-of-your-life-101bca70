import { writeFileSync, mkdirSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE = "He works fourteen hours a day to afford the expensive food I refuse to eat.";

const botDir = process.env.MAKEFUN_BOT_DIR ? resolve(process.env.MAKEFUN_BOT_DIR) : process.cwd();
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const outDir = isAbsolute(rawOut) ? rawOut : join(botDir, rawOut);

const lineChars = Array.from(LINE).length;
if (lineChars < 1 || lineChars > 199) {
  throw new Error("entry line must be 1-199 characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
