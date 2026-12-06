# THE BOOP REVIEW

A living, editorial computing monograph about **BOOP** — the Behavioral Orchestration & Operations Platform that lets pets run and control their own AI agents. Fourteen folios: a systems-drawing cover, an editor's letter, the purpose of the platform, its input layer, architecture, tools and spend governance, memory, consent model, SDK reference, benchmarks, field reports, plans, changelog/postmortem and a field guide.

**Read it:** https://mojomast.github.io/boop-review/

Dark mode ("Darkroom") is the default stock. Cream and Blueprint are in **Options**.

## Run locally

The published edition is a plain static site (GitHub Pages serves the repository root; `.nojekyll` is present). Any static file server works; the bundled Node server only adds security headers.


```bash
npm install          # only needed for screenshots (puppeteer-core)
npm start            # http://127.0.0.1:4173
npm test             # content + server tests
npm run check:syntax
npm run shots        # dark-mode screenshots into ./shots (needs a system Chrome; set CHROME_BIN to override)
node scripts/pages-check.mjs http://127.0.0.1:8765/boop-review/   # headless check of a static subpath deployment
```

Node 22+. The site itself has **zero runtime dependencies**: static HTML/CSS/ES modules plus a small hardened Node file server. Fonts load from Google Fonts with system fallbacks.

## Layout

| Path | Role |
| --- | --- |
| `index.html` | Shell: running header, reader controls, finder dialog |
| `site.css` | Design system (tokens, three paper stocks, every folio composition) |
| `js/content.js` | Editorial source of truth (species, tools, benchmarks, plans, FAQ…) |
| `js/spreads.js` | One template per folio |
| `js/widgets.js` | The living instruments (cover plate, intent decoder, tail telemetry, request tracer, spend governor, decay explorer, autonomy ladder, BoopGate, audit tail, SDK tabs, field-report tabs) |
| `js/page-reader.js`, `page-reader.css` | Full-screen 3-D page-turn reader (adapted) |
| `server.mjs` | Allowlisted static server with security headers (adapted) |

## Foundation

Built on the design and code foundation of [`mojomast/ussysite6`](https://github.com/mojomast/ussysite6) (MIT): the paper-stock tokens, six-family type system, running header/crop-mark chrome, SVG kit, page reader and server. All content, folio compositions, widgets and the cover plate are new.

## License

MIT © 2026 Kyle Durepos. See `LICENSE`.
