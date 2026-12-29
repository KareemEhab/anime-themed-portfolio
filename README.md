# Kareem Hamouda's anime portfolio

My portfolio, set in six anime worlds. Pick one and the whole site changes with it: colors, font, background, cursor, sounds, windows, and a small character that follows you down the page.

![The six worlds side by side](./docs/worlds.webp)

Here is what changing worlds looks like:

![The page turning into the Death Note, Steins;Gate and Dragon Ball worlds](./docs/transitions.webp)

## The worlds

| World | How it changes | What the photo does | The toy |
| --- | --- | --- | --- |
| Attack on Titan | Lightning, then steam | Lightning strike | Cut the vines that hold a giant together |
| Death Note | Pages turn and the name gets written | A pen writes across it | Write a bug in the note and it gets fixed in 40 seconds |
| Steins;Gate | The screen glitches and the meter spins | Slips to another world line | Send a message to the past and see the number change |
| Sword Art Online | A tunnel of light | Link start rings | Fight a boss with combos |
| Naruto | A smoke bomb | Smoke and two clones | Repeat the hand signs |
| Dragon Ball | An energy blast | Golden aura | Hold to charge, let go to fire |

Each world also has a small game in the Play section. Click the photo in any world and it turns into a manga ink print. Click again to turn it back.

The little character at the bottom runs as you scroll. You can hover over it, click it, or pick it up and throw it. Each one has its own way of getting home. The Steins;Gate one rewinds time, and the Naruto one leaves a log behind.

You can link straight to a world by adding `?theme=` and one of `titan`, `note`, `gate`, `sword`, `ninja` or `saiyan`.

## Run it

You need Node 22 or newer.

```bash
git clone https://github.com/KareemEhab/anime-themed-portfolio.git
cd anime-themed-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Makes a production build |
| `npm start` | Serves the production build |
| `npm run check` | Runs the type check, lint and unit tests |
| `npm run test:e2e` | Runs the browser tests in your installed Chrome. Build first |

## Make it yours

You can reuse the code for your own portfolio. These are the files to change:

1. `src/content/profile.ts` has the bio, jobs, education, skills and links.
2. `src/content/projects.ts` has the projects. Put their screenshots in `src/assets`.
3. `src/assets/kareem.webp` and `kareem-ink.webp` are the photo and its ink version. Keep both the same size.
4. `public/Kareem-Hamouda-CV.pdf` is the CV. If you rename it, update `cv` in `profile.ts`.
5. `src/themes/registry.ts` has the text for each world, including what the characters say.

Please swap out my photo, CV and details before you publish.

### Add a world

Add its id and text to `src/themes/registry.ts`, its colors and fonts to `src/themes/themes.css`, and its window style to `src/themes/panels.css`. Then add a scene, a character, a toy and a transition in the matching folders under `src/components`. TypeScript will complain until every piece is there.

## Contact form

Messages go through [email-sender](https://github.com/KareemEhab/email-sender), a small email API I wrote. To use your own, deploy that repo and set two environment variables:

```bash
MAIL_API_URL=https://your-email-api.vercel.app/send
CONTACT_RECEIVER=you@example.com
```

## Deploy

Import the repo at [vercel.com/new](https://vercel.com/new). It needs no settings. If you host it somewhere else, set `NEXT_PUBLIC_SITE_URL` to your address so search engines and link previews get the right one.

## How it's built

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and GSAP.

The page is prerendered, so all the text is there before any JavaScript runs. Each world's scene, character, toy and transition is a separate download that only happens when you visit that world. Everything is drawn in SVG or canvas, and the sounds are generated in the browser, so there are no image packs or audio files to load. Animation stops when the tab is hidden. If your system asks for less motion, the site keeps still.

Sound is off until you turn it on.

I planned it with [Spec Kit](https://github.com/github/spec-kit). The spec, plan and tasks are in [`specs/001-anime-portfolio`](./specs/001-anime-portfolio). For design and motion I followed notes from [Anthropic's frontend-design skill](https://github.com/anthropics/skills), [GSAP's skills](https://github.com/greensock/gsap-skills) and [Emil Kowalski's](https://github.com/emilkowalski/skill).

## Credits

This is a personal fan project and makes no money. Attack on Titan, Death Note, Steins;Gate, Sword Art Online, Naruto and Dragon Ball belong to their creators and publishers. The drawings and sounds here were made for this site and are not taken from the shows. The fonts come from Google Fonts under the SIL Open Font License.

## Author

Kareem Hamouda, full stack engineer in Cairo

- [LinkedIn](https://www.linkedin.com/in/kareem-hamouda/)
- [GitHub](https://github.com/KareemEhab)
- [My other portfolio, which looks like VS Code](https://vs-code-themed-portfolio-theta.vercel.app/)
