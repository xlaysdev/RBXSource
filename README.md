# RBXSource

A responsive Roblox Luau script discovery and sharing library built with HTML, CSS, vanilla JavaScript, and JSON. No framework or backend required; deploy directly with GitHub Pages.

## Features
- Responsive dark UI with lime accents and light/dark toggle
- Search by title, description, creator, and tags
- Category filtering and trending/newest/most-viewed sorting
- Script cards and individual detail pages with code copy, requirements, usage, changelog, related scripts, and report link
- Browser-local favorites
- Submission form exports a JSON entry for repository contribution
- Toast notifications, empty/loading/error states, keyboard shortcut Ctrl/⌘+K, mobile nav
- Custom 404 page
- GitHub Pages relative paths; no build step

## Project structure
```
index.html
script.html
submit.html
404.html
css/styles.css
js/app.js
js/detail.js
js/submit.js
data/scripts.json
assets/favicon.svg
```

## Run locally
JSON is loaded with fetch, so use a local HTTP server (not file://):
```bash
python -m http.server 8000
```
Open http://localhost:8000.

## GitHub Pages deployment
1. Push to the repository's `main` branch.
2. GitHub → Settings → Pages.
3. Choose **Deploy from a branch**, branch **main**, folder **/(root)**.
4. Save and wait for the Pages deployment.
5. Site URL: https://xlaysdev.github.io/RBXSource/

## Database schema
Add objects to the `scripts` array in `data/scripts.json`. Each entry uses:
`id`, `title`, `creator`, `description`, `full_description`, `category`, `tags`, `version`, `date`, `views`, `code`, `requirements`, `usage`, `changelog`. `trending_score` is optional and used to rank featured scripts. Keep IDs unique.

## Submit contributions
The submit form downloads a JSON entry locally. Review it, add it to the database, test the site, then submit a pull request. Static GitHub Pages cannot safely commit submissions automatically; never place GitHub tokens in client-side JavaScript.

Only share original code or code you have permission to redistribute. Use scripts in your own Studio projects and experiences or other authorized environments. RBXSource is independent and not affiliated with Roblox.

## License
No license is currently specified. Add a license before accepting external code contributions.
