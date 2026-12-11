# Shared UI component contract

`resources/js/shared/ui/index.js` is the public import surface for domain-independent UI. Import generic UI from `../../shared/ui` (or the equivalent relative path); do not import new code through the deprecated `resources/js/components/ui` compatibility facade.

## Layers and ownership

- **Controls — `controls.jsx`:** low-level actions and inputs. Buttons use React Aria Components; text and file fields plus the simple checkbox retain native HTML semantics; SelectField uses React Aria for accessible listbox interaction and keyboard navigation. Controls preserve forwarded refs, disabled/busy/invalid states and Rademan visual tokens.
- **Forms — `forms.jsx`:** `FormField` and `SearchField` compose controls with labels, hints, errors and submit behavior. A page should pass content and behavior, not rebuild the control chrome.
- **Compositions — `compositions.jsx`:** reusable page and information patterns such as `PageHeader`, `SectionHeader`, `WorkspaceHero`, `DashboardMetricCard`, `Surface` and `StatusBadge`. They remain domain-independent.
- **Layout — `layout.jsx`:** semantic layout, typography, media framing, data display and structural primitives.
- **Navigation — `navigation.jsx`:** tabs, menus, breadcrumbs and pagination.
- **Feedback — `feedback.jsx` and `skeletons.jsx`:** generic loading, empty, error, success, permission, upload and toast feedback.
- **Overlays — `Dialog.jsx`, `AlertDialog.jsx`, `Tooltip.jsx`:** modal focus management, outside-click/tap dismissal, tooltip timing and positioning use React Aria Components. Both dialog types support outside dismissal as required by the product interaction contract. Rademan owns the composition API and visual treatment.
- **Brand — `BrandLogo.jsx`:** shared identity presentation.
- **Features:** artwork/artist cards and route/workflow-specific skeletons belong to their owning feature, not shared UI. Cross-feature reuse must use a feature's public `index.js` entry point.

## Primitive and utility strategy

- Use React Aria Components for buttons, tabs, selects, modal dialogs, alert dialogs, tooltips and dropdown menus. React Aria owns their interaction semantics, keyboard behavior, focus management and overlay positioning; this layer owns the Rademan API and styling.
- Keep native HTML for simple text, file and checkbox fields when it provides the clearest browser behavior. SelectField uses React Aria Select, Button, Popover and ListBox while preserving its existing value/defaultValue, name, required, disabled and event-style onChange contract.
- Dropdown menus now wrap React Aria MenuTrigger, Popover, Menu, MenuItem, MenuSection and Separator. Keep the existing compound exports stable; do not reintroduce custom document listeners, focus restoration or manual menu positioning. Option rows must retain a visible pointer-hover treatment as well as keyboard-focused and selected states.
- This repository follows shadcn/ui's source-owned component model: component implementations live in the codebase and are adapted to the product. `components.json` configures the shadcn registry workflow; shadcn is not a runtime component dependency, and these Rademan wrappers should not be misrepresented as unmodified registry output.
- Use the existing `cn()` helper from `resources/js/lib/utils.js` for conditional classes and Tailwind conflict resolution. It combines `clsx` with `tailwind-merge`; do not introduce a second class merger.
- React Aria Components is the sole headless interaction dependency. Base UI and Radix UI must remain absent from source and dependency manifests; `npm run ui:primitives:check` enforces that boundary.

## Component API rules

1. Prefer semantic HTML and preserve native attributes. Use buttons for actions and links for navigation; do not turn a non-interactive container into a control.
2. Use explicit, finite variants and sizes for visual differences. Avoid unrelated boolean props and page-local copies of shared control styles.
3. Controlled and uncontrolled behavior should be supported where it is meaningful. Callbacks should preserve familiar native event contracts unless the component documents otherwise.
4. Forward refs for controls that consumers may need to focus or measure.
5. Expose disabled, busy, invalid and selected states through native attributes or ARIA as appropriate; do not rely on color alone.
6. Provide accessible names and programmatic label/help/error associations. Icon-only actions require a label.
7. Preserve keyboard behavior and visible focus. React Aria manages focus containment/restoration and keyboard interaction for adopted components. Any remaining custom menu interaction must meet the same keyboard and focus contract before it is migrated.
8. Use logical CSS properties and shared locale/theme contracts. Components must not set document direction; the locale provider owns the root `lang` and `dir`.
9. Keep motion restrained and respect reduced-motion preferences.
10. Avoid adding domain knowledge, API calls or feature imports to shared UI.

## Composition and Gestalt guidance

- **Proximity:** group labels with controls and artwork metadata with the image before adding dividers.
- **Similarity:** keep equivalent controls, states and actions visually consistent.
- **Common region:** use a surface/card only when it clarifies a meaningful information group.
- **Continuity:** maintain a clear reading and navigation path through page headings and sections.
- **Figure-ground:** keep the focal content legible with semantic contrast roles in both themes.
- **Closure:** use restrained borders and tonal grouping; avoid nested boxes around the same content.
- **Prägnanz:** prefer the simplest composition that communicates the task and hierarchy.

## Surface and geometry contract

- The current product direction intentionally uses square geometry. Tailwind's legacy radius utilities map to `--rd-radius-0` for compatibility; new components should omit radius utilities rather than encode rounded variants.
- Use `Card` only for a coherent information group. Prefer whitespace and alignment over wrapping every section in a card.
- Use semantic border/divider tokens and keep the one-pixel hierarchy consistent.
- Keep page loading skeletons structurally aligned with the owning page/feature; generic shared skeletons are not substitutes for a page-specific composition.

## Layout contract

- `Container` is responsible for content width and responsive inline gutters. `wide` is the default, `reading` is for long-form content and `full` intentionally opts out of the gutter.
- A Container rendered as a semantic `section` receives the shared `rd-section` rhythm by default. Pass `spacing="none"` only when a parent already owns vertical spacing.
- `Section` is the semantic section primitive and uses the same shared rhythm. Its `spacing="none"` option is for nested sections, not a way to tune page spacing independently.
- Raw full-width page sections should use the `rd-section` class and put readable content in an inner Container.
- `PageHeader` owns its hero padding. Do not apply `rd-section` to hero/header surfaces.
- Use grid/flex `gap` or a local `space-y-*` stack for relationships inside a section. Do not use page-level `mt-*` values or independent `py-*` values to imitate section spacing.
- `Breadcrumbs` is a minimal route-level navigation primitive. Public and workspace layouts render it once before route content; full-screen messaging renders it inside its own constrained frame. `PageHeader` must not render a duplicate breadcrumb.
- `SidebarNavigation` owns the shared `px-4 py-5` inset used by public discovery and authenticated workspace drawers. Drawer shells use zero padding; headers and utility rows align to the same `px-4` gutter.

Canonical spacing tokens live in `resources/css/tokens.css`: `--rd-container-gutter` and `--rd-section-space-block`. Keep these rules centralized; do not add selector heuristics that infer section ownership from DOM position.

## Compatibility

`resources/js/components/ui/` remains a temporary re-export facade so existing imports continue to resolve. New code should import from `shared/ui` and feature-owned components from the relevant feature entry point. Remove the facade only after a later migration confirms there are no remaining callers.
