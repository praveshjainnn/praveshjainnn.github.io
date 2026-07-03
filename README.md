# Pravesh Jain — Portfolio

A fast, dependency-free personal portfolio (plain HTML + CSS + JS).
Your **projects and language stats are pulled live from GitHub** in the
visitor's browser — so all 41 of your repos appear automatically and stay
up to date. No build step, no backend.

## Files
| File | What it is |
|------|-----------|
| `index.html` | Page structure |
| `styles.css` | All styling (dark + light theme) |
| `config.js`  | **The only file you edit** — your details |
| `script.js`  | Logic: GitHub fetch, filters, animations |
| `assets/`    | Put `resume.pdf` and any cert images here |

## Make it yours (5 minutes)
Open **`config.js`** and edit the fields marked `// <-- EDIT`:
1. `email` — your real email
2. `location`, `currentRole`, `education`, `interests`
3. `tools` — your frameworks/tools
4. `certifications` — keep only reputable ones (title, issuer, year, verify URL)
5. Drop your CV at `assets/resume.pdf`

`githubUsername` is already set to `praveshjainnn`, and your LinkedIn URL is
pre-filled. Everything else on the Projects/Skills pages is automatic.

## Run locally
Any static server works (needed so the GitHub `fetch` isn't blocked by file://):
```bash
cd portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (free) — GitHub Pages
1. Create a repo named **`praveshjainnn.github.io`** on your GitHub account.
2. Push these files to it:
   ```bash
   git init && git add . && git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/praveshjainnn/praveshjainnn.github.io.git
   git push -u origin main
   ```
3. Your site is live at **https://praveshjainnn.github.io** in ~1 minute.

Other one-click options: drag the folder onto **Netlify** or **Vercel**.

## Note on the GitHub API
Unauthenticated GitHub requests are limited to 60/hour per IP. That's plenty
for a personal site. If you ever hit the limit, the page shows a friendly
fallback link to your GitHub profile.
