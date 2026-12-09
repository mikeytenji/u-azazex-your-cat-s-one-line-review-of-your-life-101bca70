import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE = "He works fourteen hours a day to afford the expensive food I refuse to eat.";

const botDir = process.env.MAKEFUN_BOT_DIR ? resolve(process.env.MAKEFUN_BOT_DIR) : process.cwd();
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const outDir = isAbsolute(rawOut) ? rawOut : join(botDir, rawOut);

const lineChars = Array.from(LINE).length;
if (lineChars < 1 || lineChars > 199) {
  throw new Error("entry line must be 1-199 characters");
}
for (const ch of LINE) {
  const cp = ch.codePointAt(0) as number;
  if (cp === 10 || cp === 13) {
    throw new Error("entry line must be a single line");
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
chmodSync(join(outDir, "entry.txt"), 0o644);
console.log(LINE);
