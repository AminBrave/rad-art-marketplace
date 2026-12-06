# Rademan atomic design system

Concept: **the gallery wall.** Everything that shows art is a `Frame` (the mat) with a `CaptionPlate` (the wall label). Pages are rooms made of `Band`s. Brand palette, square geometry and RTL/LTR rules are unchanged.

## Layers (`resources/js/shared/ui`)
| Layer | Contents | Rule |
|---|---|---|
| tokens | `resources/css/tokens.css` (values) + `resources/css/app.css` (`@theme inline`, `@utility rd-type-*` / `rd-tone-*`) | Only place sizes/colours are defined |
| atoms | Button, ButtonLink, IconButton, Heading, Text, Eyebrow, TextLink, Badge, StatusBadge, TextInput, TextareaField, FileInput | No domain knowledge, no layout |
| molecules | FormField, SearchField, SectionHeader, Surface, DashboardMetricCard, Frame, CaptionPlate, LinkTile | One job, built only from atoms |
| organisms | Band, PageHero | Page sections; own rhythm, width, tone |
| templates | route layouts in `app/layouts` | Compose organisms; no raw styling |
| pages | `features/*/pages`, `app/*Page.jsx` | Data + composition only |

## Rules
1. Pages never write `[color:var(--rd-hero-*)]`, `text-[10px]`, `tracking-[...]`, or hand-built link-buttons. Use `rd-tone-*` regions, `Heading`/`Text` roles, and `ButtonLink`.
2. A tone region (`Band tone="hero"`) re-maps semantic tokens, so children use ordinary `text-ink`, `text-muted`, `border-border`.
3. Type roles: display, headline, title, subtitle, label, lead, body, small, caption. Letter-spacing is 0 (it breaks Persian letter joining).
4. Eyebrows are sentence case and only exist if they carry information. Numbering only for real sequences.
5. Domain cards (ArtworkCard, ArtistCard) live in their feature but compose `Frame` + `CaptionPlate`.

## Gestalt mapping
Proximity: SectionHeader/CaptionPlate group related text. Similarity: one recipe per role (`buttonStyles`, `controlStyles`). Common region: `Band` tones and `Surface` only. Continuity: shared Container + header rule. Figure-ground: Frame isolates the work. Closure: dividers before borders. Prägnanz: no decorative chrome.

## Migration status
Done: ArtworkCard, ArtistCard, card skeletons, Navigation (i18n), Toast→sonner, Tailwind v4 CSS-first theme, atoms (cva + Radix), molecules, organisms, public index, HomePage.
Done since: catalogue/detail/directory/profile pages, comments, artist workspace, buyer, collections, public info pages, messaging, all admin pages, app shell (layouts, navigation, notifications), legacy controls/feedback/overlays rehomed.

Remaining: `layout.jsx` wrappers, `guards.jsx` screens, role layouts, `navigationConfig.js`, messaging skeletons, run `node scripts/remove-dead-code.mjs`.

Historical plan (phase 2, in order): ArtworkCard/ArtistCard/skeletons → Frame+CaptionPlate; AuthPage, ArtworkCatalogue, ArtworkDetail; Artist studio; Buyer; Messaging; Admin pages. Move layout/feedback/navigation/overlays into the layers, then delete legacy files with `scripts/design-system-cleanup.sh`.

## Stack decisions (use the platform, don't reinvent)
| Need | Use | Replaces |
|---|---|---|
| Styling | Tailwind v4 via `@tailwindcss/vite`, CSS-first `@theme` | tailwind.config.js, postcss.config.js, autoprefixer, postcss, custom plugin |
| Variants | `class-variance-authority` | hand-written variant maps |
| Class merging | `clsx` + `tailwind-merge` v3 (`cn`) | — |
| Polymorphism | `@radix-ui/react-slot` (`asChild`) | `to ? <Link> : <a>` branching |
| Primitives | Radix: dialog, select, tabs, tooltip, dropdown, checkbox, **avatar, separator, progress** | hand-rolled Avatar, Separator, Progress |
| Forms | `react-hook-form` (+ native HTML validation; server 422 via `setError`) | manual `useState` form/error maps |
| Server state | TanStack Query (unchanged) | — |
| Toasts | `sonner` (`toast.success(...)`, one `<Toaster/>` in `app.jsx`) | per-toast Radix Provider; `<Toast open …/>` kept as deprecated wrapper |
| Skeletons | `Skeleton` atom + real geometry (`Frame`) | per-page copies of card layout; inline `height:1rem` bug |
| Direction-aware icons | `ForwardIcon` (`ltr:`/`rtl:` variants) | hard-coded `←` |
| HTTP | `httpClient` from `shared/api` | raw `axios` imports |
| Layout wrappers | plain Tailwind utilities; `Box/Flex/Grid/Inset/Strong/Em/Code/Quote/Kbd/VisuallyHidden` are deprecated | one-line div wrappers |

Tailwind v4 notes: no `tailwind.config.js`; square geometry via `--radius-* : 0`; `rounded-full` is not themeable, so an unlayered guard in app.css keeps it square; `scripts/tailwind-v4-codemod.mjs` rewrites it to `rounded-none`; opacity modifiers on token colours (`bg-paper/40`) now work.

Dead code: `ArtworkGallery` is not routed (routes use ArtworkCatalogue/ArtworkDetailPage); `scripts/remove-dead-code.sh` removes it and the legacy ui files once unreferenced.

Next candidates: ArtworkCatalogue (37 KB) → `SearchField`/`SectionHeader`/`Pagination` + TanStack Query URL-state; adopt `react-i18next` only if the Persian-key `t()` approach starts to hurt.
