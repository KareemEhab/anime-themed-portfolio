# Tasks: Anime portfolio with seven switchable worlds

**Input**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup
- [x] T001 Create the Next.js project and Spec Kit files
- [x] T002 [P] Add subset fonts in src/fonts/
- [x] T003 [P] Prepare the photo, ink print and project images in src/assets/

## Phase 2: Foundation
- [x] T004 Theme registry in src/themes/registry.ts
- [x] T005 Theme store, bus and motion helpers in src/lib/
- [x] T006 Theme tokens and panel styles in src/themes/themes.css
- [x] T007 Content from the CV in src/content/
- [x] T008 Root layout with fonts and pre-paint script in src/app/layout.tsx

## Phase 3: User Story 1, learn about Kareem (P1)
- [x] T009 [US1] Hero, about, experience, projects, skills and contact in src/components/sections/
- [x] T010 [US1] Project dialog in src/components/ui/ProjectGrid.tsx
- [x] T011 [US1] Contact form and route in src/components/ui/ContactForm.tsx and src/app/api/contact/route.ts
- [x] T012 [P] [US1] Validation tests in tests/unit/contact.test.ts

## Phase 4: User Story 2, change worlds (P1)
- [x] T013 [US2] Theme dock and picker in src/components/ui/Dock.tsx
- [x] T014 [P] [US2] Six hero scenes in src/components/scenes/
- [x] T015 [P] [US2] Six transitions in src/components/fx/
- [x] T016 [P] [US2] Ambient particles, click effects, cursors in src/components/fx/ and public/cursors/
- [x] T017 [P] [US2] Synthesised sounds in src/lib/sound.ts
- [x] T018 [P] [US2] Theme store tests in tests/unit/themes.test.ts

## Phase 5: User Story 3, companion (P2)
- [x] T019 [P] [US3] Character art for six themes in src/components/companion/
- [x] T020 [US3] Scroll, drag, throw and return physics in src/components/companion/
- [x] T021 [P] [US3] Physics tests in tests/unit/physics.test.ts

## Phase 6: User Story 4, photo (P2)
- [x] T022 [US4] Photo with ink swap and theme effects in src/components/ui/Portrait.tsx

## Phase 7: User Story 6, search and previews (P2)
- [x] T023 [US6] Metadata, structured data, sitemap, robots, manifest, preview image in src/app/
- [x] T024 [US6] Caching and security headers in next.config.ts

## Phase 8: User Story 5, toys (P3)
- [x] T025 [P] [US5] Six toys in src/components/playground/

## Phase 9: Polish
- [x] T026 Browser tests on desktop and phone in tests/e2e/
- [x] T027 Accessibility, reduced motion and performance pass
- [x] T028 README and GitHub publication

## Dependencies
Setup, then foundation, then everything else. T014 to T017, T019 to T021 and T025 touch separate folders and run in parallel.
