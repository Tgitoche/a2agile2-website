# AGENTS.md: start here

This repository is the website for **A2Agile.com**. It is edited by people and by several AI assistants. `CLAUDE.md` imports this file.

## The site in one paragraph

A2Agile is a shared name, not a company. It belongs to three mostly retired friends: **Helene Gidley, Tom Meloche and Tom Bellinson**. The site is their front porch. It shows their favorite projects first, then says how to ask for help: a Product Owner Workshop, peer mentoring, coaching, short foundations classes and talks. The headline is "Embrace change." The voice is "we," dry and funny. The look is maize and blue on warm paper, with three empty chairs and a porch shingle for a logo.

## Before you change anything

1. `git pull` first.
2. Read `docs/decisions-log.md`.
3. Most words live in `src/data/site.ts`. Change them there.
4. Run `npm run build` before you commit. It must finish with no errors.

## Hard rules (do not break without the owners saying so)

- **Never invent a fact, a client, a quotation or a credential.** Every claim has a source in `docs/decisions-log.md`. If you cannot source it, put it in `[BRACKETS]` as a question.
- **Every joke sits on a fact, and points at the three owners.** Never at clients or readers. The jokes on the site are drafts the owners may rewrite.
- **No prices. No schedule. No shopping cart.** Everything is arranged by conversation.
- **No certification, exam-prep or PDU language. No ROI claim or guarantee.**
- **Say "we."** Never "A2Agile Inc." or "A2Agile LLC." There is no entity.
- **The University of Michigan's Block M is not used**, drawn or imitated. The Ann Arbor identity comes from the colors, the "A2" and the shingle.
- **Only the nine colors** at the top of `src/styles/site.css`. Only two typefaces: Young Serif and Source Sans 3.
- **No tracking.** No analytics, cookies or third-party scripts unless the owners decide it and `privacy.astro` is changed in the same commit.
- **Nothing in `archive/` or `docs/` is published.** Most archived posts are Tom Bellinson's writing. Reuse is his call.
- **A new page needs no redirect work**, but a renamed page does: add the old address to `vercel.json`.

## Working agreements

- `main` is the live site. A push to `main` is public within about a minute.
- Keep commits small and say what changed in plain words.
- When you make a design or wording decision, add a dated line to `docs/decisions-log.md` in the same commit.
- Look at a changed page at phone width (about 380px) and desktop width.
- Leave things you were not asked to change alone. If you see a problem outside your task, say so.

## Who is who

- **Tom Meloche** owns the domain, the Google account and the Vercel project.
- **Helene Gidley** and **Tom Bellinson** are equal voices on what the site says. Their word, and Tom's, overrides anything written here.
