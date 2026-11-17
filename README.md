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

## Prototype data

- `src/features/account/` implements a single demo account per browser origin. It saves the name and email in `localStorage` under `careconnect.demo-account`. Use sample details. The **Clear account** action removes the saved profile.
- `src/features/programs/data/sample-programs.ts` contains fictional program fixtures modeled on the locations, program types, rating tiers, and funding fields in the supplied Ohio CSV. The source CSV stays outside the app and Git ignores it by filename.

## Architecture and design authority

Read [AGENTS.md](AGENTS.md) before changing the project. It defines Figma fidelity requirements, module boundaries, and file ownership for parallel work.

The app mounts `AppProviders`, which supplies a typed `ThemeProvider`. Shared controls consume its scoped CSS variables, and `useTheme` exposes the same theme to React consumers. App and page modules compose feature components. Each component owns its CSS module, and the global stylesheet contains only the reset.

The current screen and `src/app/prototype-theme.ts` contain provisional scaffold styling. The [CareConnect Figma design system](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=351-6383&p=f&t=aVwIYKvmU5pVXc62-0) is authoritative for the upcoming semantic tokens and component library pass. Only explicit user direction authorizes a deviation from Figma.
