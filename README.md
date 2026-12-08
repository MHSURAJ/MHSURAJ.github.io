# MHSURAJ — Portfolio

A dark, cinematic one-page portfolio for **MHSURAJ** — full-stack developer and UI designer.
Hand-written HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.

**Live projects:** [redline.hindcraft.online](https://redline.hindcraft.online) · [detainme.hindcraft.online](https://detainme.hindcraft.online)

---

## What's inside

- Custom WebGL "liquid ember" hero shader
- Custom cursor, magnetic buttons, 3D tilt project cards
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
    └── work-detainme-home.jpg
```

---

## Customize before you publish

### 1. Fiverr + email

Open `script.js` and edit the `CONFIG` object at the top:

```js
const CONFIG = {
  fiverr: "https://www.fiverr.com/YOUR_USERNAME",
  email: "you@example.com",
};
```

Everything else follows automatically: every `data-fiverr` link, the `mailto:` links,
the contact copy, and the "Copy email" button.

### 2. Canonical / social URLs

In `index.html`, replace the placeholder deployment URL in:

- `<link rel="canonical" href="https://mhsuraj.github.io/" />`
- `<meta property="og:url" content="https://mhsuraj.github.io/" />`
- The `"url"` field in the JSON-LD block
- `og:image` / `twitter:image` (use the full absolute URL of `assets/og-image.jpg`)

If you deploy to `https://<username>.github.io/<repo>/`, use that URL with a trailing slash.
Social cards need an absolute image URL to render reliably.

### 3. Optional content

- Project copy and links: `index.html` → `#work`
- Services: `index.html` → `#services`
- Process steps: `index.html` → `#process`
- About text and tech list: `index.html` → `#about`
- About portrait: replace `assets/portrait.jpg` (keep roughly a 4:4.75 portrait crop)
- "More in the lab" cards: `index.html` → `.lab`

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

### Option A — project site (`username.github.io/portfolio`)

1. Create a new repository on GitHub, e.g. `portfolio`.
2. In this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
4. Wait for the Pages build, then visit `https://<username>.github.io/portfolio/`.

### Option B — user site (`username.github.io`)

1. Name the repository exactly `<username>.github.io`.
2. Push the same files to `main`.
3. GitHub Pages serves it at `https://<username>.github.io/` with no extra path.
4. Update the canonical and Open Graph URLs in `index.html` to match.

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
