# Portafolio de Richard Paredes

Ejecuta `npm test` con Chrome instalado para comprobar ambos idiomas, los anchos de pantalla y la navegación interna. Para usar Edge define `BROWSER_CHANNEL=msedge`.

Desde `frontend/`, instala las dependencias con `npm ci` e inicia Vite con `npm run dev`. Usa `npm run lint` para revisar el código y `npm run build` para comprobar los tipos y compilar.

El Home usa `src/content/profile.ts` y `src/content/projects.ts`. Sustituye los títulos de artículos de ejemplo antes de publicar.

La ruta `/#projects` abre el catálogo de `src/content/projects.ts`. Cada registro tiene un identificador estable, textos en ambos idiomas y una categoría para los filtros. El campo `layout` elige la presentación destacada (`lead`), tarjeta (`card`), bloque ancho (`wide`) o fila secundaria (`row`). Usa `featured: true` para mostrarlo en Inicio. Los proyectos sin `company` aparecen también como proyectos personales en el CV. Las imágenes de Stitch son ilustrativas.

La ruta `/#cv` abre el currículum. Edita la trayectoria en `src/content/experiences.ts` en orden de aparición, con fechas `AAAA-MM` y `end: null` para puestos actuales. El resumen, las competencias, la formación y las certificaciones están en `src/content/resume.ts`. La opción de impresión permite guardar como PDF el CV en el idioma visible.

## Casos de estudio

La dirección de cada caso sigue el patrón `/#projects/<id>`. Por ejemplo, `/#projects/predictive` reúne los tres ejercicios de modelos predictivos. El identificador es estable y se utiliza también como clave en `src/content/caseStudies.ts`.

1. Crea una entrada en `studies` con el problema, objetivo, etapas del flujo conceptual, decisión técnica, resultado y reflexión. Usa `text(en, es)` para cada texto traducible y `tools` para las tecnologías confirmadas.
2. Agrega el proyecto a `projects.ts` con el mismo identificador. Su posición determina la navegación anterior y siguiente. Las métricas son opcionales y se comparten con el catálogo.
3. Añade en `repositories` solo enlaces públicos verificados, con un nombre descriptivo por repositorio. Si existe un video o una demo externa aprobada, usa `videoUrl` o `demoUrl` con una URL HTTPS. Omite los campos sin recursos. El sitio solo enlaza a los recursos y no ejecuta inferencia.
4. Revisa las expectativas de enlaces en `tests/case-studies.mjs` y ejecuta `npm test`. Comprueba también el acceso desde Inicio para los casos destacados.

Los diagramas representan flujos conceptuales. Las imágenes de Stitch son ilustrativas. No incluyas datos internos, capturas confidenciales ni métricas sin respaldo.
