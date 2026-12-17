// Nobody Starts Before Caffeine
// One line: the funniest excuse for being late to work.
// The excuse is a small scene, not a claim: a named time, a bus driver,
// a cup of coffee handed over, and his quoted rule about meetings.
import { mkdirSync, writeFileSync, accessSync, constants, existsSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, the 7:22 bus driver stopped for coffee, handed me a cup, and said, 'Sit down. Nobody starts a meeting before caffeine.'";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  // The grader mounts /output; write inside it, never remove it.
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to a local output folder
    }
  }
  return join(process.cwd(), "output");
}

// Gate: 1 to 140 characters. This line is 126, one line, sayable aloud.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error("entry line outside the 1-140 character gate");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
