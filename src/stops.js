// The whole portfolio as stops along one data line. Copy comes from the live portfolio and project READMEs; no invented numbers.
// Each stop is one station in the 3D scene (label + shape) and one card on the page.
export const STOPS = [
  {
    id: 'impact', group: 'Impact', label: 'Impact', shape: 'bars',
    title: 'Results, not just notebooks.',
    stats: [
      ['2x', 'weekly reporting productivity from automated Python pipelines and Streamlit dashboards'],
      ['20%', 'scouting efficiency gain from a predictive hitting trend dashboard'],
      ['6 hrs', 'manual data cleaning removed every week for the football staff'],
    ],
  },
  {
    id: 'work', group: 'Experience 1 / 3', label: 'UChicago CEHD', shape: 'box',
    title: 'Research Assistant, Computer Vision and Cloud Engineering', org: 'Center for the Economics of Human Development, University of Chicago · Chicago, IL', when: 'Starting Jan 2027',
    bullets: [
      'Lead the technical side of a primate video project that tests whether computer vision can reliably measure early social interactions between macaque mothers and infants.',
      'Build detection and tracking for individual mothers and infants, then computer vision analyses for complex behaviors such as grooming, play, carrying and face-to-face gazing.',
      'Check model results against human-coded behavior data, and help a second project measure what happens in early childhood classrooms with computer vision.',
    ],
    skill: 'Computer vision · detection and tracking · validation against human coding · secure research data',
  },
  {
    group: 'Experience 2 / 3', label: 'Arizona Baseball', shape: 'box',
    title: 'Software Developer, Analytics', org: 'Arizona Baseball Software Development Team · Tucson, AZ', when: 'Oct 2025 to May 2026',
    bullets: [
      'Built Streamlit and Plotly dashboards and automated the raw data pipelines behind them in Python, doubling weekly reporting productivity.',
      'Shipped a predictive hitting trend dashboard that turns complex performance metrics into lineup decisions, improving scouting efficiency by 20%.',
      'Wrote ingestion scripts that clean and route unstructured performance data into centralized databases.',
    ],
    skill: 'Python · Streamlit · Plotly · data pipelines',
  },
  {
    group: 'Experience 3 / 3', label: 'Wildcat Football', shape: 'sphere',
    title: 'Data Analytics Intern', org: 'Arizona Wildcat Football, Sports Science · Tucson, AZ', when: 'Apr 2025 to May 2026',
    bullets: [
      'Automated preprocessing for athletic tracking data with Pandas and NumPy, removing 6 hours of manual cleaning each week.',
      'Developed XGBoost, Scikit-learn and YOLOv8 models to assess injury risk, evaluate performance and classify plays automatically.',
      'Presented models in weekly staff meetings as clear visuals for strength and conditioning coaches and athletic trainers.',
    ],
    skill: 'Pandas · XGBoost · YOLOv8 · stakeholder communication',
  },
  {
    id: 'projects', group: 'Project 1 / 5 · Cloud data engineering', label: 'F1 Pit Wall', shape: 'pipeline',
    title: 'F1 Pit Wall',
    body: 'A Formula 1 dashboard on a weekly AWS pipeline covering 93 races from 2023 to 2026. It predicts podium chances, finds the best pit-stop plan for each circuit and replays every race lap by lap.',
    flow: ['Jolpica · OpenF1', 'EventBridge', 'ECS Fargate', 'S3', 'RDS MySQL', 'FastAPI + React'],
    stats: [['16.5%', 'better log loss than the starting-grid baseline on held-out 2026 races']],
    gif: import.meta.env.BASE_URL + 'media/pit-wall-launch.gif',
    skill: 'AWS · Docker · LightGBM · FastAPI · React',
    links: [['Live demo', 'https://jinwoo1015.github.io/f1-pit-wall/'], ['Repository', 'https://github.com/jinwoo1015/f1-pit-wall']],
    note: 'Team of 4, with Eddie Huang, Obaro Erigha, Shichen Li',
  },
  {
    group: 'Project 2 / 5 · Interactive 3D', label: 'F1 Garage', shape: 'screen',
    title: 'F1 Garage',
    body: 'An F1 strategy game in the browser: pick a team, a circuit and a real race\'s weather, compare the tyres, plan the stints, then scrub through the race and read the result.',
    gif: import.meta.env.BASE_URL + 'media/f1-garage.gif',
    skill: 'React · three.js · React Three Fiber · TypeScript',
    links: [['Repository', 'https://github.com/jinwoo1015/f1-garage']],
  },
  {
    group: 'Project 3 / 5 · Presented at SUnMaRC', label: 'Retention churn', shape: 'cylinder',
    title: 'College Football Retention Churn Analysis',
    body: 'An XGBoost pipeline that predicts transfer portal entries from physical tracking data. SMOTE and stratified 5-fold CV handle class imbalance; forward feature selection isolates the indicators that drive the prediction.',
    bars: [['Accuracy', 83, '83%'], ['ROC AUC', 75.4, '0.754'], ['Precision', 67.7, '0.677']],
    skill: 'XGBoost · SMOTE · Plotly · Streamlit',
    gif: import.meta.env.BASE_URL + 'media/flight-risk.gif',
    links: [['Live demo', 'https://jinwoo1015.github.io/-Churn-Analysis-of-College-Football-Retention/'], ['Repository', 'https://github.com/jinwoo1015/-Churn-Analysis-of-College-Football-Retention']],
  },
  {
    group: 'Project 4 / 5 · Computer vision', label: 'Play classification', shape: 'ico',
    title: 'Play Classification from Broadcast Video',
    body: 'Classifies pass, run, sack and handoff from standard TV broadcast video. YOLOv8 pose tracking feeds six biomechanical features into a Random Forest, validated leave-one-video-out across all 63 feature combinations.',
    stats: [['69.2%', 'accuracy on 13 plays with hip velocity alone, identifying all 5 passes']],
    gif: import.meta.env.BASE_URL + 'media/hips-dont-lie.gif',
    skill: 'YOLOv8 · Random Forest · LOOCV · feature selection',
    links: [['Repository and paper', 'https://github.com/jinwoo1015/qb-play-classification']],
  },
  {
    group: 'Project 5 / 5 · More analysis', label: 'More analysis', shape: 'stack',
    title: 'Injury risk, sprinting, trading and player performance',
    body: 'A linear modeling approach to hamstring injury risk in college football. High-intensity sprinting regression. Automated trade analysis of stock market data with Random Forest. Player performance prediction for the NFL, NBA, MLB and European soccer.',
    links: [['Browse all repositories', 'https://github.com/jinwoo1015?tab=repositories']],
  },
  {
    id: 'stack', group: 'Stack', label: 'Stack', shape: 'grid', wide: true,
    title: 'What I work with.',
    chips: [
      ['Cloud and data engineering', ['AWS (S3, ECS Fargate, EventBridge, RDS)', 'Docker', 'ETL pipeline design', 'Workflow orchestration', 'Big data processing']],
      ['ML and data', ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'XGBoost', 'LightGBM', 'Time series forecasting', 'Causal inference', 'Simulation']],
      ['Languages', ['Python', 'SQL (PostgreSQL, MySQL)', 'TypeScript', 'Java', 'C', 'JavaScript']],
      ['Statistics', ['Statistical methods', 'Linear modeling', 'Probability', 'Linear algebra', 'Sports analytics']],
      ['Tools', ['Streamlit', 'Dash', 'Tableau', 'FastAPI', 'React', 'GitHub Actions', 'Quarto', 'Jupyter', 'RStudio']],
    ],
  },
  {
    group: 'Education', label: 'Education', shape: 'cap',
    title: 'Education',
    schools: [
      ['University of Chicago', 'MS in Applied Data Science', 'Sep 2026 to Dec 2027'],
      ['University of Arizona', 'BS in Statistics and Data Science, Minor in Economics · Magna Cum Laude · Arizona Destination Leader · Assistant to the CFO (AZPM)', 'Jan 2024 to May 2026'],
    ],
  },
]
