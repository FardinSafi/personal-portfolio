export type ExperienceItem = {
  id: string
  company: string
  role: string
  period: string
  summary: string
  bullets: string[]
  tech: string[]
}

export const experience: ExperienceItem[] = [
  {
    id: 'hkust-research',
    company: 'The Hong Kong University of Science and Technology',
    role: 'Undergraduate Researcher – AI in Biomedicine',
    period: 'May 2026 – Aug 2026',
    summary:
      'Generative AI and analytics for Continuing Medical Education and medical learning systems.',
    bullets: [
      'Researched generative AI and data analytics to improve Continuing Medical Education (CME).',
      'Built an LLM learning module on Miller’s Pyramid to push retention beyond lecture-style CME.',
      'Designed pilot studies to measure effectiveness and surface improvement opportunities.',
    ],
    tech: ['Generative AI', 'LLMs', 'Data Analytics', 'CME', 'Research Design'],
  },
  {
    id: 'oxbridge',
    company: 'Oxbridge Economics, Cyberport, HK',
    role: 'Data Scientist',
    period: 'May 2026 – Oct 2026',
    summary:
      'Expanded macroeconomic AI analytics and built a US economy data pipeline from Fed sources.',
    bullets: [
      'Built the US Central Banks module for FinAnalytics via scraping Federal Reserve statements and FOMC transcripts.',
      'Designed MongoDB schemas, scheduled scrapers, ETL, and standardization end-to-end.',
      'Migrated frontend Vite → Next.js; lifted structured extraction accuracy from 59% to 85% with NLP and prompt work.',
      'Ran sentiment analysis on FOMC notes for quantitative risk signals.',
    ],
    tech: ['MongoDB', 'Next.js', 'NLP', 'Python', 'Web Scraping', 'ETL', 'LLM Prompting'],
  },
  {
    id: 'ha',
    company: 'Hong Kong Hospital Authority, Kwun Tong, HK',
    role: 'Artificial Intelligence Engineer',
    period: 'Jul 2025 – Jun 2026',
    summary:
      'Multilingual clinical AI for data acquisition, retrieval, and doctor training support.',
    bullets: [
      'Architected a Playwright ingestion pipeline to extract and verify responses from a closed vendor chatbot.',
      'Shipped a multilingual (English, Mandarin, Cantonese) avatar with Azure TTS and speech streaming.',
      'Compared RAG vs fine-tuning across MedGemma, Qwen, and DeepSeek; shipped RAG with 90%+ guideline retrieval accuracy.',
      'Built layout-aware PDF extraction with MinerU and Qwen-VL for medical tables into structured Markdown.',
    ],
    tech: ['Python', 'Playwright', 'RAG', 'Azure TTS', 'Whisper', 'Qwen-VL', 'MinerU', 'Gradio'],
  },
  {
    id: 'tabnext',
    company: 'TabNext IT Healthcare, Lai Chi Kok, HK',
    role: 'Front-End Programmer',
    period: 'Jun 2025 – Jun 2025',
    summary: 'Modular UI and scheduling for clinical management workflows.',
    bullets: [
      'Built a Vue.js calendar that merges fragmented multi-slot intervals into continuous blocks.',
      'Created modular adaptation layers to customize the CMS for clinics and veterinary clients.',
      'Improved patient and scheduling clarity for sales demos and ops.',
    ],
    tech: ['Vue.js', 'JavaScript', 'UI Engineering', 'Clinical Systems'],
  },
  {
    id: 'igears',
    company: 'Igears Technology Ltd., Kwai Fong, HK',
    role: 'Full Stack Programmer',
    period: 'Jun 2024 – Aug 2024',
    summary: 'Enterprise analytic tools for internet performance benchmarking.',
    bullets: [
      'Built a client-facing app aggregating network telemetry from multiple speed-test APIs.',
      'Designed dashboards for cross-service analytics; deployed and maintained on Linux.',
      'Delivered reliable full-stack reporting for customer-facing ops.',
    ],
    tech: ['Full Stack', 'Linux', 'Analytics Dashboard', 'API Integration', 'Deployment'],
  },
]
