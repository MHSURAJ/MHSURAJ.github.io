# MHSURAJ — Portfolio

A dark, cinematic portfolio plus writing site for **MHSURAJ** — full-stack developer and UI designer.
Hand-written HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.

**Live site:** <https://hindcraft.online/>
**Live projects:** [redline.hindcraft.online](https://redline.hindcraft.online) · [detainme.hindcraft.online](https://detainme.hindcraft.online) · [The Shadow of Labyrinth (Android + Windows)](https://github.com/MHSURAJ/MHSURAJ.github.io/releases/tag/shadow-of-labyrinth-v2.0.0) · [Echo Earth (Android + Windows)](https://github.com/MHSURAJ/MHSURAJ.github.io/releases/tag/echo-earth-v2.2.0)

**Current setup**

- Fiverr: <https://www.fiverr.com/suraj_biswas001>
- Email: <surushannu@gmail.com>
- Live site: <https://hindcraft.online/> (GitHub Pages custom domain `hindcraft.online`, repo `MHSURAJ/MHSURAJ.github.io`, HTTPS enforced)
- AdSense publisher: `ca-pub-6735103491727314` (`google-adsense-account` meta + Auto ads code in every page head, `ads.txt` at the root)
- Deployed metadata: `CNAME`, `ads.txt`, `robots.txt`, `sitemap.xml`, `.nojekyll`

---

## Pages

| URL | File | What it is |
| --- | --- | --- |
| `/` | `index.html` | One-page portfolio: hero, work, services, process, about, writing strip, contact |
| `/articles.html` | `articles.html` | Writing index with all seven articles |
| `/articles/echo-earth-release.html` | `articles/…` | Release — Echo Earth v2.2.0 (25 Dec 2026) |
| `/articles/redline-esports-tournament-platform.html` | `articles/…` | Case study — Redline Esports tournament platform (12 Nov 2026) |
| `/articles/detain-me-threejs-browser-game.html` | `articles/…` | Case study — Detain Me Three.js browser port (24 Oct 2026) |
| `/articles/shadow-of-labyrinth-release.html` | `articles/…` | Release — The Shadow of Labyrinth v2.0.0 (30 Sep 2026) |
| `/articles/portfolio-webgl-hero-shader.html` | `articles/…` | Front-end — the WebGL ember hero shader (21 Aug 2026) |
| `/articles/designing-dark-cinematic-websites.html` | `articles/…` | Design — dark cinematic interfaces (17 Jul 2026) |
| `/articles/static-site-launch-checklist.html` | `articles/…` | Checklist — static site launch checklist (9 Jun 2026) |
| `/about.html` | `about.html` | About, stack, selected projects, FAQ |
| `/contact.html` | `contact.html` | Contact options, brief template, FAQ |
| `/privacy.html` | `privacy.html` | Privacy policy (cookies, consent, Google AdSense, opt-outs) |
| `/terms.html` | `terms.html` | Terms of use |
| `/404.html` | `404.html` | Custom not-found page |

---

## What's inside

- Custom WebGL "liquid ember" hero shader (pixel budget, 30 fps cap, software-renderer fallback)
- Custom cursor, magnetic buttons, 3D tilt project cards (fine pointers only, disabled under reduced motion)
- Screenshot galleries with a shared keyboard-accessible lightbox (`<dialog>`) for The Shadow of Labyrinth and Echo Earth
- "Download Now" dropdowns that serve the Android APK and Windows ZIP builds for both games
- Scroll reveals, marquees, scroll progress bar
- Writing section: seven long-form articles with sticky table of contents, breadcrumbs and prev/next links
- Cookie consent banner that blocks ad/measurement scripts until the visitor accepts
- Fully responsive layout with a mobile menu
- Accessible markup: skip link, focus states, reduced-motion support, no-JS reveal fallback
- Fonts from Google Fonts (Syne, DM Sans, Instrument Serif)

```
mhsuraj-portfolio/
├── index.html
├── articles.html
├── about.html
├── contact.html
├── privacy.html
├── terms.html
├── 404.html
├── articles/
│   ├── echo-earth-release.html
│   ├── redline-esports-tournament-platform.html
│   ├── detain-me-threejs-browser-game.html
│   ├── shadow-of-labyrinth-release.html
│   ├── portfolio-webgl-hero-shader.html
│   ├── designing-dark-cinematic-websites.html
│   └── static-site-launch-checklist.html
├── styles.css          # homepage styles + design tokens
├── inner.css           # inner-page styles (writing, legal, consent, 404)
├── script.js           # homepage interactions + WebGL hero
├── page.js             # inner-page interactions (no WebGL)
├── consent.js          # cookie consent + gated ad scripts
├── sitemap.xml
├── robots.txt
├── ads.txt
├── CNAME
├── README.md
└── assets/
    ├── favicon.svg
    ├── apple-touch-icon.png
    ├── og-image.jpg
    ├── portrait.jpg
    ├── work-redline-home.jpg
    ├── work-redline-admin.jpg
    ├── work-detainme-home.jpg
    ├── shadow-maze.jpg
    ├── shadow-lamp.jpg
    ├── shadow-key.jpg
    ├── shadow-hunter.jpg
    ├── shadow-scare.jpg
    ├── shadow-escaped.jpg
    ├── shadow-icon.png
    ├── echo-menu.jpg
    ├── echo-city.jpg
    ├── echo-drive.jpg
    ├── echo-fight.jpg
    ├── echo-helix.jpg
    ├── echo-core.jpg
    └── echo-icon.png
```

---

## Customize before you publish

### 1. Fiverr + email

These are already wired up. If either changes, edit the `CONFIG` object at the top of `script.js`:

```js
const CONFIG = {
  fiverr: "https://www.fiverr.com/suraj_biswas001",
  email: "surushannu@gmail.com",
};
```

Everything else follows automatically: every `data-fiverr` link, the `mailto:` links,
the contact copy, and the "Copy email" button.

### 2. Canonical / social URLs

In `index.html`, the deployment URL is set to `https://hindcraft.online/` in:

- `<link rel="canonical" ...>`
- `<meta property="og:url" ...>`
- `og:image` / `twitter:image` (`https://hindcraft.online/assets/og-image.jpg`)
- The `"url"` field in the JSON-LD block

If the domain ever changes again, update all of those plus `CNAME`, `robots.txt`, and `sitemap.xml`.

### DNS for `hindcraft.online` (GoDaddy)

- `A @` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `AAAA @` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- `CNAME www` → `mhsuraj.github.io`

Then GitHub → repo **Settings → Pages → Custom domain**: `hindcraft.online`, wait for the
certificate, and enable **Enforce HTTPS**.

### 3. Optional content

- Project copy and links: `index.html` → `#work`
- Services: `index.html` → `#services`
- Process steps: `index.html` → `#process`
- About text and tech list: `index.html` → `#about`
- About portrait: replace `assets/portrait.jpg` (keep roughly a 4:4.75 portrait crop)
- "More in the lab" cards: `index.html` → `.lab`
- The Shadow of Labyrinth gallery + download links: `index.html` → `#work` → `article.project--shadow`
- Echo Earth gallery + download links: `index.html` → `#work` → `article.project--echo`

### 4. The Shadow of Labyrinth downloads

The game builds are **not committed to this repository** (they are too large for GitHub
Pages). They live as assets on a GitHub Release and the "Download Now" menu links straight
to them:

- Release: <https://github.com/MHSURAJ/MHSURAJ.github.io/releases/tag/shadow-of-labyrinth-v2.0.0>
- Android APK: `releases/download/shadow-of-labyrinth-v2.0.0/ShadowOfLabyrinth-v2.0.0-android.apk`
  (53.6 MB, Android 8.0+ / ARM64)
- Windows ZIP: `releases/download/shadow-of-labyrinth-v2.0.0/ShadowOfLabyrinth-v2.0.0-windows-x64.zip`
  (62.5 MB ZIP, Windows 10/11 64-bit, no install; extracts to ~150 MB)

To ship a new version:

1. Create a new release tag (e.g. `shadow-of-labyrinth-v2.1.0`) and upload the APK + Windows ZIP.
2. Update the two `.download__option` `href`s, the version label / sizes in `.gallery__badge`,
   `.download__text`, `.download__note`, and the Release notes link in `index.html`.
3. Optionally refresh the screenshots in `assets/shadow-*.jpg` and update the
   `data-src` / `data-alt` / `data-caption` attributes on `[data-gallery-thumb]`.

The lightbox has no external dependencies; previous/next arrows and `Esc` work while it is open.

### 5. Echo Earth downloads

Echo Earth v2.2.0 uses the same direct-release setup on its own tag:

- Release: <https://github.com/MHSURAJ/MHSURAJ.github.io/releases/tag/echo-earth-v2.2.0>
- Android APK: `releases/download/echo-earth-v2.2.0/EchoEarth-v2.2.0-android.apk`
  (506.95 MB, Android 7.1+ / ARM64)
- Windows ZIP: `releases/download/echo-earth-v2.2.0/EchoEarth-v2.2.0-windows-x64.zip`
  (217.63 MB ZIP, Windows 10/11 64-bit, no install; extracts to 602.97 MB / 501 files)

The Windows build is the fixed v2.2.0 folder from `echo-earth/game/Builds/Windows`
(Chapter 5 archive terminal fix included). The Android builds are rebuilt from the same
fixed source. Both downloads are attached to the release; nothing large is committed to
this repository. To ship a new version, follow the same three steps as above with the
`echo-earth-v2.x.y` tag and the `Echo Earth` card (`article.project--echo`). The shared
gallery script (`script.js`, `[data-gallery]` + `#lightbox`) handles any number of cards.

---

## AdSense and privacy compliance

The site was expanded and cleaned up to meet Google AdSense policies
("Google-served ads on screens without publisher content" and "Low-value content").
Keep these invariants when editing:

- **Content first.** Every page carries real editorial content — seven original articles
  (700–1,400 words each), about, contact, privacy and terms. Do not add thin pages that
  only exist to hold ad units.
- **No ads on thin screens.** Never place ad code on `404.html`, the cookie banner,
  navigation or empty states. The old `detainme.hindcraft.online` game screen is a
  separate deployment, but it uses the same AdSense publisher id — strip its ad script
  (or exclude that subdomain in AdSense) so ads never show over a full-screen game.
- **Consent before ads.** Ad or measurement scripts must not load until the visitor
  accepts the cookie banner. The Auto ads tag sits in every content page's `<head>` as
  a placeholder that `consent.js` activates only after "Accept":
  ```html
  <script async type="text/plain" data-consent="ads"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6735103491727314"
          crossorigin="anonymous"></script>
  ```
  `consent.js` stores the choice in `localStorage` (`hindcraft-consent-v1`) and swaps
  every matching placeholder for a live script only after "Accept". Before consent,
  no request is made to `googlesyndication.com`.
- **Publisher meta tag.** Every page keeps
  `<meta name="google-adsense-account" content="ca-pub-6735103491727314" />`.
- **`ads.txt`** at the site root contains
  `google.com, pub-6735103491727314, DIRECT, f08c47fec0942fa0`.
- **Privacy policy** (`privacy.html`) names cookies, Google and its partners, consent,
  and the opt-out links (`adssettings.google.com`, `aboutads.info/choices`). Update it
  if you add analytics, a contact form or another ad partner.
- **Sitemap** (`sitemap.xml`) must list every public page. When you publish a new
  article, add it to `sitemap.xml`, `articles.html`, the homepage writing strip and
  the prev/next links of its neighbours.

**After deploying, in AdSense:**

1. Add/verify `hindcraft.online` under **Sites** (the meta tag is already in every page head).
2. In **Auto ads → Get code**, the code shown should be `client=ca-pub-6735103491727314` — it is already installed on every page, and the "code has been added" check should pass.
3. Under **Privacy & messaging**, enable a Google-certified CMP (GDPR message) for EEA/UK traffic.
4. Check **Sites → ads.txt** shows "Authorized".
5. Only then click **Request review**. Ads will not show until the site is approved.

---

## Preview locally

Because everything is static, you can simply open `index.html` in a browser.

For a local server (recommended, so relative paths behave exactly like production):

```bash
# Python
python -m http.server 8080

# or Node
npx serve .
```

Then open <http://localhost:8080>.

---

## Deploy with GitHub Pages

This folder already has a git repository with a `main` branch and the site committed.
You only need to add your GitHub remote and push.

### Option A — user site + custom domain (`hindcraft.online`) — current setup

The meta tags are already set up for this URL.

1. Create a repository named exactly `MHSURAJ.github.io` on GitHub.
2. In this folder:

   ```bash
   git remote add origin https://github.com/MHSURAJ/MHSURAJ.github.io.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
4. Wait for the Pages build, then visit `https://mhsuraj.github.io/`.

### Option B — project site (`mhsuraj.github.io/portfolio`)

1. Create a repository, e.g. `portfolio`.
2. Push this folder to it:

   ```bash
   git remote add origin https://github.com/MHSURAJ/portfolio.git
   git push -u origin main
   ```

3. Enable Pages as above.
4. The site will live at `https://mhsuraj.github.io/portfolio/`. Update the canonical,
   `og:url`, `og:image` / `twitter:image`, and JSON-LD `"url"` in `index.html` to that path.

### Using the GitHub website only (no terminal)

1. Create the repository.
2. **Add file → Upload files**, drag in `index.html`, `styles.css`, `script.js`,
   the `assets` folder, and `README.md`.
3. Commit, then enable Pages under **Settings → Pages** as above.

No Actions, no build step, no environment variables required.

---

## Notes

- The site uses relative paths (`./styles.css`, `./assets/...`), so it works both at a
  domain root and in a repository subpath.
- Headline motion and the hero shader respect `prefers-reduced-motion`. On very small or
  low-power devices the WebGL layer falls back gracefully to the CSS gradient.
- Fonts are loaded from Google Fonts. For a fully offline build, download the font files
  and replace the `<link>` in `index.html` with local `@font-face` rules.
- Project screenshots are of live sites and remain the property of their respective projects.
