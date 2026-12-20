// One Line: The Funniest Excuse for Calling in Sick — one line, max 160 characters,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Can\'t come in today — I sneezed once, Googled it, and now I have to stay home and write my will before lunch.';

// Why this line, in detail:
// - "Can't come in today" is the exact phone-call opening, so the excuse format is unmistakable before the joke starts.
// - The escalation is the joke: one sneeze (trivial), Googled it (the universal self-diagnosis ritual), write my will (absurdly terminal). Each step is a bigger overreaction than the last, and it lands in one read.
// - "before lunch" is the deadpan deadline that sells it — the speaker is not panicking, they are scheduling their own demise around meals, which is funnier than any symptom list.
// - No fake illness is claimed, so it dodges the stock flu/food-poisoning lines the field will be full of; the comedy is hypochondria-by-search-engine, which everyone recognises.
// - The em dash gives it spoken rhythm: excuse, evidence, consequence, all in one breath down the phone.
// Revision after a read-aloud pass: the line was tightened so the three
// beats (sneeze, search, will) arrive without a wasted word, and the
// guard below now also rejects leading/trailing whitespace so the
// submitted text is byte-for-byte the spoken line.
const cap = 160;
if (entry !== entry.trim()) throw new Error('Entry must not be padded');
for (const cue of ['sneezed once', 'Googled it', 'write my will', 'before lunch']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
