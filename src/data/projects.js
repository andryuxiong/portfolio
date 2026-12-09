import ragEvaluationImg from '../assets/projects/rag-evaluation.png';
import northstarImg from '../assets/projects/northstar.png';
import aroundImg from '../assets/projects/around.png';
import marketseerImg from '../assets/projects/marketseer.png';
import brewCafeImg from '../assets/projects/brew-cafe.png';

const projects = [
  {
    title: 'RAG Evaluation Platform',
    context: 'Capstone project',
    description:
      'A full-stack RAG experimentation platform for benchmarking chunking and retrieval strategies, comparing semantic search against MySQL FULLTEXT keyword search and lexical reranking.',
    highlights: [
      '8 evaluation metrics including required-fact coverage, token F1, ROUGE-L, semantic similarity, BERTScore, source accuracy, and refusal correctness',
      'Structured Gemini judging and RAGAS evaluation with reproducible config snapshots, token/cost tracking, and human review',
    ],
    github: 'https://github.com/sjasthi/llm-rag-evals',
    image: ragEvaluationImg,
    techStack: ['Python', 'PHP', 'MySQL', 'Chroma', 'MiniLM', 'Gemini', 'RAGAS'],
    date: '2026',
  },
  {
    title: 'Northstar Commerce Intelligence',
    github: 'https://github.com/andryuxiong/northstar',
    context: 'Personal project',
    description:
      'A full-stack commerce intelligence platform ingesting public store and product data, maintaining historical snapshots, and supporting alerts and investigation workflows.',
    highlights: [
      'SSRF-aware web crawler with DNS/private-network validation, redirect checks, robots.txt compliance, response-size limits, and crawl throttling',
      'Versioned traffic, AOV, and revenue estimators producing low/central/high ranges with confidence labels, provenance, and insufficient-data states',
    ],
    image: northstarImg,
    techStack: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite', 'PostgreSQL'],
    date: '2026',
  },
  {
    title: 'Around Social Availability App',
    context: 'Mobile app · 20+ users',
    description:
      'A cross-platform mobile app shipped to 20+ users for private availability sharing, circles, collaborative plans, time voting, and location-based coordination.',
    highlights: [
      'Supabase backend with Auth, PostgreSQL/PostGIS, Row-Level Security (RLS), Realtime, and Storage for privacy-aware memberships and events',
      'Transactional database functions for circle lifecycle workflows plus native calendar, contacts, and notification integrations',
    ],
    github: 'https://github.com/andryuxiong/around-app',
    isPrivate: true,
    image: aroundImg,
    imageFit: 'contain',
    techStack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'PostGIS'],
    date: '2026',
  },
  {
    title: 'Capitol Pulse',
    github: 'https://github.com/andryuxiong/capitol-pulse',
    isPrivate: true,
    context: 'Personal research tool',
    description:
      'A local research application for collecting House financial disclosures, reviewing uncertain parses, and studying lag-aware signals through paper backtests.',
    highlights: [
      'PDF ingestion, ticker verification, confidence scoring, and review queues',
      'SQLite outcomes with SPY comparison, slippage, drawdown, and alerts',
    ],
    techStack: ['Python', 'Streamlit', 'SQLite', 'yfinance', 'APScheduler'],
    date: '2026',
  },
  {
    title: 'MarketSeer',
    context: 'Machine-learning project',
    description:
      'A React and FastAPI market dashboard combining quote, history, news, sentiment, portfolio, and experimental price-forecasting workflows.',
    highlights: [
      'Saved per-symbol stacked Keras LSTM models and preprocessing artifacts',
      'Finnhub, yfinance, and Alpha Vantage integrations with fallback handling',
    ],
    github: 'https://github.com/andryuxiong/MarketSeer',
    demo: 'https://market-seer.vercel.app/',
    image: marketseerImg,
    techStack: ['React', 'TypeScript', 'FastAPI', 'TensorFlow', 'Keras', 'yfinance'],
    date: '2026',
  },
  {
    title: 'Brew Cafe System',
    context: 'Team course project',
    description:
      'A JavaFX cafe-management application spanning customer ordering, beverage customization, barista fulfillment, manager controls, inventory, and local persistence.',
    highlights: [
      'Observer and Factory Method patterns across role-based workflows',
      'Jackson JSON persistence and a packaged Maven runnable JAR',
    ],
    github: 'https://github.com/axxiong002/brew-cafe-system',
    image: brewCafeImg,
    imageFit: 'contain',
    techStack: ['Java 21', 'JavaFX', 'Maven', 'Jackson', 'JSON'],
    date: '2026',
  },
];

export const featuredProjects = projects.slice(0, 3);
export default projects;
