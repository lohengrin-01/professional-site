import { ArrowRight, Printer, Layers, GraduationCap, Award, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile, type Language } from './content/profile'
import { summary, skills, education, certificates, personalProjects } from './content/resume'
import { experiences } from './content/experiences'

type Props = { lang: Language }

function ResumeHeader({ lang }: Props) {
  const es = lang === 'es'
  const facts = [
    [es ? 'Perfil' : 'Profile', 'AI Engineer', es ? 'IA generativa' : 'Generative AI'],
    [
      es ? 'Experiencia' : 'Experience',
      String(new Set(experiences.map((job) => job.company)).size),
      es ? 'Empresas' : 'Companies',
    ],
    [
      es ? 'Español' : 'Spanish',
      es ? 'Nativo' : 'Native',
      es ? 'Lengua materna' : 'First language',
    ],
    [
      es ? 'Inglés' : 'English',
      es ? 'Avanzado' : 'Advanced',
      es ? 'Uso profesional' : 'Professional use',
    ],
  ]
  return (
    <section className="mb-16">
      <p className="label mb-4 w-fit rounded bg-black/5 px-3 py-1">{profile.fullName}</p>
      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="mb-4 text-4xl md:text-5xl">
            {es ? 'Currículum vitae' : 'Curriculum Vitae'}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{summary[lang]}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm lg:col-span-5 print:hidden">
          <button className="btn bg-black text-white" onClick={() => window.print()}>
            <Printer size={16} />
            {es ? 'Imprimir o guardar PDF' : 'Print or save PDF'}
          </button>
          <a className="btn bg-panel" href="#cv-contact">
            {es ? 'Contacto' : 'Get in touch'} <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-6 rounded-lg bg-panel p-6 md:grid-cols-4">
        {facts.map(([label, value, detail]) => (
          <div key={label}>
            <dt className="label">{label}</dt>
            <dd className="mt-2 text-xl font-medium">{value}</dd>
            <dd className="mt-1 text-sm text-muted">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded bg-white/80 px-2 py-1 font-mono text-xs">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Timeline({ lang }: Props) {
  const es = lang === 'es'
  const formatter = new Intl.DateTimeFormat(lang, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
  const date = (value: string) => (
    <time dateTime={value}>{formatter.format(new Date(value + '-01'))}</time>
  )
  return (
    <section>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[2rem]">
          {es ? 'Experiencia profesional' : 'Professional Experience'}
        </h2>
        <span className="label">{es ? 'Cronología' : 'Chronological index'}</span>
      </div>
      <ol>
        {experiences.map((job) => (
          <li
            key={job.id}
            className="relative ml-1 border-l border-black/10 pb-10 pl-5 last:border-transparent last:pb-0 before:absolute before:top-2 before:-left-[5px] before:size-2 before:rounded-full before:bg-ink"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-xl font-semibold tracking-normal">{job.role[lang]}</h3>
              <p className="font-mono text-xs text-muted">
                {date(job.start)} – {job.end ? date(job.end) : es ? 'Actualidad' : 'Present'}
              </p>
            </div>
            <p className="mt-2 text-accent">
              {job.company} <span className="label"> · {job.team[lang]}</span>
            </p>
            <p className="my-4 leading-relaxed text-muted">{job.summary[lang]}</p>
            <div className="mb-4 rounded bg-panel p-4">
              <p className="label mb-2">
                {es ? 'Aportes y resultados' : 'Key contributions & results'}
              </p>
              <ul className="space-y-2 text-[15px] text-muted">
                {job.highlights.map((point) => (
                  <li key={point.en} className="flex gap-2">
                    <ArrowRight className="mt-1 shrink-0 text-accent" size={14} />
                    {point[lang]}
                  </li>
                ))}
              </ul>
            </div>
            <Tags items={job.tools} />
          </li>
        ))}
      </ol>
    </section>
  )
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: LucideIcon
  children: ReactNode
}) {
  return (
    <section className="space-y-5 rounded-lg bg-panel p-6">
      <h2 className="flex items-center justify-between gap-2 font-sans text-xl font-semibold tracking-normal">
        {title}
        <Icon className="shrink-0 text-accent" size={18} />
      </h2>
      {children}
    </section>
  )
}

function Qualifications({ lang }: Props) {
  const es = lang === 'es'
  return (
    <aside className="space-y-10 lg:col-span-5">
      <Panel title={es ? 'Competencias y tecnologías' : 'Core Competencies & Stack'} icon={Layers}>
        {skills.map((group) => (
          <div key={group.id}>
            <h3 className="label mb-2 text-accent">{group.title[lang]}</h3>
            <Tags items={group.items} />
          </div>
        ))}
      </Panel>
      <Panel title={es ? 'Formación académica' : 'Education'} icon={GraduationCap}>
        {education.map((item) => (
          <div key={item.id}>
            <h3 className="font-sans text-base font-medium tracking-normal">{item.degree[lang]}</h3>
            <p className="mt-1 text-sm text-accent">
              {item.school} · {item.year}
            </p>
          </div>
        ))}
      </Panel>
      <Panel title={es ? 'Certificaciones' : 'Certificates'} icon={Award}>
        {certificates.map((item) => (
          <div key={item.id} className="rounded bg-paper p-3">
            <h3 className="font-sans text-base font-medium tracking-normal">{item.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {item.issuer} · {item.year}
            </p>
          </div>
        ))}
      </Panel>
      <Contact lang={lang} />
    </aside>
  )
}

function Contact({ lang }: Props) {
  return (
    <section id="cv-contact" className="rounded-lg bg-black/10 p-6">
      <h2 className="font-sans text-xl font-semibold">
        {lang === 'es' ? 'Contacto' : 'Direct inquiries'}
      </h2>
      <p className="my-4 text-muted">{profile.work[lang]}.</p>
      <a className="btn w-full bg-black text-white" href={profile.linkedin}>
        LinkedIn <ArrowRight size={16} />
      </a>
    </section>
  )
}

export default function Resume({ lang }: Props) {
  return (
    <main className="wrap py-16">
      <ResumeHeader lang={lang} />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-16 lg:col-span-7">
          <Timeline lang={lang} />
          <section>
            <h2 className="mb-8 text-[2rem]">
              {lang === 'es' ? 'Proyectos personales' : 'Personal Projects'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {personalProjects.map((project) => (
                <article key={project.id} className="rounded-lg bg-panel p-6">
                  <h3 className="mb-3 font-sans text-lg font-semibold">{project.name[lang]}</h3>
                  <p className="text-sm leading-relaxed text-muted">{project.description[lang]}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
        <Qualifications lang={lang} />
      </div>
    </main>
  )
}
