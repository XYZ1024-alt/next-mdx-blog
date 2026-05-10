# Components

Recommended layout:

- `src/components/ui`: UIPro core primitives and shared UI building blocks.
- `src/components/blog`: Blog-specific components composed from UI primitives.
- `src/components/layout`: Site-wide layout components such as header, footer, and navigation.

Keep UIPro imports behind the `ui` layer so page and blog components do not depend on asset internals.
