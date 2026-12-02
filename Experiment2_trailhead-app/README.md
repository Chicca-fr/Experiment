# Trailhead Hiking Club

A single static page for a (fictional) student hiking club, built with Vue 3 + Vite for
Experiment 2 of IN3288 Web Front-End Design.

## What's here

- A hero section, an "About the club" blurb with stats, an upcoming-hikes list with a
  difficulty filter (Vue reactivity: `ref` + `computed`), a photo gallery and a "Join us" info
  panel.
- No back end, no database, no login — this experiment is a single display page only, as the
  manual specifies.

## Install and run

```bash
npm install
npm run dev      # starts a local dev server, prints the address to open
npm run build    # builds the production files into dist/
```

## Project structure

```
src/
  App.vue                  shell: header, nav, footer, assembles the sections
  components/
    HeroSection.vue
    AboutSection.vue
    HikesSection.vue       the filterable upcoming-hikes list
    GallerySection.vue
    ContactSection.vue
  assets/                  hand-drawn SVG illustrations (no external images used)
  style.css                global colour variables and resets
```

## How the agent helped

This page was built with Claude as the coding agent, following the experiment's process:
I described the theme and requirements in a prompt, reviewed the generated page, and sent two
follow-up prompts to refine it. The full prompt record is in `PROMPTS.md`.
