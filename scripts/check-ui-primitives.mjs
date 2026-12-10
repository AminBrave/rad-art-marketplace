import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const forbidden = [
    { label: 'prohibited primitive A', pattern: new RegExp('@' + 'base' + '-ui\\/|' + 'base' + '-ui|' + 'base' + '_ui', 'i') },
    { label: 'prohibited primitive B', pattern: new RegExp('@' + 'ra' + 'dix' + '-ui\\/|' + 'ra' + 'dix', 'i') },
];
const files = [];
const scanRoots = ['resources/js', 'resources/css', 'scripts', 'AI', 'tests', '.agents', '.github', 'docs'];

async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) await walk(absolute);
        else if (/\.(?:js|jsx|mjs|cjs|css|md|json|ya?ml)$/.test(entry.name)
            && path.relative(root, absolute) !== 'scripts/check-ui-primitives.mjs') files.push(absolute);
    }
}

for (const directory of scanRoots) await walk(path.join(root, directory));
files.push(
    path.join(root, 'package.json'),
    path.join(root, 'package-lock.json'),
    path.join(root, 'components.json'),
    path.join(root, 'README.md'),
    path.join(root, 'AGENTS.md'),
);

const violations = [];
for (const file of files) {
    const content = await readFile(file, 'utf8');
    for (const rule of forbidden) {
        if (rule.pattern.test(content)) violations.push(path.relative(root, file) + ': forbidden ' + rule.label + ' reference');
    }
}

if (violations.length) {
    process.stderr.write('Forbidden UI primitive dependencies found:\n' + violations.join('\n') + '\n');
    process.exitCode = 1;
} else {
    process.stdout.write('UI primitive boundary passed: no prohibited primitive references in application source or npm manifests.\n');
}
