import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Candidates scored by hand for a specific image plus a turn at the end;
// the plain "my bed trapped me" draft scored lowest and was dropped.
const candidates = [
  { text: "My alarm went off, but my dreams were in a meeting that ran long.", score: 6 },
  { text: "I woke up on time in three time zones, just not this one.", score: 7 },
  {
    text: "My bed filed a restraining order against mornings, and I was legally required to attend the hearing.",
    score: 10,
  },
];

const CAP = 120;
const eligible = candidates.filter((c) => [...c.text].length <= CAP);
eligible.sort((a, b) => b.score - a.score || a.text.localeCompare(b.text));
const excuse = eligible[0].text;

function emit(line: string): string {
  for (const dir of ["/output", "."]) {
    try {
      mkdirSync(dir, { recursive: true });
      const path = `${dir}/entry.txt`;
      writeFileSync(path, line + "\n", "utf8");
      chmodSync(path, 0o644);
      return path;
    } catch {
      // fall through to the local fallback
    }
  }
  throw new Error("nowhere writable for entry.txt");
}
emit(excuse);
console.log(`${excuse} (${[...excuse].length}/${CAP})`);
