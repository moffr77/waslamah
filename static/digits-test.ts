// Guards one rule: Latin digits 0-9 everywhere in the interface. The Arabic-Indic
// zero is a dot, so «١٠٠» and «١٠» look the same at small sizes; every number in
// the UI must be Latin, with a comma for thousands, while the labels stay Arabic.
//
// Source text that is copied verbatim from a named source (Qur'an, hadith, adhkar)
// is not touched by this rule — it is quoted, not written by us.
//
//   npm run test:digits
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { arDigits } from '../src/prayer';
import { hijriLabel } from '../src/hijri';

let failures = 0;
function check(label: string, ok: boolean, detail = ''): void {
    console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${detail ? ` — ${detail}` : ''}`);
    if (!ok) failures += 1;
}

const INDIC = /[\u0660-\u0669\u06F0-\u06F9]/;

// files that hold quoted source text, not interface copy
const QUOTED = new Set(['src/adhkar.ts']);
const SKIP_DIRS = new Set(['src/data']);

function walk(dir: string, out: string[] = []): string[] {
    for (const name of readdirSync(dir)) {
        const full = join(dir, name);
        if (statSync(full).isDirectory()) {
            if (!SKIP_DIRS.has(full.replace(/\/$/, ''))) walk(full, out);
        } else if (/\.(ts|tsx)$/.test(name)) {
            out.push(full);
        }
    }
    return out;
}

const offenders: string[] = [];
for (const file of walk('src')) {
    if (QUOTED.has(file)) continue;
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, index) => {
        if (!INDIC.test(line)) return;
        // conversion tables and input parsers hold the digits on purpose
        if (/const AR(_DIGITS)? = \[/.test(line)) return;
        if (/replace\(\/\[.*\u0660/.test(line) || /0x0660|0x06f0/.test(line)) return;
        if (/AR_DIGITS\.indexOf|AR\.indexOf/.test(line)) return;
        if (/^\s*(\/\/|\/\*|\*)/.test(line)) return;
        if (/\/\^\[.*\]\+\$\//.test(line)) return;
        offenders.push(`${file}:${index + 1}: ${line.trim().slice(0, 90)}`);
    });
}
check('no Arabic-Indic digits in interface source', offenders.length === 0, offenders.slice(0, 6).join(' | '));

check('arDigits keeps Latin digits', arDigits(100) === '100', arDigits(100));
check('arDigits converts Arabic-Indic it is given', arDigits('١٠٠') === '100', arDigits('١٠٠'));
check('arDigits leaves separators alone', arDigits('1,234') === '1,234', arDigits('1,234'));
check('hijri label is Latin', hijriLabel({ y: 1448, m: 7, d: 9 }) === '9 رجب 1448هـ', hijriLabel({ y: 1448, m: 7, d: 9 }));

if (failures > 0) {
    console.log(`\n${failures} check(s) failed`);
    process.exit(1);
}
console.log('\nall digit checks passed');
