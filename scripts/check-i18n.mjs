import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { messages } from '../resources/js/shared/i18n/messages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(root, 'resources/js');
const errors = [];
const usedKeys = new Set();
const nonCanonicalKeys = new Set();
const dynamicCalls = new Set();
let literalReferences = 0;

const namespacedKey = /^[a-z][a-zA-Z0-9_-]*(?:\.[a-zA-Z][a-zA-Z0-9_-]*)+$/;
const canonicalKey = /^[a-z][A-Za-z0-9]*(?:\.[a-z][A-Za-z0-9]*)+$/;
const persianScript = /[\u0600-\u06FF]/;

function resolveKey(resource, key) {
    return key.split('.').reduce((value, segment) => (
        value && typeof value === 'object' ? value[segment] : undefined
    ), resource);
}

function placeholders(value) {
    if (typeof value === 'string') {
        return [...value.matchAll(/\{\{\s*([\w.-]+)\s*\}\}/g)].map((match) => match[1]).sort();
    }
    if (value && typeof value === 'object') {
        return Object.values(value).flatMap(placeholders).sort();
    }
    return [];
}

function shape(value) {
    if (typeof value === 'string') return 'string';
    if (value && typeof value === 'object') {
        return Object.keys(value).sort().join('|');
    }
    return typeof value;
}

function inspectEnglishResource(value, keyPath = '') {
    if (typeof value === 'string') {
        if (persianScript.test(value)) errors.push('Persian text in English resource ' + keyPath + ': ' + value);
        return;
    }
    if (value && typeof value === 'object') {
        for (const [key, child] of Object.entries(value)) {
            inspectEnglishResource(child, keyPath ? keyPath + '.' + key : key);
        }
    }
}

async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) files.push(...await walk(absolute));
        else if (/\.(jsx?|tsx?)$/.test(entry.name)) files.push(absolute);
    }
    return files;
}

const literalPattern = /\b(?:t|tp)\(\s*(['"])([^'"]+)\1/g;
const dynamicPattern = /\b(?:t|tp)\(\s*([A-Za-z_$][\w$]*)/g;

for (const file of await walk(sourceRoot)) {
    const source = await readFile(file, 'utf8');
    const relative = path.relative(root, file).replaceAll(path.sep, '/');

    for (const match of source.matchAll(literalPattern)) {
        literalReferences += 1;
        const key = match[2];
        const line = source.slice(0, match.index).split('\n').length;

        if (!namespacedKey.test(key)) {
            errors.push(relative + ':' + line + ': translation key must be namespaced — ' + key);
            continue;
        }

        usedKeys.add(key);
        if (!canonicalKey.test(key)) nonCanonicalKeys.add(key);
    }

    for (const match of source.matchAll(dynamicPattern)) {
        dynamicCalls.add(relative + ':' + (source.slice(0, match.index).split('\n').length) + ': ' + match[1]);
    }
}

const resourceSource = await readFile(path.join(sourceRoot, 'shared/i18n/messages.js'), 'utf8');
const assignmentValues = new Map();
let activeResourceBlock = null;
for (const [index, line] of resourceSource.split('\n').entries()) {
    const header = line.match(/Object\.assign\(messages\.(fa|en)\.([A-Za-z_$][\w$]*)\s*\?\?=/);
    if (header) activeResourceBlock = { locale: header[1], namespace: header[2] };
    if (!activeResourceBlock) continue;
    const property = line.match(/^ {4}(?:"([^"]+)"|([A-Za-z_$][\w$]*))\s*:\s*(['"])(.*?)\3/);
    if (property) {
        const key = activeResourceBlock.locale + '.' + activeResourceBlock.namespace + '.' + (property[1] ?? property[2]);
        const value = property[4];
        const previous = assignmentValues.get(key);
        if (previous && previous.value !== value) {
            errors.push('Conflicting translation resource assignments: ' + key + ' (lines ' + previous.line + ' and ' + (index + 1) + ')');
        } else if (!previous) {
            assignmentValues.set(key, { value, line: index + 1 });
        }
    }
    if (/^\s*\}\);/.test(line)) activeResourceBlock = null;
}

for (const key of [...usedKeys].sort()) {
    const fa = resolveKey(messages.fa, key);
    const en = resolveKey(messages.en, key);

    if (fa === undefined) errors.push('Missing fa translation: ' + key);
    if (en === undefined) errors.push('Missing en translation: ' + key);
    if (fa !== undefined && en !== undefined) {
        if (shape(fa) !== shape(en)) errors.push('Locale resource shape mismatch: ' + key);
        if (JSON.stringify(placeholders(fa)) !== JSON.stringify(placeholders(en))) {
            errors.push('Placeholder mismatch: ' + key);
        }
    }
}

inspectEnglishResource(messages.en);

if (process.argv.includes('--strict-naming') && nonCanonicalKeys.size) {
    errors.push('Non-canonical translation keys remain (' + nonCanonicalKeys.size + '). Use camelCase segments.');
}

if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
} else {
    console.log('i18n check passed: ' + literalReferences + ' literal references across ' + usedKeys.size + ' unique keys; Persian/English coverage, resource shape, placeholders, and English locale text are valid.');
}

if (nonCanonicalKeys.size) {
    console.warn('Key naming cleanup: ' + nonCanonicalKeys.size + ' unique keys still use kebab-case or snake_case. Run with --strict-naming to enforce camelCase after migration.');
}
if (dynamicCalls.size) {
    console.warn('Dynamic translation calls need manual review (' + dynamicCalls.size + '): key coverage cannot be statically guaranteed for these calls.');
    const showAllDynamic = process.argv.includes('--all-dynamic');
    const dynamicCallList = [...dynamicCalls].sort();
    const visibleCalls = showAllDynamic ? dynamicCallList : dynamicCallList.slice(0, 20);
    for (const call of visibleCalls) console.warn('  ' + call);
    if (!showAllDynamic && dynamicCalls.size > visibleCalls.length) {
        console.warn('  …and ' + (dynamicCalls.size - visibleCalls.length) + ' more (use --all-dynamic to show every call)');
    }
}
