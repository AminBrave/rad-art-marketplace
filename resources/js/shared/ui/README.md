# Shared UI component contract

`resources/js/shared/ui/index.js` is the only public import surface for domain-independent UI. Import from `../../shared/ui` (or the equivalent relative path). The design system is documented in `docs/design-system/ATOMIC.md`; this file is the contract for contributors.

## Layers (Atomic Design)

| Folder | Holds | Rule |
|---|---|---|
| `atoms/` | Button, ButtonLink, IconButton, Heading, Text, Eyebrow, TextLink, Badge, StatusBadge, CountBadge, TextInput, TextareaField, FileInput, NativeSelect, SelectField, Checkbox, Avatar, Separator, Progress, Skeleton, Tooltip, ForwardIcon | One element, no layout, no domain knowledge. Variants through `cva`. |
| `molecules/` | FormField, SearchField, SectionHeader, Surface, DashboardMetricCard, StatGroup/Fact, FilterTabs, Notice, Frame, CaptionPlate, LinkTile, Tabs, DropdownMenu, Breadcrumbs, Pagination, EmptyState/ErrorState/SuccessState/PermissionState, UploadFeedback, MediaImage, Toast, skeletons | A small group with one job, built from atoms. |
| `organisms/` | Band, PageHero, WorkspacePage, Dialog, AlertDialog, Toaster | Page sections and overlays; own rhythm, width, tone and focus handling. |
| `layout.jsx` | Container, Section, Card, Callout, Spinner, Table, DataList and a few thin wrappers | Legacy structural wrappers kept until their callers move to plain Tailwind. Prefer `flex`/`grid`/`p-*` utilities in new code. |
| `BrandLogo.jsx` | Brand identity presentation | |

Domain cards (artwork, artist), route-specific skeletons and feature screens belong to their feature, composed from these layers. Cross-feature reuse goes through a feature's public `index.js`.

## Component API rules

1. Prefer semantic HTML and preserve native attributes. Buttons are for actions, links for navigation (`ButtonLink` for link-styled actions).
2. Visual differences are explicit, finite variants (`cva`). No page-local copies of shared styles, no raw `[color:var(--rd-*)]`, `text-[10px]` or `tracking-[...]` in pages (Persian script must not be letter-spaced).
3. Support controlled and uncontrolled use where meaningful; keep familiar native event shapes unless documented (`SelectField` and `Checkbox` pass `{ target: { name, value } }`).
4. Forward refs for anything a consumer may need to focus or measure.
5. Expose disabled, busy, invalid and selected state through native attributes or ARIA; never colour alone.
6. Give every control an accessible name and a programmatic label/hint/error association (`FormField`). Icon-only actions need a label.
7. Preserve keyboard behaviour and visible focus. Radix-backed overlays keep arrow-key, Escape and focus-return behaviour.
8. Use logical properties (`ms-`, `ps-`, `start-`, `end-`) and the locale/theme providers. Components never set document direction. Direction-dependent glyphs use `ForwardIcon` or `rtl:`/`ltr:` variants.
9. Respect reduced motion.
10. No API calls, feature imports or domain knowledge in shared UI.

## Surfaces, tone and geometry

- Square geometry is a brand rule: every radius step resolves to 0 in `resources/css/app.css`. Do not add rounded variants.
- Colours come from semantic tokens (`text-ink`, `text-muted`, `bg-paper`, `border-border`). A region that needs a different palette uses a tone utility (`rd-tone-hero`, `rd-tone-muted`, `rd-tone-paper`), which re-maps those tokens for its children.
- Type sizes come from the `rd-type-*` roles via `Heading` and `Text`.
- Use `Band` for page sections, `Surface`/`Card` only for a coherent group, and whitespace before borders.

## Gestalt guidance

- **Proximity:** group labels with controls and metadata with the image before adding dividers.
- **Similarity:** one recipe per role (`buttonVariants`, `controlStyles`).
- **Common region:** a surface only when it clarifies a group; avoid boxes inside boxes.
- **Continuity:** shared `Container` widths and `SectionHeader` rules give each page one reading path.
- **Figure-ground:** `Frame` isolates the work from the page.
- **Closure / Prägnanz:** restrained borders and tonal grouping; remove decoration that carries no information.
