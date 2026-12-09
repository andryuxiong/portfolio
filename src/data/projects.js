import ragEvaluationImg from '../assets/projects/rag-evaluation.png';
import northstarImg from '../assets/projects/northstar.png';
import aroundImg from '../assets/projects/around.png';
import marketseerImg from '../assets/projects/marketseer.png';
import brewCafeImg from '../assets/projects/brew-cafe.png';

const projects = [
  {
    title: 'RAG Evaluation Platform',
    context: 'Capstone project',
    category: 'AI & Retrieval',
    visibility: 'public',
    description:
      'Full-stack RAG experimentation platform benchmarking chunking and retrieval strategies, comparing semantic search against MySQL FULLTEXT keyword search and lexical reranking.',
    highlights: [
      '8 automated metrics (required-fact coverage, token F1, ROUGE-L, semantic similarity, BERTScore, source accuracy, refusal correctness)',
      'Structured Gemini judging, RAGAS evaluation, reproducible config snapshots, token/cost tracking, and human review',
    ],
    github: 'https://github.com/sjasthi/llm-rag-evals',
    image: ragEvaluationImg,
    imageFit: 'cover',
    imagePosition: 'top',
    techStack: ['Python', 'PHP', 'MySQL', 'Chroma', 'MiniLM', 'Gemini', 'RAGAS'],
    date: '2026',
  },
  {
    title: 'Northstar Commerce Intelligence',
    context: 'Full-stack platform',
    category: 'Full-Stack & Data',
    visibility: 'public',
    description:
      'Full-stack commerce intelligence platform ingesting public store and product data, maintaining historical snapshots, and supporting alerts and investigation workflows.',
    highlights: [
      'SSRF-aware crawler with DNS/private-network validation, redirect checks, robots.txt compliance, size limits, and throttling',
      'Versioned traffic, AOV, and revenue estimators with low/central/high ranges, confidence labels, provenance, and insufficient-data gates',
    ],
    github: 'https://github.com/andryuxiong/northstar',
    image: northstarImg,
    imageFit: 'cover',
    imagePosition: 'top',
    techStack: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite', 'PostgreSQL'],
    date: '2026',
  },
  {
    title: 'Around Social Availability App',
    context: 'Mobile app · 20+ users',
    category: 'Mobile & Desktop',
    visibility: 'private',
    accessNote: 'Private repository — source available on request.',
    description:
      'Cross-platform mobile app shipped to 20+ users for private availability sharing, friend circles, collaborative plans, time voting, and location-based coordination.',
    highlights: [
      'Supabase backend using Auth, PostgreSQL/PostGIS, Row-Level Security (RLS), Realtime, and private Storage',
      'Transactional database functions for circle lifecycle workflows plus native calendar, contacts, and notification integrations',
    ],
    github: 'https://github.com/andryuxiong/around-app',
    image: aroundImg,
    imageFit: 'contain',
    mediaSurface: '#12231A',
    mediaTag: 'iOS & Android · 20+ users',
    techStack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'PostGIS'],
    date: '2026',
  },
  {
    title: 'Capitol Pulse',
    context: 'Data research tool',
    category: 'Full-Stack & Data',
    visibility: 'private',
    accessNote: 'Private repository — source available on request.',
    description:
      'Local research workspace collecting U.S. House financial disclosures, flagging uncertain PDF parses for human review, and testing lag-aware signals via paper backtests.',
    highlights: [
      'House PTR ingestion, ticker verification, parse-confidence scoring, and reviewer triage queues',
      'SQLite paper-portfolio tracking with SPY comparison, drawdown, confidence calibration, and webhook alerts',
    ],
    github: 'https://github.com/andryuxiong/capitol-pulse',
    previewStyle: 'pipeline',
    previewSteps: ['House PTR PDFs', 'Confidence Queue', 'Lag-Aware Signals', 'Paper Backtest'],
    techStack: ['Python', 'Streamlit', 'SQLite', 'yfinance', 'APScheduler'],
    date: '2026',
  },
  {
    title: 'MarketSeer',
    context: 'Machine-learning app',
    category: 'AI & Retrieval',
    visibility: 'public',
    description:
      'React and FastAPI market dashboard combining real-time quotes, historical charts, news sentiment, sandbox portfolio trading, and experimental LSTM forecasting.',
    highlights: [
      'Per-symbol stacked Keras LSTM models with saved preprocessing artifacts',
      'Finnhub, yfinance, and Alpha Vantage data integrations with rate-limit fallback handling',
    ],
    github: 'https://github.com/andryuxiong/MarketSeer',
    demo: 'https://market-seer.vercel.app/',
    image: marketseerImg,
    imageFit: 'contain',
    mediaSurface: '#F8FAFC',
    techStack: ['React', 'TypeScript', 'FastAPI', 'TensorFlow', 'Keras', 'yfinance'],
    date: '2026',
  },
  {
    title: 'Brew Cafe System',
    context: 'Team course project',
    category: 'Mobile & Desktop',
    visibility: 'public',
    description:
      'JavaFX cafe-management application covering customer ordering, drink customization, FIFO barista fulfillment, manager inventory controls, and local JSON persistence.',
    highlights: [
      'MVC architecture implementing Observer and Factory Method patterns across three role workflows',
      'Jackson JSON persistence and a packaged Maven runnable JAR on Java 21 LTS',
    ],
    github: 'https://github.com/axxiong002/brew-cafe-system',
    image: brewCafeImg,
    imageFit: 'contain',
    mediaSurface: '#FFFFFF',
    techStack: ['Java 21', 'JavaFX', 'Maven', 'Jackson', 'JSON'],
    date: '2026',
  },
];

export const projectCategories = ['All', 'AI & Retrieval', 'Full-Stack & Data', 'Mobile & Desktop'];
export const featuredProjects = projects.slice(0, 3);
export default projects;
