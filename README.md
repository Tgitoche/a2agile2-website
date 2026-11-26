# a2agile2-website

The website for A2Agile.com: the shared porch of Helene Gidley, Tom Meloche and Tom Bellinson.

Three mostly retired friends. Their favorite projects first. Help for the right problem.

It is a static site built with [Astro](https://astro.build). No database, no server code, no tracking.

## Run it

Needs Node 22.

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # writes the finished site to dist/
```

## What is where

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | Almost all the words: books, links, workshops, talks, people, history. Start here. |
| `src/pages/` | Home, Work with us, The three of us, Contact, Privacy, and the not-found page |
| `src/layouts/Base.astro` | The header, the closing band and the footer, once, for every page |
| `src/components/Shingle.astro` | The logo |
| `src/styles/site.css` | Colors, type and every style |
| `public/assets/` | Photos and book covers |
| `vercel.json` | Where the old Wix addresses now go |
| `archive/wix-2026-11-26/` | The old site's 116 posts and 38 pages as Markdown. Not published. Source material. |
| `docs/` | Decisions and the reasons for them. Not published. |

Only `dist/` is ever on the web. `archive/` and `docs/` never are.

## Change something

- **Words:** edit `src/data/site.ts`. Text in `[BRACKETS]` is a question for one of the owners, not copy.
- **A workshop, a talk, a person:** each is one entry in `src/data/site.ts`.
- **A color:** the nine values at the top of `src/styles/site.css`.
- **An old address:** add a line to `vercel.json`.

## Draft mode

`DRAFT` in `src/data/site.ts` is `true`. While it is, every page shows a yellow draft banner and asks search engines not to list it. Set it to `false` on the day a2agile.com points here.

## Read before changing the site

`AGENTS.md` has the rules. `docs/decisions-log.md` has what was decided and when.
