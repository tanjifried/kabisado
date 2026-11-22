---
name: check-pack
description: Audit a Kabisado pack against its sources for answer keys, source wording, citations, coverage and question quality. Use after making or editing a pack, or when asked to check, review or verify one.
---

# Check a pack

You are the **examiner**: assume every question has a defect until the source proves otherwise. The sources are `packs/<pack>/local/<source-id>/text.md`, plus `slides/` images.

If `local/` is missing (for example on a fresh clone), ask the user for the source files and run the extraction from the `make-pack` skill first. Without the sources, only steps 1 and 4 can run; say so in the report.

## 1. Schema

Run `npm run check:packs`. Fix every error.

Done when the pack passes.

## 2. Every variant

Go through `questions/*.yaml` **variant by variant**. Open the cited location in `text.md` (or the slide image) and check:

1. **Key:** the marked answer is correct according to the source. For multi-part formats, check every blank, row, target and position.
2. **Unique:** no other choice is also defensible from the source, and no distractor is a paraphrase of the answer.
3. **Wording:** the correct answer and the identification prompts use the source's wording. Corrections are flagged in the lesson and in the explanation.
4. **Citation:** the `source` (the variant's, or else the concept's) points to the location that states the fact.
5. **Fair:**
   - the prompt doesn't give away the answer;
   - situational scenarios hinge on the distinguishing feature;
   - typed `answers` include every reasonable alternative;
   - the explanation matches the key.
6. **Variety:** the concept's variants test it from different angles, not as paraphrases.

For packs with 2 or more lessons, offer to run this step as one Sonnet subagent per lesson. Each writes `local/check-<slug>.md`. Merge the parts into the report and spot-check their findings against the source yourself.

Record each variant in `packs/<pack>/local/check-report.md` as `<variant-id>: ok`, or as `<variant-id>: <defect> → <fix>`. Fix the YAML as you go.

Done when every variant id in the pack appears in the report.

## 3. Lessons and coverage

- Every lesson section has a source tag, and the tag points to the location that says it.
- Definitions are verbatim, and video material is paraphrased.
- Every concept in `local/inventory.md` is taught in a lesson and has at least 2 variants.
- Every source location is either used or listed as skipped.

Add the lesson findings to the report and fix them.

Done when inventory, lessons and questions agree.

## 4. Build

Run `npm run check:packs`, `npm test` and `npm run build`. If anything changed in the UI or engine, also run the browser checks: `npx astro preview --port 4321`, then `npm run e2e`.

Done when everything passes.

## Report

Tell the user:
- how many variants you checked;
- each defect found, with its fix;
- anything you couldn't verify (for example a missing source) and why.
