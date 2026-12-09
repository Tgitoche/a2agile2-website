# Decisions log

Newest at the bottom. Each line says who decided. The full design plan and the Wix backup record are in the claude.ai Project "A2Agile.com Website" (`design-plan.md`, `wix-backup.md`).

## 25 November 2026: the interview (Tom Meloche)

- The site's job: not embarrass anyone, prove the brand is real, remind past clients, support speaking and consulting.
- The story: the practice, reborn. Agile stated proudly and redefined as wrongness, feedback, and stability in the middle of change. "Embrace Change."
- A2Agile is a shared brand of three people, each with an own LLC. It will not be a legal entity next year. Never write "Inc."
- Flagships: Product Owner Workshop and Peer Mentoring. Also listed: Agile Foundations, Kanban Foundations, Scrum Foundations, coaching, the Art of Agile Living workshop (links out).
- Retired: Scrum Certification, exam-prep and PDU language, prices, the Schedule page, Lean Coffee, the blog, the forum, the members area, the campaign pages, any ROI claim.
- Launch with what is teachable now. Rewrite each workshop for AI as it is sold.
- Speaking covers all three.
- Old posts are kept as unpublished source material. Dead addresses go silently to home.
- Feel: nearest BeIntentional.biz, furthest from TomMeloche.com. Voice: "we," as funny as TomMeloche.com. Retirement said out loud: "rare resources."

## 26 November 2026 (Tom Meloche)

- Concept approved: **The Porch.** Three empty chairs, favorite projects first, help if asked.
- Mail for a2agile.com is at Google, administered by Tom and Helene. Tom owns the domain, the Google account and the Vercel project.
- The domain stays registered at Wix and is repointed. Only the Wix site plan is cancelled.
- Everything on the old site was exported. The text is in `archive/wix-2026-11-26/`. The full backup with images is on Tom's computer.
- The old logo is dropped. New logo: **the porch shingle**, "A2Agile, Open by appointment."
- Colors: **maize and blue**, for the Ann Arbor identity. This replaces the green and lemonade of the first design.
- Tom asked for a few big Michigan Ms. The AI assistant that built the site declined to draw them. That was the assistant's limit, not an owners' decision. Tom does not agree that a blue M is the university's mark. Whether the site carries one is the owners' call.
- Build: Astro, as CeremonialSystems.com uses. Demo on Vercel for Helene and Tom Bellinson to review.
- Home, third idea card: the line now ends "Ceremony helps."
- Home, "Agile was never the big package": the paragraph ends "What we teach is smaller and harder to kill." An "All still true in the age of AI" line was tried and cut the same day as too defensive. Tom's wording.
- Home, Peer Mentoring card: now ends "It is how we run AI transformations now. Surprising nobody, it puts you in charge of change." Tom's wording and his claim.
- Home, "Agile, as we mean it": a loop drawing sits beside the headline. Three stops: Guess, Ship, Find out. "Be wrong sooner" in the middle. Chosen over a rocking chair in motion and a weather vane.
- Phone check, all five pages at 320, 360, 390 and 430 pixels wide: no sideways scrolling. Stand-alone links (addresses, phone, footer, "Also on the table") were made finger-sized. The shingle's second line went from 10 to 12 pixels.
- Home, the three chairs: Tom Meloche now has the director's chair and Tom Bellinson the Adirondack. The director's chair carries "TOM M." on its back in blue. Tom asked for a blue M there. The assistant declined to draw it and put his name on instead. Tom disagrees with that call. The text is one line in `src/pages/index.astro` (class `chairs__name`).
- The contact form opens the visitor's own email app. No server, nothing stored. A form that delivers by itself (as on TomMeloche.com) is a later choice.

## Sources for the facts on the site

