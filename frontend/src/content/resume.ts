import { text } from './profile'

export const languages = [
  {
    name: text('Spanish', 'Español'),
    level: text('Native', 'Nativo'),
    context: text('First language', 'Lengua materna'),
  },
  {
    name: text('English', 'Inglés'),
    level: text('Advanced', 'Avanzado'),
    context: text('Professional use', 'Uso profesional'),
  },
]

export const summary = text(
  'I build AI agents and automate business processes. At Liderman, I worked with managers to define requirements, built prototypes and tested them with users. I hold a master’s degree in Industrial Engineering from the University of Arizona.',
  'Desarrollo agentes de IA y automatizo procesos de negocio. En Liderman definí requisitos con las gerencias, desarrollé prototipos y los probé con usuarios. Soy ingeniero industrial con maestría por University of Arizona.',
)

export const skills = [
  {
    id: 'ai',
    title: text('Generative AI & automation', 'IA generativa y automatización'),
    items: ['OpenAI SDK', 'Anthropic SDK', 'Copilot Studio', 'n8n', 'LiveKit', 'Embeddings'],
  },
  {
    id: 'data',
    title: text('Data & modeling', 'Datos y modelado'),
    items: [
      'Python',
      'SQL',
      'pandas',
      'NumPy',
      'Matplotlib',
      'scikit-learn',
      'XGBoost',
      'OR-Tools',
      'Power BI',
    ],
  },
  {
    id: 'product',
    title: text('Product & business', 'Producto y negocio'),
    items: ['PRD', 'BPMN', 'ROI', 'KPIs'],
  },
  {
    id: 'dev',
    title: text('Development & databases', 'Desarrollo y bases de datos'),
    items: ['FastAPI', 'Flask', 'Django', 'PostgreSQL', 'Redis', 'MongoDB', 'TypeScript', 'Vue'],
  },
  {
    id: 'cloud',
    title: text('Cloud & integrations', 'Nube e integraciones'),
    items: ['AWS', 'Docker', 'Git', 'Meta API', 'Google Cloud', 'CI/CD'],
  },
]

export const education = [
  {
    id: 'arizona-ms',
    school: 'University of Arizona',
    year: 2022,
    degree: text('MS in Industrial Engineering', 'Maestría en Ingeniería Industrial'),
  },
  {
    id: 'upc',
    school: 'Universidad Peruana de Ciencias Aplicadas',
    year: 2024,
    degree: text(
      'Bachelor’s degree in Industrial Engineering · Top 20%',
      'Bachiller en Ingeniería Industrial · Quinto superior',
    ),
  },
  {
    id: 'arizona-bs',
    school: 'University of Arizona',
    year: 2021,
    degree: text(
      'BS in Industrial Engineering · Cum laude',
      'Bachelor of Science en Ingeniería Industrial · Cum laude',
    ),
  },
]

export const certificates = [
  { id: 'python', name: 'Machine Learning with Python', issuer: 'freeCodeCamp', year: 2025 },
  {
    id: 'ibm',
    name: 'IBM Data Science Professional Certificate',
    issuer: 'IBM · Coursera',
    year: 2024,
  },
  {
    id: 'sql',
    name: 'SQL for Data Science',
    issuer: 'University of California, Davis · Coursera',
    year: 2022,
  },
]
