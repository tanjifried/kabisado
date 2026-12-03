# Kabisado: product spec (v1)

Kabisado is a personal study site. Its content comes as **packs** (one per subject) that an AI agent writes from source material: slides, documents or videos. The site is static, works best on a phone, and is hosted on GitHub Pages. It replaces both StudyOS and study-reviewers.

Decided on 2026-11-22 in a grilling session.

## Users

- The owner studies on a phone and a laptop.
- They sometimes share links with classmates. The site is public, and anyone can study without an account.

## Content model

- **Pack**: one subject (`packs/<id>/`). Its manifest is `pack.yaml`, which sets the title, the accent colour, the sources and the lesson order.
- **Lesson**: Markdown in `lessons/<slug>.md`. Source tags `[[src:<source-id>#<loc>]]` render as links:
  - slides: `#12` becomes "Slide 12", plus the slide image when the pack publishes images;
  - documents: `#4` becomes "Page 4";
  - videos: `#03:41` becomes a link that opens the video at that time.
- **Map** (optional): `maps/<slug>.yaml`, flowcharts for a lesson (`MapFileSchema`). Nodes link to lesson headings. Laid out at build time with ELK; the lesson page gets a **Map / Text** toggle, and tapping a box opens its section beside the map (bottom sheet on phones), with "comes from / leads to" links to walk the flow. Authoring rules: `make-pack/map-writing.md`.
- **Diagram** (optional): `diagrams/<id>.svg`, a plain SVG (no scripts) whose labels can be wrapped in `<g data-blank="key">`. A lesson shows one with `[[diagram:<id>]]`; `diagram` questions blank some of its labels.
- **Lesson PDFs**: `npm run pdf:lessons -- <pack> [out-dir]` prints each lesson (cover, text with compact source citations, flowcharts as static diagrams) to `packs/<id>/local/pdf/` by default.
- **Concept**: one thing to know (`questions/<slug>.yaml`). Every concept has **2 or more variants**.
- **Variant**: one way of asking about a concept. Its *kind* fixes the allowed formats:
  - `definition`: multiple choice;
  - `situational`: multiple choice, set in a scenario;
  - `identification`: typed answer, with alternative accepted answers (ignores case and extra spaces);
  - `application`: Pearson-style. Formats are `mcq`, `multi` (choose N), `typed`, `dropdown` (fill blanks in text or code), `tfgrid` (a grid of rows, each True/False, Yes/No or similar), `match` (drag or tap tiles onto targets) and `order` (arrange items) and `diagram` (label the diagram: blanks over a pack diagram, which can be panned and zoomed; tap a numbered blank and pick its label from options).
- Lessons and questions keep the source's wording. Corrections to the source are noted in the explanation.
- Source files that must not be published go in `packs/<id>/local/`, which git ignores.

## Modes

- **Read**: the lesson, with source links. It ends with "Practice this lesson".
- **Practice**: a quiz on one lesson with instant feedback. It uses one variant per concept and prefers variants not yet seen. Partial credit counts toward the score.
- **Learn**: masters **concepts** over a whole subject or chosen lessons.
  - A concept is mastered after **2 correct answers in a row on different variants**.
  - A miss turns the concept into a Retry, which always comes back as a different variant.
  - Only fully correct answers count (no partial credit).
  - Questions come in rounds of up to 7: retries first, then familiar concepts, then new ones. A summary screen shows between rounds.
  - Progress carries over between sessions.
- **Exam**: you choose the number of questions (at most the number of concepts), feedback (instant or after submitting) and an optional timer (off by default). It uses one variant per concept and spreads questions across lessons. Partial credit counts. A submitted exam shows a review of every answer with its explanation and source link.
- Practice, Exam and Learn sessions can be resumed.

## Progress

- Saved in localStorage on each device. **No sync and no export or import** in v1.
- Every answer is logged (`AnswerRecord`) so that v2 can add a cross-subject **Today** review using spaced repetition.

## Screens

- **Home**: subjects, each with its progress.
- **Subject**: lessons with their mastery and best practice score; Learn and Exam with a choice of lessons; resumable sessions.
- **Lesson**: the reading page.
- **Quiz**: one question at a time with large tap targets. Practice, Learn and Exam share the same layout.

## Design commitments

**Chosen design: "Exam Console"** (picked 2026-11-22 from three variants: Paper, Exam Console and Pocket).
- A solid header bar with the subject, "Question X of Y", a timer and a thin progress bar.
- Squared, bordered controls on a clean question panel.
- A fixed bottom bar with Previous / question navigator / Flag or Check / Next.
- Numbered blanks in code questions, and feedback listing which parts are correct.
- Lessons read like documentation, with "On this page" contents.

Reference screenshots are in `docs/screens/`.


- One plain, readable design for every subject. Only the accent colour changes per subject.
- Phone first: 320px and up, a 16px side margin, no sideways scrolling, tap targets of at least 44px.
- Light and dark themes that follow the system setting.
- Installs to the home screen and works offline (an installable web app with a service worker).
- No dashboard clutter.

## Stack

- Astro and TypeScript, with Preact islands for the interactive parts. Static output deployed to `tanjifried.github.io/kabisado/`.
- `src/lib/pack/`: the pack schema (zod), the build-time loader and the checker (`npm run check:packs`).
- `src/lib/engine/`: grading, variant selection, Learn mode and storage. It has no UI code and is covered by tests (`npm test`).

## Authoring

Two skills live in `.claude/skills/`:
- **`make-pack`:** intake questions, then extract (`extract.py` for slides, documents and videos into `packs/<id>/local/`), inventory, lessons, questions and check. Question-writing rules are in `make-pack/question-writing.md`. If the request doesn't specify them, it **asks** which question kinds and formats to use and how many variants per concept (at least 2).
- **`check-pack`:** audits every variant against the source (answer key, single correct answer, wording, citation, fairness) and records the result in `local/check-report.md`.

There is one workflow for all source types. Only the extraction step differs, which is why there aren't separate skills per source type.

## Out of scope for v1

Sync, export and import, accounts, generating questions in the app, the Today review, and migrating content from StudyOS or study-reviewers.
