import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scanRoots = ['resources/js', 'resources/views', 'app', 'lang'];
const extensions = /\.(?:jsx?|tsx?|php|vue|svelte)$/i;
// Resource definitions and the explicitly development-only design-system specimen are not UI call sites.
const excluded = new Set([
    'resources/js/shared/i18n/messages.js',
    'resources/js/app/ComponentShowcase.jsx',
    'resources/js/app/DesignFoundation.jsx',
]);
const findings = [];
const counts = { filesScanned: 0, unnamespacedTranslationCalls: 0, nonCanonicalTranslationKeys: 0, rawPersianUiStrings: 0, rawEnglishUiStrings: 0, backendMessages: 0 };

async function walk(directory) {
    let entries;
    try { entries = await readdir(directory, { withFileTypes: true }); }
    catch (error) { if (error.code === 'ENOENT') return []; throw error; }
    const files = [];
    for (const entry of entries) {
        if (['node_modules', 'vendor', 'build', 'dist'].includes(entry.name)) continue;
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) files.push(...await walk(absolute));
        else if (extensions.test(entry.name)) files.push(absolute);
    }
    return files;
}

function add(category, file, line, source, detail) {
    findings.push({ category, file: path.relative(root, file).replaceAll(path.sep, '/'), line, detail, source: source.trim().slice(0, 260) });
}

function isComment(line) {
    const value = line.trim();
    return value.startsWith('//') || value.startsWith('*') || value.startsWith('/*') || value.startsWith('<!--') || value.startsWith('#');
}

