# iykeanyanwu.github.io

Static rebuild of https://iykeanyanwu.framer.website — a plain HTML/CSS/JS portfolio.

What's included
- `index.html` — Home (hero + case studies)
- `about.html` — About (linked as `/about`)
- `photography.html` — Photography gallery (linked as `/photography`)
- `case-studies/` — Individual case study pages (yakchat, flinkit, hetrics), linked as `/case-studies/<name>`
- `css/` — stylesheets
- `js/` — minimal JS (scroll animations + mobile menu)
- `assets/` — images and videos
- `server.py` — local dev server that maps `/about` → `about.html` like GitHub Pages

How to run locally
`server.py` serves extensionless URLs (`/about` → `about.html`) exactly like GitHub Pages, so nav clicks work locally.

1. From the repository root start the server:

```
python3 server.py
```

2. Open `http://localhost:8000` in your browser (pass a port as an argument to change it).

Alternative: `npx serve -p 8080` also serves clean URLs if you have Node 18+. Note that plain `python3 -m http.server` can't resolve extensionless URLs (e.g. `/about`), so nav clicks would 404 locally.

Development notes
- No build step — files are static. Edit HTML/CSS/JS directly.
- Fonts are loaded from Google Fonts in `css/base.css` (Cormorant + DM Sans).
- Images and videos live under `assets/`. To add a new case study:
  1. Put images in `assets/images/case-studies/`.
  2. Copy `case-studies/yakchat.html` → `case-studies/your-case.html` and update content.
  3. Add a card in `index.html` linking to `case-studies/your-case` (no `.html`, no trailing slash).

URLs
- GitHub Pages serves `about.html` at both `/about.html` and `/about` (extensionless), so all internal links omit the `.html` extension and use no trailing slash (e.g. `/about`, `/case-studies/yakchat`).
