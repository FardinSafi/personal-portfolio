export type ProjectItem = {
  id: string
  title: string
  description: string
  tech: string[]
  kind: 'professional' | 'personal'
  motivation?: string
  github?: string
  demo?: string
}

export const projects: ProjectItem[] = [
  {
    id: 'mcq-generator',
    title: 'MCQ Generator for Hospital Training',
    description:
      'Clinical PDF ingestion with chunked extraction and LLM-driven MCQ, short-answer, and descriptive questions for medical training.',
    tech: ['Gradio', 'Qwen VLM', 'Python', 'PDF Processing'],
    kind: 'professional',
    github: 'https://github.com/FardinSafi/mcq-generator',
  },
  {
    id: 'secure-chatbot',
    title: 'Secure Medical Chatbot Prototype',
    description:
      'Dataset curation and MedGemma fine-tuning aimed at factual reliability for clinical knowledge retrieval.',
    tech: ['MedGemma', 'LLM Fine-Tuning', 'Evaluation', 'Healthcare AI'],
    kind: 'professional',
    github: 'https://github.com/FardinSafi/secure-medical-chatbot',
  },
  {
    id: 'supered',
    title: 'SuperEd (IBM x Watson Hackathon)',
    description:
      'Adaptive AI learning platform that personalizes study guidance from comprehension signals and deadlines. Bronze medal team.',
    tech: ['IBM Watsonx', 'Full-Stack', 'Next.js', 'Education AI'],
    kind: 'professional',
    github: 'https://github.com/FardinSafi/supered',
  },
  {
    id: 'talking-avatar',
    title: 'Multilingual Talking Avatar',
    description:
      'Clinical communication interface with English, Mandarin, and Cantonese speech plus GPU lip sync.',
    tech: ['Whisper', 'Azure Speech', 'MuseTalk', 'GPU Inference'],
    kind: 'professional',
    github: 'https://github.com/FardinSafi/talking-avatar',
  },
  {
    id: 'finanalytics',
    title: 'FinAnalytics US Central Banks Module',
    description:
      'Macro data acquisition and NLP for Federal Reserve statements, FOMC transcripts, and sentiment signals.',
    tech: ['MongoDB', 'NLP', 'Python', 'ETL'],
    kind: 'professional',
  },
  {
    id: 'renewable',
    title: 'Renewable Energy Simulator',
    description:
      'China-focused renewable energy simulator with Leaflet maps, hourly modeling, and dashboards.',
    motivation:
      'Explore how solar, wind, hydro, and battery assets can be configured across real map-based scenarios.',
    tech: ['Vanilla JS', 'Leaflet', 'Chart.js', 'Node.js', 'Express', 'Vitest'],
    kind: 'personal',
    github: 'https://github.com/FardinSafi/renewable-energy-simulator',
  },
  {
    id: 'yuesub',
    title: 'YueSub',
    description: 'Web app for creating Cantonese subtitles for videos.',
    motivation:
      'As a Cantonese learner I struggled to find good subtitles — YueSub helps learners create and share them.',
    tech: [
      'Next.js',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'FFmpeg WASM',
      'Deepgram',
      'Google Cloud Translation',
    ],
    kind: 'personal',
    demo: 'https://yuesubv.vercel.app/',
    github: 'https://github.com/FardinSafi/yuesub',
  },
  {
    id: 'yeah-buddy',
    title: 'Yeah Buddy Tracker',
    description: 'Ronnie Coleman–flavored gym workout tracker.',
    motivation:
      'A simple way to log workouts and see progress — with a motivational Ronnie Coleman vibe.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Auth', 'Dexie', 'Zustand'],
    kind: 'personal',
    demo: 'https://yeah-buddy-tracker.vercel.app/',
    github: 'https://github.com/FardinSafi/yeah-buddy-tracker',
  },
]

export const professionalProjects = projects.filter((p) => p.kind === 'professional')
export const personalProjects = projects.filter((p) => p.kind === 'personal')
