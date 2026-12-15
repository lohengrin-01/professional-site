# Portafolio de Richard Paredes

Ejecuta `npm test` con Chrome instalado para comprobar ambos idiomas, los anchos de pantalla y la navegación interna. Para usar Edge define `BROWSER_CHANNEL=msedge`.

Desde `frontend/`, instala las dependencias con `npm ci` e inicia Vite con `npm run dev`. Usa `npm run lint` para revisar el código y `npm run build` para comprobar los tipos y compilar.

El Home usa `src/content/profile.ts` y `src/content/projects.ts`. Sustituye los ejemplos antes de publicar.

La ruta `/#cv` abre el currículum. Edita la trayectoria en `src/content/experiences.ts` en orden de aparición, con fechas `AAAA-MM` y `end: null` para puestos actuales. El resumen, las competencias, la formación, las certificaciones y los proyectos personales están en `src/content/resume.ts`. La opción de impresión permite guardar como PDF el CV en el idioma visible.
