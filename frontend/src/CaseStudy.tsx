import { ArrowRight, ArrowUpRight, Layers, SlidersHorizontal, Send } from 'lucide-react'
import { studies, type Study } from './content/caseStudies'
import { Illustration } from './ProjectCard'
import { useLayoutEffect } from 'react'
import { projects, categories, type Project } from './content/projects'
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
    <main className="[overflow-wrap:anywhere]">
      <div className="wrap py-5">{back}</div>
      {project ? (
        <>
          <StudyBody project={project} lang={lang} />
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

function Resources({ study, lang }: { study: Study; lang: Language }) {
  const es = lang === 'es'
  const links = [
    ...(study.repositories ?? []).map((repo) => ({
      href: repo.url,
      label: 'GitHub · ' + repo.name[lang],
    })),
    ...(study.videoUrl ? [{ href: study.videoUrl, label: es ? 'Ver video' : 'Watch video' }] : []),
    ...(study.demoUrl ? [{ href: study.demoUrl, label: es ? 'Probar demo' : 'Try demo' }] : []),
  ]
  if (!links.length) return null
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          className="btn bg-ink text-sm text-white"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
          <ArrowUpRight className="shrink-0" size={16} />
        </a>
      ))}
    </div>
  )
}

function StudyBody({ project: p, lang }: { project: Project; lang: Language }) {
  const es = lang === 'es'
  const study: Study = studies[p.id]
  const visual = p.image || p.illustration
  const icons = [Layers, SlidersHorizontal, Send]
  return (
    <>
      <section className="border-t border-black/5">
        <div className="wrap py-12 lg:py-16">
          <div className="grid grid-cols-4 items-start gap-6 md:grid-cols-8 lg:grid-cols-12 lg:gap-10">
            <div className="col-span-full md:col-span-5 lg:col-span-8">
              <p className="label mb-6">
                {es ? 'Caso de estudio' : 'Case study'} · {categories[p.category][lang]}
              </p>
              <h1 className="text-[2.5rem] md:text-5xl lg:text-6xl">{p.title[lang]}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                {p.description[lang]}
              </p>
              <Resources study={study} lang={lang} />
            </div>
            <aside className="panel col-span-full p-6 md:col-span-3 lg:col-span-4">
              <h2 className="label">{es ? 'Ficha del proyecto' : 'Project dossier'}</h2>
              <p className="mt-4 text-xl font-medium">
                {p.company ?? (es ? 'Proyecto personal' : 'Personal project')}
              </p>
              <p className="label mt-6 mb-3 border-t border-black/10 pt-5">
                {study.tools
                  ? es
                    ? 'Tecnologías'
                    : 'Technologies'
                  : es
                    ? 'Áreas de trabajo'
                    : 'Focus areas'}
              </p>
              <ul className="flex flex-wrap gap-2">
                {(study.tools ?? p.tags.map((t) => t[lang])).map((tool) => (
                  <li key={tool} className="rounded bg-panel px-2 py-1 font-mono text-xs">
                    {tool}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
          {!!p.metrics?.length && (
            <dl className="mt-10 flex flex-wrap gap-4">
              {p.metrics.map((metric) => (
                <div
                  key={metric.label.en}
                  className="flex flex-1 basis-52 flex-col-reverse rounded-lg bg-panel p-6"
                >
                  <dt className="label mt-3">{metric.label[lang]}</dt>
                  <dd className="font-mono text-4xl tracking-tight lg:text-5xl">{metric.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
      <section className="bg-[#121c29] py-14 text-white">
        <div className="wrap">
          <p className="label mb-3 text-indigo-200">
            01 // {es ? 'Flujo conceptual' : 'Conceptual workflow'}
          </p>
          <h2 className="max-w-3xl text-[2rem]">{study.objective[lang]}</h2>
          <ol className="mt-10 grid gap-8 rounded-xl border border-white/15 bg-[#0e151f] p-5 md:grid-cols-3 md:p-10">
            {study.flow.map((step, i) => {
              const Icon = icons[i] ?? Layers
              return (
                <li
                  key={step.en}
                  className="relative rounded-lg border border-white/15 bg-white/5 p-5"
                >
                  <div className="mb-8 flex items-center justify-between text-indigo-200">
                    <Icon strokeWidth={1.5} />
                    <span className="font-mono text-xs">0{i + 1}</span>
                  </div>
                  <span className="text-lg font-medium">{step[lang]}</span>
                  {i < study.flow.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="absolute -bottom-6 left-1/2 rotate-90 text-indigo-200 md:top-1/2 md:-right-6 md:left-auto md:rotate-0"
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </section>
      <section className="wrap section grid gap-10 md:grid-cols-2">
        <div>
          <p className="label mb-4">02 // {es ? 'Contexto' : 'Context'}</p>
          <h2 className="mb-6">{es ? 'El problema' : 'The problem'}</h2>
          <p className="text-lg leading-relaxed text-muted">{study.problem[lang]}</p>
        </div>
        <div className="panel p-8">
          <h3 className="mb-5">{es ? 'Decisión técnica' : 'Technical decision'}</h3>
          <p className="leading-relaxed text-muted">{study.decision[lang]}</p>
        </div>
      </section>
      <section className="bg-panel">
        <div className="wrap section grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="label mb-4">03 // {categories[p.category][lang]}</p>
            <h2 className="mb-6">{es ? 'Resultados' : 'Results'}</h2>
            <p className="text-lg leading-relaxed text-muted">{study.outcome[lang]}</p>
          </div>
          {visual && (
            <div className="panel overflow-hidden p-3">
              <Illustration project={p} lang={lang} />
            </div>
          )}
          <div className={visual ? 'border-t border-black/10 pt-10 md:col-span-2' : 'panel p-8'}>
            <h3 className="mb-4">
              {es ? 'Aprendizajes y próximos pasos' : 'Lessons and next steps'}
            </h3>
            <p className="max-w-3xl leading-relaxed text-muted">{study.takeaway[lang]}</p>
          </div>
        </div>
      </section>
    </>
  )
}
