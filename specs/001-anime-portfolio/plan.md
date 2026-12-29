# Implementation Plan: Anime portfolio with seven switchable worlds

**Branch**: `001-anime-portfolio` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary
One statically rendered Next.js page. The active theme is a `data-theme` attribute on `<html>`, so colours, fonts, cursors and panel shapes change with CSS alone. Everything that moves (scene, companion, toy, transition, particles, sound) is a client module loaded when needed.

## Technical Context
**Language/Version**: TypeScript 5, Node 22
**Primary Dependencies**: Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, CSS and Web Animations with scroll timelines
**Storage**: localStorage for theme, sound and companion visibility
**Testing**: Vitest for logic, Playwright with installed Chrome for behaviour
**Target Platform**: Current Chrome, Edge, Firefox and Safari; phones and desktop
**Project Type**: Web application
**Performance Goals**: LCP under 2.5 s, 60 fps scroll, theme change under 2 s
**Constraints**: No copied assets, WCAG AA, works at 320 px
**Scale/Scope**: One page, seven open themes and a hidden one

## Constitution Check
| Principle | How the plan meets it | Result |
|---|---|---|
| One world at a time | One attribute drives CSS, one registry drives scripts | Pass |
| Portfolio first | Content is server components; effects are separate layers | Pass |
| Fast by default | Per-theme dynamic imports, one ambient canvas, paused loops | Pass |
| Everyone can use it | Native dialog, buttons and forms; reduced motion paths | Pass |
| Original art, true facts | SVG and Web Audio made here; content from the CV | Pass |

## Project Structure
```text
src/
├── app/            layout, page, metadata files, contact route
├── assets/         photo, one version of it per world, project images
├── components/
│   ├── sections/   server-rendered content
│   ├── scenes/     one hero scene per theme
│   ├── companion/  character art and physics
│   ├── playground/ one toy per theme
│   ├── fx/         transitions, particles, click effects
│   └── ui/         dock, dialog, photo, form
├── content/        profile, projects, experience
├── fonts/          subset fonts
├── lib/            stores, sound, motion helpers
└── themes/         registry and theme CSS
tests/
├── unit/
└── e2e/
```

## Complexity Tracking
No violations.
