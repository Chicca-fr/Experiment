# Experiment 1 — A static website with HTML, CSS and JavaScript

**Theme:** Trailhead Hiking Club — a student hiking club. The same club is used again in
Experiment 2 (Vue page) and Experiment 3 (Express API), so the four experiments read as one
project rather than four unrelated exercises.

**Type:** verification experiment · no framework, no build step, no dependencies.

## What is in this folder

```
Experiment1_mysite/
├── index.html      home page: hero, about + aside, next walks, JS trail log, gallery
├── table.html      season schedule: table with colspan and rowspan, embedded <style>
├── form.html       membership form: every control type, labels, validation, inline style
├── css/styles.css  the single external style sheet for all three pages
├── js/main.js      navigation state, trail-log rendering, back-to-top button
└── images/         logo.svg, hero.svg and three trail illustrations
```

## How to run it

No server is required — but open it through one anyway, so that relative paths and the
Network panel behave exactly as they will when the site is uploaded.

```bash
cd Experiment1_mysite
python3 -m http.server 5173
# then open http://localhost:5173
```

Or simply open `index.html` in a browser (`file://` works for everything except nothing —
there are no fetch calls in this experiment).

## Where each manual step is implemented

| Step | Where to look |
|---|---|
| 1 · folder + tooling | this folder; `css/`, `js/`, `images/` |
| 2 · skeleton | `index.html` lines 1–20: DOCTYPE, `<html lang>`, `charset`, `viewport`, `<title>` |
| 3 · markup | `index.html`: `h1`–`h3`, `p`, `ul`/`ol`/`li`, `em`, `strong`, `abbr`, `cite`, `code`, `time`; semantic `header`/`nav`/`main`/`section`/`article`/`aside`/`footer`; escapes `&amp; &lt; &gt; &copy; &nbsp;` |
| 4 · images | `img` with real `alt`, explicit `width`/`height`; `css/styles.css` `.hero-media` clips oversized art |
| 5 · table + form | `table.html` (`caption`, `thead`, `tbody`, `tfoot`, `rowspan="2"`, `colspan="2"`, `colspan="6"`); `form.html` (text, email, tel, textarea, radio group, checkbox group, select, submit, reset; every control has a `label for`) |
| 6 · CSS attachment + selectors | external `<link>` on all pages; embedded `<style>` in `table.html`; inline `style` once in `form.html`. Selectors: element, `.class`, `#id`, descendant, child (`>`), attribute (`a[href^="#"]`), `:hover`, `::first-line` |
| 6 · cascade + specificity | `styles.css` section 10 — two `.tag` rules with equal specificity (last wins) and `.hike-meta .tag` vs `#hikes .tag` (id wins) |
| 6 · units + colours | `rem` for type and spacing, `px` for hairlines and the hero frame, `%`/`vw`/`vh` in the responsive block; `#rrggbb`, `rgb()`, `hsl()` in `:root` |
| 7 · box model | universal `box-sizing: border-box`; `.hero-media` fixed height + `overflow: hidden` + `border-radius`; gradients on header and footer |
| 8 · layout | `.nav-list` flexbox (`justify-content`, `align-items`, `gap`, `flex-wrap`); `.layout` grid with `grid-template-columns/rows/areas` and `grid-area`; badge `position: absolute` inside `.stat-card { position: relative }`; `.back-to-top { position: fixed }`; `@media (max-width: 820px)` |
| 9 · motion | `.nav-link` transition; `.btn-primary:hover` uses `translateY` **and** `scale`; `.gallery-item:hover img` uses `scale` **and** `rotate`; `@keyframes fade-in` on `.hero` |
| 10 · JavaScript | `js/main.js`: `querySelector`/`querySelectorAll`, class changes, `addEventListener`, `walks[]` array of objects rendered in a loop, new entry appended on click |
| 11 · links + debug | cross-page links in the header and footer, internal link `href="#trail-log"`, `defer` on the script tag |

## Checks worth running before submitting

1. Every page: Console empty, Network panel has no red 404 row.
2. `table.html`: the two header rows line up over the six body columns.
3. `form.html`: submitting empty shows the browser's own "Please fill out this field".
4. Narrow the window below 820px: one column, nav wraps, no horizontal scrollbar.
5. Click "Add a walk I did": a new log entry appears and the status line changes colour.
6. Scroll down: the round back-to-top button fades in.

## Notes

- `js/main.js` is shared by all three pages and guards every lookup, so a page without the
  trail log simply skips that block.
- The back-to-top button is created in JavaScript rather than written into three HTML files;
  it is the `position: fixed` demonstration required by Step 8.1.
