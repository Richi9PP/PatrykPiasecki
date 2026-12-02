// Site-wide constants — single source of truth for metadata, nav and contact links.

export const SITE = {
  name: 'Patryk Piasecki',
  title: 'Patryk Piasecki · Data, ML & AI',
  description:
    'Master’s student in Advanced Analytics – Big Data (SGH). I build machine learning models, LLM agents and the products that put them to work.',
  role: 'Data Science · ML · AI',
  location: 'Warsaw, Poland',
} as const;

export const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
] as const;

// Static-site safe: no backend. Contact is mailto + external profiles.
export const CONTACT = {
  email: 'patrykpiasecki9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/patryk-piasecki-680a92231/',
  github: 'https://github.com/Richi9PP',
} as const;

// Ordered so the ticker alternates between modelling and delivery rather than
// running all the data-science names together and then all the engineering ones.
export const STACK = [
  'Python',
  'LangGraph',
  'SQL',
  'FastAPI',
  'scikit-learn',
  'Docker',
  'XGBoost',
  'Ollama',
  'pandas',
  'Flask',
  'statsmodels',
  'TypeScript',
  'Power BI',
  'Playwright',
  'DuckDB',
  'React',
  'Streamlit',
  'Apache Kafka',
  'R',
  'Spark',
] as const;

// Filter groups on /work. A project can belong to more than one.
export const AREAS = [
  { id: 'ai', label: 'AI & agents' },
  { id: 'ml', label: 'ML & statistics' },
  { id: 'data', label: 'Data & BI' },
  { id: 'eng', label: 'Engineering' },
] as const;
