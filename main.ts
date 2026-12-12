// Instant Noodles Yelp entry for make.fun. Writes the one-line review to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = "★★☆☆☆ At 2:13 a.m. his ex texted 'you up?' He reheated me, took one bite, replied 'just got home,' then finished me over the sink. I was the alibi and the date.";
if ([...line].length > 199) throw new Error('line over 199 characters');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
