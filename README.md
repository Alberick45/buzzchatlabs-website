# BuzzChat Labs website

Live: https://buzzchatlabs-website.vercel.app/

Team information, what we have done and what is next: [docs/TEAM.md](docs/TEAM.md)

## Update the site
Edit `src/content.js` (projects, links, videos, results, next Build Weekend date). You can do this on GitHub: open the file, press the pencil icon and commit. Vercel redeploys on every push to `main`.

## Run it on your computer
```
npm install
npm run dev
```

## Where things are
| File | What it holds |
| --- | --- |
| `src/content.js` | Content you update often |
| `src/App.jsx` | Home page and navigation |
| `src/pages.jsx` | Other pages |
| `src/Bee.jsx`, `src/Hive.jsx`, `src/Terminal.jsx` | Flying bee, 3D honeycomb, terminal |
| `public/christmas/` | The Christmas 2026 card |

This repository is public. Never commit tokens, passwords or people's contact details.