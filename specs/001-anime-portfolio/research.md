# Research

- **Theme switching**: CSS variables under `[data-theme]`. A tiny inline script sets the attribute before paint. React context alone would flash the default theme.
- **Scroll motion**: GSAP ScrollTrigger with `scrub`. It is free for all uses, and its official skill notes were followed (transforms only, `quickTo` for pointer tracking, cleanup with `useGSAP`).
- **Transitions**: one full-screen canvas. The View Transitions API was considered, but drawing smoke, lightning or a page of handwriting needs a canvas anyway.
- **Particles**: one canvas with a config per theme, capped by screen size, paused when hidden.
- **Sound**: Web Audio synthesis. No files to download or license.
- **Fonts**: Google Fonts under the Open Font License, cut down to the characters used and served from this site. Only the default theme's fonts are preloaded.
- **Caching**: Cache Components. The page is prerendered; the GitHub star count is a `use cache` function refreshed daily.
- **Email**: a route handler checks input and forwards it to Kareem's existing email API.
- **Design guidance**: Anthropic `frontend-design`, `greensock/gsap-skills` and `emilkowalski/skill`.
