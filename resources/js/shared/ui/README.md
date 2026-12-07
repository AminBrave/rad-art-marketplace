# Shared UI component contract

`resources/js/shared/ui/index.js` is the public import surface for domain-independent UI. Import from this entry point rather than reaching into component implementation files.

## Atomic layers

| Folder | Responsibility | Examples |
|---|---|---|
| `atoms/` | Accessible, single-purpose controls and visual elements | Button, Typography, Badge, CountBadge, Inputs, Avatar, Checkbox, Progress, Select, Separator, Skeleton, Spinner, Tooltip, Icons |
| `molecules/` | Small compositions with one clear responsibility | FormField, SectionHeader, Surface, Gallery, Notice, StatGroup, FilterTabs, Navigation, States, Toast, UploadFeedback, DataDisplay |
| `organisms/` | Page sections, containers, overlays, and application-level feedback | Band, Container, PageHero, WorkspacePage, Dialog, AlertDialog, Toaster |

`BrandLogo.jsx` remains at the shared UI root because it is a brand identity component rather than a generic atomic primitive.

Domain-specific components, including artwork and artist cards, belong to their feature:
- `resources/js/features/artworks/`
- `resources/js/features/artists/`

Route layouts and page composition belong to `resources/js/app/`.

## Import boundaries

1. Consumers import from `shared/ui` (the `index.js` public API).
2. Feature modules expose cross-feature functionality through their own `index.js`.
3. Shared UI must not import app or feature modules.
4. Components preserve semantic HTML, native attributes, accessible names, keyboard behavior, visible focus, and reduced-motion behavior.
5. Use semantic design tokens and logical properties. Do not add page-local copies of shared component styles.

## Deprecated wrappers

`deprecated.jsx` contains thin layout/semantic wrappers retained for existing development specimens. Do not use them in new production code. Replace existing usages with semantic HTML and Tailwind utilities before removing the wrappers and their exports.
