import { studies } from './caseStudies'
import workflow from '../assets/workflow.jpg'
import finance from '../assets/finance.jpg'
import canvas from '../assets/canvas.jpg'
import { text, type Localized } from './profile'

export const categories = {
  ai: text('Generative AI', 'IA generativa'),
  automation: text('Automation', 'Automatización'),
  data: text('Data science', 'Ciencia de datos'),
  analytics: text('Analytics', 'Analítica'),
}

export type Category = keyof typeof categories
export interface Project {
  id: keyof typeof studies
  category: Category
  layout: 'lead' | 'card' | 'wide' | 'row'
  featured?: boolean
  image?: string
  illustration?: 'audio' | 'solar' | 'terminal'
  company?: string
  title: Localized
  description: Localized
  detail: Localized
  tags: Localized[]
  metrics?: { value: string; label: Localized }[]
}

export const projects: Project[] = [
  {
    id: 'events',
    category: 'automation',
    layout: 'lead',
    featured: true,
    image: workflow,
    company: 'Liderman',
    title: text('Event logging and data cleanup', 'Registro de Eventos'),
    description: text(
      'A team of 20 people logged 300–400 events a week. Preparing the data required manual cleanup.',
      'Un equipo de 20 personas registraba entre 300 y 400 eventos por semana. Preparar los datos requería depuración manual.',
    ),
    detail: text(
      'I automated ten fields in the event log, saving the team two to five hours of cleanup each week.',
      'Automaticé diez campos del registro y reduje el tiempo de depuración entre dos y cinco horas por semana.',
    ),
    tags: [text('Data quality', 'Calidad de datos'), text('Automation', 'Automatización')],
    metrics: [
      { value: '300–400', label: text('Events/week', 'Eventos/semana') },
      { value: '10', label: text('Automated fields', 'Campos automáticos') },
      { value: '2–5 h', label: text('Saved/week', 'Ahorro semanal') },
    ],
  },
  {
    id: 'reports',
    metrics: [{ value: '3', label: text('Managers', 'Responsables') }],
    category: 'ai',
    layout: 'card',
    featured: true,
    image: canvas,
    company: 'Liderman',
    title: text('WhatsApp reporting agent', 'Agente de reportes en WhatsApp'),
    description: text(
      'Three managers at Tambo could look up events directly from WhatsApp.',
      'Tres responsables de Tambo podían consultar eventos directamente desde WhatsApp.',
    ),
    detail: text(
      'I built an AI agent that also provided daily, weekly and monthly reports in the conversation.',
      'Implementé un agente de IA que también entregaba reportes diarios, semanales y mensuales en la conversación.',
    ),
    tags: [text('WhatsApp', 'WhatsApp'), text('AI agents', 'Agentes de IA')],
  },
  {
    id: 'predictive',
    category: 'data',
    layout: 'card',
    featured: true,
    image: finance,
    title: text('Predictive models', 'Modelos predictivos'),
    description: text(
      'I trained and validated models for customer churn, credit risk and price prediction.',
      'Entrené y validé modelos de abandono de clientes, riesgo crediticio y predicción de precios.',
    ),
    detail: text(
      'I documented the evaluation metrics for each model in notebooks.',
      'Documenté las métricas de evaluación de cada modelo en notebooks.',
    ),
    tags: [text('Model validation', 'Validación de modelos'), text('Notebooks', 'Notebooks')],
  },
  {
    id: 'auralis',
    illustration: 'audio',
    category: 'ai',
    layout: 'card',
    company: 'Liderman',
    title: text('Auralis · Voice agent', 'Auralis · Agente de voz'),
    description: text(
      'I developed a prototype voice agent for meetings.',
      'Desarrollé un prototipo de agente de voz para reuniones.',
    ),
    detail: text(
      'This R&D project explored voice as an interface for interacting with an AI agent during meetings.',
      'Este proyecto de I+D exploró la voz como interfaz para interactuar con un agente de IA durante reuniones.',
    ),
    tags: [text('Voice', 'Voz'), text('Prototype', 'Prototipo')],
  },
  {
    id: 'drawings',
    metrics: [{ value: '+40%', label: text('Team productivity', 'Productividad del equipo') }],
    illustration: 'solar',
    category: 'automation',
    layout: 'card',
    company: 'Shine Solar',
    title: text('Electrical drawing automation', 'Automatización de planos eléctricos'),
    description: text(
      'I automated electrical drawing generation in AutoCAD.',
      'Automaticé la generación de planos eléctricos en AutoCAD.',
    ),
    detail: text(
      'I combined Excel, VBA and AutoLISP. The design team’s productivity increased by 40%.',
      'Combiné Excel, VBA y AutoLISP. La productividad del equipo de diseño aumentó un 40 %.',
    ),
    tags: ['AutoCAD', 'Excel', 'VBA', 'AutoLISP'].map((t) => text(t, t)),
  },
  {
    id: 'fraudwatch',
    illustration: 'terminal',
    category: 'analytics',
    layout: 'wide',
    title: text('FraudWatch', 'FraudWatch'),
    description: text(
      'An application in development for simulating transactions and monitoring fraud alerts.',
      'Aplicación en desarrollo para simular transacciones y monitorear alertas de fraude.',
    ),
    detail: text(
      'The project focuses on testing alert monitoring with simulated transactions.',
      'El proyecto se centra en probar el seguimiento de alertas con transacciones simuladas.',
    ),
    tags: [text('Simulation', 'Simulación'), text('In development', 'En desarrollo')],
  },
  {
    id: 'copilot',
    category: 'ai',
    layout: 'row',
    company: 'Liderman',
    title: text('Document assistant', 'Asistente documental'),
    description: text(
      'I built a document assistant in Copilot Studio.',
      'Desarrollé un asistente documental en Copilot Studio.',
    ),
    detail: text(
      'I validated it using questions from several departments.',
      'Lo validé con preguntas de distintas áreas.',
    ),
    tags: [text('Copilot Studio', 'Copilot Studio')],
  },
  {
    id: 'engineering',
    category: 'analytics',
    layout: 'row',
    company: 'Shine Solar',
    title: text('Engineering dashboard', 'Tablero de ingeniería'),
    description: text(
      'I built a dashboard for the engineering department.',
      'Implementé un tablero para el área de Ingeniería.',
    ),
    detail: text(
      'The team could track engineering performance indicators in Power BI.',
      'El equipo podía consultar sus indicadores de desempeño en Power BI.',
    ),
    tags: [text('Power BI', 'Power BI')],
  },
]

export const personalProjects = projects.filter((p) => !p.company)

export const sampleArticles = [
  text(
    'How to spot data leakage before training a model',
    'Cómo detectar fugas de datos antes de entrenar un modelo',
  ),
  text(
    'What a confusion matrix tells us about classification errors',
    'Qué nos dice una matriz de confusión sobre los errores de clasificación',
  ),
  text(
    'Monitoring predictions when the data changes',
    'Cómo supervisar predicciones cuando cambian los datos',
  ),
]
