# Kareem Hamouda's anime portfolio

Live at [anime-themed-portfolio-rho.vercel.app](https://anime-themed-portfolio-rho.vercel.app).

My portfolio, set in six anime worlds. Pick one and the whole site changes with it: colors, font, background, cursor, sounds, windows, and a small character that follows you down the page.

![The six worlds side by side](./docs/worlds.webp)

Here is what changing worlds looks like:

![The page turning into the Death Note, Steins;Gate and Dragon Ball worlds](./docs/transitions.webp)

Click my photo and it turns into that world's version of me:

![My photo and its six versions: titan, death god, time traveler, swordsman, ninja and super saiyan](./docs/forms.webp)

## The worlds

| World | How it changes | What the photo does | The toy |
| --- | --- | --- | --- |
| Attack on Titan | Lightning, then steam | Lightning strikes and I turn into a titan | Cut the vines that hold a giant together |
| Death Note | Pages turn and the name gets written | A pen writes my name and I become a death god | Write a bug in the note and it gets fixed in 40 seconds |
| Steins;Gate | The screen glitches and the meter spins | Slips to a world line where I'm the mad scientist | Send a message to the past and see the number change |
| Sword Art Online | A tunnel of light | Link start, then I'm a swordsman with two swords | Fight a boss with combos |
| Naruto | A smoke bomb | Smoke clears and there's a giant fox behind me | Repeat the hand signs |
| Dragon Ball | An energy blast | Golden aura, golden hair, one ruined suit | Hold to charge, let go to fire |

Each world also has a small game in the Play section. Click the photo again to turn it back.

The background reacts when the photo changes. The giant leans over the wall and roars, and the dragon flies circles around the frame.

The world picker keeps track of which of the six versions you have found. Find them all and a seventh world opens. I won't say which one.

The little character at the bottom runs as you scroll. You can hover over it, click it, or pick it up and throw it. Each one has its own way of getting home. The Steins;Gate one rewinds time, and the Naruto one leaves a log behind. They have several lines for every moment and never say the same one twice in a row.

Every world has a small game in the Play section. Play all six and a second character joins in each world, with its own ability and lines: a small titan, a detective, a lab member, a fencer, a scroll ninja, an alien warrior or a shark first mate. A button in the dock switches between the two. The second characters are original: Bryn, Fern, Pim, Tilda, Suzu, Bo and Nell.

You can link straight to a world by adding `?theme=` and one of `titan`, `note`, `gate`, `sword`, `ninja` or `saiyan`. The seventh has a link too, but it only works once you have opened it.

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
3. `src/assets/kareem.webp` is the photo, and `src/assets/forms` has one version of it per world. Use the same 4:5 shape and the same pose for all of them, so they line up when they change.
4. `public/Kareem-Hamouda-CV.pdf` is the CV. If you rename it, update `cv` in `profile.ts`.
5. `src/themes/registry.ts` has the text for each world. What the characters say is in `src/components/companion/lines.ts`.

Please swap out my photo, CV and details before you publish.

### Add a world

Add its id to `OPEN_THEMES` and its text to `THEMES` in `src/themes/registry.ts`, its colors and fonts to `src/themes/themes.css`, and its window style to `src/themes/panels.css`. Then add a scene, two characters and their lines, a toy and a transition in the matching folders under `src/components`. TypeScript will complain until every piece is there.

## Contact form

Messages go through [email-sender](https://github.com/KareemEhab/email-sender), a small email API I wrote. To use your own, deploy that repo and set two environment variables:

```bash
MAIL_API_URL=https://your-email-api.vercel.app/send
CONTACT_RECEIVER=you@example.com
```

## Deploy

Import the repo at [vercel.com/new](https://vercel.com/new). It needs no settings. If you host it somewhere else, set `NEXT_PUBLIC_SITE_URL` to your address so search engines and link previews get the right one.

## How it's built

Next.js 16, React 19, TypeScript and Tailwind CSS 4. The motion uses CSS, the Web Animations API and canvas, with no animation library.

The page is prerendered, so all the text is there before any JavaScript runs. Each world's scene, character, toy and transition is a separate download that only happens when you visit that world. The worlds are drawn in SVG or canvas, and the sounds are generated in the browser, so there are no image packs or audio files to load. The second version of my photo loads after the page is ready. Animation stops when the tab is hidden. If your system asks for less motion, the site keeps still.

Sound is off until you turn it on.

I planned it with [Spec Kit](https://github.com/github/spec-kit). The spec, plan and tasks are in [`specs/001-anime-portfolio`](./specs/001-anime-portfolio). For design and motion I followed notes from [Anthropic's frontend-design skill](https://github.com/anthropics/skills), [GSAP's skills](https://github.com/greensock/gsap-skills) and [Emil Kowalski's](https://github.com/emilkowalski/skill).

## Credits

This is a personal fan project and makes no money. Attack on Titan, Death Note, Steins;Gate, Sword Art Online, Naruto, Dragon Ball and One Piece belong to their creators and publishers. The drawings and sounds here were made for this site and are not taken from the shows. The other versions of my photo were made from it with an AI image model (Higgsfield). The fonts come from Google Fonts under the SIL Open Font License.

## Author

Kareem Hamouda, full stack engineer in Cairo

- [LinkedIn](https://www.linkedin.com/in/kareem-hamouda/)
- [GitHub](https://github.com/KareemEhab)
- [My other portfolio, which looks like VS Code](https://vs-code-themed-portfolio-theta.vercel.app/)
