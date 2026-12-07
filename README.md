# Mark Morta — Portfolio

Local homepage redesign from the supplied November 2026 brief and portrait-puzzle direction. Plain HTML, CSS, and JavaScript; no package installation or build required.

Run `node preview-server.cjs`, then open http://127.0.0.1:5501/.

## Files

- `index.html`, `css/homepage.css`, `homepage.js`: Work homepage, morphing tool banner, project gallery and project-preview content.
- `css/site.css`, `site.js`: shared scroll-aware navigation, compact social footer, mobile menu and modal lifecycle on all current pages. The Connect link is a filled button with a 28px border radius. Load `site.js` before page-specific JavaScript.
- `about.html`, `css/about.css`: personal About page with Mark's introduction, interactive portrait, résumé link and photo and video gallery. All navigation About links lead here.
- `workbench.html`, `css/workbench.css`: WorkBench case study with iPhone and tablet mockups, original Figma screen exports, expanded-screen dialogs, and findings from three Maze studies. Linked from the Work card and its quick preview.
- `belmont.html`, `css/belmont.css`, `assets/belmont/`: The Belmont case study with the selected moodboard, three homepage iterations, and desktop and mobile Figma exports. Linked from its Work card and quick preview.
- `second-cup.html`, `css/second-cup.css`, `assets/second-cup/`: Second Cup motion design case study with the motion plan, all three original storyboard sheets, and the source storyboard PDF. Linked from its Work card and quick preview.
- `case-study.js`: Highlights the current section in each case study’s table of contents.
- `portrait.js`, `css/portrait.css`: About’s rectangular flip-to-word portrait, including mouse, touch, keyboard and reduced-motion support.
- `creative-work.html`, `css/style.css`, `playground.js`: filterable Playground gallery with flip cards, an artwork overlay, and links to videos, websites, and the photography portfolio. The previous `script.js` is retained but no longer loaded by current pages.
- `assets/images/mm-monogram.png`: unchanged MM logo.
- `images/about-me.png`: existing photograph of Mark, identified as temporary. Replace `portraitImage` in `portrait.js` and the no-script image in `about.html` when the new photograph is ready.
- Existing image originals and résumé are retained. Original E: files remain untouched. Prior homepage and README copies are in `archive/` for reference.

## Decisions and pending content

Navigation contracts to a small logo on downward scroll and returns on upward scroll. The desktop logo stays at the left edge of the expanded bar. Mobile uses separate floating controls: logo on the left, hamburger on the right; Connect is inside the right-aligned menu. Connect buttons have no arrow at any screen size. Scrolling down hides the hamburger and keeps the logo accessible. The menu stays available while open or keyboard-focused; Tab and logo hover/focus can reveal the expanded navigation. Scroll tracking ignores open project dialogs. Reduced motion removes the transitions.

Inter leads the homepage; the six exact brand colours are preserved. The portrait is a complete 5:6 rectangle with a full 4 × 4 grid. All sixteen pieces reveal individual suggested personal/design keywords on mouse hover, touch or keyboard activation. A roving keyboard tab stop and arrow navigation avoid sixteen consecutive tab stops. Reduced motion uses a content swap instead of rotation.

Featured order: Community Strides, Second Cup, WorkBench, The Belmont. WorkBench and The Belmont use original Figma exports. WorkBench is a school team project, with Mark's confirmed research contribution and ownership of the job-posting flow. His journey-map exploration is identified as an option the team did not select. The Belmont case study covers Mark’s visual direction and wireframes through design handoff. Community Strides uses a typographic cover. The Second Cup thumbnail uses original project artwork and a three-second excerpt from the animation draft.

Native modal dialogs support focus containment, Escape/close/backdrop dismissal, focus restoration, scroll locking and preserved scroll position. WorkBench, The Belmont, and Second Cup previews link to their case studies. The case studies share the image expansion behavior in `site.js`.

About uses Mark's supplied personal copy, covering his design interests, background in the Philippines, hobbies and training goals. The previous approach and discipline sections have been removed. Its shared interactive portrait remains labelled temporary. Former homepage `#about` links redirect to the new page. Playground keeps its existing content. Connect provisionally uses the existing email. Email, LinkedIn and Instagram are retained from source; GitHub is omitted until its exact profile is confirmed.

Below the About introduction, the gallery shows captioned photos and clips from `images-aboutme/`. The site uses web copies in `assets/about/`, with responsive WebP images and MP4 clips that play muted when visible unless reduced motion is enabled. The gallery uses four columns on desktop, three on tablet and two on mobile.

The final photograph, keyword selection, other projects' exports and the finished Second Cup video remain pending. WorkBench source notes and frame IDs are in `assets/workbench/README.md`. The case study covers job posting, recommendations and worker search from the Maze reports. Integrate actual project videos with posters, reduced-motion fallback and offscreen playback management when media are available.

## Verification — 26 November 2026

Checked the running homepage at 1440, 768, 390 and 320px viewport widths: no horizontal overflow or missing homepage images. Desktop navigation links are centred independently of the logo and CTA. All four project previews show their matching supplied facts; unsupported dates are omitted.

Verified keyboard portrait activation, arrow navigation and a single portrait tab stop. Verified modal forward/reverse Tab containment, Escape and close-button dismissal, outside-click dismissal, focus restoration and homepage scroll restoration. Mobile navigation and its Escape handling passed. A 320 × 568 preview dialog remains within the viewport and scrolls internally. Browser console reported no JavaScript errors. Reduced-motion styles are supplied; an actual touchscreen and assistive-technology audit were not performed.

The simplified personal About page was checked at 1440, 768, 390 and 320px widths with no horizontal overflow or clipped portrait words. Its shared portrait has sixteen pieces; mouse reveal, keyboard activation and arrow navigation passed. Work's project preview still opens and resets its portrait after extracting the shared component. The Connect button retains its exact 28px radius and 44px minimum height on small screens. All 53 local references across the three current pages resolve; legacy homepage About links redirect to `about.html`.

Scroll-aware navigation was verified on Work, About and Playground: downward-scroll collapse, upward-scroll reveal, persistent mobile logo, menu-open scroll protection, Escape/focus restoration and keyboard reveal. The 320px mobile menu fits without horizontal overflow. The desktop header changes shape without moving the document content. Project dialogs preserve their scroll position and the navigation's collapsed state; no JavaScript errors were reported.

WorkBench was checked in headless Edge at 1440, 768, 390 and 320px for horizontal overflow, broken images, JavaScript errors, screen expansion, Escape dismissal, focus restoration, mobile navigation, homepage links and reduced motion.
# Digital-Portfolio
