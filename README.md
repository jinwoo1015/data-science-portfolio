# Jinwoo Choi, Data Science Portfolio

Personal portfolio for Jinwoo Choi: data scientist focused on machine learning pipelines, computer vision and analytics dashboards for sports performance. MS in Applied Data Science at the University of Chicago.

Live site: https://jinwoo1015.github.io/data-science-portfolio/

## What is on the site

- A pinned 3D story: four stacked plates (ingest, model, ship, explain) separate and reassemble as you scroll
- Impact numbers with footnotes back to the resume
- Experience: Research Assistant, Computer Vision and Cloud Engineering at UChicago CEHD (starting Jan 2027), Arizona Baseball Software Development Team, Arizona Wildcat Football Sports Science
- Projects: F1 Pit Wall, F1 Garage, College Football Retention Churn Analysis (Flight Risk), play classification from broadcast video (Hips Don't Lie), plus other analysis work
- Tech specs, education and contact
- Downloadable one page resume (`public/jinwoo_choi_resume.pdf`)

## Design

- Blueprint look: deep navy and paper white fields on a drafting grid, light blue linework and a signal orange accent
- Archivo (expanded width for display type) from Google Fonts
- 3D scene built with three.js and React Three Fiber; overlays cross fade on scroll without React re renders
- Scroll reveals and growing project GIFs; the canvas only renders while the story is on screen
- Respects `prefers-reduced-motion`: no 3D canvas and a static story
- Text measured at 4.5:1 contrast or higher

## Tech

Vite, React 19, @react-three/fiber and three. No StrictMode (its dev double mount leaves the first canvas blank).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Metadata, SEO tags and JSON LD |
| `src/main.jsx` | Entry: renders the page with the Blueprint scene and fonts |
| `src/Page.jsx` | All sections and the scroll driven story overlays |
| `src/Scene.jsx` | The 3D plates, drawings and grid |
| `src/story.js` | Story copy for the four layers and the scroll choreography |
| `src/stops.js` | Experience, projects and education content |
| `src/motion.js` | Reduced motion, fonts and animation helpers |
| `src/site.css` | Theme tokens, layout and motion |
| `public/` | Resume PDF and project GIFs |
| `.github/workflows/deploy.yml` | Builds with Node and deploys to GitHub Pages on push to `main` |

## Run locally

```bash
npm install
npm run dev
```

`npm run build` then `npm run preview` serves the production build at http://localhost:4173/data-science-portfolio/.

## Update the content

1. Edit text in `src/stops.js`, `src/story.js` or `src/Page.jsx`.
2. Change colors in the token block of `src/site.css`.
3. Replace `public/jinwoo_choi_resume.pdf` with the latest resume.
4. Push to `main` and GitHub Pages rebuilds.

## License

MIT
