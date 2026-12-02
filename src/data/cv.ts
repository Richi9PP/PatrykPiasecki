// CV content — single source of truth for experience, education and skills.

export interface Role {
  title: string;
  org: string;
  kind?: string;
  period: string;
  summary: string;
  points: string[];
}

export const EXPERIENCE: Role[] = [
  {
    title: 'Content Analyst (DTC)',
    org: 'Warner Bros. Discovery',
    kind: 'Part-time',
    period: 'Nov 2025 – Aug 2026',
    summary: 'Python automation for invoice review and SAP reconciliation across ~4k invoices.',
    points: [
      'Designed and implemented Python scripts that automate invoice review and SAP reconciliation, sorting and scraping ~4k invoices with Playwright.',
      'Re-engineered the reconciliation workflow end to end, standardising steps and cutting manual effort and turnaround time.',
      'Managed daily project creation in SAP S/4HANA (Project Systems), aligning system data with invoices.',
      'Tested SAP S/4HANA during a corporate transition and worked with OpenText ALM test suites.',
    ],
  },
  {
    title: 'Web Developer & Event Operations',
    org: 'Eventowy Art',
    kind: 'Project-based',
    period: 'Oct 2025 – Apr 2026',
    summary: 'A real-time photo system with AI image transformation, run on site at a live event.',
    points: [
      'Built a WebSocket photo upload system for corporate events: guests scan a QR code and photos reach the print station instantly, with zero server-side storage (GDPR).',
      'Added image optimisation, desktop clients and AI image transformation through the Replicate API.',
      'Shipped a bilingual (PL/EN) Flask website with a dynamic gallery and lead routing via the Resend API.',
      'Delivered a live event in Amsterdam end to end: client communication, equipment setup and on-site operation.',
    ],
  },
  {
    title: 'Web Developer',
    org: 'CN Invest Group',
    kind: 'Freelance',
    period: 'Mar 2026 – May 2026',
    summary: 'A corporate landing page with a protected contact form, handed over with documentation.',
    points: [
      'Built a corporate landing page (Tailwind CSS, PHP/PHPMailer) with a validated contact form.',
      'Added spam protection (honeypot, IP rate limiting) and migrated the form backend from Python/Render to shared hosting with zero downtime.',
      'Delivered deployment documentation for client handover.',
    ],
  },
  {
    title: 'FP&A Intern',
    org: 'Warner Bros. Discovery',
    period: 'Jul 2025 – Sep 2025',
    summary: 'Monthly P&L, cash-flow and variance reporting across EMEA consolidations.',
    points: [
      'Supported monthly P&L, cash-flow and variance reporting across EMEA consolidations using Power Query and Excel.',
    ],
  },
  {
    title: 'Consulting Intern',
    org: 'KPMG',
    period: 'Apr 2024 – Jul 2024',
    summary: 'Research and process-transition analysis in Shared Services & Outsourcing Advisory.',
    points: [
      'Research, benchmarking and process-transition analysis in the Shared Services & Outsourcing Advisory team.',
    ],
  },
  {
    title: 'Math Tutor',
    org: 'Towarzystwo Przyjaciół Dzieci',
    period: 'Oct 2022 – Oct 2025',
    summary: 'Matura preparation and mathematics at primary and secondary level.',
    points: [
      'Prepared students for the maths Matura exam and taught mathematics at primary and secondary level.',
    ],
  },
];

export const EDUCATION = [
  {
    school: 'Warsaw School of Economics (SGH)',
    period: '2022 – 2027',
    lines: [
      'Master of Advanced Analytics – Big Data (in progress, expected 2027)',
      'BSc in Quantitative Methods in Economics and Information Systems',
    ],
  },
  {
    school: 'Grenoble IAE – INP, UGA',
    period: 'Sep 2026 – Feb 2027',
    lines: ['Erasmus exchange in the M2 ARAMIS programme: quantitative methods and information systems.'],
  },
  {
    school: 'Management Center Innsbruck',
    period: 'Oct 2024 – Feb 2025',
    lines: ['Erasmus exchange in Austria.'],
  },
  {
    school: 'Stanisław Staszic High School',
    period: '2019 – 2022',
    lines: ['Matura: extended mathematics 90/100 (top 3%), extended physics 82/100 (top 5%).'],
  },
];

export const SKILLS = [
  {
    group: 'AI & agents',
    items: 'LangGraph, Ollama, tool calling, structured output (Pydantic), LLM evaluation, Replicate API',
  },
  {
    group: 'ML & statistics',
    items:
      'Logistic and linear regression, XGBoost, Random Forest, survival analysis, A/B testing (frequentist and Bayesian), cross-validation, Gini / PSI, PCA, K-Means',
  },
  {
    group: 'Data & BI',
    items:
      'Python (pandas, NumPy, SciPy, statsmodels, scikit-learn), SQL (CTEs, window functions), R, Power BI, Power Query, Excel, Streamlit, DuckDB',
  },
  {
    group: 'Engineering',
    items:
      'FastAPI, Flask, REST APIs, WebSockets, Docker, Git, pytest, Playwright, Apache Kafka, Spark, TypeScript, React, Node.js, Tailwind CSS',
  },
  { group: 'Business tools', items: 'SAP S/4HANA, OpenText ALM, PowerPoint' },
  { group: 'Languages', items: 'Polish (native), English C1 (IELTS 7.5), German B1' },
];

export const LEADERSHIP = {
  org: 'Warsaw Consulting Club (SKN Konsultingu)',
  title: 'Team Leader of Corporate Partnership, “MFK” project',
  period: '2022 – 2025',
  text: 'Led the team organising one of Poland’s largest consulting fairs, with partners including Deloitte, KPMG and Mastercard. Case competitions with BCG and Mastercard.',
};
