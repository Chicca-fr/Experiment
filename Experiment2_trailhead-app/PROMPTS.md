# Prompt record — Experiment 2 (Vue front-end page)

This is the record of the prompts I used to build this page with Claude as the coding agent,
kept here for the experiment report's Discussion section.

## Initial prompt

> Build me a single static page with Vue 3 + Vite for a student hiking club called
> "Trailhead Hiking Club". No back end, no database, no login/registration — just a page
> people land on. I want: a hero section with the club name and a short welcome line; an
> About section with a short history and a few stats (members, hikes last year, difficulty
> levels); an "Upcoming Hikes" list — each with a name, date, distance and difficulty
> (Easy/Moderate/Challenging) — rendered from an array, not hard-coded HTML per item; a small
> photo gallery (use simple illustrations, I don't have real photos); and a "Join us" section
> with meeting time/place and contact info, no sign-up form. Keep the colour palette
> outdoorsy — greens and an accent warm colour. Make it responsive down to phone width.

**Result:** a first working version with all five sections, a flexbox header with a sticky
nav, a CSS-grid hero, the hikes list rendered with `v-for` from a `ref` array, a 3-photo CSS
grid gallery, and a `@media (max-width: 700px)` breakpoint collapsing the two-column sections
to one column. See `final_desktop.png`'s predecessor, `v1_desktop.png`, in the screenshots
folder.

## Follow-up prompt 1 — visual polish

> This looks good structurally but two things bother me: the three gallery illustrations all
> look like the same green mountain, so the gallery doesn't feel varied — make them visually
> distinct (different scene/colour each). Also the "Join Us" section blends into the page
> background, I want it to stand out a bit, and the hike cards feel static — add a subtle
> hover lift on the cards and gallery photos.

**Result:** replaced the three gallery SVGs with a lake view, a sunset ridge and a dense
forest so each reads as a different place; gave `.contact` its own soft-green background and
rounded corners so it visually separates from the page background; added
`transform: translateY(-3px/-4px)` + shadow transitions on hover for both the hike cards and
the gallery photos.

## Follow-up prompt 2 — add real interactivity

> Since this is the Vue experiment, I'd like at least one piece of real client-side
> interactivity rather than just a static list. Add a difficulty filter above the hikes list
> (All / Easy / Moderate / Challenging) that actually filters the array when clicked, and
> handle the case where a filter has no matching hikes. Also on mobile the difficulty tag on
> each hike card was wrapping in an odd spot — please fix that too.

**Result:** added `activeFilter` (a `ref`) and `visibleHikes` (a `computed` built from it), a
row of filter buttons that highlight the active one, an empty-state message
("No easy hikes scheduled right now…") when a filter matches nothing, and `flex-wrap: wrap`
with a small gap on `.hike-card` so the tag drops cleanly below the title on narrow screens
instead of being forced onto one cramped line.

## Problems noticed while reviewing

- The very first build looked fine in isolation, but putting all three gallery SVGs side by
  side exposed how similar they were — something that is obvious once you see the whole page
  rendered, but easy to miss while writing one component at a time.
- The filter's empty state was not something I asked for explicitly in the second prompt —
  the agent added it on its own, and it was worth keeping, since without it, filtering to a
  difficulty with zero matches left a confusingly blank list.
