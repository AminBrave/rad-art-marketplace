# Rademan — localization and directionality

The frontend supports Persian (default) and English through one semantic-key localization system.

## Architecture

- `resources/js/shared/i18n/LanguageProvider.jsx` owns locale state, persistence, document metadata, strict translation lookup, interpolation, and locale-aware formatting.
- `resources/js/shared/i18n/messages.js` is the only translation resource. Keep Persian and English resources structurally aligned under semantic namespaces. Keys use camelCase segments (for example `common.actions.save`, `navigation.gallery`, and `messaging.sendMessage`).
- There is no sentence dictionary, compatibility lookup, Persian-text detection, pass-through translation mode, or runtime brand-replacement step. A missing key is a development warning and remains visibly unresolved; add the key to both locales instead of adding a fallback.
- API response messages and validation errors are semantic keys. Backend responses must never contain user-facing prose. The frontend translates API keys with the same `t()` function used for interface copy.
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

- Use `t('namespace.semanticKey', values)` for all interface copy and API message keys.
- Use `tp(key, count, values)` or a plural resource with `count` for count-sensitive copy.
- Use `formatNumber`, `formatDate`, and `formatCurrency` for locale-aware display.
- Never use Persian or English sentences as keys, concatenate translated fragments, or translate arbitrary user-generated content.
- Brand spelling is explicit in semantic resources: `Rademan` in English and `ردّمن` in Persian. Do not add runtime brand-replacement logic.

## Locale and direction

- Persian is the default locale; English is supported.
- The provider is the only owner of the document root `lang` and `dir` attributes.
- Use logical CSS properties rather than left/right-specific layout rules.
- Isolate URLs, email addresses, phone numbers, and technical identifiers when mixed with RTL text.
- Keep user-authored content in its source language unless the API provides a localized field.

## Verification

Run `npm run i18n:check` to validate literal translation calls, key coverage in both locales, resource shapes, placeholder parity, conflicting resource assignments, and Persian text accidentally present in English resources. Run `npm run i18n:check -- --strict-naming --strict-dynamic --all-dynamic` for the strict review pass; every dynamic translation value must be a semantic key or a documented runtime semantic-key boundary.

Run `npm run i18n:audit` for a broader heuristic scan across frontend source, Blade views, backend application code, and Laravel language resources. The audit reports hardcoded UI candidates and backend response/validation message candidates. Its markup-text scan is limited to frontend component files; backend PHP messages are classified separately. The explicitly development-only design-system specimen (`ComponentShowcase.jsx` and `DesignFoundation.jsx`) is excluded because its copy demonstrates components rather than serving production routes. The audit is a candidate finder: review findings to separate real interface copy from examples, user-generated content, metadata, and technical values. Static checks do not replace browser review.
