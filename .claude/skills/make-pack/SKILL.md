---
name: make-pack
description: Make a Kabisado study pack, or add lessons to an existing one, from slides, documents or videos. Use when asked to make or add a subject, pack, reviewer, lessons or questions from source material.
---

# Make a pack

A pack is one subject in `packs/<id>/`. Its format is defined by `src/lib/pack/schema.ts`, which is the source of truth; `packs/software-engineering/` is a worked example. The pack is built from the **sources**, in their own wording: the learner is studying for an exam on exactly this material.

Work through the steps in order. Each one ends on its completion criterion.

## Parallel work

The work splits cleanly by source and by lesson, so fan it out to subagents once the user agrees in intake. You stay the **lead**: you own intake, `pack.yaml`, the merge into one consistent pack, and `check-pack`.

| Job | Model | One helper per |
|---|---|---|
| Extract a source, read slide images, and report what the source covers | Haiku | source |
| Inventory, lesson and questions for one lesson (steps 3–5) | Sonnet | lesson |
| `check-pack` step 2 audit of one lesson's variants | Sonnet | lesson |

- Give each helper the paths it owns, the agreed intake answers, and a pointer to this skill and [question-writing.md](question-writing.md). Each helper writes only its own files: `local/<source-id>/`, `lessons/<slug>.md`, `questions/<slug>.yaml`, or a `local/inventory-<slug>.md` / `local/check-<slug>.md` part. The lead merges the parts.
- Use the host's subagent tool with an explicit model (Claude Code: `Agent` with `model: haiku` or `sonnet`; T3: `delegate_task`).
- Concept and variant ids must be unique across the whole pack. Prefix ids with a short lesson key (`fa-dfa-def`) so parallel lessons can't collide.
- **Review every helper's output against the source yourself.** A helper can be wrong, and the pack is only as trustworthy as the lead's check.

## 1. Intake

Read what the user gave you, then ask **one numbered round** covering every open question below, each with your recommended answer, so "yes" accepts them all. Skip a question only when the user already answered it. Wait for the answers.

1. **Pack:** a new pack (propose `id`, title and a hex accent colour) or an existing one (which).
2. **Lessons:** how the sources map to lessons. Recommend one lesson per slide deck, document chapter or video, in teaching order.
3. **Question kinds:** which of these to write for each concept:
   - **definition:** multiple choice, "What is X?";
   - **situational:** multiple choice, a scenario that applies X;
   - **identification:** typed answer, given the description;
   - **application:** Pearson-style.

   Recommend definition and situational for every concept, identification for terms, names and dates, and application wherever the source has a process, classification, code or notation.
4. **Application formats:** which of `mcq`, `multi` (choose N), `typed`, `dropdown` (fill blanks in text or code), `tfgrid` (rows × 2 labels), `match` and `order`. Recommend all that fit the material.
5. **Variants per concept:** at least 2. Recommend 3.
6. **Coverage:** every examinable term, name, date and process, or key definitions only. Recommend every one.
7. **Slide images:** keep them local, or publish them. The repo and site are public, so publishing makes the slides public. Recommend local.
8. **Helpers:** whether to split the work across cheaper subagents (see [Parallel work](#parallel-work)). Recommend helpers when there are 2 or more sources or lessons, and name the plan: which model gets which source or lesson.

Done when every applicable question has an answer from the user.

## 2. Extract

For each source, pick a short source id (kebab-case) and run:

```sh
python3 .claude/skills/make-pack/extract.py slides <pack> <source-id> <file.pptx|.pdf>
python3 .claude/skills/make-pack/extract.py doc    <pack> <source-id> <file.docx|.pdf|.txt|.md>
python3 .claude/skills/make-pack/extract.py video  <pack> <source-id> <youtube-url|media file> [--lang en|tl|auto]
```

- Each command writes `packs/<pack>/local/<source-id>/text.md`, with one `## <location>` per slide, page or transcript minute.
- `local/` is git-ignored. Raw sources, transcripts and working notes stay there.
- For a video with no captions, the script transcribes it locally, which is slow. Use `--lang tl` or `--lang auto` for Taglish.
- Slides get `slides/slide-NN.jpg` and documents get `pages/page-NN.jpg`. Read every image whose text is thin or missing (figures, diagrams, tables, screenshots). The image *is* the source there.

Done when every source has a `text.md` and you have read all of it.

## 3. Inventory

Write `packs/<pack>/local/inventory.md`: one row per **concept** (one thing to know), grouped by lesson. Each row has:
- the concept id;
- the source location (`<source-id>#<loc>`);
- the source's exact wording for it;
- the question kinds you plan for it.

Then list every source location you are **not** using, with the reason (agenda slide, title slide, discussion prompt, off-topic, duplicate).

Done when every slide, page or transcript section appears either in a concept row or in the skipped list. Coverage is checkable from this file alone.

## 4. Lessons

Write `lessons/<slug>.md` with frontmatter `title` and `summary`.
- Teach the concepts in the source's order and **wording**: definitions verbatim, connective text minimal.
- Add a source tag `[[src:<source-id>#<loc>]]` after every paragraph, list or table drawn from that location. Slides cite a number, documents a page number or heading, videos a timestamp `mm:ss`.
- Tables suit comparisons (QA vs QC). Lists suit enumerations.
- **Videos:** paraphrase in clear English and never copy the transcript, but keep the speaker's technical terms. Link timestamps generously.
- **Source errors:** keep the source's wording and add the fix with **Correction:**, for example "Correction: the slide says 32 rounds; Blowfish uses 16."

New pack: also write `pack.yaml` (sources, lesson order). A slides or doc source gets `url` only if a public link exists. If the user chose to publish slide images, copy them to `public/packs/<pack>/<source-id>/` and set `images: <source-id>`.

Done when every inventory concept is taught in a lesson and every section carries a source tag.

### Maps

If the lesson has processes, pathways, cycles or classifications, add `maps/<slug>.yaml` following [map-writing.md](map-writing.md). Done when every process in the lesson has a map and most nodes link to a lesson section.

## 5. Questions

Read [question-writing.md](question-writing.md), then write `questions/<slug>.yaml`, one per lesson, with the kinds, formats and variant count agreed in step 1.

Done when every inventory concept has its agreed variants, at least 2 each.

## 6. Check

Invoke the `check-pack` skill on the pack and fix everything it finds.

Done when `check-pack` reports a clean pass.

## 7. Finish

- Run `npm test` and `npm run build`. Both must pass.
- Commit the pack (never `local/`).
- Report to the user:
  - lessons, concepts and variants per kind and format, from `npm run check:packs`;
  - the skipped source locations;
  - any corrections you made to the source.
- Pushing to `main` publishes the site. Push only when the user says so.
