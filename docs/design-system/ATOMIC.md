# Rademan frontend design architecture

The frontend uses Atomic Design for shared, domain-independent UI and feature modules for product behavior. This document describes the current structure; it is not a migration checklist.

## Ownership

| Layer | Location | Responsibility |
|---|---|---|
| Design tokens and global foundations | `resources/css/tokens.css`, `resources/css/app.css` | Primitive/semantic values, Tailwind v4 theme mapping, base rules, and a small set of documented layout primitives |
| Atoms | `resources/js/shared/ui/atoms/` | Accessible controls and single-purpose visual elements |
| Molecules | `resources/js/shared/ui/molecules/` | Small, reusable compositions built from shared primitives |
| Organisms | `resources/js/shared/ui/organisms/` | Larger page sections, containers, dialogs, and feedback infrastructure |
| Feature modules | `resources/js/features/<feature>/` | Domain APIs, query keys, hooks, components, pages, and feature-specific loading states |
| Application composition | `resources/js/app/` | Router, route-level composition, providers, and application shells |
| Layout templates | `resources/js/app/layouts/` | Public and authenticated shells, role layouts, and navigation |

## Import boundaries

- Import shared UI through `resources/js/shared/ui/index.js`.
- Import cross-feature functionality through that feature's `index.js`; do not reach into another feature's internals.
- Shared modules must not import from `app/` or `features/`.
- Feature modules must not import from `app/`; they may use shared modules and feature public APIs.
- Keep API transport in `shared/api/`; feature API modules own endpoint-specific requests.
- Keep route definitions in `app/router/routes.jsx` and route guards in `app/router/guards.jsx`.

## Component rules

1. Atoms and molecules stay domain-independent. Artwork and artist cards belong to their respective features.
2. Pages compose shared components; they should not create competing shared controls or design tokens.
3. Use semantic token utilities such as `text-ink`, `text-muted`, `bg-paper`, and `border-border`.
4. Use logical spacing and positioning utilities so Persian RTL and English LTR layouts behave consistently.
5. Preserve semantic HTML, accessible names, keyboard interaction, visible focus, and reduced-motion behavior.
6. Keep global CSS limited to tokens, resets, base behavior, and documented layout primitives. Component state styling belongs with the component.

## Canonical references

- Shared UI API and component contract: [`resources/js/shared/ui/README.md`](../../resources/js/shared/ui/README.md)
- Current source ownership and route map: [`AI/ARCHITECTURE.md`](../../AI/ARCHITECTURE.md)
- Design tokens and styling rules: [`AI/DESIGN-SYSTEM.md`](../../AI/DESIGN-SYSTEM.md)
