#!/usr/bin/env node
/**
 * Removes legacy files that nothing alive still imports.
 *   node scripts/remove-dead-code.mjs           dry run (default)
 *   node scripts/remove-dead-code.mjs --write   delete them
 * A candidate is dead when every file importing it is itself dead (so files that only
 * import each other, such as the old controls/feedback/navigation modules, go together).
 */
import fs from 'node:fs';
import path from 'node:path';

const write = process.argv.includes('--write');
const root = 'resources/js';
const p = (file) => path.normalize(file);

const candidates = [
    // legacy shared/ui modules, now rehomed into atoms/, molecules/ and organisms/
    'shared/ui/controls.jsx', 'shared/ui/feedback.jsx', 'shared/ui/forms.jsx', 'shared/ui/compositions.jsx',
    'shared/ui/navigation.jsx', 'shared/ui/Dialog.jsx', 'shared/ui/AlertDialog.jsx', 'shared/ui/Tooltip.jsx',
    'shared/ui/skeletons.jsx', 'shared/ui/primitives.jsx', 'shared/ui/layout.jsx',
    // old components/ui facade
    'components/ui/AlertDialog.jsx', 'components/ui/BrandLogo.jsx', 'components/ui/Dialog.jsx', 'components/ui/Tooltip.jsx',
    'components/ui/feedback.jsx', 'components/ui/index.js', 'components/ui/layout.jsx', 'components/ui/navigation.jsx',
    'components/ui/primitives.jsx',
    // split into app/layouts/{SidebarNavigation,HeaderControls,NotificationBell,BottomNavigation}
    'app/layouts/layoutNavigation.jsx',
    // not routed
    'features/artworks/pages/ArtworkGallery.jsx', 'app/ArtworkGallery.jsx',
].map((file) => p(path.join(root, file)));

// These only re-export the page being removed, so they do not keep it alive.
const reexportOnly = new Map([
    [p(path.join(root, 'features/artworks/pages/ArtworkGallery.jsx')), [p(path.join(root, 'features/artworks/index.js')), p(path.join(root, 'app/ArtworkGallery.jsx'))]],
]);

const files = [];
(function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(jsx?|mjs)$/.test(entry.name)) files.push(p(full));
    }
})(root);

const resolveImport = (from, spec) => {
    if (!spec.startsWith('.')) return null;
    const base = path.join(path.dirname(from), spec);
    for (const ext of ['', '.js', '.jsx', '/index.js', '/index.jsx']) {
        const candidate = p(base + ext);
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
    }
    return null;
};

const importRegex = /(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g;
const imports = new Map(files.map((file) => {
    const found = new Set();
    for (const match of fs.readFileSync(file, 'utf8').matchAll(importRegex)) {
        const target = resolveImport(file, match[1]);
        if (target) found.add(target);
    }
    return [file, found];
}));

const existing = candidates.filter((file) => fs.existsSync(file));
const dead = new Set(existing);
for (let changed = true; changed;) {
    changed = false;
    for (const candidate of [...dead]) {
        const ignored = reexportOnly.get(candidate) ?? [];
        const keepers = files.filter((file) => !dead.has(file) && !ignored.includes(file) && imports.get(file)?.has(candidate));
        if (keepers.length) {
            dead.delete(candidate);
            changed = true;
            console.log(`STILL USED  ${candidate}\n${keepers.map((file) => '    ' + file).join('\n')}`);
        }
    }
}

for (const file of dead) {
    console.log(`${write ? 'deleted    ' : 'unused     '} ${file}`);
    if (write) fs.rmSync(file);
}

if (write && dead.has(candidates.find((file) => file.endsWith('ArtworkGallery.jsx') && file.includes('features')))) {
    const indexFile = p(path.join(root, 'features/artworks/index.js'));
    const cleaned = fs.readFileSync(indexFile, 'utf8').split('\n').filter((line) => !line.includes('ArtworkGallery')).join('\n');
    fs.writeFileSync(indexFile, cleaned);
    console.log('updated     ' + indexFile + ' (removed the ArtworkGallery export)');
}
if (!existing.length) console.log('Nothing to remove.');
else if (!write) console.log('\nDry run. Re-run with --write to delete the "unused" files.');
