# CareConnect agent instructions

## Project scope

CareConnect is a high-fidelity child care directory prototype built with Vite, React, and TypeScript. Work in the existing npm project and preserve the lockfile.

Account creation and prototype persistence use browser-local `localStorage`. Use fictional fixtures for program listings. The supplied Ohio CSV informs mock data, and its filename is currently ignored by Git. Add services or external integrations only when the user requests them.

## Figma is the source of truth

Follow the exact specifications in the shared [CareConnect Figma file](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=351-6383&p=f&t=aVwIYKvmU5pVXc62-0).

- Design System page `351:6383` owns the current foundations. Color scales are in `353:100`, system status colors in `353:282`, and typography in `353:392`.
- Inspect the relevant Figma frame, component, variables, and states before implementing or changing its UI. Keep source node references with token definitions and component specifications so another agent can verify the implementation.
- Match colors, typography, spacing, dimensions, borders, radii, shadows, icons, assets, copy, layout, variants, and interaction states exactly. Implement the responsive behavior specified in Figma.
- JP requires the entire prototype to respond to viewport and container size, including screens drawn as fixed frames in Figma. Match the authored desktop composition at its reference width. Use flexible sizing, wrapping, stacking, and appropriately scoped scrolling at smaller widths so content stays legible and every action remains reachable. Verify phone, tablet, and desktop layouts, including keyboard navigation and zoom.
- Only an explicit instruction from the user authorizes a deviation. Record the instruction and its scope alongside the affected specification. Generic styling guidance, framework defaults, an existing implementation, and personal preference never establish approval for a visual choice.
- When a required specification is missing, contradictory, or inaccessible, identify the exact gap and request the user's direction. Continue independent work that has a defined specification. Keep unverified visual choices out of the approved design system.
- Check implemented screens and states against Figma at the corresponding viewport sizes before describing them as high fidelity. Report any remaining mismatch accurately.

## Using the component library

JP’s library stories deliver individual components, including reusable compositions named in their cards. Keep previews isolated in the component catalog. Demonstrate each component’s variants, controlled inputs and callback payloads there. Build product screens, routes, persistence and multi-step journeys only under the assigned application stories.

Open `/components/` to browse the catalog. It has its own Vite entry in `components/index.html`. Each JP library card in the [epic](docs/jira/CC-100.md#component-library) identifies its source modules. For example, `/components/?story=CC-107` opens the result components. The specimens in `src/pages/library/examples/` show how to use the component APIs.

Use `careConnectTheme` from `src/design-system/theme/care-connect-theme.ts` for V2 surfaces. Its CSS variables and `useTheme()` values share the same Figma sources. The original `/` screen exercises demo account persistence and fictional program listings. Its local scaffold overrides live in `src/app/prototype-theme.ts`. CC-201 owns switching the product entry to the V2 shell.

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
    navigation/components/   Site header, navigation and profile menu
    preferences/components/  Guided steps, child dates and priority ratings
    programs/
      components/            Provider results, maps, profiles, inquiries, comparison and tracking
      data/                  Fictional program fixtures
      model/                 Shared program types within this feature
    search/components/       Search entry, criteria and domain-specific controls
  styles/                    Global reset only
```

- Keep app and page modules focused on composition. Put domain behavior, models, fixtures, and UI inside the owning feature.
- Features may depend on their own modules and on the design system. The design system is independent of features, pages, and application state. Pages compose features through typed props.
- Compose shared primitives for repeated controls. Keep their APIs small and typed, with native HTML semantics and complete interaction states. Introduce abstractions for actual shared behavior.
- Colocate component-specific CSS as `ComponentName.module.css`. Global styles are limited to the reset. Avoid global component selectors and shared stylesheets that every feature must edit.
- Mount the shared `ThemeProvider` through `app/AppProviders.tsx`. Visual primitives consume the provider's semantic CSS variables, and React consumers can read the same theme through `useTheme`.
- Use the shared theme for visual values and colocate the geometry of each authored variant with its component. Keep feature styling semantic and component-local.
- Separate fixture data and storage logic from presentation. Keep components usable through explicit typed props so agents can implement them independently.
- Use direct module imports. Add directories and shared utilities when real code needs them.

## Story assignments and pull requests

Use the [CareConnect V2 epic](docs/jira/CC-100.md) to find the Markdown stories in `docs/jira/stories/`. Each story file records its assignee, dependencies, acceptance criteria, and status.

1. Use the user's stated identity, JP or CZ, to pick up stories with the matching `Assignee`. Ask which assignee to use if the identity is unknown and needed for selection. JP owns the reusable component library. Follow the recorded assignment for each feature story unless the user explicitly changes it.
2. Read the story and its `Requires` and design decision references. Give each story one dedicated feature branch named `codex/<story-id>`, such as `codex/CC-101`. Start a new story branch from the current `origin/main`. Resume the existing branch and PR when continuing a story. Keep each branch and PR scoped to its own story.

   JP requested one combined branch and PR for the reusable component library, CC-101 through CC-112. Use `codex/jp-component-library` for this batch and retain individual card ownership, implementation evidence and review status.
3. Set the story to `In progress` when starting and record progress in its Markdown file. When implementation and verification are ready for review, record the acceptance evidence and set the story to `To be reviewed`.
4. Commit the story's changes and its Markdown update, push the feature branch to `origin`, and open or update a pull request targeting `main`. Include the story ID in the PR title and link the story file and verification evidence in the description.
5. Return the story to `In progress` if review requests changes. Mark it `Complete` once review is accepted, required cleanup is finished, and applicable scope decisions are recorded.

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
