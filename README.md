# Kabisado

A phone-first study site. Each subject is a **pack** of lessons and questions, written by an AI agent from the original slides, documents or videos, keeping the source's wording.

**Site:** https://tanjifried.github.io/kabisado/

- **Read** lessons with links back to the exact slide, page or video timestamp.
- **Practice** a lesson with instant feedback.
- **Learn** a subject until every concept is mastered: 2 correct answers in a row, on different versions of the question.
- **Exam** mode in the Pearson style: choose the number of questions, instant feedback or feedback at the end, an optional timer, flags and a question navigator.

It installs to your home screen and works offline. Progress is saved in your browser on each device.

## Develop

```sh
npm install
npm run dev            # http://localhost:4321/kabisado/
npm test               # quiz engine tests
npm run check:packs    # validate packs
npm run build          # check packs, then build to dist/
```

Browser checks: build, run `npx astro preview --port 4321`, then `npm run e2e`. They need Chromium; set `CHROME_BIN` if it isn't at `/usr/bin/chromium`.

Pushing to `main` deploys to GitHub Pages.

See [docs/spec.md](docs/spec.md) for the product decisions, and `packs/software-engineering/` for an example pack.
