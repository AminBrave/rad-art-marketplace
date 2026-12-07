#!/usr/bin/env node
// Lists the files that still use each deprecated wrapper from shared/ui/deprecated.jsx.
// Usage: node scripts/find-deprecated-ui.mjs
import fs from 'node:fs';
import path from 'node:path';

const names = ['Box', 'Flex', 'Grid', 'Inset', 'Strong', 'Em', 'Code', 'Quote', 'Blockquote', 'AspectRatio', 'Kbd', 'AccessibleIcon', 'VisuallyHidden'];
const files = [];
(function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.jsx?$/.test(entry.name) && !full.endsWith(path.join('shared', 'ui', 'deprecated.jsx')) && !full.endsWith(path.join('shared', 'ui', 'index.js'))) files.push(full);
    }
})('resources/js');

let total = 0;
for (const name of names) {
    const used = files.filter((file) => new RegExp(`<${name}[\\s>/]`).test(fs.readFileSync(file, 'utf8')));
    total += used.length;
    console.log(`${name.padEnd(16)} ${used.length ? used.join(', ') : '— unused: safe to delete'}`);
}
console.log(total ? `\n${total} usage(s) left.` : '\nNo deprecated wrapper is used. Delete deprecated.jsx and its export line in shared/ui/index.js.');
