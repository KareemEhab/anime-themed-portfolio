# Feature Specification: Anime portfolio with seven switchable worlds

**Feature Branch**: `001-anime-portfolio`
**Created**: 2026-12-29
**Status**: Ready
**Input**: "A very cool anime portfolio with optimized animations, sound effects, a companion character to play with, a photo that reacts to clicks, themed cursors and modals, and themes for Attack on Titan, Death Note, Steins;Gate, Sword Art Online, Naruto and Dragon Ball, with a special transition and font for each."

## Clarifications

### Session 2026-12-29
Kareem asked for the recommended option to be taken every time.

- Q: Which theme loads first? A: Attack on Titan, his favourite. The last choice is remembered.
- Q: One page or several? A: One page. Projects open in a dialog.
- Q: Does sound play on load? A: No. It is off until switched on, then remembered.
- Q: Where does art come from? A: Original SVG and canvas drawings inspired by each show. No copied assets.
- Q: What happens with reduced motion? A: Themes change with a short fade, ambient effects stop, the companion stands still.
- Q: How are messages sent? A: Through the email API Kareem already runs for his VS Code portfolio.

## User Scenarios & Testing

### User Story 1 - Learn about Kareem (Priority: P1)
A recruiter opens the site, understands who Kareem is and what he builds, opens a project, downloads the CV and gets in touch.

**Why this priority**: This is what a portfolio is for.
**Independent Test**: With every effect removed, the page still shows all content and the contact form works.

**Acceptance Scenarios**:
1. **Given** the page loads, **When** the first view appears, **Then** name, role, location and the main actions are visible.
2. **Given** the projects section, **When** a project is chosen, **Then** a dialog shows its details and links, and Escape closes it and returns focus.
3. **Given** the form has a mistake, **When** it is sent, **Then** the field says how to fix it and nothing is sent.

### User Story 2 - Change worlds (Priority: P1)
A visitor picks an anime and the whole site becomes that world after a transition made for it.

**Why this priority**: It is the main idea of the site.
**Independent Test**: Pick each theme in turn and check colours, font, scene, cursor and transition.

**Acceptance Scenarios**:
1. **Given** any theme, **When** another is picked, **Then** its own transition covers the screen and the new theme is in place when it clears.
2. **Given** a saved theme, **When** the page is reloaded, **Then** that theme shows from the first paint.
3. **Given** a link with `?theme=ninja`, **When** it is opened, **Then** the Naruto theme loads.

### User Story 3 - Play with the companion (Priority: P2)
A small character for the theme runs along as the visitor scrolls, and reacts when hovered, clicked, dragged and thrown.

**Independent Test**: Scroll, then hover, click, drag and throw the character in each theme.

**Acceptance Scenarios**:
1. **Given** the page scrolls, **When** progress changes, **Then** the character travels in that direction and faces it.
2. **Given** the character is thrown, **When** it is released, **Then** it flies with that speed, bounces, and returns home in the theme's own way.
3. **Given** the visitor wants it gone, **When** they hide it in settings, **Then** it stays hidden.

### User Story 4 - Photo effect (Priority: P2)
Clicking Kareem's photo plays an effect for the theme and turns the photo into that world's version of Kareem. The picker shows which of the versions have been found.

**Independent Test**: Click the photo in each theme.

**Acceptance Scenarios**:
1. **Given** the photo, **When** it is clicked, **Then** the theme's effect plays and the picture for that world appears, lined up with the photo. Clicking again brings the photo back.
2. **Given** a transformed photo, **When** another world is picked, **Then** the new world starts from the photo.

### User Story 5 - Try each world's toy (Priority: P3)
Each theme has one small interactive piece, such as writing a bug into the notebook in the Death Note theme and watching it appear in handwriting.

**Independent Test**: Use the toy in each theme with a mouse, by touch and with a keyboard.

