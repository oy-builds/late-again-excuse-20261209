import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final line: the cat is the repeat offender, so the "again" is baked
// in, and the joke lands twice — the unplugged alarm, then the router
// taken hostage so I couldn't even check how late I was. Deadpan,
// specific, and sayable out loud as you walk in the door.
const entry =
  "Sorry — the cat unplugged my alarm again, then sat on the router, so I woke up late and couldn't even Google how late I was.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-140 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
