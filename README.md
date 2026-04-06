# iykeanyanwu.github.io

Static rebuild of https://iykeanyanwu.framer.website — a plain HTML/CSS/JS portfolio.

What's included
- `index.html` — Home (hero + case studies)
- `about.html` — About
- `photography.html` — Photography gallery
- `case-studies/` — Individual case study pages (yakchat, flinkit, hetrics)
- `css/` — stylesheets
- `js/` — minimal JS (scroll animations + mobile menu)
- `assets/` — images and videos

How to run locally
1. From the repository root start a static HTTP server (Python 3 recommended):

```
python3 -m http.server 8080
```

2. Open `http://localhost:8080` in your browser.

Alternatives
- With npx/http-server:

```
npx http-server -p 8080
```

- With `serve` (if installed):

```
serve -s . -l 8080
```

Development notes
- No build step — files are static. Edit HTML/CSS/JS directly.
- Fonts are loaded from Google Fonts in `css/base.css` (Cormorant + DM Sans).
- Images and videos live under `assets/`. To add a new case study:
  1. Put images in `assets/images/case-studies/`.
  2. Copy `case-studies/yakchat.html` → `case-studies/your-case.html` and update content.
  3. Add a card in `index.html` linking to the new page.
