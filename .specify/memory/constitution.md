# Anime Portfolio Constitution

## Core Principles

### I. One world at a time
Every colour, font, cursor, sound, effect and character on screen MUST belong to the active theme. Themes never mix, except inside the theme picker and during a transition.

### II. The portfolio comes first
A recruiter MUST be able to read who Kareem is, open a project, download the CV and send a message without touching any of the anime features. All content MUST be in the server-rendered HTML.

### III. Fast by default
Continuous animation MUST use only transform and opacity, or a single shared canvas. Loops MUST stop when the tab is hidden or the element is off screen. Theme code that is not needed for the first view MUST load on demand.

### IV. Everyone can use it
Every control MUST work with a keyboard and have a name. Text MUST meet WCAG AA contrast in every theme. `prefers-reduced-motion` MUST turn off ambient and large motion. Sound MUST be off until the visitor turns it on.

### V. Original art, true facts
All drawings and sounds MUST be made for this project; no copied frames, logos or audio. Career facts MUST come from Kareem's CV. Copy MUST read like a person wrote it.

## Quality Gates
Type check, lint, unit tests and a production build pass before each push. Browser tests cover all six themes on desktop and phone widths.

## Governance
This document wins over the spec and plan when they disagree. Changes need a version bump and a note in the commit.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29
