# Kabisado

Static, phone-first study site built from agent-written packs. Read `docs/spec.md` before changing behaviour.

- `packs/<id>/`: content (`pack.yaml`, `lessons/*.md`, `questions/*.yaml`). Run `npm run check:packs` after any pack edit.
- `src/lib/pack/`: schema, loader and checker. `src/lib/engine/`: grading, selection, Learn mode and storage (no UI; tests in `engine.test.ts`).
- `npm test`, `npm run build` (runs the pack checker first), `npm run dev`.
- Base path is `/kabisado/`. Use `import.meta.env.BASE_URL` for links.
