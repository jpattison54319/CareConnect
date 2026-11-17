# CareConnect

CareConnect is a child care directory prototype built with Vite, React, and TypeScript.

## Local development

Use Node.js 24 LTS and npm. Install the locked dependencies and start Vite.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` to check the source and `npm run build` to type-check and bundle the app. Run `npm run preview` after building to serve `dist/` locally.

## Prototype data

- `src/features/account/` implements a single demo account per browser origin. It saves the name and email in `localStorage` under `careconnect.demo-account`. Use sample details. The **Clear account** action removes the saved profile.
- `src/features/programs/sample-programs.ts` contains fictional program fixtures modeled on the locations, program types, rating tiers, and funding fields in the supplied Ohio CSV. The source CSV stays outside the app and Git ignores it by filename.

The next design pass will use the shared [CareConnect Figma design system](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=351-6383&p=f&t=aVwIYKvmU5pVXc62-0) for semantic tokens and reusable components.
