import { useLayoutEffect } from 'react'
import { projects } from './content/projects'
import { profile, type Language } from './content/profile'

export default function CaseStudy({ lang, path }: { lang: Language; path: string }) {
  const es = lang === 'es'
  const index = projects.findIndex((p) => '#projects/' + p.id === path)
  const project = projects[index]
  const title = project?.title[lang] ?? (es ? 'Proyecto no encontrado' : 'Project not found')
  useLayoutEffect(() => {
    document.title = title + ' — ' + profile.name
  }, [title])
  const back = (
    <a href="#projects" className="text-sm font-medium text-accent">
      ← {es ? 'Volver a proyectos' : 'Back to projects'}
    </a>
  )
  return (
    <main>
      <div className="wrap py-6">{back}</div>
      {project ? (
        <>
          <section className="wrap section">
            <h1>{title}</h1>
            <p>{project.description[lang]}</p>
          </section>
          <nav
            aria-label={es ? 'Casos de estudio' : 'Case studies'}
            className="wrap grid gap-6 py-16 md:grid-cols-2"
          >
            {[-1, 1].map((offset) => {
              const other = projects[index + offset]
              if (!other) return null
              return (
                <a
                  className="panel p-8 hover:border-accent"
                  href={'#projects/' + other.id}
                  key={other.id}
                  rel={offset < 0 ? 'prev' : 'next'}
                >
                  <span className="label">
                    {offset < 0
                      ? es
                        ? '← Anterior'
                        : '← Previous'
                      : es
                        ? 'Siguiente →'
                        : 'Next →'}
                  </span>
                  <span className="mt-4 block font-serif text-2xl">{other.title[lang]}</span>
                </a>
              )
            })}
          </nav>
        </>
      ) : (
        <div className="wrap py-16">
          <h1>{title}</h1>
        </div>
      )}
      <div className="wrap" id={path.slice(1) + '/contact'}>
        <section className="flex flex-wrap items-center justify-between gap-6 rounded-lg bg-ink p-8 text-white md:p-16">
          <h2 className="max-w-xl text-[2rem]">
            {es ? '¿Hablamos de tu próximo proyecto?' : 'Let’s talk about your next project.'}
          </h2>
          <a href={profile.linkedin} className="btn bg-white text-ink">
            {es ? 'Contactar por LinkedIn' : 'Connect on LinkedIn'} ↗
          </a>
        </section>
        <div className="mt-8">{back}</div>
      </div>
    </main>
  )
}
