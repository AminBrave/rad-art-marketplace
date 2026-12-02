#!/usr/bin/env node
// Usage: node scripts/tailwind-v4-codemod.mjs [--write]
// Dry-run by default. Rewrites v3-only utilities and reports design-system leaks.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('resources');
const write = process.argv.includes('--write');
const renames = [
    [/\brounded-(?:full|control|editorial|card|panel|pill)\b/g, 'rounded-none'],
    [/\bshadow-sm\b/g, 'shadow-xs'],
    [/\boutline-none\b/g, 'outline-hidden'],
    [/\bflex-shrink-0\b/g, 'shrink-0'],
    [/\bflex-grow(?!-)\b/g, 'grow'],
    [/\boverflow-ellipsis\b/g, 'text-ellipsis'],
    [/\bbg-gradient-to-/g, 'bg-linear-to-'],
];
const leaks = {
    'hero colour escape hatch': /\[color:var\(--rd-hero-[a-z-]+\)\]/g,
    'raw px font size': /\btext-\[\d+(?:\.\d+)?px\]/g,
    'arbitrary tracking': /\btracking-\[[^\]]+\]/g,
};

const files = [];
(function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(jsx?|php)$/.test(entry.name)) files.push(full);
    }
})(root);

let changed = 0;
const leakCounts = Object.fromEntries(Object.keys(leaks).map((k) => [k, 0]));
for (const file of files) {
    let source = fs.readFileSync(file, 'utf8');
    const original = source;
    for (const [pattern, replacement] of renames) source = source.replace(pattern, replacement);
    for (const [name, pattern] of Object.entries(leaks)) leakCounts[name] += (source.match(pattern) ?? []).length;
    if (source !== original) {
        changed += 1;
        console.log(`${write ? 'updated' : 'would update'} ${path.relative('.', file)}`);
        if (write) fs.writeFileSync(file, source);
    }
}
console.log(`\n${changed} file(s) ${write ? 'updated' : 'would change'}.`);
console.log('Remaining design-system leaks (migrate to atoms/tone regions):', leakCounts);
