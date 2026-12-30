# STUART | Dream • Create • Inspire

Personal digital HQ — a cyber-inspired portfolio exploring technology, AI, creativity and ideas.

**Live demo:** Deploy this folder to [GitHub Pages](https://pages.github.com/) (or any static host).

---

## Quick start (GitHub Pages)

1. Create a new repository on GitHub (e.g. `stuart` or `username.github.io`).
2. Upload / push the contents of this folder to the repo root (or `/docs`).
3. In the repo: **Settings → Pages → Source** → Deploy from branch `main` (or `docs` folder).
4. Your site will be at `https://<username>.github.io/<repo>/`.

### Local preview

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Open http://localhost:8000

---

## Structure

```
├── index.html          # Main page
├── 404.html            # Custom 404
├── css/style.css       # Styles
├── js/script.js        # Interactions (boot loader, typing, clock, etc.)
├── images/             # Optimized photos (hero, about, projects, blog)
├── favicon.svg
├── site.webmanifest
├── robots.txt
└── sitemap.xml
```

## Features

- Boot loader + welcome screen
- Dark cyber HUD aesthetic
- Typed role animation, live HQ clock, scroll progress
- Responsive layout
- Sections: Home, Profile, Toolkit, Projects, Blog, Contact
- Lightweight assets (images optimized for GitHub & fast loading)

## Customize

- Update name, bio, project cards and contact links in `index.html`
- Change colors in `css/style.css` (`:root` variables)
- Replace images in `/images` (keep filenames or update paths)
- Edit `sitemap.xml` and `robots.txt` with your real domain

---

Made with ⚡ by Stuart
