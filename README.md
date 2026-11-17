# CareConnect

CareConnect is a child care directory prototype built with Vite, React, and TypeScript.

## Local development

Use Node.js 24 LTS and npm. Install the locked dependencies and start Vite.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` to check the source and `npm run build` to type-check and bundle the app. Run `npm run preview` after building to serve `dist/` locally.

## V2 implementation

Use the [Markdown epic and stories](docs/jira/CC-100.md) for assignments and progress. The [reusable component inventory](docs/high-fidelity-v2-components.md) and [user jobs and frame matrix](docs/high-fidelity-v2-jtbd.md) link the work to Figma.

Open `/components` in the running app to browse JP's library. Select a story to try its controls, or choose **Open example** to view it at the full viewport width. Each component story has a direct URL, such as `/components/CC-109` for profiles and reviews. The [interactive examples](src/pages/library/examples) demonstrate the imports, typed props and event handlers that feature owners can use.

## Prototype data

- `src/features/account/` implements a single demo account per browser origin. It saves the name and email in `localStorage` under `careconnect.demo-account`. Use sample details. The **Clear account** action removes the saved profile.
- `src/features/programs/data/sample-programs.ts` contains fictional program fixtures modeled on the locations, program types, rating tiers, and funding fields in the supplied Ohio CSV. The source CSV stays outside the app and Git ignores it by filename.

## Architecture and design authority

Read [AGENTS.md](AGENTS.md) before changing the project. It defines Figma fidelity requirements, module boundaries, and file ownership for parallel work.

The app mounts `AppProviders`, which supplies a typed `ThemeProvider`. Shared controls consume its scoped CSS variables, and `useTheme` exposes the same theme to React consumers. App and page modules compose feature components. Each component owns its CSS module, and the global stylesheet contains only the reset.

The V2 component library uses the [Figma-derived theme](src/design-system/theme/care-connect-theme.ts). It follows the authored desktop frames and adapts to narrower viewports, including screens drawn without auto layout. The original `/` demo uses its scaffold styling while [CC-201](docs/jira/stories/CC-201.md) owns the application route and theme handoff. Use the [CareConnect design system](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=351-6383) as the visual authority.
