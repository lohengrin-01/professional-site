import { text, type Localized } from './profile'

export interface Study {
  problem: Localized
  objective: Localized
  flow: Localized[]
  decision: Localized
  outcome: Localized
  takeaway: Localized
  tools?: string[]
  repositories?: { name: Localized; url: `https://github.com/${string}` }[]
  videoUrl?: `https://${string}`
  demoUrl?: `https://${string}`
}

export const studies = {
  events: {
    tools: ['Python', 'Django', 'Power BI'],
    problem: text(
      'Each event had to be recorded before the team could use the data. Manual cleanup took time every week.',
      'Antes de usar los datos, el equipo debía registrar cada evento y dedicar tiempo a depurar la información cada semana.',
    ),
    objective: text(
      'Reduce the time spent correcting entries for a team of 20 users.',
      'Reducir el tiempo que un equipo de 20 usuarios dedicaba a corregir registros.',
    ),
    flow: [
      text('Event entry', 'Registro del evento'),
      text('Field automation', 'Automatización de campos'),
      text('Data review', 'Revisión de datos'),
    ],
    decision: text(
      'I moved part of the cleanup upstream by automating ten fields when events were recorded.',
      'Automaticé diez campos durante el registro de eventos para reducir el trabajo de corrección posterior.',
    ),
    outcome: text(
      'The team saved two to five hours of cleanup a week while handling 300–400 events.',
      'Con un volumen de 300 a 400 eventos por semana, el equipo ahorró entre dos y cinco horas de depuración semanal.',
    ),
    takeaway: text(
      'Counting automated fields describes the change. Measuring weekly cleanup time shows what that change meant for the team.',
      'El número de campos automatizados describe el cambio. Las horas de depuración ahorradas muestran el efecto en el trabajo del equipo.',
    ),
  },
  reports: {
    problem: text(
      'Managers needed both individual event details and reports covering different time periods.',
      'Los responsables necesitaban consultar eventos puntuales y obtener informes de distintos períodos.',
    ),
    objective: text(
      'Make both types of requests available from WhatsApp.',
      'Resolver ambos tipos de consulta desde WhatsApp.',
    ),
    flow: [
      text('WhatsApp request', 'Consulta en WhatsApp'),
      text('AI agent', 'Agente de IA'),
      text('Event or report', 'Evento o reporte'),
    ],
    decision: text(
      'I used one conversation for event lookups and daily, weekly or monthly reports.',
      'Usé una misma conversación para consultar eventos y solicitar informes diarios, semanales o mensuales.',
    ),
    outcome: text(
      'Three managers at Tambo used the agent to access this information.',
      'Tres responsables de Tambo pudieron acceder a la información mediante el agente.',
    ),
    takeaway: text(
      'The reporting period changes the scope of the answer. A lookup for a single event needs a different level of detail.',
      'El período define el alcance del informe. Una consulta sobre un solo evento requiere otro nivel de detalle.',
    ),
    tools: ['n8n', 'OpenAI API', 'Google Sheets', 'Google Drive', 'Meta API'],
  },
  predictive: {
    problem: text(
      'Customer churn and credit default are binary outcomes. A vehicle price, by contrast, is a continuous value.',
      'El abandono de clientes y el incumplimiento de pagos son resultados binarios. El precio de un vehículo es una variable continua.',
    ),
    objective: text(
      'Implement and evaluate three guided exercises from the DataTalks.Club Machine Learning Zoomcamp taught by Alexey Grigorev.',
      'Implementar y evaluar tres ejercicios guiados del Machine Learning Zoomcamp de DataTalks.Club, impartido por Alexey Grigorev.',
    ),
    flow: [
      text('Prepare features', 'Preparar variables'),
      text('Train models', 'Entrenar modelos'),
      text('Evaluate predictions', 'Evaluar predicciones'),
    ],
    decision: text(
      'I used logistic regression for churn, tree models for credit risk and regularized linear regression for car prices. I packaged the churn service with FastAPI and Docker.',
      'Usé regresión logística para abandono, modelos de árboles para riesgo crediticio y regresión lineal regularizada para precios. Empaqueté el servicio de abandono con FastAPI y Docker.',
    ),
    outcome: text(
      'The car price model reached a test RMSE of 0.4601 on log-transformed list prices. The notebooks document the experiments.',
      'El modelo de precios obtuvo un RMSE de 0,4601 en prueba sobre el logaritmo del precio de lista. Los notebooks documentan los experimentos.',
    ),
    takeaway: text(
      'The price target was transformed before training. Interpreting its RMSE as a dollar amount would misstate the error.',
      'El precio se transformó antes de entrenar. Interpretar el RMSE como una cantidad en dólares distorsionaría el error.',
    ),
    tools: ['Python', 'NumPy', 'scikit-learn', 'XGBoost', 'FastAPI', 'Docker'],
    repositories: [
      {
        name: text('Customer churn', 'Abandono de clientes'),
        url: 'https://github.com/lohengrin-01/churn-prediction-project',
      },
      {
        name: text('Credit risk', 'Riesgo crediticio'),
        url: 'https://github.com/lohengrin-01/credit-risk-scoring-project',
      },
      {
        name: text('Car prices', 'Precios de vehículos'),
        url: 'https://github.com/lohengrin-01/car_price_prediction',
      },
    ],
  },
  auralis: {
    problem: text(
      'A meeting leaves little room to stop and type a request to an assistant.',
      'Durante una reunión hay poco margen para detenerse a escribir una solicitud a un asistente.',
    ),
    objective: text(
      'Explore spoken interaction with an AI agent during meetings.',
      'Explorar la interacción por voz con un agente de IA durante reuniones.',
    ),
    flow: [
      text('Spoken request', 'Solicitud oral'),
      text('Voice agent', 'Agente de voz'),
      text('Response', 'Respuesta'),
    ],
    decision: text(
      'I limited the prototype to the meeting context and chose voice as the primary interface.',
      'Acoté el prototipo al contexto de las reuniones y elegí la voz como interfaz principal.',
    ),
    outcome: text(
      'Auralis reached the prototype stage in the R&D team.',
      'Auralis llegó a la etapa de prototipo dentro del equipo de I+D.',
    ),
    takeaway: text(
      'A useful next test would be to measure how long participants wait for a response and how often they have to repeat a request.',
      'Una siguiente prueba sería medir cuánto esperan los participantes por una respuesta y con qué frecuencia deben repetir la solicitud.',
    ),
  },
  drawings: {
    problem: text(
      'The design team repeatedly prepared electrical drawings in AutoCAD.',
      'El equipo de diseño repetía la preparación de planos eléctricos en AutoCAD.',
    ),
    objective: text(
      'Automate drawing generation inside the team’s existing design workflow.',
      'Automatizar la generación de planos en el entorno de diseño del equipo.',
    ),
    flow: [
      text('Excel data', 'Datos de Excel'),
      text('VBA and AutoLISP', 'VBA y AutoLISP'),
      text('AutoCAD drawings', 'Planos en AutoCAD'),
    ],
    decision: text(
      'I combined Excel and VBA with AutoLISP to generate electrical drawings in AutoCAD.',
      'Combiné Excel y VBA con AutoLISP para generar planos eléctricos en AutoCAD.',
    ),
    outcome: text(
      'The design team’s productivity increased by 40%.',
      'La productividad del equipo de diseño aumentó un 40 %.',
    ),
    takeaway: text(
      'The reported figure measures team productivity. It cannot establish how much time each individual drawing saved.',
      'La cifra corresponde a la productividad del equipo. Para calcular el ahorro por plano haría falta medir cada entrega.',
    ),
    tools: ['Excel', 'VBA', 'AutoLISP', 'AutoCAD'],
  },
  fraudwatch: {
    problem: text(
      'Reviewing fraud alerts requires a stream of transactions and a way to interpret each prediction.',
      'Para revisar alertas de fraude se necesita un flujo de transacciones y una forma de interpretar cada predicción.',
    ),
    objective: text(
      'Design a local environment for replaying historical transactions and reviewing alerts.',
      'Diseñar un entorno local para reproducir transacciones históricas y revisar alertas.',
    ),
    flow: [
      text('Transaction simulator', 'Simulador de operaciones'),
      text('ML service and SHAP', 'Servicio de ML y SHAP'),
      text('Core API and dashboard', 'API central y panel'),
    ],
    decision: text(
      'The proposed design uses REST between three services, PostgreSQL for persistent state and WebSockets for dashboard updates.',
      'El diseño propone REST entre tres servicios, PostgreSQL para guardar el estado y WebSockets para actualizar el panel.',
    ),
    outcome: text(
      'The public repository documents the proposed architecture. Implementation is in progress.',
      'El repositorio público documenta la arquitectura propuesta. La implementación está en desarrollo.',
    ),
    takeaway: text(
      'One open question is which service should initiate each request so the dashboard stays consistent with stored decisions.',
      'Queda por definir qué servicio inicia cada petición para mantener el panel sincronizado con las decisiones almacenadas.',
    ),
    tools: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker Compose', 'SHAP'],
    repositories: [
      {
        name: text('Design documentation', 'Documentación de diseño'),
        url: 'https://github.com/lohengrin-01/fraudwatch',
      },
    ],
  },
  copilot: {
    problem: text(
      'Different departments asked about company documents using their own terminology.',
      'Cada área planteaba preguntas sobre los documentos de la empresa desde su propio contexto.',
    ),
    objective: text(
      'Check whether the assistant could answer questions from several teams.',
      'Comprobar si el asistente podía responder preguntas de varias áreas.',
    ),
    flow: [
      text('Department questions', 'Preguntas de las áreas'),
      text('Document assistant', 'Asistente documental'),
      text('Answer review', 'Revisión de respuestas'),
    ],
    decision: text(
      'I used questions from multiple departments to validate the assistant I built with Copilot Studio.',
      'Validé el asistente que desarrollé en Copilot Studio con preguntas de distintas áreas.',
    ),
    outcome: text(
      'The assistant was tested against questions collected across departments.',
      'El asistente se probó con consultas aportadas por varias áreas.',
    ),
    takeaway: text(
      'A next step would be to group questions by department and compare which topics need better coverage.',
      'Un siguiente paso sería agrupar las preguntas por área y comparar qué temas necesitan mayor cobertura.',
    ),
    tools: ['Copilot Studio', 'Teams', 'HTML'],
  },
  engineering: {
    problem: text(
      'The engineering team needed a shared view of its performance indicators.',
      'El equipo de Ingeniería necesitaba consultar sus indicadores de desempeño en un mismo lugar.',
    ),
    objective: text(
      'Bring engineering indicators together in a dashboard.',
      'Reunir los indicadores de Ingeniería en un tablero.',
    ),
    flow: [
      text('Indicators', 'Indicadores'),
      text('Power BI dashboard', 'Tablero Power BI'),
      text('Team review', 'Consulta del equipo'),
    ],
    decision: text(
      'I built the dashboard in Power BI for the engineering department.',
      'Implementé el tablero en Power BI para el área de Ingeniería.',
    ),
    outcome: text(
      'The team could review its indicators in one place.',
      'El equipo pudo consultar sus indicadores desde una sola vista.',
    ),
    takeaway: text(
      'To assess the dashboard’s impact, a useful next measure would be the time needed to answer a recurring question.',
      'Para evaluar el impacto del tablero, una siguiente medición útil sería el tiempo necesario para resolver una consulta recurrente.',
    ),
    tools: ['Power BI', 'DAX'],
  },
} satisfies Record<string, Study>
