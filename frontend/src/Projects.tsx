import CaseStudy from './CaseStudy'
import { ProjectCard, ProjectRow } from './ProjectCard'
import { useState } from 'react'
import { FolderOpen } from 'lucide-react'
import { categories, projects, type Category } from './content/projects'
import { profile, type Language } from './content/profile'

export default function Projects({ lang, casePath }: { lang: Language; casePath?: string }) {
  const es = lang === 'es'
  const [filter, setFilter] = useState<Category | 'all'>('all')
  if (casePath) return <CaseStudy key={casePath} lang={lang} path={casePath} />
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)
  const rows = visible.filter((p) => p.layout === 'row')
  const filters = ['all', ...Object.keys(categories)] as const
  return (
    <main className="wrap pt-10 pb-16">
      <section className="mb-16">
        <p className="label mb-4">
          {es ? 'Índice de proyectos' : 'Project index'} // {es ? 'Selección' : 'Selected work'}
        </p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1>
              {es
                ? 'Proyectos seleccionados y casos de estudio'
                : 'Selected Projects & Case Studies'}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              {es
                ? 'Proyectos profesionales y personales de inteligencia artificial, automatización y análisis de datos. Las imágenes son ilustrativas.'
                : 'Professional and personal work in AI, automation and data analysis. Images are illustrative.'}
            </p>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-black/5 p-5" role="status">
            <FolderOpen className="size-10 rounded bg-white p-2" />
            <div>
              <p className="label">{es ? 'Selección actual' : 'Current selection'}</p>
              <p className="text-lg font-medium">
                {visible.length} / {projects.length} {es ? 'proyectos' : 'projects'}
              </p>
            </div>
          </div>
        </div>
        <div
          role="group"
          aria-label={es ? 'Filtrar por categoría' : 'Filter by category'}
          className="mt-12 flex flex-wrap gap-3"
        >
          {filters.map((key) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key as Category | 'all')}
              className="label rounded bg-black/5 px-4 py-2.5 transition-colors hover:bg-black/10 aria-pressed:bg-black aria-pressed:text-white"
            >
              {key === 'all' ? (es ? 'Todos' : 'All') : categories[key as Category][lang]}
            </button>
          ))}
        </div>
      </section>
      <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
        {visible
          .filter((p) => p.layout !== 'row')
          .map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
      </div>
      {rows.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-[2rem]">{es ? 'Otros proyectos' : 'Additional projects'}</h2>
          <div className="overflow-hidden rounded-lg">
            {rows.map((project) => (
              <ProjectRow key={project.id} project={project} lang={lang} />
            ))}
          </div>
        </section>
      )}
      <section
        id="projects-contact"
        className="mt-24 flex flex-col items-center gap-6 rounded-xl bg-panel px-6 py-16 text-center md:py-24"
      >
        <span className="label">
          <i className="dot" />
          {profile.availability[lang]}
        </span>
        <h2 className="max-w-2xl">
          {es ? '¿Tienes un proyecto en mente?' : 'Have a project in mind?'}
        </h2>
        <p className="max-w-xl text-muted">{profile.work[lang]}.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn bg-black text-white" href={profile.linkedin}>
            {es ? 'Contactar' : 'Get in touch'} ↗
          </a>
          <a className="btn bg-white" href="#cv">
            {es ? 'Ver CV' : 'View résumé'} →
          </a>
        </div>
      </section>
    </main>
  )
}
