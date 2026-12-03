# Kabisado

Static, phone-first study site built from agent-written packs. Read `docs/spec.md` before changing behaviour.

- `packs/<id>/`: content (`pack.yaml`, `lessons/*.md`, `questions/*.yaml`). Run `npm run check:packs` after any pack edit.
- `src/lib/pack/`: schema, loader and checker. `src/lib/engine/`: grading, selection, Learn mode and storage (no UI; tests in `engine.test.ts`).
- `npm test`, `npm run build` (runs the pack checker first), `npm run dev`.
- Base path is `/kabisado/`. Use `import.meta.env.BASE_URL` for links.
- UI: `src/pages` (Astro), `src/components` (Preact islands: `SubjectConsole`, `quiz/*`), styles in `src/styles`. Design is "Exam Console" (see spec).
- Service worker `public/sw.js` gets its precache list injected at build (`astro.config.mjs`).
- Browser checks: `npm run e2e` against `npx astro preview --port 4321`.
- Lesson flowcharts: `packs/<id>/maps/<slug>.yaml` (layout `src/lib/maps/layout.ts`, viewer `src/components/LessonMap.tsx`). Lesson PDFs: `npm run pdf:lessons -- <pack>`.
- Packs: use the `make-pack` skill to create or extend one, and `check-pack` to audit one.
