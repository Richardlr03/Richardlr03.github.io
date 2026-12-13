# Portfolio project rules

## Stack & hosting
- React + Vite + TypeScript + Tailwind CSS. Fully static: no backend, no API keys, no secrets in the repo.
- Hosted on GitHub Pages at https://Richardlr03.github.io (repo: Richardlr03.github.io). Vite `base: '/'`.
- Deploy via GitHub Actions (official Pages actions) on every push to `main`.

## Sources
- Design: Stitch project "Richard Tam Portfolio", read via the Stitch MCP. Match its layout, colours, typography and spacing. Convert Stitch HTML into reusable React components — don't copy pages verbatim.
- Content: `content.md` is the ONLY source of text and facts. Never invent projects, numbers, dates or experience. Render TODO items as written and list them in your summary.

## Rules
- Never display an email address or phone number anywhere (including the CV link — flag it if the PDF contains them).
- Responsive (check 375px and 1440px), accessible (semantic HTML, alt text, contrast, keyboard navigation), fast (optimised images, small PDF).
- Keep content in a typed data file (e.g. `src/data/content.ts`) generated from content.md, so updates don't touch components.
- Run `npm run build` and make sure it passes before saying a task is done.
- Commit in small, clearly described steps. Never commit `.env`, keys or `node_modules`.
