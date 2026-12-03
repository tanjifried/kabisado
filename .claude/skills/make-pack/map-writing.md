# Writing lesson maps (flowcharts)

A lesson can have an interactive flowchart: `packs/<pack>/maps/<lesson-slug>.yaml`. On the site the lesson page shows **Map** and **Text**; tapping a box opens the lesson section it points to beside the map. The format is `MapFileSchema` in `src/lib/pack/schema.ts`; `npm run check:packs` validates it.

```yaml
maps:
  - id: glycolysis                 # kebab-case, unique in the file
    title: Glycolysis
    summary: Glucose to 2 pyruvate in the cytosol.   # optional, one line
    direction: down                # down (default, best on phones) or right
    groups:                        # optional boxes around nodes
      - { id: investment, label: Energy investment phase }
    nodes:
      - { id: glucose, label: Glucose, kind: molecule, section: glycolysis }
      - { id: g6p, label: Glucose 6-phosphate, kind: molecule, group: investment, section: step-1-phosphorylation }
    edges:
      - { from: glucose, to: g6p, label: "hexokinase (−1 ATP)" }
      - { from: g6p, to: ppp, style: dashed, label: to PPP }
```

## What to map

- One map per **process or relationship the learner must see**: a pathway, a cycle, a sequence of steps, a classification tree, a decision path (e.g. "which test is positive?"), or the big picture linking a lesson's parts. Typically 3–6 maps per lesson; start with an **overview** map whose nodes link to the main sections.
- Use the source's terms and arrow labels (enzymes, cofactors, ATP/NADH, reagents, colours).
- Keep labels short (≤ 40 characters). Put explanations in the lesson text, not the box.
- `kind` only styles the box: `molecule` (substrates/products), `enzyme`, `process` (a pathway or phase), `step`, `test`, `result` (a colour or observation), `note` (a side remark, clinical link).
- Cycles are fine (the layout breaks them). Keep each map to about 6–30 nodes; split bigger ones.

## Linking to the text

- `section` is the id of an `##`/`###` heading in the lesson: the heading text lower-cased, with runs of other characters turned into `-` (`## Step 1: Phosphorylation` → `step-1-phosphorylation`; duplicates get `-x`). The checker lists the valid ids if one is wrong.
- Give most nodes a `section`, so tapping them shows the relevant text. Several nodes can share a section.
- Write the lesson first, then the map, so the headings exist.
