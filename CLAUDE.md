# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This is a Create React App project (`react-scripts` 5).

- `npm start` — dev server at http://localhost:3000
- `npm run build` — production build into `build/`
- `npm test` — Jest in watch mode (there are currently no test files); run one file with `npm test -- path/to/file.test.js`
- `npm run deploy` — builds, then publishes `build/` to GitHub Pages using `gh-pages`

Linting uses CRA's built-in ESLint config (`react-app`). Warnings show up in `npm start` and `npm run build`. There is no separate lint script.

## Architecture

This is a single-page portfolio site. Nothing in it is a route: [src/App.js](src/App.js) renders every section in order (Hero → Skills → Experience → Projects → Education → Contact → Footer). The navbar links to them with hash anchors (`#About`, `#Skills`, …), which match the `id` on each section's root `Container`.

**Content lives in data, not in components.** Almost all text and content (bio, skills, experiences, education, projects) is in [src/data/constants.js](src/data/constants.js), and the section components only map over those arrays. To add or change portfolio content, edit that file:
- Project and experience images are imported at the top of `constants.js` from `src/images/`. Some logos are remote URLs instead.
- Skill icons are built from CDN base URLs (devicon, iconify, simpleicons) defined in `constants.js`.
- Each project's `category` must match one of the `FILTERS` values in [src/components/sections/Projects.jsx](src/components/sections/Projects.jsx) (`ai`, `web-app`, `ml`, `python`, `java`). A project with any other category shows up only under "All".
- New entries go at the top of each array, with a higher `id` (newest first).

**Styling:** components use styled-components, reading colors from the theme. [src/utils/Themes.js](src/utils/Themes.js) defines `lightTheme` (the one in use) and `darkTheme`. To get a translucent color, components append hex alpha to a theme color (e.g. `theme.primary + "15"`), so theme colors must stay 6-digit hex strings. Some color values are hardcoded from the palette (`#F0EFE0`, `#83D7EA`, `#4688BD`, `#304B8E`), for example `ACCENT` and the simpleicons URLs in `constants.js`, `HeroBgAnimation`, and `index.css`. If you change the primary color, update these too. MUI is used only for some icons and the modal.

**Timelines:** Experience and Education both render through [src/components/cards/TimelineItem.jsx](src/components/cards/TimelineItem.jsx); `ExperienceCard` and `EducationCard` only map data fields to its props.

**Load more:** Experience and Projects first show only their newest entries (`INITIAL_COUNT` in each section file; Projects shows fewer on phones). The button and height animation are shared in [src/components/LoadMore.jsx](src/components/LoadMore.jsx).

**Glass:** the navbar and the project filter bar share the liquid glass mixins in [src/utils/glass.js](src/utils/glass.js).

**Navbar:** [src/components/Navbar.jsx](src/components/Navbar.jsx) collapses to a hamburger dropdown below `MOBILE_BREAKPOINT` (900px); its link list comes from the `LINKS` array, which must match section ids. Style props that shouldn't reach the DOM use styled-components transient `$` props (e.g. `$isOpen`, `$active`).

**Project modal:** `App.js` holds the `openModal` state (`{ state, project }`) and passes it down through `Projects` → `ProjectCard`. Clicking a card opens [src/components/Dialog/ProjectDetails.jsx](src/components/Dialog/ProjectDetails.jsx), an MUI `Modal` animated with framer-motion. It must stay a direct child of the `<AnimatePresence>` in `App.js`, or its closing animation will not play.

**3D:** [src/components/canvas/Earth.jsx](src/components/canvas/Earth.jsx) (react-three-fiber/drei, loads `/planet/scene.gltf` from `public/planet/`) exists but is currently unused. `HeroBgAnimation` (an animated Hero background) also exists but is currently unused.

`@emailjs/browser` and `emailjs` are listed as dependencies, but the code does not use them.
