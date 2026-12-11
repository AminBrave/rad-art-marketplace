# Rademan — localization and directionality

The frontend supports Persian (default) and English through the shared localization module.

## Architecture

- `resources/js/shared/i18n/LanguageProvider.jsx` owns locale state, persistence, document metadata, translation lookup, interpolation and locale-aware formatting.
- `resources/js/shared/i18n/messages.js` contains namespaced translation resources grouped by domain. Prefer stable camelCase keys (for example `common.actions.save`, `navigation.gallery`, and `messaging.sendMessage`). Some migrated keys still use kebab-case; the checker accepts and validates them but reports them as naming cleanup, not missing translations.
- `resources/js/shared/i18n/dictionaries.js` is a temporary compatibility resource for legacy Persian-sentence keys. New UI must not add entries or call sites in this format.
- Keep locale resources structurally aligned. Use named placeholders such as `{{count}}`, never string concatenation for translated sentences.

## API

```jsx
const { t, tp, formatNumber, formatDate, formatCurrency, locale, direction } = useLanguage();

t('messaging.sendMessage');
t('common.pagination.page', { current: 2, total: 8 });
tp('messaging.unread', unreadCount);
formatNumber(12000);
formatDate(updatedAt);
formatCurrency(1250, 'EUR');
```

- Use `t('namespace.semanticKey', values)` for all new interface copy.
- Use `tp(key, count, values)` or a plural resource with `count` for count-sensitive copy.
- Use `formatNumber`, `formatDate`, and `formatCurrency` for locale-aware display.
- Do not use Persian sentences as keys, concatenate translated fragments, or translate arbitrary user-generated content.
- Brand spelling is explicit: `Rademan` in English and `ردّمن` in Persian. Do not normalize brand text with runtime string replacement.

## Locale and direction

- Persian is the default locale; English is supported.
- The provider is the only owner of the document root `lang` and `dir` attributes.
- Use logical CSS properties rather than left/right-specific layout rules.
- Isolate URLs, email addresses, phone numbers and technical identifiers when mixed with RTL text.
- Keep user-authored content in its source language unless the API provides a localized field.

## Migration and verification

Legacy sentence-key calls remain supported temporarily so this refactor does not break existing screens. Migrate them to semantic keys by feature area, then remove the compatibility dictionary once no legacy call sites remain.

Run `npm run i18n:check` to validate every literal translation call, referenced key coverage in both locales, matching resource shapes, placeholder parity, conflicting resource assignments, and Persian text accidentally present in English resources. It reports dynamic-key calls for manual review and warns about kebab-case/snake_case identifiers. Use `npm run i18n:check -- --strict-naming` once all referenced keys have been migrated to camelCase. Run `npm run i18n:audit` for a broader heuristic scan across frontend source, Blade views, backend application code and Laravel language resources. The audit separates unnamespaced legacy calls from namespaced but non-canonical key references. Every audit run now saves the complete report in timestamped `.txt` and `.json` files under `reports/i18n-audit/` (the folder is git-ignored, so reports stay local). The terminal prints only a concise summary and the report paths, avoiding PowerShell output truncation. Use `npm run i18n:audit -- --all` to additionally print every candidate or `npm run i18n:audit -- --json` to additionally print the machine-readable report. The audit reports unnamespaced translation calls, hardcoded Persian and English UI candidates, and backend response/validation message candidates. Its markup-text scan is limited to frontend component files; backend PHP messages are classified separately. It is intentionally a candidate finder: review findings to separate real interface copy from examples, user-generated content, metadata, and technical values. Static checks do not replace browser review.
