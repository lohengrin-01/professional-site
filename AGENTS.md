# Guía para trabajar en el portafolio de Richard

Estas instrucciones se aplican a todo el repositorio. El sitio presenta a Richard Jahir Paredes Saldaña como **AI Engineer** ante reclutadores internacionales. Mantén un tono técnico y analítico en español e inglés.

## Antes de modificar el proyecto

- Consulta [_docs/plan.md](_docs/plan.md) para identificar el alcance, los criterios de aceptación y las decisiones aplazadas.
- Para cambios visuales, revisa [_docs/DESIGN.md](_docs/DESIGN.md) y la carpeta de la vista enlazada desde el plan. Usa `screen.png` para comparar el resultado y `code.html` para consultar la estructura y los estilos de Stitch.
- Trabaja en `frontend/` para los cambios de la aplicación. Conserva las plantillas originales como referencias de diseño.

## Alcance del frontend

- Usa React, TypeScript, Vite y Tailwind CSS. Si la aplicación aún no está inicializada y la tarea requiere crearla, hazlo en `frontend/` sin anidar otro proyecto.
- Las cuatro vistas son Home, proyectos seleccionados, detalle de caso de estudio y CV. Desde el Home debe ser posible abrir el listado, un caso destacado y el CV. Desde el detalle se debe poder volver al listado.
- Comparte el encabezado, la navegación, el pie de página y los elementos visuales repetidos. Mantén la composición y el orden de las secciones de cada plantilla.
- Distingue los controles de muestra de las funciones aprobadas. Filtros, demos, descarga del CV y agendamiento siguen pendientes. Evita que un control simule una acción exitosa si aún no está implementada.

## Contenido profesional

- Centraliza los datos en archivos TypeScript de `frontend/src/content/`. El plan propone `profile.ts`, `experiences.ts` y `projects.ts`. Reutiliza los mismos registros en todas las vistas.
- Permite agregar, editar y reordenar experiencias o destacar proyectos sin modificar JSX. Usa identificadores estables que se conserven al cambiar el orden.
- Define tipos que exijan `es` y `en` en los campos traducibles. Guarda una sola vez los datos comunes, como fechas, tecnologías y nombres de empresas.
- Trata el repositorio como público. Mantén los ejemplos de Stitch claramente separados de los datos reales. No atribuyas a Richard empleos, resultados, métricas ni testimonios ficticios. Evita incluir datos personales privados o material confidencial.

## Diseño y accesibilidad

- Respeta Atelier Minimal, con tema claro, animaciones sutiles y sin logotipo ni monograma. Usa Newsreader para titulares, Hanken Grotesk para texto y JetBrains Mono para metadatos.
- Aplica la cuadrícula de 4, 8 y 12 columnas para móvil, tableta y escritorio respectivamente, con un ancho máximo de 1280 px.
- Usa elementos semánticos, enlaces para navegar y botones para acciones. Conserva el foco visible y respeta `prefers-reduced-motion`.

## Verificación

- Para cambios de código, consulta `frontend/package.json` y el archivo de bloqueo para identificar los comandos y el gestor de paquetes. Ejecuta desde `frontend/` las comprobaciones disponibles que correspondan al cambio. Verifica que la compilación incluya la comprobación de tipos o ejecútala por separado.
- Para cambios visuales, compara la vista con su captura de Stitch. Revisa móvil, tableta y escritorio en ambos idiomas. Comprueba que los textos no se recorten ni provoquen desbordamientos.
- Para cambios de navegación, recorre los enlaces afectados con el teclado y comprueba los destinos y el regreso al listado.
- Para cambios exclusivamente documentales, comprueba las rutas y la coherencia con el plan. Al entregar, indica qué verificaste y qué quedó sin comprobar.
