# Foundrio website: clickable demo

A static HTML/CSS/JS demo of the redesign in `C:\Users\singm\.claude\plans\gentle-singing-plum.md`. Use it to review the design and the user flows before the real build (Astro, Sanity and Cloudflare).

## Open it

Double-click `index.html`. It works from the file system, with no build step. The fonts, GSAP and the Leaflet map load from CDNs, so the demo needs an internet connection. To serve it locally instead:

```
python -m http.server 8765
```

Then open http://127.0.0.1:8765.

## Pages

| Demo file | Production URL (plan) |
|---|---|
| `index.html` | `/`. Scroll-driven "ground to finished building" hero |
| `about.html` | `/about` |
| `services-design.html`, `services-developments.html`, `services-engineering.html` | `/services/design`, `/services/developments`, `/services/engineering` |
| `projects.html` | `/projects`. Filters stored in the URL; grid, list and map views |
| `project.html?slug=…` | `/projects/[slug]` |
| `team.html` | `/team` |
| `contact.html` | `/contact` (`?topic=careers` preselects careers) |
| `privacy.html` | Privacy policy |
| `admin-leads.html` | `/admin/leads` (in production, behind Cloudflare Access) |

## What the demo includes, mapped to the plan

- **Brand:** bronze `#B88B6D`, accent `#AF7B5B`, ink, slate and white. Headings use Century Gothic, falling back to Didact Gothic. Body text is Work Sans, and the eyebrow labels are Playfair Display italic.
- **English / বাংলা** (`assets/js/i18n.js`):
  - Where the switch is: header (EN | বাং) on tablet and desktop; in the menu on phones. Adding `?lang=bn` or `?lang=en` to a link also sets the language.
  - What's translated: all page copy, project content, forms, errors, toasts and accessibility labels, including content rendered by scripts.
  - Bengali text uses the Hind Siliguri font and Bengali numerals. The logo stays in English.
  - To fix a translation, edit the dictionary in `i18n.js`.
  - The production build will use Sanity's field-level translations with `/bn/` URLs instead.
- **FAR calculator** (https://far-calculator-eta.vercel.app/):
  - Where it's linked: the main nav, the mobile menu, a "How much can you build on your plot?" section on the home page, the Feasibility & FAR service on the Design page, the About timeline and the footer.
  - Every link opens in a new tab.
  - The URL is set once in `settings.farUrl` in `assets/js/data.js`.
- **Project pages:** Project Facts, "At a glance" local specs (katha, facing, road width, RAJUK approval number), Services used, Challenge / Solution / Impact with highlights, a captioned gallery with lightbox, a drawings slider, build progress with handover date and dated notes, project credits linking to the team, a map, related projects and an enquiry form tagged with the project.
- **Team page:** a leadership tier with bios, department filter chips, and initials avatars for anyone without a photo.
- **Lead capture:** the "Start a project" form (topic routing, Bangladeshi phone validation, an unticked marketing box and a Turnstile placeholder), the brochure and cost-guide gate (delivered by email only), the landowner "Develop my land" form, a call-back form, newsletter signup, floating WhatsApp, Messenger and call buttons, a cookie banner, and an exit-intent offer shown at most once per visitor.
- **Tracking:**
  - Events are recorded only after cookie consent.
  - The source (`?utm_source=…`) is saved on the first visit.
  - Each lead is linked to the visitor's project views.
  - You can see all of this on `admin-leads.html`, which also exports CSV.
  - In the demo everything is stored in the browser (localStorage). In production it goes to D1 and Brevo.
- **Accessibility:**
  - With reduced motion or Save-Data turned on, the hero shows the finished building as a static image.
  - The page has a skip link, keyboard-friendly dialogs and visible focus styles.

## Placeholder content to replace before launch

- **All content in `assets/js/data.js`:** projects, team names, testimonials, stats, phone, email and address. Stats are defined once in `settings.stats`; replace them with verified numbers only.
- **Illustrations:** project images, floor plans and elevations are generated SVG illustrations (`assets/js/art.js`). Replace them with real photos and drawings.
- **Hero animation:** the hero is SVG. The plan's production version replaces it with about 150 rendered WebP frames of a real Foundrio building.

## Files

- `assets/css/styles.css`: design tokens and all styles
- `assets/js/data.js`: demo content, shaped like the Sanity content model
- `assets/js/main.js`: header and footer, forms, dialogs, consent, tracking, floating buttons
- `assets/js/pages.js`: page renderers (projects, project detail, team, services, admin)
- `assets/js/hero.js`: home build sequence (GSAP ScrollTrigger, with a plain-scroll fallback)
- `assets/js/art.js`: placeholder illustrations
