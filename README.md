# RBXSource

A responsive Roblox Luau script discovery and sharing library built with HTML, CSS, vanilla JavaScript, and JSON. Hosted on GitHub Pages; no runtime backend.

## Features
- Responsive dark UI with lime accents and light/dark toggle
- Search, category filters, trending/newest/views/A–Z sorting
- Script detail pages with code copy, requirements, usage, changelog, related scripts, and report link
- Browser-local favorites
- Submission form generates a structured JSON file for GitHub pull requests
- GitHub Actions validates catalog and contribution JSON on PRs
- Toasts, empty/loading/error states, keyboard shortcut Ctrl/⌘+K, mobile navigation
- Custom 404 page; no framework or build step

## Project structure
```
index.html
script.html
submit.html
CONTRIBUTING.md
data/scripts.json
data/submissions/
.github/PULL_REQUEST_TEMPLATE.md
.github/workflows/validate-scripts.yml
css/styles.css
js/app.js
js/detail.js
js/submit.js
assets/favicon.svg
```

## Run locally
Use an HTTP server because the site loads JSON with fetch:
```bash
python -m http.server 8000
```
Open http://localhost:8000.

## GitHub Pages
1. Push to `main`.
2. GitHub → Settings → Pages → **Deploy from a branch**.
3. Select `main` and `/(root)`, then Save.
4. Site: https://xlaysdev.github.io/RBXSource/

## Script data format
The catalog is `data/scripts.json` with a top-level `scripts` array. Each entry requires `id`, `title`, `creator`, `description`, `full_description`, `category`, `tags`, `version`, `date`, `views`, `trending_score`, `code`, `requirements`, `usage`, and `changelog`. IDs must be unique. Maintainers add accepted submissions to the public catalog.

## Contributing
Read [CONTRIBUTING.md](CONTRIBUTING.md). The form creates a JSON file but does not push to GitHub. Contributors fork the repository, commit the file under `data/submissions/`, and open a PR. GitHub Actions validates the data shape; maintainers review the code before publishing.

Never put GitHub tokens, passwords, or private credentials in website JavaScript. Only submit original code or code you have permission to share. Submissions must be for your own Roblox experiences, Studio tools, education, or authorized development—not exploits targeting other experiences, disruption, credential theft, or protection bypasses.

RBXSource is independent and not affiliated with Roblox. No license is currently specified; maintainers should add one before accepting external code for broad reuse.
