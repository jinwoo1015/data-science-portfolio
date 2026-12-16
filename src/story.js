// The pinned story: one stack, four layers, one per part of the work. Copy describes the skills in general; project specifics live in the sections below.
// p runs 0..1 over the pinned section; the scene and the page read the same windows so text and 3D stay in step.
export const LAYERS = [
  {
    key: 'ingest', word: 'Ingest', title: 'Raw data in. Clean data out.',
    body: 'Ingestion scripts that pull messy data from APIs, files and sensors, clean and validate it with Python and SQL, and route it into one central database, so no one has to clean it by hand.',
    tools: 'Python · Pandas · NumPy · SQL',
  },
  {
    key: 'model', word: 'Model', title: 'Models tested on data they have not seen.',
    body: 'Gradient boosting, random forests, deep learning and computer vision, scored on held-out data with cross-validation and checked against a simple baseline before anyone relies on them.',
    tools: 'XGBoost · LightGBM · Scikit-Learn · PyTorch · YOLOv8',
  },
  {
    key: 'ship', word: 'Ship', title: 'Pipelines that run on their own.',
    body: 'A scheduled cloud pipeline behind an app: EventBridge starts a containerized job on ECS Fargate, lands raw data in S3, models it into a SQL database and serves it through a FastAPI backend to a React front end.',
    tools: 'AWS · Docker · FastAPI · GitHub Actions',
  },
  {
    key: 'explain', word: 'Explain', title: 'Dashboards people actually use.',
    body: 'Streamlit, Plotly and Tableau dashboards that turn model output into decisions, and clear visuals that walk people who are not data scientists through what the results mean.',
    tools: 'Streamlit · Plotly · Tableau · React',
  },
]

const clamp = (x) => Math.min(Math.max(x, 0), 1)
export const ramp = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
export const mix = (a, b, t) => a + (b - a) * t

const C0 = 0.36, STEP = 0.13, HALF = 0.065, FADE = 0.03
export const centre = (i) => C0 + i * STEP
// How visible each overlay is at progress p.
export const heroVis = (p) => 1 - ramp(0.05, 0.14, p)
export const stepVis = (i, p) => ramp(centre(i) - HALF, centre(i) - HALF + FADE, p) * (1 - ramp(centre(i) + HALF - FADE, centre(i) + HALF, p))
export const endVis = (p) => ramp(0.9, 0.96, p)
// How far apart the layers are, and which one is lit (-1 = none).
export const spread = (p) => ramp(0.12, 0.28, p) * (1 - ramp(0.84, 0.93, p))
export const activeLayer = (p) => LAYERS.findIndex((_, i) => Math.abs(p - centre(i)) < HALF)
