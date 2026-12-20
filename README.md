# Abrar Hisham, portfolio

Live at https://hisham-2004.github.io/abrar_hisham_Portfolio/

## Change the content

| What | Where |
|---|---|
| Projects, timeline, skills, contacts | `src/content.js` |
| Introduction and About text | `index.html` |
| Images | `public/images/` |
| Portrait | `public/images/portrait.webp` (cropped from `profile.jpeg`) |
| CV | `public/cv/abrar-hisham-cv.pdf` |
| Colours and fonts | top of `src/css/base.css` |

To add a project, copy an entry in `src/content.js`. `featured: true` gives it a large card.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Publish it

Push to `main`. GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes the site. In the repository, Settings > Pages > Source must be "GitHub Actions".
