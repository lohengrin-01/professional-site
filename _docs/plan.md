# Plan del portafolio profesional de Richard Jahir Paredes Saldaña

## Objetivo

Presentar a Richard como **AI Engineer** y facilitar que los reclutadores conozcan su trayectoria, evalúen su trabajo y lo contacten para participar en procesos de selección o colaboraciones profesionales.

La fase actual se limita al **frontend de las cuatro vistas de Stitch**. La prioridad es reproducir las plantillas con alta fidelidad. El código del sitio no se plantea como una demostración de habilidades técnicas.

## Perfil y público

| Aspecto | Decisión |
| --- | --- |
| Título principal | AI Engineer |
| Cargos de interés | AI Engineer, Data Scientist, AI Data Engineer y Machine Learning Engineer |
| Oportunidades | Empleo a tiempo completo, contratos internacionales y colaboración profesional |
| Mercados | Estados Unidos, Canadá, Latinoamérica y Europa |
| Idiomas | Español e inglés, sin idioma predeterminado definido todavía |
| Tono | Técnico y analítico |
| Vida personal | Se omite por ahora |

## Vistas y navegación

Usaremos el [sistema de diseño Atelier Minimal](DESIGN.md) y las referencias visuales y HTML de Stitch. Mantendremos las secciones y la jerarquía de cada plantilla mientras se define el contenido definitivo.

| Vista | Función | Referencia |
| --- | --- | --- |
| Home | Presentar el perfil y dar acceso a los casos destacados, el listado de proyectos y el CV. | [Plantilla de inicio](../stitch_professional_portfolio_website/stitch_professional_portfolio_website/home_professional_portfolio/screen.png) |
| Proyectos seleccionados | Mostrar el catálogo y permitir abrir un caso de estudio. | [Plantilla de proyectos](../stitch_professional_portfolio_website/stitch_professional_portfolio_website/projects_selected_work_case_studies/screen.png) |
| Caso de estudio | Mostrar el detalle de un proyecto y ofrecer una ruta de regreso al listado. | [Plantilla de caso de estudio](../stitch_professional_portfolio_website/stitch_professional_portfolio_website/case_study_kite_spatial_analytics_platform/screen.png) |
| CV | Presentar la trayectoria, las competencias y la formación profesional. | [Plantilla de CV](../stitch_professional_portfolio_website/stitch_professional_portfolio_website/cv_resume_experience_background/screen.png) |

Los nombres, empresas, testimonios y métricas de ejemplo de Stitch son material de maquetación. No deben atribuirse a Richard. La presencia de un control en una plantilla implica reproducir su aspecto en esta fase. Funciones como filtrar proyectos, ejecutar demos, descargar el CV o agendar una llamada quedan pendientes de definición.

## Decisiones de diseño y tecnología

- Usar React, TypeScript y Tailwind CSS, con Vite como servidor de desarrollo y herramienta de compilación.
- Conservar la composición, tipografía, paleta, espaciado y jerarquía visual de las plantillas. Aplicar las reglas de adaptación a móvil, tableta y escritorio de `DESIGN.md`.
- Mantener solo el tema claro, con animaciones sutiles y sin logotipo ni monograma propios.
- Preparar los componentes para textos en español e inglés y comprobar que ambas longitudes funcionan en la interfaz.
- La visibilidad prevista del repositorio es pública. El dominio se elegirá más adelante.

## Gestión del contenido con TypeScript

El contenido profesional se editará en archivos locales `.ts` dentro de `src/content/`. React utilizará los mismos datos en todas las vistas que los necesiten. Esta fase no requiere backend, base de datos ni panel administrativo.

| Archivo propuesto | Qué se edita |
| --- | --- |
| `profile.ts` | Presentación profesional, disponibilidad y enlaces públicos. |
| `experiences.ts` | Empresas, cargos, fechas, descripciones, logros y orden de aparición en el CV. |
| `projects.ts` | Proyectos, tecnologías, enlaces y selección de destacados para el Home. |

Cada entrada tendrá un identificador estable. Los campos traducibles, como descripciones y logros, incluirán versiones `es` y `en`. Las fechas, tecnologías y otros datos comunes se guardarán una sola vez.

Para actualizar el sitio, se editará el archivo correspondiente, se revisará el resultado localmente con Vite y se guardarán los cambios en Git. El despliegue se definirá más adelante. Como el repositorio será público, solo se incluirá información apta para publicación.

## Secuencia de implementación propuesta

1. [ ] Crear el proyecto con la plantilla de React y TypeScript de Vite y configurar Tailwind CSS. Incorporar los colores, las fuentes y la cuadrícula de Atelier Minimal.
2. [ ] Definir los tipos y archivos de contenido. Crear el encabezado, la navegación, el pie de página y los componentes compartidos.
3. [ ] Maquetar el Home y compararlo con la referencia antes de extender los estilos a las demás vistas.
4. [ ] Maquetar el listado de proyectos, el caso de estudio y el CV. Conectar las cuatro vistas mediante enlaces internos.
5. [ ] Revisar la fidelidad visual y la navegación en móvil, tableta y escritorio. Probar títulos, botones y etiquetas en ambos idiomas.

## Criterios de aceptación del frontend

- [ ] Se puede agregar, editar o reordenar una experiencia y destacar un proyecto en el Home modificando únicamente los archivos de contenido.
- [ ] La comprobación de tipos detecta campos obligatorios y traducciones faltantes.
- [ ] Desde el Home se puede abrir el listado, un caso destacado y el CV. Desde el listado se puede consultar un caso y regresar.
- [ ] Las cuatro vistas conservan las secciones y el orden visual de sus referencias.
- [ ] Los textos en ambos idiomas se leen sin recortes, superposiciones ni desplazamiento horizontal involuntario.
- [ ] Los enlaces de navegación se pueden recorrer con teclado y muestran el foco. Las transiciones respetan la preferencia de movimiento reducido.

## Decisiones aplazadas

| Tema | Pendiente |
| --- | --- |
| Home y perfil personal | Fotografía, biografía, indicadores, empresas y ajustes a las secciones iniciales. El blog y los artículos quedan fuera del Home en esta etapa. |
| Proyectos y casos de estudio | Selección, categorías, filtros, profundidad de los casos, confidencialidad, demos e integración con GitHub. |
| CV y contacto | Contenido definitivo, versiones y descarga del CV, credenciales, canales de contacto, disponibilidad y datos públicos. |
| Idiomas y contenido | Idioma inicial, mecanismo de selección, traducciones definitivas y formato de los textos extensos de los casos de estudio. |
| Publicación y seguimiento | Dominio, alojamiento, despliegue, costos, SEO, analítica y fecha de lanzamiento. |
