# Content dossier — mikezino.com rebuild

Single source of truth for the new site's content. Compiled from GitHub (public + private) and
Michael's LinkedIn export (2026-07). **Not shipped** — planning doc for the build.

## Identity

- **Michael Zinoviev** — Full Stack Web Developer
- **Location:** Nesher, Haifa District, Israel
- **Now:** Full Stack Developer @ **Hitsearch — Search Engine Marketing & SEO** (Feb 2024–present)
- **GitHub:** MishkaZi · **LinkedIn:** michaelzinoviev-webdev · **Email:** mike@hitsearch.biz
- **Domain:** mikezino.com (old portfolio also at mzwebdev.com)
- **Languages:** Hebrew (native), English (professional), + one more (likely Russian)

### Headline / stack (from LinkedIn)
PHP · Next.js · Vue3 · Laravel + Inertia · React + Redux · Node.js + Express · JS + TS ·
MySQL · MongoDB + Mongoose · WordPress · Shopify · HTML · CSS · Git · jQuery + Ajax · RESTful · AI Tools

### About (his own words, to rewrite fresh)
"Full Stack Web Developer. Open-minded | Problem solver | Fast learner | Team player. My approach
is about finding smart, practical solutions, taking on tough challenges, and improving how things
work for a smoother UX. Adept at incorporating AI technologies to improve efficiency and solve
complex problems. Educational background in VILT, MERN and MEAN stacks."

### Positioning (per Michael, 2026-07)
Lead with the **present**: full-stack developer who ships real products — a live SaaS
(Full Coverage), AI content tools, WordPress SEO platforms with live traffic. Do **NOT**
feature the aircraft-technician / career-change story or course-era credentials — the
pivot narrative is history, not a selling point. Experience timeline still lists old roles
(CV section), but the site's voice is present-tense product builder.

## Experience (for an Experience / CV section)

| Role | Company | Dates | Notes |
|---|---|---|---|
| Full Stack Developer | Hitsearch — SEM & SEO | Feb 2024 – present | AI content tools, WordPress SEO theme/plugins, affiliate platforms |
| Web Developer / Webmaster | Web3D — Internet, Digital Marketing, Branding | Apr 2022 – Feb 2024 | Built the Akko ticketing kiosk; client web work |
| Webmaster | Sea of Spa (Dead Sea Treatment, factory) | May 2021 – Dec 2021 | Managed WordPress e-commerce site selling creams |
| Aircraft Technician | Maintenance Wings | Apr 2019 – May 2021 | Pre-dev career (the pivot story) |

### Education & certs
- **John Bryce** — Fullstack Web Development (Aug 2020–Aug 2021) — **Grade 98.5, honors**
- **Zero To Mastery Academy** — Fullstack Web Development (Nov 2020–Jul 2021)
- Udemy: *MERN Stack Front To Back* (Oct 2020), *Understanding TypeScript* (Aug 2020)

### Recommendation (usable quote)
> "From the first moment Michael stood out as a very talented and motivated student… gets the job
> done no matter the obstacles… progressed far beyond the course content independently… an asset
> in every workspace." — **Simon Key**, instructor, John Bryce

---

## PORTFOLIO — finalized selection

Rule agreed with Michael: **every project can be described in full detail, but NO code/repo links**
except Full Coverage (product is public, code still private). Live links + screenshots per below.

### ⭐ Featured projects (real case-study cards)

1. **Full Coverage** — personal SaaS · `full-body-gym`
   - Live workout tracker with a transparent "muscle coverage engine": activation vectors per lift,
     live-recalculating per-muscle weekly coverage, body heatmap, training mode with greedy swap
     suggestions, equipment filters, streak calendar, shareable canvas card. Minimal stack
     (plain Node `http` server, no frontend framework — intentional).
   - **Live:** https://fullcoverage.app (EN) · /ru (RU). Bilingual landing.
   - Share level: **live link + screenshots + full write-up.** No code.

2. **AI Content Creator** · `ai-content-creator`
   - Chat-based content creation over Claude/OpenAI. Node + Express + TS backend in **Clean/Hexagonal
     Architecture + DDD** (rich domain entities, repository/provider patterns, DI, Zod). React 18 +
     Vite + Zustand feature-based frontend, real-time streaming. MongoDB.
   - Share level: **screenshots + write-up.** No code, no public live link.

3. **AliExpress Affiliate Generator** · `affiliate-generator`
   - Automated affiliate social-content system: **Next.js 15 / React 19 / Tailwind**, MongoDB,
     **BullMQ + Redis** job queue, **Groq LLaMA 3.3 70B** generation, Canvas image composition
     (branded post images), multi-platform (IG/FB/TikTok), JWT auth, live job dashboard.
   - Share level: **screenshots + write-up.** No code.

4. **Casino/Sports SEO Blog Platform ("Hard Rock Blog")** · `wp-seo-template` (+ `world-cup-wp-plugin`)
   - Reusable **WordPress theme** for casino-affiliate SEO blogs, built at Hitsearch. Per-client
     WP installs, all configured via admin (no per-client code). On-page front-end builder, unified
     theme-settings (brand colors dark/light, logos, SEO), shared section-renderer engine, automatic
     RTL, Polylang. Companion **World Cup 2026 plugin** (`wc2026`) auto-generates 32 team / 8 group /
     64 match pages from football-data.org with Schema.org/OG/JSON-LD SEO markup + configurable
     affiliate CTAs and live scores.
   - **Live examples:** https://hard-rock-blog.hitsearch.biz/ ·
     https://hard-rock-blog.hitsearch.biz/copa-mundial-2026/ (WC2026 plugin) ·
     https://888gcc.hitsearch.biz/ (casino SEO instance)
   - Share level: **live links + screenshots + write-up.** No code.

5. **Akko Ticketing Kiosk** · `akko` (built at Web3D)
   - Self-service **kiosk ticketing system** for Akko (Acre) tourism — guides & museums.
     Laravel + SleepingOwl admin, City/Kiosk/Setting models, per-terminal configuration, ticket
     types & visitor types, digital waiver signing, **Pelecard** payment integration
     (success/failure/cancel flows), Hebrew + English.
   - Share level: **write-up (+ screenshots if available).** No code (client work).

6. **Lab Admin — Technion EE Labs** · `Eelabs`
   - Complex lab-management system for **Technion** electrical-engineering labs (students & teachers).
     Dockerized 5-container architecture (React client, Node API, nginx, Postgres, pgAdmin),
     12-factor config, production deploy via docker-compose. Closed, no public access, no images.
   - Share level: **write-up only.** No links, no code, no screenshots.

### Earlier work (mention as a group, not individual cards)
John Bryce course + self-learning era (2020–2021): MERN/Angular full-stack minis (EShop Angular+Node,
Vacations, Servers, Family Tasks), React apps (WeatherApp TS, monsters-dex), Node bots (twitter-filter,
news-scraper, crypto-trader), and many JS/API/game demos (pong, paint, simon, drum-kit, etc.).
Present as a compact "earlier / learning projects" note or a link to GitHub — not featured cards.

### Ignore entirely
`web-tools`, `template-for-nnmd-linux-web-app`, `InstaVerse` (dup of travel-blog).

---

## Open items
- Akko: are screenshots available to show?
- Confirm the 3rd language + 3rd education (hidden on LinkedIn export).
- New CV to be written later (old one not relevant).
