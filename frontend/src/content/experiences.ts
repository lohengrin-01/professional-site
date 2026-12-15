import { text, type Localized } from './profile'

interface Experience {
  id: string
  company: string
  role: Localized
  team: Localized
  start: string
  end: string | null
  summary: Localized
  highlights: Localized[]
  tools: string[]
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
      'I reviewed proposals with the R&D coordinator and business leaders, prioritized the backlog for my projects and turned requirements into prototypes. I coordinated testing and trained ten people.',
      'Evalué iniciativas con el coordinador de I+D y las gerencias, prioricé las tareas de mis proyectos y convertí los requisitos en prototipos. Coordiné las pruebas y capacité a diez personas.',
    ),
    highlights: [
      text(
        'Built a WhatsApp AI agent that let three managers at Tambo look up events and request daily, weekly and monthly reports.',
        'Implementé un agente de IA en WhatsApp para que tres responsables de Tambo pudieran consultar eventos y obtener reportes diarios, semanales y mensuales.',
      ),
      text(
        'Built an event log for 20 users processing 300–400 events per week. Automating ten fields saved 2–5 hours of data cleanup each week.',
        'Desarrollé Registro de Eventos para 20 usuarios que procesaban entre 300 y 400 eventos por semana. Automaticé diez campos y reduje la depuración de datos entre 2 y 5 horas semanales.',
      ),
      text(
        'Led the rollout of a workflow platform for about 15 users. I projected 60% savings compared with an external vendor’s proposal.',
        'Lideré la implementación de una plataforma de procesos para unos 15 usuarios. Proyecté un ahorro del 60 % frente a la propuesta de un proveedor externo.',
      ),
      text(
        'Prototyped Auralis, a voice agent for meetings, and tested a document assistant in Copilot Studio using questions from several departments.',
        'Desarrollé Auralis, un prototipo de agente de voz para reuniones, y validé un asistente documental en Copilot Studio con preguntas de distintas áreas.',
      ),
    ],
    tools: ['Copilot Studio', 'WhatsApp', 'BPMN', 'Kanban'],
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
      text(
        'Automated electrical drawings in AutoCAD using Excel, VBA and AutoLISP. The design team’s productivity increased by 40%.',
        'Automaticé la generación de planos eléctricos en AutoCAD con Excel, VBA y AutoLISP. La productividad del equipo de diseño aumentó un 40 %.',
      ),
      text(
        'Built a VBA search form to look up structural requirements and applicable standards by state.',
        'Creé un formulario en VBA para consultar requisitos estructurales y normas aplicables por estado.',
      ),
      text(
        'Built a Power BI dashboard to track engineering performance indicators.',
        'Implementé un tablero de indicadores en Power BI para el área de Ingeniería.',
      ),
    ],
    tools: ['AutoCAD', 'Excel', 'VBA', 'AutoLISP', 'Power BI'],
  },
]
