# AGENTS.md

This document gives implementation guidance for agents and contributors working in this repository.

## Project Context

- The primary product is `TrustScope`.
- The main TrustScope service should live at `/`.
- Product-specific screens may also live under `trust-scope/*` when a dedicated route is useful.
- The legacy conference demo (`Haute Pâtisserie`) is example content and should live under `/example/*`.

## Routing Rules

- Treat `/` as the TrustScope entry experience, not as a generic starter landing page.
- Put TrustScope product routes in `src/routes/` using clear product-oriented naming.
- Put sample or legacy demo routes under `src/routes/example/`.
- If an old non-example route still exists for compatibility, prefer redirecting it to the new `/example/*` route.
- Keep route names aligned with actual user-facing intent, not internal experiments.

## Coding Conventions

- Use TypeScript everywhere and keep types explicit when the intent is not obvious.
- Prefer small, composable React components over oversized route files.
- Keep route files focused on page composition, loading, and route metadata.
- Move stable mock data, UI data, and screen fixtures into dedicated modules under `src/lib/`.
- Reuse existing tokens and utility classes before introducing one-off values.
- Prefer ASCII unless a file already intentionally uses non-ASCII content.
- Use descriptive names that reflect product meaning:
  - Good: `SecurityScannerScreen`, `auditEntries`, `targetHost`
  - Avoid: `PageThing`, `data1`, `tempItems`
- Add comments only when the code would otherwise be hard to parse quickly.
- Avoid unnecessary abstraction on the first pass, but extract repeated patterns as soon as reuse becomes clear.

## File Organization

- Product UI:
  - `src/components/trust-scope/*`
- Example/demo UI:
  - `src/routes/example/*`
- Product data fixtures or screen data:
  - `src/lib/trust-scope/*`
- Example/demo data fixtures:
  - `src/lib/example/*`
- Planning and implementation notes:
  - `docs/figma-auth-security/*`

## Architecture Pattern

- A `feature-based + route-based + shared` structure is a common and practical approach for modern React applications.
- It is especially useful when:
  - route count keeps growing
  - some UI belongs clearly to one feature
  - some primitives must stay reusable across the app
  - product code and example/demo code need clear separation
- For this repository, that means:
  - `route-based` for page entry points and routing concerns
  - `feature-based` for TrustScope-specific UI, behavior, and data modules
  - `shared` for reusable primitives that are not tied to one product area

### How to apply it here

- Use `src/routes/*` for route entry files, route loaders, redirects, and page-level composition.
- Use `src/components/trust-scope/*` for TrustScope-specific screen sections and feature components.
- Use `src/lib/trust-scope/*` for TrustScope-specific screen data, mappers, config, and domain helpers.
- Keep cross-feature reusable pieces in neutral shared locations such as:
  - `src/components/ui/*`
  - `src/lib/*`
  - `src/hooks/*`
- Keep example or legacy demo code isolated under `src/routes/example/*` unless a shared primitive is truly reusable.

### Decision rule

- If a file exists mainly because of a URL, start in `routes`.
- If a file exists mainly because of a product feature, move it under that feature namespace.
- If a file can be reused without knowing anything about TrustScope or the example project, place it in a shared location.

### Anti-patterns to avoid

- Do not put large feature-specific JSX directly into route files if it can be extracted cleanly.
- Do not move everything into `shared` too early; generic-looking code often still has product coupling.
- Do not create deep folder trees without a clear payoff.
- Do not mix example/demo logic into TrustScope feature modules.

## Technical Considerations

- This project uses TanStack Start and TanStack Router.
- After adding, moving, or renaming routes, regenerate the route tree.
- Keep the generated route tree machine-managed; do not manually edit generated output unless absolutely necessary.
- Preserve SSR-safe behavior:
  - Avoid direct browser-only access during render unless guarded.
  - Keep route-level code compatible with server rendering.
- Keep route-level loaders and page components easy to reason about.
- For product screens, isolate large static view data from JSX so the route remains readable.
- Prefer redirects over duplicate legacy pages when changing information architecture.
- Do not mix example/demo concerns into primary product routes unless there is a strong reason.

## State and Data Guidance

- Prefer local state for isolated screen interactions.
- Introduce shared state only when multiple routes or distant components truly need it.
- Keep mock screen data shape close to the eventual API shape when possible.
- Separate UI structure from transport concerns:
  - route/component code for rendering
  - lib modules for fixtures, config, or transformation

## UI Technical Considerations

- Use the existing Tailwind v4 token system defined in `src/styles.css`.
- Treat TrustScope screens as product UI, not marketing pages.
- Match the established TrustScope visual language:
  - dark surface layers
  - mono or code-adjacent labels where appropriate
  - restrained accent glow
  - strong information hierarchy
- Prefer semantic grouping:
  - navigation
  - summary
  - detailed analysis
  - supporting rail
- Design for responsive collapse from the start:
  - sidebar to stacked layout
  - secondary rail below main content on smaller screens
  - no critical information hidden behind hover-only behavior
- Avoid hardcoding too many arbitrary pixel values when tokens or reusable patterns already exist.
- If exact design values are unavailable, preserve hierarchy and layout logic before chasing pixel-perfect polish.

## Product Screen Shell Guidance

- TrustScope screens may bypass the global marketing `Header` and `Footer` when they represent an in-product experience.
- Example pages may continue to use the existing shared shell unless a screen specifically requires a product shell.
- If a route needs shell bypass behavior, keep the condition centralized in the root shell logic.

## Verification Expectations

- After structural route changes:
  - run `pnpm generate-routes`
- After implementation changes:
  - run `pnpm check`
- After meaningful UI changes:
  - run `pnpm build`
- If a change intentionally leaves residual risk, document that clearly in the handoff.

## Current Working Assumptions

- TrustScope Auth / Security work proceeds one screen at a time.
- Each implemented screen should be reviewable before the next one starts.
- Documentation should capture layout, architecture, data shape, and information structure decisions alongside the code.
