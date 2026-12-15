import { studies, type Study } from './caseStudies'
import { text, type Localized } from './profile'

interface Experience {
  id: string
  company: string
  role: Localized
  team: Localized
  start: string
  end: string | null
  summary: Localized
  highlights: { description: Localized; project?: keyof typeof studies; tools: string[] }[]
}

function contribution(project: keyof typeof studies, en: string, es: string) {
  const study: Study = studies[project]
  return { project, description: text(en, es), tools: study.tools ?? [] }
}

export const experiences: Experience[] = [
  {
    id: 'liderman-ai',
    company: 'Liderman',
    role: text('Artificial Intelligence Intern', 'Practicante de Inteligencia Artificial'),
    team: text('Research & Development', 'Investigación y Desarrollo'),
    start: '2025-05',
    end: '2026-05',
    summary: text(
      'I interviewed managers, prioritized development work and tested prototypes with users. I trained ten people to use the new tools.',
      'Entrevisté a las gerencias, prioricé el trabajo de desarrollo y probé prototipos con usuarios. Capacité a diez personas en el uso de las herramientas.',
    ),
    highlights: [
      contribution(
        'reports',
        'Built a WhatsApp AI agent for three managers at Tambo to look up events and request daily, weekly and monthly reports.',
        'Implementé un agente de IA en WhatsApp para que tres responsables de Tambo consultaran eventos y solicitaran reportes diarios, semanales y mensuales.',
      ),
      contribution(
        'copilot',
        'Built a document assistant for internal queries and validated its answers using questions from several departments.',
        'Desarrollé un asistente documental para consultas internas y validé sus respuestas con preguntas de distintas áreas.',
      ),
      contribution(
        'events',
        'Automated ten fields in an event log handling 300–400 events per week, saving 2–5 hours of data cleanup each week.',
        'Automaticé diez campos en una aplicación que procesaba entre 300 y 400 eventos por semana. Reduje la depuración de datos entre 2 y 5 horas semanales.',
      ),
      {
        description: text(
          'Led the rollout of a workflow platform for about 15 users. My cost analysis projected 60% savings compared with an external vendor’s proposal.',
          'Lideré la implementación de una plataforma de procesos para unos 15 usuarios. Mi análisis proyectó un ahorro del 60 % frente a la propuesta de un proveedor externo.',
        ),
        tools: ['BPMN', 'Low-code', 'AWS'],
      },
      {
        project: 'auralis',
        description: text(
          'Developed SERI to monitor units and optimize patrol routes, and built Auralis, a voice agent prototype for meetings.',
          'Desarrollé SERI para monitorear unidades y optimizar rondas, y Auralis, un prototipo de agente de voz para reuniones.',
        ),
        tools: ['OR-Tools', 'FastAPI', 'Vue', 'TypeScript', 'MongoDB', 'LiveKit', 'GPT-4o'],
      },
    ],
  },
  {
    id: 'shine-solar-design',
    company: 'Shine Solar',
    role: text('Solar Design Analyst', 'Analista de diseño solar'),
    team: text('Engineering Design · Remote', 'Diseño de Ingeniería · Remoto'),
    start: '2023-06',
    end: '2025-02',
    summary: text(
      'I worked remotely with US teams, coordinating design requirements and resolving issues in English. I trained new colleagues in the engineering design process.',
      'Trabajé de forma remota con equipos de Estados Unidos. Coordiné en inglés los requisitos y las incidencias de diseño y capacité a nuevos integrantes del área.',
    ),
    highlights: [
      contribution(
        'drawings',
        'Automated electrical drawings in AutoCAD. The design team’s productivity increased by 40%.',
        'Automaticé la generación de planos eléctricos en AutoCAD. La productividad del equipo de diseño aumentó un 40 %.',
      ),
      contribution(
        'engineering',
        'Built a dashboard for the engineering team to monitor performance indicators.',
        'Implementé un tablero de indicadores de desempeño para el equipo de Ingeniería.',
      ),
      {
        description: text(
          'Built a form to look up structural requirements and applicable standards by state.',
          'Creé un formulario para consultar requisitos estructurales y normas aplicables por estado.',
        ),
        tools: ['Excel', 'VBA'],
      },
    ],
  },
]
