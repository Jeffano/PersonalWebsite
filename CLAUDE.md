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

This is a single-page portfolio styled as a macOS-like desktop. Each section is an "app" that opens in its own window. There is no router; a URL hash such as `#projects` opens that app.

**Content lives in data, not in components.** Almost all text and content (bio, skills, experiences, education, projects) is in [src/data/constants.js](src/data/constants.js), and the apps only map over it. To add or change portfolio content, edit that file:
- Project and experience images are imported at the top of `constants.js` from `src/images/`. Some logos are remote URLs instead.
- Skill icons are built from CDN base URLs (devicon, iconify, simpleicons) defined in `constants.js`.
- Each project's `category` must match a `FOLDERS` value in [src/components/apps/Projects.jsx](src/components/apps/Projects.jsx). Any other category shows up only under "All Projects".
- Each skill group `title` maps to an icon and color in `BADGES` in [src/components/apps/Skills.jsx](src/components/apps/Skills.jsx); unknown titles get a default.
- Experience `date` must look like `"May 2024 - August 2024"` or end in `"Present"`: the timeline bars are computed from it.
- New entries go at the top of each array, with a higher `id` (newest first).

**Desktop shell** ([src/components/os/](src/components/os/)):
- `apps.js` is the app registry (id, name, component, default window size). To add an app, add it there and give it an icon in `AppIcon.jsx`.
- `OSContext.jsx` holds window state: `order` (back to front) and `windows` (minimized, zoomed, payload). `open(id, payload)` opens an app; the payload deep-links into it, e.g. `{ projectId }`, `{ experienceId }`, `{ group }`.
- `Window.jsx` handles dragging, resizing and the open/minimize animations. Position and size are local to it. Any element with `data-drag` in an app moves the window.
- `Spotlight.jsx` is the search (Cmd/Ctrl+K) over apps, projects, experience and skills.
- At or below `MOBILE_BREAKPOINT` (`layout.js`) windows fill the screen and cannot be dragged.

**Apps** ([src/components/apps/](src/components/apps/)): each has its own look (Projects is a Finder, Skills is System Settings, Experience is a timeline, Education is a bookshelf, Contact composes a `mailto:`, Terminal takes commands). Shared pieces are in `ui.jsx`. Apps respond to *window* width through container queries (`NARROW`), not media queries. A toolbar with no sidebar needs `$lights` to leave room for the window buttons.

**Styling:** styled-components, reading colors from `lightTheme` / `darkTheme` in [src/utils/Themes.js](src/utils/Themes.js). `App.js` picks the theme (saved choice, then system setting). Some palette colors (`#F0EFE0`, `#83D7EA`, `#4688BD`, `#304B8E`) are hardcoded in `Wallpaper.jsx`, `AppIcon.jsx`, `constants.js` (`ACCENT` and simpleicons URLs) and `index.css`. Style props that shouldn't reach the DOM use transient `$` props.

**Unused:** `src/components/canvas/Earth.jsx`, `HeroBgAnimation` and `src/utils/motion.js` exist but nothing imports them. Several dependencies are also unused, including MUI, three.js, react-router-dom, emailjs, react-tilt and typewriter-effect.
