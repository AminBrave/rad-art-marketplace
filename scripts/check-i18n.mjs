import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { messages } from '../resources/js/shared/i18n/messages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(root, 'resources/js');
const errors = [];
const warnings = [];
const nonCanonicalKeys = new Set();
const usedKeys = new Set();

function resolveKey(resource, key) {
    return key.split('.').reduce((value, part) => (
        value && typeof value === 'object' ? value[part] : undefined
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

for (const file of await walk(sourceRoot)) {
    const source = await readFile(file, 'utf8');
    const semanticPattern = /\b(?:t|tp)\(\s*(['"])([a-z][\w-]*(?:\.[\w-]+)+)\1/g;
    for (const match of source.matchAll(semanticPattern)) {
        usedKeys.add(match[2]);
        if (match[2].split('.').some((segment) => segment.includes('-') || segment.includes('_'))) nonCanonicalKeys.add(match[2]);
    }
    const legacyPattern = /\b(?:t|tp)\(\s*(['"])([^'"]+)\1/g;
    for (const match of source.matchAll(legacyPattern)) {
        if (/^[a-z][\w-]*(?:\.[\w-]+)+$/.test(match[2])) continue;
        const line = source.slice(0, match.index).split('\n').length;
        warnings.push(path.relative(root, file) + ':' + line + ': legacy literal translation key — ' + match[2]);
    }
}

for (const key of [...usedKeys].sort()) {
    const fa = resolveKey(messages.fa, key);
    const en = resolveKey(messages.en, key);
    if (fa === undefined) errors.push('Missing fa translation: ' + key);
    if (en === undefined) errors.push('Missing en translation: ' + key);
    if (fa !== undefined && en !== undefined
        && JSON.stringify(placeholders(fa)) !== JSON.stringify(placeholders(en))) {
        errors.push('Placeholder mismatch: ' + key);
    }
}

if (errors.length || warnings.length) {
    if (errors.length) console.error(errors.join('\n'));
    if (warnings.length) console.error('Unnamespaced literal translation calls remain (' + warnings.length + '):\n' + warnings.join('\n'));
    process.exitCode = 1;
} else {
    console.log('i18n check passed: ' + usedKeys.size + ' namespaced translation keys checked in Persian and English.');
}
if (nonCanonicalKeys.size) {
    console.warn('Naming cleanup: ' + nonCanonicalKeys.size + ' keys use kebab-case or snake_case. These are valid and translated, but should be migrated to stable camelCase names in a separate refactor.');
}
