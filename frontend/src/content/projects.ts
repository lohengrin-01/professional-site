import workflow from '../assets/workflow.jpg'
import finance from '../assets/finance.jpg'
import canvas from '../assets/canvas.jpg'
import { text, type Localized } from './profile'

export const translations: Record<string, string> = {
  NLP: 'PLN',
  Classification: 'Clasificación',
  'Time series': 'Series temporales',
  Vision: 'Visión',
  'AI agents': 'Agentes de IA',
}

interface Project {
  id: string
  featured: boolean
  demo: boolean
  image: string
  title: Localized
  description: Localized
  tags: string[]
  detail: Localized
}

// Example content for the Stitch layout. Replace with verified projects.
export const projects: Project[] = [
  {
    id: 'linearis',
    featured: true,
    demo: true,
    image: workflow,
    title: text(
      'Issue tracking and workflow automation',
      'Gestión de incidencias y automatización de tareas',
    ),
    description: text(
      'A workspace that suggests categories for incoming issues and routes them to the right team.',
      'Un espacio de trabajo que sugiere categorías para las incidencias y las asigna al equipo correspondiente.',
    ),
    tags: ['NLP', 'Python', 'Classification'],
    detail: text(
      'Compare suggestions against manually assigned labels. Send low-confidence predictions to a reviewer.',
      'Comparar las sugerencias con etiquetas manuales. Enviar a revisión las predicciones con baja confianza.',
    ),
  },
  {
    id: 'vanguardiq',
    featured: true,
    demo: true,
    image: finance,
    title: text('Portfolio analytics and forecasting', 'Análisis y proyección de carteras'),
    description: text(
      'A dashboard for comparing historical performance with time series forecasts.',
      'Un panel que compara el rendimiento histórico con pronósticos de series temporales.',
    ),
    tags: ['Time series', 'SQL', 'Python'],
    detail: text(
      'Evaluate each forecast using only information available on the prediction date.',
      'Evaluar cada pronóstico usando solo la información disponible en la fecha de predicción.',
    ),
  },
  {
    id: 'cortex',
    featured: true,
    demo: true,
    image: canvas,
    title: text('Multimodal generative AI canvas', 'Lienzo de IA generativa multimodal'),
    description: text(
      'A visual editor for connecting text and image models and comparing their outputs.',
      'Un editor visual para conectar modelos de texto e imagen y comparar sus resultados.',
    ),
    tags: ['LLMs', 'Vision', 'AI agents'],
    detail: text(
      'Keep inputs and model settings together so each experiment can be repeated and reviewed.',
      'Guardar entradas y parámetros del modelo para poder repetir y revisar cada experimento.',
    ),
  },
]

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
