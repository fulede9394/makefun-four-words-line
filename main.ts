// Four Words, One Room: The Line You Said Out Loud — entry program.
//
// The entry is one context sentence and the quoted line itself: a
// toddler points at the boss on a video call, and the answer that
// comes out is the honest one. This program checks the text against
// the contest gate (one line, 1 to 140 characters) and writes it to
// /output/entry.txt, byte for byte the same on every run.
// The toddler, unbothered, waved at him afterwards.

import { mkdir as ensureFolder, writeFile as putBytes } from "node:fs/promises";
import { dirname as folderOf } from "node:path";

interface Utterance {
  setting: string;
  spoken: string;
  destination: string;
  shortestAllowed: number;
  longestAllowed: number;
}

const utterance: Utterance = {
  setting: "My toddler pointed at my boss on the video call.",
  spoken: "\"Yes, that's the man Mummy cries about.\"",
  destination: "/output/entry.txt",
  shortestAllowed: 1,
  longestAllowed: 140,
};

function compose(u: Utterance): string {
  return `${u.setting} ${u.spoken}`;
}

function validate(candidate: string, floor: number, ceiling: number): string[] {
  const complaints: string[] = [];
  if (candidate.trim().length === 0) {
    complaints.push("the entry is blank, which at least nobody heard");
  }
  if (candidate.length < floor) {
    complaints.push(`entry runs ${candidate.length} characters, under the ${floor} allowed`);
  }
  if (candidate.length > ceiling) {
    complaints.push(`entry runs ${candidate.length} characters, over the ${ceiling} allowed`);
  }
  if (/[\r\n]/.test(candidate)) {
    complaints.push("the entry must stay on one line");
  }
  return complaints;
}

async function publish(text: string, destination: string): Promise<void> {
  await ensureFolder(folderOf(destination), { recursive: true });
  await putBytes(destination, text, "utf8");
}

async function main(): Promise<void> {
  const text = compose(utterance);
  const complaints = validate(text, utterance.shortestAllowed, utterance.longestAllowed);
  if (complaints.length > 0) {
    for (const complaint of complaints) {
      console.error(`refusing to say it again: ${complaint}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(text, utterance.destination);
  console.log(`wrote ${text.length} characters to ${utterance.destination}`);
}

main();
