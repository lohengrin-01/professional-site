export type Language = 'en' | 'es'
export type Localized = Record<Language, string>
export const text = (en: string, es: string): Localized => ({ en, es })

export const profile = {
  name: 'Richard Paredes',
  fullName: 'Richard Jahir Paredes Saldaña',
  email: 'richard.paredes.ds@gmail.com',
  github: 'https://github.com/lohengrin-01',
  linkedin: 'https://www.linkedin.com/in/richparedes',
  headline: text(
    'AI Engineer focused on machine learning, data science and the systems that bring models into production.',
    'AI Engineer enfocado en aprendizaje automático, ciencia de datos y sistemas para llevar modelos a producción.',
  ),
  intro: text(
    'I’m interested in how the quality of data shapes a model’s performance, how to evaluate its predictions and how to keep it reliable as new data arrives.',
    'Me interesa cómo la calidad de los datos influye en el rendimiento de un modelo, cómo evaluar sus predicciones y cómo mantener su fiabilidad cuando llegan datos nuevos.',
  ),
  availability: text('Open to new opportunities', 'Abierto a nuevas oportunidades'),
  work: text(
    'Full-time roles, international contracts and professional collaborations',
    'Empleo a tiempo completo, contratos internacionales y colaboración profesional',
  ),
  international: {
    title: text('US engineering teams', 'Equipos de EE. UU.'),
    description: (company: string) =>
      text(
        `At ${company}, I worked remotely with US engineers and coordinated design requirements in English.`,
        `En ${company} trabajé a distancia con ingenieros de EE. UU. y coordiné requisitos de diseño en inglés.`,
      ),
  },
  roles: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'AI Data Engineer'],
}

export const disciplines = [
  {
    id: 'ai' as const,
    title: text('AI Engineering', 'Ingeniería de IA'),
    description: text(
      'Connecting a model to an application, from the first request to the evaluation of its responses.',
      'Conectar un modelo con una aplicación, desde la primera solicitud hasta la evaluación de las respuestas.',
    ),
    topics: [
      text('Model integration', 'Integración de modelos'),
      text('Retrieval', 'Recuperación de información'),
      text('Evaluation', 'Evaluación'),
    ],
  },
  {
    id: 'ml' as const,
    title: text('Machine Learning', 'Aprendizaje automático'),
    description: text(
      'Comparing predictive models and understanding where they fail when the input data changes.',
      'Comparar modelos predictivos y entender dónde fallan cuando cambian los datos de entrada.',
    ),
    topics: [
      text('Classification', 'Clasificación'),
      text('Regression', 'Regresión'),
      text('Error analysis', 'Análisis de errores'),
    ],
  },
  {
    id: 'data' as const,
    title: text('Data Science & Engineering', 'Ciencia e ingeniería de datos'),
    description: text(
      'Preparing datasets, exploring patterns and building repeatable ways to check data quality.',
      'Preparar conjuntos de datos, explorar patrones y crear procesos repetibles para comprobar la calidad de los datos.',
    ),
    topics: [
      text('Data pipelines', 'Flujos de datos'),
      text('Statistics', 'Estadística'),
      text('Visualization', 'Visualización'),
    ],
  },
]
