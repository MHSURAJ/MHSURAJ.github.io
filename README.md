# MHSURAJ — Portfolio

A dark, cinematic one-page portfolio for **MHSURAJ** — full-stack developer and UI designer.
Hand-written HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.

**Live projects:** [redline.hindcraft.online](https://redline.hindcraft.online) · [detainme.hindcraft.online](https://detainme.hindcraft.online) · [The Shadow of Labyrinth (Android + Windows)](https://github.com/MHSURAJ/MHSURAJ.github.io/releases/tag/shadow-of-labyrinth-v2.0.0)

**Current setup**

- Fiverr: <https://www.fiverr.com/suraj_biswas001>
- Email: <surushannu@gmail.com>
- Live site: <https://hindcraft.online/> (GitHub Pages custom domain, repo `MHSURAJ/MHSURAJ.github.io`)
- Deployed metadata: `CNAME` (`hindcraft.online`), `ads.txt` (AdSense `pub-7617569175133780`), `robots.txt`, `sitemap.xml`

---

## What's inside

- Custom WebGL "liquid ember" hero shader
- Custom cursor, magnetic buttons, 3D tilt project cards
- Screenshot gallery with a keyboard-accessible lightbox (`<dialog>`)
- "Download Now" dropdown that serves the Android APK and Windows ZIP builds
- Scroll reveals, marquees, scroll progress bar
- Fully responsive layout with a mobile menu
- Accessible markup: skip link, focus states, reduced-motion support
- Local fonts loaded from Google Fonts (Syne, DM Sans, Instrument Serif)

```
mhsuraj-portfolio/
├── index.html
├── styles.css
├── script.js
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
    └── shadow-icon.png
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
