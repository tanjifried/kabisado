# Writing questions

The YAML shape is defined by `src/lib/pack/schema.ts`. These are the rules the schema can't enforce.

## Fidelity

- **Correct answers use the source's wording.** You may trim a definition to fit a choice, but don't reword it.
- Every claim a question relies on must be stated at its cited location. If a variant uses a different slide, page or timestamp from its concept, give that variant its own `source`.
- Where the source is wrong, follow the lesson's **Correction:** and note it in the explanation.
- **Videos:** paraphrase, and keep the speaker's terms.

## Distractors

- Take wrong choices from **sibling concepts** in the same lesson: real definitions of other terms, other levels of the same hierarchy, other items from the same list. A learner who confuses neighbouring concepts should fall for them; a learner who knows the material should not.
- Match the correct answer in length, grammar and specificity. The correct answer must not be the longest or the only precise one.
- Exactly one defensible answer per question. Never use "all of the above", "none of the above" or joke options.
- Choice order doesn't matter, because the app shuffles. Set `answer` to the right index.

## By kind

**definition** (`mcq`)
- Ask "What is X?", "Which describes X?" or "X is…".
- The correct choice is the source definition. The distractors are sibling definitions.

**situational** (`mcq`)
- Write an original, concrete scenario with named roles, specific systems and real numbers. It should hinge on the feature that **distinguishes** this concept from its siblings in the source.
- The choices are concept names from the lesson.
- Don't put the answer's key term in the scenario.

**identification** (`typed`)
- The prompt is the source's description or definition, with the term removed.
- `answers` lists the term and every accepted alternative: the abbreviation, the full form, a version with or without the article. Matching ignores case, spacing and trailing punctuation.
- For two-word answers, the prompt may show blanks ("a ____ ____").

**application**: choose the format that fits the material:

| Format | Use for |
|---|---|
| `dropdown` | Completing code, notation, formulas or a key sentence. `templateStyle: code` with a `\|-` block for code. 2–4 blanks, each with 3–4 options. |
| `tfgrid` | Sorting 3–6 items into two categories (`labels: [QA, QC]`), or True/False and Yes/No on statements from the source. |
| `match` | 3–5 terms ↔ descriptions, or examples ↔ categories. Add 1 distractor tile. |
| `order` | Processes, sequences, hierarchies and lifecycle stages. List `items` in the correct order; the app shuffles them. |
| `diagram` | Labelling a pathway, structure or hand-drawn sheet. Needs `diagrams/<id>.svg` with `<g data-blank="key">` around each label that can be blanked. Give each blank 4 options from the same family (enzymes with enzymes, molecules with molecules). Use 3–7 blanks per variant. |
| `multi` | "Which two/three…" from a list in the source. Say "(Choose two.)" in the prompt. |
| `typed` | Computing a result: trace this code, apply this algorithm, convert this value. |
| `mcq` | Reading code or a diagram and picking the outcome. |

## Variants of one concept

- Each variant tests the **same** concept from a different angle. Learn mode needs 2 correct answers on different variants, so variants must not be paraphrases of each other.
- Mix kinds: a definition, a situational and an identification beat three definitions.

## Explanations

- 1–2 sentences: why the answer is right, and what the most tempting wrong choice actually is.
- Keep the source wording.

## IDs and YAML

- Concept ids are unique within the pack, in kebab-case, and start with a short lesson key: `fa-dfa`, `intro-turing-machine`.
- Variant ids are `<concept>-<kind>`, plus `-2` and so on for repeats. Examples: `fa-dfa-def`, `fa-dfa-sit`.
- **Quote** any string containing `: `, a leading `*`, `#`, `[`, `{`, `'` or `"`, or a value YAML treats as non-text (`yes`, `no`, `on`, `off`, `null`, numbers you mean as text).
- Use `|-` for multi-line code.
- Inline Markdown works in prompts, choices and explanations: `` `code` `` and `**bold**`.
