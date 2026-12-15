# Portafolio de Richard Paredes

La generación del CV y las pruebas usan Chrome. Para usar Edge define `BROWSER_CHANNEL=msedge`. Ejecuta `npm test` para comprobar ambos idiomas, los anchos de pantalla, las descargas y la navegación interna.

Desde `frontend/`, instala las dependencias con `npm ci` e inicia Vite con `npm run dev`. Usa `npm run lint` para revisar el código y `npm run build` para comprobar los tipos y compilar.

El Home usa `src/content/profile.ts` y `src/content/projects.ts`. Después de las áreas de interés se muestra el contacto.

La ruta `/#projects` abre el catálogo de `src/content/projects.ts`. Cada registro tiene un identificador estable, textos en ambos idiomas y una categoría para los filtros. El campo `layout` elige la presentación destacada (`lead`), tarjeta (`card`), bloque ancho (`wide`) o fila secundaria (`row`). Usa `featured: true` para mostrarlo en Inicio. Los proyectos sin `company` aparecen también como proyectos personales en el CV. Las imágenes de Stitch son ilustrativas.

La ruta `/#cv` abre el currículum. Edita la trayectoria en `src/content/experiences.ts` en orden de aparición, con fechas `AAAA-MM` y `end: null` para puestos actuales. El resumen, las competencias, la formación y las certificaciones están en `src/content/resume.ts`. La impresión reproduce la vista web. El botón de descarga entrega un CV independiente de una página A4 en el idioma visible.

### Generación de los PDF

`npm run cv` genera los dos documentos en `src/generated/` y comprueba que cada uno ocupe una página. También se ejecuta antes de `dev`, `build` y `test`. Si editas el contenido con Vite activo, ejecuta `npm run cv` para refrescar las descargas. La plantilla está en `scripts/ResumeDocument.tsx`.

El correo es público. Para incluir el teléfono y la ciudad únicamente en los PDF, configura `CV_PHONE`, `CV_CITY`, `CV_COUNTRY_ES` y `CV_COUNTRY_EN` en `frontend/.env.local` o en el entorno de compilación. Sin esas variables se omiten los datos correspondientes. No uses el prefijo `VITE_`. Los PDF y el archivo local se excluyen de Git. Al publicar el sitio, cualquier persona con el enlace podrá acceder al PDF.

## Casos de estudio

La dirección de cada caso sigue el patrón `/#projects/<id>`. Por ejemplo, `/#projects/predictive` reúne los tres ejercicios de modelos predictivos. El identificador es estable y se utiliza también como clave en `src/content/caseStudies.ts`.

1. Crea una entrada en `studies` con el problema, objetivo, etapas del flujo conceptual, decisión técnica, resultado y reflexión. Usa `text(en, es)` para cada texto traducible y `tools` para las tecnologías confirmadas.
2. Agrega el proyecto a `projects.ts` con el mismo identificador. Su posición determina la navegación anterior y siguiente. Las métricas son opcionales y se comparten con el catálogo.
3. Añade en `repositories` solo enlaces públicos verificados, con un nombre descriptivo por repositorio. Si existe un video o una demo externa aprobada, usa `videoUrl` o `demoUrl` con una URL HTTPS. Omite los campos sin recursos. El sitio solo enlaza a los recursos y no ejecuta inferencia.
4. Revisa las expectativas de enlaces en `tests/case-studies.mjs` y ejecuta `npm test`. Comprueba también el acceso desde Inicio para los casos destacados.

Los diagramas representan flujos conceptuales. Las imágenes de Stitch son ilustrativas. No incluyas datos internos, capturas confidenciales ni métricas sin respaldo.
