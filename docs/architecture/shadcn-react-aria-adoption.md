# shadcn/ui React Aria adoption decision

## Decision

Rademan will use shadcn/ui's React Aria component base for shared, complex interactions. Base UI and Radix UI are prohibited in application dependencies and source. Existing Rademan design tokens, square geometry, responsive behavior, localization, and RTL behavior remain the visual and product contract.

This is a copy-into-the-repository component approach: shadcn supplies component source and conventions; it is not a runtime component framework that every page must import.

## Current baseline

- React 18 and React DOM 18.
- Tailwind CSS 3.4 with the existing Laravel/Vite/PostCSS pipeline.
- JavaScript/JSX (not TypeScript).
- `components.json` already selects `aria-nova`, points the UI alias at `@/shared/ui`, and enables RTL.
- `cn()` already combines `clsx` and `tailwind-merge`; keep this single class-merging utility.
- `react-aria-components` is a direct runtime dependency at `^1.23.0`, resolved to 1.23.0 in the lockfile; its published peer range includes React 18.
- Shared UI remains Rademan-owned source styled with Rademan tokens. The `aria-nova` config and React Aria dependency do not automatically install the full shadcn registry component set.

## Compatibility rules

1. Keep React 18 and Tailwind 3.4 during this migration. Do not run a broad shadcn initialization that rewrites Laravel/Vite, PostCSS, Tailwind, or CSS configuration.
2. Do not import `shadcn/tailwind.css` or Tailwind 4-only CSS directives into the current Tailwind 3 stylesheet. The current shadcn manual setup and shared utility stylesheet target the newer Tailwind 4 pipeline.
3. Use the React Aria component source from shadcn's React Aria registry and install only the runtime dependencies required by the components actually adopted. React Aria Components supports React 18; verify peer dependencies for the selected version at installation time.
4. Use the shadcn CLI as a development-time source installer when useful; do not add a CLI/runtime dependency merely to claim that shadcn is installed. Add the `shadcn` package only if a compatible stylesheet/tooling feature actually requires it.
5. Update `package.json` and `package-lock.json` together using npm. Never hand-edit the lockfile or leave it out of sync.
6. Migrate one interaction family at a time. Preserve Rademan's public exports and callback contracts; keep each migration small enough to review and validate.
7. Prefer React Aria for behavior that is difficult to implement correctly: dialogs, menus, comboboxes, selects, popovers, date pickers, tabs, and keyboard-managed collections. Keep simple semantic layout and content primitives as native HTML.
8. Keep styles in Rademan's existing tokens and component variants. Do not adopt a shadcn preset's default palette, radius, or spacing wholesale.
9. Keep RTL and locale behavior explicit. Prefer logical CSS properties and React Aria's direction/localization support; test keyboard navigation in both LTR and RTL.
10. Add only useful utilities. `scroll-fade` and `shimmer` are optional presentation utilities, not a requirement to use every shadcn utility. Implement or import them only after checking Tailwind 3 compatibility and reduced-motion behavior.

## Current implementation status

- [x] React Aria Components installed in the app manifest and lockfile (`^1.23.0`, resolved to 1.23.0).
- [x] Shared Button and IconButton use React Aria Button while retaining Rademan variants and sizing.
- [x] Shared Tabs use React Aria Tabs, TabList, Tab and TabPanel.
- [x] Shared Tooltip uses React Aria TooltipTrigger and Tooltip.
- [x] Shared Dialog and AlertDialog use React Aria Modal, ModalOverlay and Dialog primitives.
- [ ] DropdownMenu still uses project-owned interaction logic.
- [ ] Checkbox and SelectField still use native HTML; evaluate React Aria wrappers without breaking their current controlled/uncontrolled and form APIs.
- [ ] Audit every consumer for event semantics, accessible labels, keyboard behavior, RTL, focus restoration and overlay stacking.
- [ ] Run local lint, architecture, primitive-boundary, production build and browser/accessibility checks.

## Migration sequence

1. **Foundation:** preserve the existing React/Tailwind toolchain and aliases; confirm the selected React Aria registry/style and package peer ranges.
2. **Pilot (completed):** install React Aria Components with npm locally so the lockfile is generated correctly. Port Button, Tabs, Tooltip, Dialog and AlertDialog behind the current shared UI exports; do not change all call sites at once.
3. **Interaction migration:** migrate DropdownMenu, Select and other complex patterns according to actual application usage. Keep native controls for straightforward inputs where they provide the best behavior.
4. **Application audit:** search all call sites, confirm no Base UI/Radix imports or packages, verify focus management, keyboard support, accessible names, disabled/loading states, portals, Escape/outside dismissal, RTL, and reduced motion.
5. **Validation:** run the existing local lint, architecture, primitive-boundary, production build and relevant browser/accessibility checks. Do not run GitHub Actions/CI as part of this work unless explicitly requested.

## Why the dependency is not added in this documentation-only step

The repository is edited through GitHub and this step cannot execute `npm install` against the user's working tree. Adding `react-aria-components` to only `package.json` would leave `package-lock.json` inconsistent; hand-authoring its transitive lock entries would be unsafe. The dependency must be installed with npm in the working tree and both manifests committed together before React Aria imports are introduced.
