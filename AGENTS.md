# CareConnect agent instructions

## Project scope

CareConnect is a high-fidelity child care directory prototype built with Vite, React, and TypeScript. Work in the existing npm project and preserve the lockfile.

Account creation and prototype persistence use browser-local `localStorage`. Use fictional fixtures for program listings. The supplied Ohio CSV informs mock data, and its filename is currently ignored by Git. Add services or external integrations only when the user requests them.

## Figma is the source of truth

Follow the exact specifications in the shared [CareConnect Figma file](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=351-6383&p=f&t=aVwIYKvmU5pVXc62-0).

- Design System page `351:6383` owns the current foundations. Color scales are in `353:100`, system status colors in `353:282`, and typography in `353:392`.
- Inspect the relevant Figma frame, component, variables, and states before implementing or changing its UI. Keep source node references with token definitions and component specifications so another agent can verify the implementation.
- Match colors, typography, spacing, dimensions, borders, radii, shadows, icons, assets, copy, layout, variants, and interaction states exactly. Implement the responsive behavior specified in Figma.
- Only an explicit instruction from the user authorizes a deviation. Record the instruction and its scope alongside the affected specification. Generic styling guidance, framework defaults, an existing implementation, and personal preference never establish approval for a visual choice.
- When a required specification is missing, contradictory, or inaccessible, identify the exact gap and request the user's direction. Continue independent work that has a defined specification. Keep unverified visual choices out of the approved design system.
- Check implemented screens and states against Figma at the corresponding viewport sizes before describing them as high fidelity. Report any remaining mismatch accurately.

## Current foundation status

The current prototype page exercises demo account persistence and fictional program fixtures. Its appearance predates Figma implementation. `src/app/prototype-theme.ts` holds the existing provisional scaffold values, and prototype component geometry remains provisional as well. These values carry no Figma approval and must not be copied as design authority.

The theme-provider infrastructure and CSS-module boundaries are ready for the Figma-derived semantic tokens and component library pass. During that pass, replace provisional values with verified specifications and update this status. Every new visual decision requires Figma evidence or the user's explicit direction.

## Component-driven architecture

```text
src/
  main.tsx                   React mounting and global reset import
  app/                       Application composition, providers, and shell
  pages/                     Page composition and page-specific layout
  design-system/
    theme/                   Theme contract, context, provider, and useTheme
    components/              Reusable, domain-independent UI primitives
  features/
    account/
      components/            Account UI and its scoped styles
      data/                  Demo account storage and data contracts
    programs/
      components/            Program lists and program item UI
      data/                  Fictional program fixtures
      model/                 Shared program types within this feature
  styles/                    Global reset only
```

- Keep app and page modules focused on composition. Put domain behavior, models, fixtures, and UI inside the owning feature.
- Features may depend on their own modules and on the design system. The design system is independent of features, pages, and application state. Pages compose features through typed props.
- Compose shared primitives for repeated controls. Keep their APIs small and typed, with native HTML semantics and complete interaction states. Introduce abstractions for actual shared behavior.
- Colocate component-specific CSS as `ComponentName.module.css`. Global styles are limited to the reset. Avoid global component selectors and shared stylesheets that every feature must edit.
- Mount the shared `ThemeProvider` through `app/AppProviders.tsx`. Visual primitives consume the provider's semantic CSS variables, and React consumers can read the same theme through `useTheme`.
- Define visual values centrally in the theme. Keep feature styling semantic and component-local. The temporary theme is explicitly supplied by the app until the Figma token pass is complete.
- Separate fixture data and storage logic from presentation. Keep components usable through explicit typed props so agents can implement them independently.
- Use direct module imports. Add directories and shared utilities when real code needs them.

## Working in parallel

- Agree on a bounded task, owned file paths, component exports, props, and dependencies before concurrent edits. Read current changes before starting.
- Assign each component directory or feature area to one writer at a time. Keep shared theme files, app composition, entry points, package files, and root instructions under a single integration owner for each batch of work.
- Feature agents should implement their scoped modules and report integration imports and props. The integration owner wires shared app and page files once the modules are ready.
- If work needs a change in another agent's owned path, coordinate the contract and handoff before editing it. Preserve concurrent work and keep patches focused.
- Use isolated branches or worktrees when concurrent work uses separate checkouts. Resolve overlapping changes deliberately and verify the integrated result.
- Run relevant checks for the changed module and the integrated application. Report changed paths, checks performed, Figma references, and unresolved specification gaps at handoff.

## Verification

Run `npm run lint` and `npm run build` before handing off integrated source changes. For UI or persistence changes, exercise the affected flow through the normal browser entry point, including reload behavior, error states, keyboard access, and relevant viewport sizes. Visual fidelity requires comparison with the corresponding Figma specifications.

Use `npm ci` to install the locked dependencies, `npm run dev` for development, and `npm run preview` to serve the production build locally. Preserve existing working behavior unless the user's request changes it.