**Acceptance Scenarios**:
1. **Given** the Death Note theme, **When** a bug is written, **Then** it appears stroke by stroke in handwriting and a 40-second countdown ends with it fixed.

### User Story 6 - Find the site (Priority: P2)
Search engines and link previews show the right name, description and image.

**Independent Test**: Read the HTML, sitemap, robots file, structured data and preview image.

**Acceptance Scenarios**:
1. **Given** a crawler with no JavaScript, **When** it reads the page, **Then** all content and a Person record are present.

### Edge Cases
- A theme is picked while another transition runs: the latest choice wins.
- Local storage is blocked: the site works and uses the default theme.
- The window is resized or rotated while the companion is in the air: it stays on screen.
- The email API or GitHub is unreachable: the form shows the direct address; the star count is left out.
- JavaScript is off: the page reads normally in the default theme.

## Requirements

### Functional Requirements
- **FR-001**: The site MUST show Kareem's introduction, experience, projects, skills, education and contact details in server-rendered HTML.
- **FR-002**: Visitors MUST be able to switch between seven open themes: Attack on Titan, Death Note, Steins;Gate, Sword Art Online, Naruto, Dragon Ball and Avatar: The Last Airbender, a world about the four elements.
- **FR-003**: Each theme MUST have its own colours, fonts, hero scene, panel style, cursor, click effect, ambient effect, sounds, companion, photo effect, toy and transition.
- **FR-004**: The theme choice MUST be remembered, applied before first paint and shareable by link.
- **FR-005**: The companion MUST respond to scrolling, hovering, clicking, dragging, throwing and the keyboard, and MUST be hideable.
- **FR-006**: The photo MUST play a theme effect on click and switch between photo and ink styles.
- **FR-007**: Project details MUST open in an accessible dialog styled by the theme.
- **FR-008**: The contact form MUST check its fields and report success or failure in plain words.
- **FR-009**: Sound MUST be off at first and controlled by one visible switch.
- **FR-010**: The site MUST honour the reduced motion setting.
- **FR-011**: The layout MUST work from 320 px to large desktop widths with no sideways scrolling.
- **FR-012**: The site MUST provide metadata, structured data, sitemap, robots file, web manifest and preview image.
- **FR-013**: The scene MUST move with scroll and pointer to give depth.
- **FR-014**: The site MUST say it is a fan project and credit the owners of each series.
- **FR-015**: The background MUST react when the photo transforms, and MUST stay still with reduced motion.
- **FR-016**: A hidden world MUST stay locked, also by link, until the visitor has found six forms in the open worlds.
- **FR-017**: Playing the game in any six open worlds MUST bring an original second character to every world, with its own ability and lines, and a switch between the two that is remembered.
- **FR-018**: The page MUST tell visitors, with their progress, that finding six forms and playing six games each lead to something.
- **FR-019**: When the photo changes, the main character MUST change into a second form with its own movement, and change back with the photo.
- **FR-020**: Every character MUST be an original design, not a copy of an existing one.
- **FR-019**: A character MUST have at least four lines for every moment and MUST NOT say the same line twice in a row.

### Key Entities
- **Theme**: id, series, colours, fonts, wording for each section, lines for the companion.
- **Project**: name, summary, details, technologies, image, links.
- **Role**: title, employer, dates, points.
- **Preferences**: theme, sound, companion visibility.

## Success Criteria
- **SC-001**: A visitor can reach the CV or contact form from the first view in one action.
- **SC-002**: The main content appears within 2.5 seconds on a mid-range phone.
- **SC-003**: Scrolling stays at or near 60 frames per second on a typical laptop in every theme.
- **SC-004**: A theme change finishes within 2 seconds.
- **SC-005**: Automated checks score at least 90 for accessibility, best practices and search.
- **SC-006**: Every interactive feature works with a keyboard alone.

## Assumptions
- Content comes from Kareem's CV and VS Code portfolio.
- English only for this version.
- The site is a personal, non-commercial fan project.