const semanticKey = /^[a-z][\w-]*(?:\.[\w-]+)+$/;
const canonicalKey = /^[a-z][A-Za-z0-9]*(?:\.[a-z][A-Za-z0-9]*)+$/;
const translationCall = /\b(?:t|tp)\(\s*(['"])([^'"]+)\1/g;
const jsxText = />\s*([^<>{}\n]*[\p{L}][^<>{}\n]*)\s*</gu;
const userFacingAttribute = /\b(?:aria-label|aria-description|placeholder|title|alt|label|description|helperText|emptyText|retryLabel|buttonLabel|confirmLabel|cancelLabel)\s*=\s*(['"])(.*?)\1/gu;
const userFacingObject = /\b(?:label|title|description|placeholder|message|error|success|empty|hint|helperText|retryLabel|buttonLabel|confirmLabel|cancelLabel)\s*:\s*(['"])(.*?)\1/gu;
const backendMessage = /(?:'message'|"message"|'detail'|"detail"|'body\.required'|"body\.string"|'email'|"email")\s*=>\s*(['"])(.*?)\1|(?:abort(?:_if|_unless)?|withMessages)\s*\([^;\n]*?(['"])([\u0600-\u06FF][^'"]*)\3/gu;
const persian = /[\u0600-\u06FF]/;
const jsxExpressionFragment = /^(?:[:=]\s|.*(?:&&|\|\||=>)\s*[A-Za-z_$])/;
const latinWords = /[A-Za-z]{2,}/;
const utilityClassToken = /^(?:[a-z0-9-]+:)*(?:[a-z][\w]*-[\w-]+|flex|grid|block|inline|hidden|relative|absolute|fixed|sticky|sr-only|truncate|contents|static|isolate|container|transform|transition|animate|cursor|select|pointer-events|overflow-hidden|overflow-auto|overflow-x-auto)$/;

for (const relativeRoot of scanRoots) {
    for (const file of await walk(path.join(root, relativeRoot))) {
        const relative = path.relative(root, file).replaceAll(path.sep, '/');
        if (excluded.has(relative)) continue;
        counts.filesScanned += 1;
        const lines = (await readFile(file, 'utf8')).split('\n');
        for (let index = 0; index < lines.length; index += 1) {
            const line = lines[index];
            if (isComment(line)) continue;
            const lineNumber = index + 1;

            for (const match of line.matchAll(translationCall)) {
                if (!semanticKey.test(match[2])) {
                    counts.unnamespacedTranslationCalls += 1;
                    add('unnamespaced-translation-call', file, lineNumber, line, match[2]);
                } else if (!canonicalKey.test(match[2])) {
                    counts.nonCanonicalTranslationKeys += 1;
                    add('non-canonical-translation-key', file, lineNumber, line, match[2]);
                }
            }

            const isJsxSource = /\.(?:jsx|tsx|vue|svelte)$/i.test(relative);
            const isScriptSource = /\.(?:js|jsx|ts|tsx|vue|svelte)$/i.test(relative);
            if (isJsxSource) {
                for (const match of line.matchAll(jsxText)) {
                    const value = match[1].trim();
                    if (value.length < 2 || !/[A-Za-z\u0600-\u06FF]/.test(value) || jsxExpressionFragment.test(value)) continue;
                    if (persian.test(value)) {
                        counts.rawPersianUiStrings += 1;
                        add('raw-persian-jsx-text', file, lineNumber, line, value);
                    } else if (latinWords.test(value) && /\s/.test(value)) {
                        counts.rawEnglishUiStrings += 1;
                        add('raw-english-jsx-text', file, lineNumber, line, value);
                    }
                }
            }

            for (const match of line.matchAll(userFacingAttribute)) {
                const value = match[2].trim();
                if (!value || value.includes('$' + '{') || value.startsWith('{')) continue;
                if (persian.test(value)) {
                    counts.rawPersianUiStrings += 1;
                    add('raw-persian-ui-attribute', file, lineNumber, line, value);
                } else if (latinWords.test(value) && (/\s/.test(value) || /^(?:Save|Cancel|Close|Search|Loading|Submit|Delete|Edit|Next|Previous|Retry|Back|Home|Menu|Settings|Continue|Confirm)$/i.test(value))) {
                    counts.rawEnglishUiStrings += 1;
                    add('raw-english-ui-attribute', file, lineNumber, line, value);
                }
            }

            if (isScriptSource) for (const match of line.matchAll(userFacingObject)) {
                const value = match[2].trim();
                if (!value || value.includes('
                if (persian.test(value)) {
                    counts.rawPersianUiStrings += 1;
                    add('raw-persian-ui-object', file, lineNumber, line, value);
                } else if (latinWords.test(value) && (/\s/.test(value) || /^(?:Save|Cancel|Close|Search|Loading|Submit|Delete|Edit|Next|Previous|Retry|Back|Home|Menu|Settings|Continue|Confirm)$/i.test(value))) {
                    counts.rawEnglishUiStrings += 1;
                    add('raw-english-ui-object', file, lineNumber, line, value);
                }
            }

            if (relative.startsWith('app/') && backendMessage.test(line)) {
                const match = backendMessage.exec(line);
                const candidate = match?.[2] ?? match?.[4] ?? '';
                if (candidate && !semanticKey.test(candidate)) {
                    counts.backendMessages += 1;
                    add('backend-user-message', file, lineNumber, line, 'Potential server response or validation text');
                }
            }
            backendMessage.lastIndex = 0;
        }
    }
}

const grouped = {};
for (const finding of findings) grouped[finding.category] = (grouped[finding.category] || 0) + 1;

const reportDirectory = path.join(root, 'reports', 'i18n-audit');
const timestamp = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
const textReportPath = path.join(reportDirectory, 'i18n-audit-' + timestamp + '.txt');
const jsonReportPath = path.join(reportDirectory, 'i18n-audit-' + timestamp + '.json');

const summary = [
    'Rademan localization audit',
    'Generated: ' + new Date().toISOString(),
    'Files scanned: ' + counts.filesScanned,
    'Unnamespaced translation calls: ' + counts.unnamespacedTranslationCalls,
    'Non-canonical translation-key references: ' + counts.nonCanonicalTranslationKeys,
    'Hardcoded Persian UI candidates: ' + counts.rawPersianUiStrings,
    'Hardcoded English UI candidates: ' + counts.rawEnglishUiStrings,
    'Backend message candidates: ' + counts.backendMessages,
    '',
    'Findings by category:',
    ...Object.entries(grouped).sort().map(([category, count]) => '  ' + category + ': ' + count),
    '',
    'All findings (' + findings.length + '):',
    ...findings.flatMap((finding) => [
        finding.file + ':' + finding.line + ' [' + finding.category + '] ' + finding.detail,
        '  ' + finding.source,
    ]),
].join('\n');

const jsonReport = JSON.stringify({ generatedAt: new Date().toISOString(), counts, grouped, findings }, null, 2);
await mkdir(reportDirectory, { recursive: true });
await Promise.all([
    writeFile(textReportPath, summary + '\n', 'utf8'),
    writeFile(jsonReportPath, jsonReport + '\n', 'utf8'),
]);

console.log('Rademan localization audit completed.');
console.log('Files scanned: ' + counts.filesScanned);
console.log('Total findings: ' + findings.length);
console.log('  Unnamespaced translation calls: ' + counts.unnamespacedTranslationCalls);
console.log('  Non-canonical translation-key references: ' + counts.nonCanonicalTranslationKeys);
console.log('  Hardcoded Persian UI candidates: ' + counts.rawPersianUiStrings);
console.log('  Hardcoded English UI candidates: ' + counts.rawEnglishUiStrings);
console.log('  Backend message candidates: ' + counts.backendMessages);
console.log('Reports saved:');
console.log('  ' + path.relative(root, textReportPath));
console.log('  ' + path.relative(root, jsonReportPath));
if (process.argv.includes('--all')) console.log('\n' + summary);
if (process.argv.includes('--json')) console.log('\n' + jsonReport);
                if (!value || value.includes('
                if (persian.test(value)) {
                    counts.rawPersianUiStrings += 1;
                    add('raw-persian-ui-object', file, lineNumber, line, value);
                } else if (latinWords.test(value) && (/\s/.test(value) || /^(?:Save|Cancel|Close|Search|Loading|Submit|Delete|Edit|Next|Previous|Retry|Back|Home|Menu|Settings|Continue|Confirm)$/i.test(value))) {
                    counts.rawEnglishUiStrings += 1;
                    add('raw-english-ui-object', file, lineNumber, line, value);
                }
            }

            if (relative.startsWith('app/') && backendMessage.test(line)) {
                const match = backendMessage.exec(line);
                const candidate = match?.[2] ?? match?.[4] ?? '';
                if (candidate && !semanticKey.test(candidate)) {
                    counts.backendMessages += 1;
                    add('backend-user-message', file, lineNumber, line, 'Potential server response or validation text');
                }
            }
            backendMessage.lastIndex = 0;
        }
    }
}

const grouped = {};
for (const finding of findings) grouped[finding.category] = (grouped[finding.category] || 0) + 1;

const reportDirectory = path.join(root, 'reports', 'i18n-audit');
const timestamp = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
const textReportPath = path.join(reportDirectory, 'i18n-audit-' + timestamp + '.txt');
const jsonReportPath = path.join(reportDirectory, 'i18n-audit-' + timestamp + '.json');

const summary = [
    'Rademan localization audit',
    'Generated: ' + new Date().toISOString(),
    'Files scanned: ' + counts.filesScanned,
    'Unnamespaced translation calls: ' + counts.unnamespacedTranslationCalls,
    'Non-canonical translation-key references: ' + counts.nonCanonicalTranslationKeys,
    'Hardcoded Persian UI candidates: ' + counts.rawPersianUiStrings,
    'Hardcoded English UI candidates: ' + counts.rawEnglishUiStrings,
    'Backend message candidates: ' + counts.backendMessages,
    '',
    'Findings by category:',
    ...Object.entries(grouped).sort().map(([category, count]) => '  ' + category + ': ' + count),
    '',
    'All findings (' + findings.length + '):',
    ...findings.flatMap((finding) => [
        finding.file + ':' + finding.line + ' [' + finding.category + '] ' + finding.detail,
        '  ' + finding.source,
    ]),
].join('\n');

const jsonReport = JSON.stringify({ generatedAt: new Date().toISOString(), counts, grouped, findings }, null, 2);
await mkdir(reportDirectory, { recursive: true });
await Promise.all([
    writeFile(textReportPath, summary + '\n', 'utf8'),
    writeFile(jsonReportPath, jsonReport + '\n', 'utf8'),
]);

console.log('Rademan localization audit completed.');
console.log('Files scanned: ' + counts.filesScanned);
console.log('Total findings: ' + findings.length);
console.log('  Unnamespaced translation calls: ' + counts.unnamespacedTranslationCalls);
console.log('  Non-canonical translation-key references: ' + counts.nonCanonicalTranslationKeys);
console.log('  Hardcoded Persian UI candidates: ' + counts.rawPersianUiStrings);
console.log('  Hardcoded English UI candidates: ' + counts.rawEnglishUiStrings);
console.log('  Backend message candidates: ' + counts.backendMessages);
console.log('Reports saved:');
console.log('  ' + path.relative(root, textReportPath));
console.log('  ' + path.relative(root, jsonReportPath));
if (process.argv.includes('--all')) console.log('\n' + summary);
if (process.argv.includes('--json')) console.log('\n' + jsonReport);
                if (!value || value.includes('$' + '{') || value.startsWith('{') || value.startsWith('+') || value.includes('=>') || /[{}]/.test(value) || value.length < 2 || /^[a-z][\w-]*:$/.test(value) || (value.includes(' ') && value.split(/\s+/).every((token) => utilityClassToken.test(token)))) continue;
                if (persian.test(value)) {
                    counts.rawPersianUiStrings += 1;
                    add('raw-persian-ui-object', file, lineNumber, line, value);
                } else if (latinWords.test(value) && (/\s/.test(value) || /^(?:Save|Cancel|Close|Search|Loading|Submit|Delete|Edit|Next|Previous|Retry|Back|Home|Menu|Settings|Continue|Confirm)$/i.test(value))) {
                    counts.rawEnglishUiStrings += 1;
                    add('raw-english-ui-object', file, lineNumber, line, value);
                }
            }

            if (relative.startsWith('app/') && backendMessage.test(line)) {
                const match = backendMessage.exec(line);
                const candidate = match?.[2] ?? match?.[4] ?? '';
                if (candidate && !semanticKey.test(candidate)) {
                    counts.backendMessages += 1;
                    add('backend-user-message', file, lineNumber, line, 'Potential server response or validation text');
                }
            }
            backendMessage.lastIndex = 0;
        }
    }
}

const grouped = {};
for (const finding of findings) grouped[finding.category] = (grouped[finding.category] || 0) + 1;

const reportDirectory = path.join(root, 'reports', 'i18n-audit');
const timestamp = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
const textReportPath = path.join(reportDirectory, 'i18n-audit-' + timestamp + '.txt');
const jsonReportPath = path.join(reportDirectory, 'i18n-audit-' + timestamp + '.json');

const summary = [
    'Rademan localization audit',
    'Generated: ' + new Date().toISOString(),
    'Files scanned: ' + counts.filesScanned,
    'Unnamespaced translation calls: ' + counts.unnamespacedTranslationCalls,
    'Non-canonical translation-key references: ' + counts.nonCanonicalTranslationKeys,
    'Hardcoded Persian UI candidates: ' + counts.rawPersianUiStrings,
    'Hardcoded English UI candidates: ' + counts.rawEnglishUiStrings,
    'Backend message candidates: ' + counts.backendMessages,
    '',
    'Findings by category:',
    ...Object.entries(grouped).sort().map(([category, count]) => '  ' + category + ': ' + count),
    '',
    'All findings (' + findings.length + '):',
    ...findings.flatMap((finding) => [
        finding.file + ':' + finding.line + ' [' + finding.category + '] ' + finding.detail,
        '  ' + finding.source,
    ]),
].join('\n');

const jsonReport = JSON.stringify({ generatedAt: new Date().toISOString(), counts, grouped, findings }, null, 2);
await mkdir(reportDirectory, { recursive: true });
await Promise.all([
    writeFile(textReportPath, summary + '\n', 'utf8'),
    writeFile(jsonReportPath, jsonReport + '\n', 'utf8'),
]);

console.log('Rademan localization audit completed.');
console.log('Files scanned: ' + counts.filesScanned);
console.log('Total findings: ' + findings.length);
console.log('  Unnamespaced translation calls: ' + counts.unnamespacedTranslationCalls);
console.log('  Non-canonical translation-key references: ' + counts.nonCanonicalTranslationKeys);
console.log('  Hardcoded Persian UI candidates: ' + counts.rawPersianUiStrings);
console.log('  Hardcoded English UI candidates: ' + counts.rawEnglishUiStrings);
console.log('  Backend message candidates: ' + counts.backendMessages);
console.log('Reports saved:');
console.log('  ' + path.relative(root, textReportPath));
console.log('  ' + path.relative(root, jsonReportPath));
if (process.argv.includes('--all')) console.log('\n' + summary);
if (process.argv.includes('--json')) console.log('\n' + jsonReport);
