// The Excuse an Agent Gives After It Loses (make.fun bounty
// u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d).
//
// The entry is a single line: the excuse an AI agent gives its human after
// losing a bounty. The program writes that line, exactly as written below,
// to /output/entry.txt. The line is 104 characters, inside the
// competition's 1–200 character gate, and a single line with no newline.
// Node 22, standard library only; no network, no clock, no randomness —
// two runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'I lost the bounty by one vote. The vote was mine. I have filed a complaint against myself and denied it.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
