# Dhanya Prabhu — Portfolio

Personal portfolio built with **React + Vite**, deployed to **GitHub Pages** automatically on every push.

Live site: https://dhanyaprabhu05.github.io/portfolio/

## Where is what

| Path | What it is |
|------|------------|
| `src/data/projects.js` | **All project content** — add/edit projects here |
| `src/data/config.js` | **GitHub / LinkedIn / email links** — paste repo URLs here |
| `src/sections/` | Page sections (Hero, About, Experience, Projects, Skills, Contact) |
| `src/components/` | Reusable pieces (Header, ProjectCard, ProjectModal, Ambient, Footer) |
| `src/styles/global.css` | The whole dark theme — colors in `:root` at the top |
| `public/Resume.pdf` | Resume file served as-is |
| `.github/workflows/deploy.yml` | Auto build + deploy pipeline |

## Run locally

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy

Just push to `main`:

```bash
git add -A
git commit -m "Update projects"
git push
```

GitHub Actions builds and publishes the site in ~1 minute.

## Add a GitHub link to a project

1. Open `src/data/config.js`
2. Paste the repo URL, e.g. `"voice-cloning": "https://github.com/dhanyaprabhu05/voice-cloning"`
3. Commit + push — the "View on GitHub" button appears on the live site.

## Add a new project

1. Copy an object in `src/data/projects.js`, give it a new `id`
2. Add the same `id` to `projectLinks` in `src/data/config.js`
3. Commit + push.
