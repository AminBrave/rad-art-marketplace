# Rademan — current design system

This document describes the visual foundations and shared UI implementation currently in the repository. The source code is authoritative; update this reference when tokens, component ownership or shared patterns change.

## Design principles

- Keep artwork and artist content central to discovery.
- Use clear hierarchy, purposeful whitespace and restrained surfaces; avoid decorative containers that do not clarify relationships.
- Keep public discovery and authenticated workspaces visually coherent while supporting their different tasks and navigation.
- Make loading, empty, error, permission, disabled, busy and success states understandable.
- Design for Persian RTL, English LTR and mixed-direction content.
- Support responsive layouts, keyboard interaction, visible focus and reduced motion.
- Preserve meaning and legibility in both light and dark themes.

## Token source and layers

Canonical source: `resources/css/tokens.css`. It is imported by `resources/css/app.css`; `tailwind.config.js` maps utilities to the CSS variables.

The token file has three layers:

1. **Primitives:** brand anchors, typography, spacing and geometry.
2. **Semantic roles:** canvas/surfaces, text, borders/dividers, actions, focus and status colors.
3. **Component tokens:** named recipes such as editorial heroes, skeletons, messaging surfaces, focus-ring geometry and media ratios.

Use semantic `--rd-*` variables in components. Do not add raw palette values or create a second token source in Tailwind. Legacy variables in `tokens.css` are compatibility aliases; do not add new consumers.

Current brand anchors are Ivory `#F7F5F0`, Charcoal `#242320`, Terracotta `#A64F31`, Sand `#D8C9B7` and Olive `#536052`. Semantic roles adapt for explicit dark mode and system dark preference.

## Media

- Artwork frame ratio: 3:4 (`--rd-artwork-ratio`, Tailwind `aspect-artwork`).
- Portrait frame ratio: 4:5 (`--rd-portrait-ratio`, Tailwind `aspect-portrait`).
- Use `object-contain` when the full artwork composition must remain visible.
- Use `object-cover` only when cropping is intentional, such as portrait avatars or ambient/editorial imagery.
- Reserve the final frame geometry in loading and unavailable-image states.
- Keep media URLs stable when the underlying file is unchanged. Let the browser HTTP cache reuse the response; do not add theme, route, or render-specific query parameters to an otherwise identical asset.
- Use responsive sizing, native lazy loading for off-screen content, async decoding and explicit dimensions where known. Prioritize only above-the-fold/LCP media.
- The two theme logos are both preloaded once and remain mounted at stable PNG URLs; CSS selects the visible variant. Their fixed filenames receive a one-year immutable cache policy, so rename the file when its contents change.
- Static image/video/font responses receive a 30-day browser cache policy. Prefer unique upload filenames when replacing user media so cached URLs remain immutable in practice. Browser caching applies to repeat requests for the same URL; third-party hosts control their own cache headers.

## Shared UI ownership

Generic UI is owned by `resources/js/shared/ui/`; import through `resources/js/shared/ui/index.js`.

The public entry point currently exports:

- **Controls:** Button, IconButton, Badge, TextInput, TextareaField, FileInput, SelectField and Checkbox.
- **Forms:** FormField and SearchField.
- **Compositions:** PageContainer, PageHeader, SectionHeader, Surface, StatusBadge, WorkspaceHero and DashboardMetricCard.

`PageHeader` is the canonical public and workspace page hero. Route layouts own the minimal breadcrumb row so it appears consistently before page content, including pages without a hero. `WorkspaceHero` is retained only as a compatibility wrapper around `PageHeader`; new pages should use `PageHeader` directly.
- **Navigation:** tabs, dropdown menus, breadcrumbs and pagination.
- **Overlays:** Dialog, AlertDialog and Tooltip.
- **Feedback:** Skeleton, EmptyState, ErrorState, SuccessState, PermissionState, UploadFeedback and Toast.
- **Layout/content:** Container, Section, Box, Flex, Grid, Card, Callout, Separator, Avatar, Table, DataList and related semantic primitives.
- **Brand:** BrandLogo.

Check the live public export before relying on a component name or adding another shared abstraction. Domain-specific cards and workflow components belong to their owning feature, not shared UI. `resources/js/components/ui/` is a deprecated compatibility facade; new code should not import from it.

## Layout and spacing

The page frame remains full-width so section backgrounds can reach the viewport edges. Layout ownership is explicit:

- **Page shell:** route layouts own the full-width page frame; they do not add generic horizontal or vertical padding around route content.
- **Page headers and heroes:** `PageHeader` owns its own inner Container and hero padding. Do not add the standard section rhythm to a hero.
- **Container:** `Container` owns content width and responsive inline gutters. Use `wide` for general page content, `reading` for long-form text and `full` only for intentionally edge-to-edge content. Containers do not add vertical spacing by default.
- **Sections:** use `Section` or `Container as="section"` for page-level semantic sections. These receive the shared `--rd-section-space-block` rhythm. Raw full-width sections should opt in explicitly with the `rd-section` class and place a shared Container inside.
- **Nested content:** use grid/flex `gap` or a local `space-y-*` stack for related elements inside a section. Do not use page-level `mt-*` utilities to simulate section spacing or stack multiple competing vertical padding utilities.
- **Full bleed:** use `rd-bleed` for a deliberate viewport-wide background and keep the readable content in an inner Container. `width="full"` is an intentional gutter opt-out, not a general page default.
- **Exceptions:** loading shells, messaging workspaces and compact utility flows may own their own layout when their interaction model requires it. Keep those exceptions local and documented rather than adding global selector heuristics.

Use the same section token for ordinary page sections. Keep spacing differences inside a section for actual content hierarchy, not as unrelated page-shell overrides.

- **Breadcrumbs:** route layouts render one minimal breadcrumb row for every route, including the home page, loading states and not-found states. The route map lives in `resources/js/app/layouts/routeBreadcrumbs.js`; page heroes must not render a second copy. Full-screen messaging renders the same breadcrumb inside its constrained content frame.
- **Navigation drawers:** public discovery and authenticated workspace drawers share the same zero-padding dialog shell, 1rem horizontal inset for header/controls/navigation, and shared `SidebarNavigation` vertical rhythm. Keep drawer padding in the shared navigation primitive rather than varying it by experience.

## Composition and interaction

- Prefer semantic HTML for headings, paragraphs, lists, tables and landmarks.
- Use shared controls for common actions and form inputs; keep labels, help and validation feedback associated with the control.
- Set button types explicitly in forms.
- Use composition and a small number of meaningful variants rather than many unrelated boolean props.
- Keep keyboard focus visible. Dialogs and menus must preserve expected keyboard and focus behavior.
- Use logical CSS properties and direction-neutral layout so RTL and LTR both work.
- Do not communicate status by color alone.
- Respect reduced-motion preferences and avoid unnecessary animation.

## Gestalt in practice

- **Proximity:** group related metadata and form labels/errors.
- **Similarity:** repeat visual treatments only when elements share meaning.
- **Common region:** frame true groups such as dialogs; do not card-wrap every section.
- **Continuity:** align page headers and content to shared layout guides.
- **Figure-ground:** preserve focus on artwork and primary tasks.
- **Closure:** use spacing and selective dividers before adding full borders.
- **Prägnanz:** remove redundant borders, labels and decoration.

## Verification

For affected UI, check the relevant Persian RTL and English LTR states, mixed-direction text, light/dark/system themes, responsive widths, keyboard/focus behavior, loading/error/empty states and reduced motion. Record manual/browser/accessibility checks separately from lint, static architecture checks and production builds.