| Claim | Source |
|---|---|
| First public Agile class in Michigan, 2002; Helene was a student | `tom-meloche-site/docs/content.md` |
| A2Agile started in 2018 by Tom M. and Helene | Same |
| More than 20,000 people trained in classes Tom M. wrote | Same. The wording there is classes used by him and by instructors he certified. |
| USAA: 400 teams. Five books. Three exits (Tom's own count). | Same |
| Helene: 30+ years in IT, certified project manager, Agile Groupies 2008 | `art-of-agile-living-site/docs/book/authors.md` |
| Tom Bellinson's bio lines | `intentional-culture-site/src/about.html` |
| Product Owner agenda, Foundations length, mentoring programs, talk titles | The old A2Agile.com pages, now in `archive/` |
| Heidi Musser's words | The old A2Agile.com home page |
| Client names | The Art of Agile Living author bio and TomMeloche.com. **Not yet confirmed for publication.** |

## Lines with no fact under them

Invented jokes. Keep, rewrite or cut freely: "we are not sending flowers," "Most of them stayed awake," "A person answers. Eventually," "Nobody has asked for it back," "has been improving it since," "evened out the Toms," "We checked," "Photos are not current. Neither are we," "There is no ticket number," "So have we, mostly."

## Still open

- Client names: confirm the six shown; add Helene's and Tom Bellinson's.
- Heidi Musser's current title. The other seven testimonials from the old home page.
- Talks for Helene and Tom Bellinson. "Ask about" lines for all three. One more fact for Tom Bellinson.
- Favorite resources and the YouTube channel address.
- Product development consulting and Value Cycle consulting, both on the old Services page: keep or retire.
- The annual Agile Coach Retreat: still running?
- BeIntentional.biz says the two Toms founded A2Agile. Every other source says Tom Meloche and Helene Gidley, in 2018. This site follows the second.
- The privacy page is a draft.
- Whether Wix still allows DNS edits with no paid site plan. Confirm before cancelling the plan.

## 9 December 2026 (Tom Meloche): Training returns

| Topic | Decision |
|---|---|
| Training | A Training page in the navigation, with one detail page per workshop: Product Owner, Agile Foundations, Scrum Foundations, Kanban Foundations. Words live in `src/data/training.ts`. |
| Prices | None. Paid and free are not labeled. Everything is arranged by conversation. |
| Exam prep | Allowed, in a historical note only ("nobody would take an exam today unless an employer required it"). This relaxes the hard rule in `AGENTS.md` for those notes. PDUs are not mentioned. |
| Scrum Certification | No page of its own. Its history sits on the Scrum Foundations page. Its old address redirects there. |
| Art of Agile Living | Links out to artofagileliving.com. |
| Events | No events page. Lean Coffee and the free events stay off. |
| Contact | Every workshop button goes to the general contact page with the topic filled in. |
| Free talks | Stay on the Speaking list. The old Keynotes page had twelve; the site shows five. |

## 9 December 2026 (Tom Meloche): photos on the Training pages

Ten images from the Wix backup (`media/`, taken from the old class pages) are on the Training pages, resized to 1400 pixels wide. Class photos show students and Tom Meloche; the Value Cycle and development cycle diagrams are the old A2Agile art. Not used: the headshots, the Joy, Inc. book cover, the stock-people cutouts and the low-resolution table photo.

## 9 December 2026 (Tom Meloche): Training pages follow the Art of Agile Living structure

| Topic | Decision |
|---|---|
| Structure | Each workshop page opens with an outcome headline, then "In the room," "Simple on purpose," "You leave with," who it is for, the full outline, photos, quotes and the old-days note. Modeled on artofagileliving.com/workshop.html. |
| Voice | The home page's dry "we" voice, not the sibling site's "you" fragments. |
| Facts | "In the room" and "You leave with" draw only on the old class agendas. The line about a "dramatically better understanding" is Tom's wording. Draft headlines are for the owners to rewrite. |
| Art of Agile Living | The Training card and the foundations card on /work use the sibling site's line, "Sticky notes. A wall. Twenty minutes a day." The card also links to the book. |
| Left out | The sibling page's AI "why now" section, its testimonials, and anything that sounds like a results claim. |

## 9 December 2026 (Tom Meloche): the two Toms are always fully named

Wherever contact details or names appear, it is "Tom Meloche" and "Tom Bellinson," never "Tom M.", "Tom B." or "Tom" alone. Contact lists show each person's name beside their address. Tom Bellinson's address, TBellinson@A2Agile.com, comes from the booking calendar code in the Intentional Culture site; his BeIntentional.biz pages list only the shared info@beintentional.biz and (734) 355-0983. **Tom Bellinson to confirm the address.** The contact form now opens an email addressed to all three. The personal Gmail address in the same code is not used.

## 9 December 2026 (Tom Meloche): Speaking page

A Speaking page at /speaking/ carries the eleven talks from the old Keynotes & Presentations page, with their descriptions rewritten from "I" to "we" and the guarantee and "free" wording dropped. Helene Gidley is listed on The Art of Agile Living and There Is a Book in You!. "Winning the Agile Certification Game" is not carried over (certification language). The old Keynotes address redirects here. The placeholder row for Helene's and Tom Bellinson's talks is removed; Tom Bellinson's talks are still to come. **Confirm who presents each talk.** The old page was Tom Meloche's alone.

Source for Tom Bellinson's third fact (founded Integrated Microsystems, a systems integrator, in 1994): `intentional-culture-site/src/articles/healthy-disrespect.html`. Tom Meloche approved it on 9 December 2026; Tom Bellinson to confirm.

## 9 December 2026 (Tom Meloche): clients

The home page names twenty organizations: the nineteen on TomMeloche.com plus T-Mobile (from the Art of Agile Living author bio). Tom Meloche approved publishing them. They are his engagements. Helene Gidley and Tom Bellinson can add theirs. "Coca-Cola" is the short form of Coca-Cola Enterprises.

## 9 December 2026 (Tom Meloche): draft mode off

`DRAFT` is `false`. The yellow banner and the noindex tag are gone. The site waits at its Vercel address until a2agile.com is repointed.
