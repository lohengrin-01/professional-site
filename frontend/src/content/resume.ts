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
  'I build AI assistants and automate workflows. My background in industrial engineering helps me measure how these tools change the way teams work.',
  'Desarrollo asistentes de IA y automatizo procesos. Mi formación en ingeniería industrial me ayuda a medir cómo estas herramientas cambian el trabajo de los equipos.',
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
    id: 'dev',
    title: text('Development & databases', 'Desarrollo y bases de datos'),
    items: ['FastAPI', 'Flask', 'Django', 'PostgreSQL', 'Redis', 'MongoDB', 'TypeScript', 'Vue'],
  },
  {
    id: 'cloud',
    title: text('Cloud & integrations', 'Nube e integraciones'),
    items: ['AWS', 'Docker', 'Git', 'Meta API', 'Google Cloud'],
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

export const personalProjects = [
  {
    id: 'fraudwatch',
    name: text('FraudWatch', 'FraudWatch'),
    description: text(
      'An application in development for simulating transactions and monitoring fraud alerts.',
      'Aplicación en desarrollo para simular transacciones y monitorear alertas de fraude.',
    ),
  },
  {
    id: 'predictive',
    name: text('Predictive models', 'Modelos predictivos'),
    description: text(
      'Trained and validated models for customer churn, credit risk and price prediction. Documented metrics in notebooks.',
      'Entrené y validé modelos de abandono de clientes, riesgo crediticio y predicción de precios. Documenté las métricas en notebooks.',
    ),
  },
]
