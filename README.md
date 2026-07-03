# Aditya Lokesh — Portfolio

A single-page, dark-mode ("VS Code Dark+") portfolio site. No build step, no framework — plain HTML/CSS/JS.

## Structure

```
index.html   # markup shell only — no hardcoded content
style.css    # single stylesheet, VS Code Dark+ palette
script.js    # USER_DATA config + render logic
```

## Editing content

All content — stats, education, experience, projects, skills, social links — lives in the
`USER_DATA` object at the top of `script.js`. To update the site:

1. Open `script.js`.
2. Find the relevant array in `USER_DATA` (e.g. `USER_DATA.projects`).
3. Add, edit, or remove an object/string. Each array documents the expected shape in the
   comments directly above `USER_DATA`.
4. Save and refresh — the DOM re-renders from the object, no HTML edits required.

Example — adding a new project:

```js
USER_DATA.projects.push({
  title: "New Project Name",
  icon: "JS",
  meta: "Short meta line · tech stack",
  description: ["First bullet.", "Second bullet."],
  tags: ["Full-Stack"], // reuse an existing tag or introduce a new filter automatically
});
```

## Running locally

Any static file server works, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

**Vercel (fastest):**

```bash
npx vercel --prod
```

**GitHub Pages:**

1. Push this repo to GitHub (see commands below).
2. Repo → Settings → Pages → Source: `main` branch, `/ (root)`.
3. Site publishes at `https://<username>.github.io/<repo>/`.

**Publish to GitHub from scratch:**

```bash
git init
git add .
git commit -m "Initial commit: Portfolio launch"
gh repo create adi-portfolio-website --public --source=. --remote=origin
git push -u origin main
```
