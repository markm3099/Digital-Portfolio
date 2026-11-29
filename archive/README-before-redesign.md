# Mark Morta — Portfolio

A plain HTML/CSS/JavaScript portfolio, rebuilt around UI/UX and junior product design. No build system or package install required.

## Open the site

Open `index.html` directly, use VS Code Live Server, or run `python -m http.server 5501` from this directory and visit http://localhost:5501. Google Fonts needs a network connection; Georgia and Arial provide readable fallbacks offline.

## Pages and code

- `index.html`: complete homepage, including all nine requested sections.
- `creative-work.html`: existing graphic, video, photography, and front-end work.
- `css/style.css`: shared brand tokens, responsive 4/8/12-column layouts, components, print rules, and reduced-motion support.
- `script.js`: mobile navigation, keyboard/focus handling, and copyright year. Native HTML disclosures need no JS.
- `archive/pre-redesign/`: exact copies of the previous index, CSS, and JS, including pre-existing uncommitted edits. Original assets are preserved in place.
- `.review/`: local inspection scripts, screenshots, link results, and browser verification report. This is QA material, not part of the website.

## Design decisions

UI/UX leads the hero and the work selection. Development and multimedia remain supporting disciplines. DM Serif Display and Inter replace the previous typography. Off White and Deep Ink anchor the layout; green appears in small details and interactions. Asymmetric project compositions, simple borders, and generous spacing give the site an editorial character.

The portrait is in About. The UI/UX focus panel is visually dominant. The process becomes a vertical sequence on mobile. Creative work is secondary on the homepage, with its own archive for depth. The site no longer loads Three.js, GSAP, custom cursors, loaders, tilt effects, or logo marquees.

## Missing assets and honest placeholders

The original checkout did not contain the MM logo or files for Community Strides, The Belmont, WorkBench, or Weather Dashboard. The supplied MM logo has now been integrated on both pages. The supplied project names, categories, and Belmont description are used, without adding dates, results, metrics, research claims, or invented interfaces.

- Navigation uses `assets/images/mm-monogram.png`, an unchanged copy of the supplied original PNG. It is displayed at 76px wide with its original aspect ratio, colors, and transparency. The home link has an accessible name.
- Community Strides is explicitly marked **Ongoing project · Preview coming soon**, as requested. Its placeholder remains until the project is ready to share. The other three covers are labeled **Project preview forthcoming**. These are typographic placeholders, not final project visuals or project branding.
- Their native Project notes disclosures make the pending case-study status clear. Real View Case Study links should replace them once supported pages exist. No empty case-study pages or misleading links were created.
- Photography uses a typographic cover linking to the existing photography website. No individual photography export was identified for this cover.

For each selected project, add actual screenshots, your role and contributions, year, project context, available research/process artifacts, reflection, and verified live/prototype links. For The Belmont, supply desktop and mobile exports for Home, Brunch, Dinner, About, Reservations, and Contact. Its own warm brown/cream/orange identity should remain intact. Only add challenge/research/IA/wireframes/reflection sections where actual material supports them.

Replace each `.project-preview` with a figure/image and descriptive alternative text. Set explicit image dimensions; retain lazy loading below the fold. Do not change the portfolio colors to recolor project artwork.

## Reused material

The existing `images/about-me.png` portrait and `resume/resume_main.pdf` are linked unchanged. All ten previous project images remain visible in the creative archive. Graphic image links open their full-resolution `images-originals/` files. Existing video, photography, website, email, LinkedIn, and Instagram URLs are retained. Unused portraits, banner, software icons, and all original-resolution assets remain untouched.

The Green Leaf description was corrected from plant care to a vegetarian restaurant, consistent with its screenshot and the existing resume. No selected-project research claims were inferred from generic resume statements.

The resume itself still uses older student-first positioning; it was preserved as requested and can be updated separately.

## Verification — 5 October 2026

Headless Microsoft Edge checks covered both pages at widths of 320, 390, 768, 1024, and 1440px. Screenshots at mobile, tablet, and desktop sizes were visually reviewed.

- No horizontal overflow, missing images, broken local asset/page/fragment links, or JavaScript exceptions.
- Exactly one H1 per page; headings and semantic landmarks are present.
- Mobile menu keyboard activation, Tab access, Escape closing, restored focus, and anchor destination focus passed.
- Skip link, native project disclosures, reduced motion, font loading, and navigation without JavaScript passed.
- All interactive elements use links, buttons, or native summary semantics. No modal or form is required.
- Existing external URLs returned HTTP 200 except LinkedIn, which returned its automated-request restriction (999). The original LinkedIn URL was retained. HTTP success does not verify video playback or account access.

Reports: `.review/verification.json`, `.review/external-links.json`. Screenshots: `.review/index-390.png`, `.review/index-768.png`, `.review/index-1440.png`, and matching creative-work captures. Checks are functional and visual, not a formal assistive-technology audit.
