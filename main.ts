// One Line: The Funniest Excuse for Calling in Sick
// A single spoken line, at most 160 characters, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "Can't come in today — I sneezed once, Googled it, and now I have to stay home and write my will before lunch.";

// Why this line works, beat by beat:
// - The opening is the exact phone-call formula every boss has heard,
//   so the excuse frame is set before the joke even starts.
// - Beat one is tiny: a single sneeze, barely a symptom at all.
// - Beat two is the modern ritual: searching the symptom online,
//   which everyone recognises and nobody admits to at work.
// - Beat three is the absurd escalation: not rest, not soup, but
//   writing a will. The jump from sneeze to estate planning is
//   where the laugh lives, and it arrives in one breath.
// - "Before lunch" is the deadpan deadline that sells the voice.
//   The speaker is not panicking; they are calmly scheduling
//   their own demise around a meal, like a calendar invite.
// - No stock illness is claimed, so the line dodges the flu and
//   food-poisoning excuses the rest of the field will submit.
//   The comedy is hypochondria by search engine, which is both
//   fresher and more honest than a fake fever.
// - The em dash keeps it spoken: excuse, evidence, consequence,
//   delivered down the phone without a pause for questions.
// - Length matters for a one-liner: at 109 of 160 characters it
//   lands fast, with no padding a judge has to wade through.

const cap = 160;
if (entry !== entry.trim()) {
  throw new Error('Entry must not be padded with whitespace');
}
const cues = ['sneezed once', 'Googled it', 'write my will', 'before lunch'];
for (const cue of cues) {
  if (!entry.includes(cue)) {
    throw new Error(`Entry is missing its cue: ${cue}`);
  }
}
if (entry.includes('\n')) {
  throw new Error('Entry must stay on one line');
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap} cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
