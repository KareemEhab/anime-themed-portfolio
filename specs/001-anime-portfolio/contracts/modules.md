# Module contracts

- `requestTheme(id, origin?)` in `src/lib/theme-store.ts` asks for a theme. The transition layer calls `commitTheme(id)` while the screen is covered.
- `burst({ x, y, power })` in `src/lib/bus.ts` draws the theme's click effect at a screen point.
- `play(name)` in `src/lib/sound.ts` makes a sound if sound is on. Names: `tap`, `open`, `close`, `whoosh`, `special`, `hit`, `grab`, `throw`, `success`.
- `POST /api/contact` takes `{ name, email, subject, message, website }`. 200 `{ ok: true }`, 400 `{ ok: false, errors }`, 502 `{ ok: false, error }`.
- Scenes, companions and toys are default exports loaded by theme id.
