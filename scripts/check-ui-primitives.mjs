import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const forbidden = [
    {
        label: 'Base UI',
        pattern: /@base-ui\/|(?:^|["'\/])base-ui(?:\/|["']|$)|data-base-ui|--base-ui[\w-]*/i,
    },
    {
        label: 'Radix UI',
        pattern: /@radix-ui\/|(?:^|["'\/])radix-ui(?:\/|["']|$)|data-radix(?:-|=)|--radix-[\w-]+|radix-[a-z][\w-]*/i,
    },
];
const textExtensions = new Set([
    '.cjs', '.css', '.html', '.js', '.jsx', '.json', '.lock', '.md', '.mdx',
    '.mjs', '.php', '.scss', '.ts', '.tsx', '.txt', '.vue', '.xml', '.yaml', '.yml',
]);
const scanRoots = [
    'resources', 'app', 'bootstrap', 'config', 'database', 'routes', 'public',
    'scripts', 'AI', 'tests', '.agents', '.github', 'docs',
];
const rootFiles = [
    'package.json',
    'package-lock.json',
    'pnpm-lock.yaml',
    'yarn.lock',
    'composer.json',
    'composer.lock',
    'components.json',
    'vite.config.js',
    'tailwind.config.js',
    'postcss.config.js',
    'README.md',
    'AGENTS.md',
];
const files = [];

async function walk(directory) {
    let entries;
    try {
        entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
        if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') return;
        throw error;
    }

    for (const entry of entries) {
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) await walk(absolute);
        else if (entry.isFile() && textExtensions.has(path.extname(entry.name).toLowerCase())
            && path.relative(root, absolute).split(path.sep).join('/') !== 'scripts/check-ui-primitives.mjs') {
            files.push(absolute);
        }
    }
}

for (const directory of scanRoots) await walk(path.join(root, directory));
for (const file of rootFiles) files.push(path.join(root, file));

const uniqueFiles = [...new Set(files)];
const violations = [];
for (const file of uniqueFiles) {
    let content;
    try {
        content = await readFile(file, 'utf8');
    } catch (error) {
        if (error?.code === 'ENOENT') continue;
        throw error;
    }
    for (const rule of forbidden) {
        if (rule.pattern.test(content)) {
            violations.push(path.relative(root, file) + ': forbidden ' + rule.label + ' reference');
        }
    }
}

if (violations.length) {
    process.stderr.write('Forbidden UI primitive dependencies or references found:\n' + violations.join('\n') + '\n');
    process.exitCode = 1;
} else {
    process.stdout.write('UI primitive boundary passed: no Base UI or Radix package imports, DOM attributes, or legacy CSS token references in scanned application source, documentation, or package manifests.\n');
}
