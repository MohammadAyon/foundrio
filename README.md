# Foundrio website

A redesign of the Foundrio Design & Consultant website. This repository currently holds a clickable **HTML/CSS/JS demo**, published with GitHub Pages.

**Live demo:** https://mohammadayon.github.io/foundrio/ (once Pages is turned on, see below)

## Repository layout

```
foundrio/
├── .github/workflows/pages.yml   Deploys demo/ to GitHub Pages on every push to main
├── demo/                         The published site (static, no build step)
│   ├── index.html …              One HTML file per page
│   ├── 404.html                  Self-contained "page not found" (works at any URL depth)
│   ├── robots.txt, .nojekyll     Keep the demo out of search engines; skip Jekyll processing
│   ├── assets/css/styles.css     Design tokens and all styles
│   ├── assets/js/                data.js (content), main.js (chrome and forms), pages.js, hero.js, art.js
│   ├── assets/img/favicon.svg
│   └── README.md                 What the demo contains and what is placeholder
└── logo/logo.jpg                 Source logo (the site uses a vector version of it)
```

## Publish on GitHub Pages (one-time setup)

1. The repository must be **public** for free GitHub Pages. Private repositories need a paid plan.
2. On GitHub, open **Settings → Pages → Build and deployment**, then set **Source** to **GitHub Actions**.
3. Push to `main`. The **Deploy site to GitHub Pages** workflow uploads `demo/` and publishes it. It can also be started by hand from the **Actions** tab ("Run workflow").
4. The site appears at `https://mohammadayon.github.io/foundrio/`. The workflow run shows the exact URL.

All links in the demo are relative, so it works under the `/foundrio/` sub-path, at the root of a user site, or on a custom domain.

### Custom domain (optional)

Add a `CNAME` file inside `demo/` containing the domain (for example `demo.foundrio-bd.com`). Point a DNS CNAME record at `mohammadayon.github.io`, then enter the domain under **Settings → Pages** and tick **Enforce HTTPS**.

## Run locally

Open `demo/index.html` directly, or serve the folder:

```
cd demo
python -m http.server 8765
```

Then go to http://127.0.0.1:8765.

## Notes

- The demo is set to `noindex` (meta tag and `robots.txt`) because its projects, team, stats and contact details are placeholders. Remove both before using it as a real public site.
- Forms and the leads dashboard keep data only in the visitor's browser (localStorage). Nothing is sent to a server.
- The production build planned next (Astro, Sanity and Cloudflare Pages) will replace `demo/`. To keep using GitHub Pages, add a build step to `.github/workflows/pages.yml` and point its `path` at the build output.
