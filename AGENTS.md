# AGENTS.md

Guidance for coding agents working in this repository.

## Repository overview
- Static marketing/landing site for **BuduTech Services LTD**.
- No framework or package manager is used.
- Primary assets:
  - `/home/runner/work/Budutech.app/Budutech.app/index.html`
  - `/home/runner/work/Budutech.app/Budutech.app/styles.css`
  - `/home/runner/work/Budutech.app/Budutech.app/script.js`
  - `/home/runner/work/Budutech.app/Budutech.app/reviews.json`
  - `/home/runner/work/Budutech.app/Budutech.app/manifest.json`

## Working rules
- Keep changes minimal and scoped to the request.
- Preserve canonical domain usage as `https://budutech.app/`.
- Do not invent missing tracking IDs, credentials, or external account data.
- Keep business facts consistent with existing content (e.g., ratings/review counts unless explicitly updated).

## Validation
- There is no configured lint/test/build pipeline in this repo.
- After edits:
  1. Ensure changed files are syntactically valid (HTML/CSS/JS/JSON as applicable).
  2. Verify referenced local files/paths still exist.
  3. Manually sanity-check key flows in browser (WhatsApp CTA links, reviews loading, navigation anchors).

## Content and style
- Maintain current tone: direct, trust-focused, conversion-oriented.
- Keep accessibility basics intact (alt text, semantic headings, readable link text).
- Prefer editing existing files over introducing new dependencies or tooling.
