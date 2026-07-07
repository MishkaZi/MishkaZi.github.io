# mikezino.com — personal / portfolio site

Personal portfolio site for **Michael Zinoviev**, a Full Stack Web Developer.
Live at **https://mikezino.com** (CNAME → GitHub Pages, fronted by Cloudflare).

## Current state (the site we're rebuilding)

The existing site is the **Start Bootstrap "Freelancer" v6.0.0** theme — a single-page,
scroll-based portfolio. Static files, no build step.

- `index.html` — the whole page (masthead, Portfolio, About, Contact, footer + Bootstrap modals per project)
- `css/styles.css` — full Bootstrap 4.4.1 + the Freelancer theme (~184 KB, vendored)
- `css/heading.css`, `css/body.css` — @font-face (Montserrat / Lato from Google Fonts) + portfolio tile background images
- `js/scripts.js` — theme JS (smooth scroll, navbar shrink, scrollspy) — depends on jQuery
- `assets/img/portfolio/*.PNG` — project screenshots (note: **uppercase `.PNG`**)
- `assets/img/circle-cropped.png` — avatar
- `favicon/` — full favicon set + `manifest.json`, `browserconfig.xml`
- `CNAME` — `mikezino.com`

**External deps loaded via CDN** (Cloudflare/StackPath): Font Awesome 5.13, jQuery 3.4.1,
Bootstrap 4.4.1 bundle, jquery-easing. Fonts pulled from `fonts.gstatic.com`.

### Content on the current site
- Tagline: "Hi, my name is Michael a Full Stack Web developer."
- Socials: LinkedIn (`michaelzinoviev-webdev`), GitHub (`MishkaZi`)
- Portfolio (8): Angular EShop, React Vacations, WeatherApp (React), Twitter Bot (Node),
  Cryptonite (jQuery), Todo (vanilla JS), Servers (React), Family Tasks (Angular)
- About: John Bryce full-stack grad; stack list (TS, React+Redux, Angular, Node/Express, MySQL, Mongo, etc.)
- Contact: phone `(+972) 547941427`, email `mishazinoviev91@gmail.com`
- Footer: "Copyright © Michael Zinoviev 2020 Israel"

### Known bugs in the current site (do NOT carry these forward)
- **Modal wiring is broken.** Several tiles `data-target` the wrong modal:
  Cryptonite→#portfolioModal2 (WeatherApp), Todo→#portfolioModal3 (TwitterBot),
  Servers→#portfolioModal4 (Cryptonite), Family Tasks→#portfolioModal5 (Todo).
  Modals `#portfolioModal6` (Servers) and `#portfolioModal7` (Family Tasks) are never opened.
- **Broken images**: modals reference `weatherapp-react.png` and `twitter-bot-nodejs.png`
  (lowercase), but only uppercase `.PNG` files exist and the lowercase ones were deleted in git.
- Content is stale (2020 copyright).

## Deployment

- **GitHub Pages** from repo `MishkaZi/MishkaZi.github.io`, branch `master`, served at repo root.
- `CNAME` file pins the custom domain `mikezino.com`.
- **Cloudflare** sits in front (DNS + CDN/proxy) for mikezino.com.
- Publishing = push to `master`. Whatever is at repo root is what ships.
  If we adopt a build step, Pages must serve the built output (e.g. a `docs/` folder,
  a `gh-pages` branch, or a GitHub Actions Pages workflow) — decide before adding a bundler.

## Local preview

No build step today — it's plain static files. To preview:

```bash
python3 -m http.server 8787   # then open http://localhost:8787
```

## Rebuild goals

We are rebuilding the site "almost from scratch." Tech stack, design direction, and which
content/projects to keep are **open decisions** — confirm with Michael before building.
Constraint to keep in mind: it must still deploy to GitHub Pages behind Cloudflare at
mikezino.com (i.e. produce static output, or move hosting deliberately).
