# Conventions

- Goal: the simplest possible app for older users. Two screens only. Large text, high contrast, big buttons, no hidden gestures. Do not add screens or settings without a clear reason.
- Stack: Vite, React, TypeScript, vite-plugin-pwa, Vitest. Local only, no backend.
- Pure date logic stays in `src/lib/retirement.ts` with tests in `retirement.test.ts`. Run `npm test` after any change there.
- Never write em dashes anywhere (UI copy, comments, docs). No emoji as icons.
- Do not run git commands. The owner stages, commits and pushes.
- Wording lives in `src/lib/lines.ts`. Keep it warm and plain.
