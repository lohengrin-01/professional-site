import { StudyLink } from './ProjectCard'
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  Plus,
} from 'lucide-react'
import { disciplines, profile, type Language } from './content/profile'
import { projects, sampleArticles, categories } from './content/projects'

type Props = { lang: Language }

function Overview({ lang }: Props) {
  const es = lang === 'es'
  return (
    <aside className="col-span-full grid self-start gap-4 sm:grid-cols-2 lg:col-span-4 lg:mt-4 lg:grid-cols-1">
      <div className="panel p-6">
        <p className="label">{es ? 'Mercados de interés' : 'Target markets'}</p>
        <p className="mt-5 flex items-baseline gap-3">
          <span className="font-serif text-5xl">0{profile.markets.length}</span>
          {es ? 'Regiones' : 'Regions'}
        </p>
        <p className="text-sm text-muted">{profile.markets.map((m) => m[lang]).join(' · ')}</p>
      </div>
      <div className="rounded-lg bg-panel p-6 text-accent">
        <div className="label flex justify-between gap-2">
          <span>{es ? 'Activación' : 'Activation'}</span>
          <span>σ(x) · {es ? 'Sigmoide' : 'Sigmoid'}</span>
        </div>
        <svg
          className="my-3 h-16 w-full"
          viewBox="0 0 280 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 61 C95 61 100 59 140 32 S185 3 280 3 V64 H0Z"
            fill="currentColor"
            opacity=".08"
          />
          <path
            d="M0 61 C95 61 100 59 140 32 S185 3 280 3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="140" cy="32" r="4" fill="currentColor" />
        </svg>
        <div className="label flex justify-between">
          <span>σ(0) = 0.5</span>
          <span>0 &lt; σ(x) &lt; 1</span>
        </div>
      </div>
    </aside>
  )
}

function Hero({ lang }: Props) {
  const es = lang === 'es'
  return (
    <>
      <section className="wrap grid grid-cols-4 gap-6 pt-10 pb-16 md:grid-cols-8 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="col-span-full flex flex-col items-start gap-6 lg:col-span-8">
          <p className="label rounded-full bg-[#e8e8ea] px-4 py-2">
            <i className="dot" />
            {profile.availability[lang]}
          </p>
          <h1>{profile.headline[lang]}</h1>
          <div className="label flex items-center gap-4">
            <span>{es ? 'Índice' : 'Index'} // 01</span>
            <span className="h-px w-8 bg-black/20" />
            AI × ML × Data
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{profile.intro[lang]}</p>
          <div className="flex flex-wrap gap-4">
            <a href="#selected-work" className="btn bg-black text-white">
              {es ? 'Ver proyectos' : 'Explore Selected Work'} <ArrowDown size={18} />
            </a>
            <a href="#cv" className="btn bg-[#e8e8ea]">
              {es ? 'Ver CV' : 'Read Resume'} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Overview lang={lang} />
      </section>
      <div className="bg-panel py-10">
        <div className="wrap">
          <p className="label mb-5">{es ? 'Roles de interés' : 'Roles of interest'}</p>
          <ul className="grid grid-cols-2 gap-5 lg:flex lg:justify-between">
            {profile.roles.map((role) => (
              <li key={role} className="flex items-center gap-2 text-sm sm:text-lg">
                <span className="text-accent">◇</span>
                {role}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

function Heading({
  lang,
  index,
  title,
  note,
}: Props & { index: string; title: string; note: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 lg:mb-16">
      <div>
        <p className="label mb-2">
          {lang === 'es' ? 'Capítulo' : 'Chapter'} // {index}
        </p>
        <h2>{title}</h2>
      </div>
      <p className="max-w-sm text-sm text-muted">{note}</p>
    </div>
  )
}

function SelectedWork({ lang }: Props) {
  const es = lang === 'es'
  return (
    <section id="selected-work" className="wrap section">
      <Heading
        lang={lang}
        index="02"
        title={es ? 'Proyectos destacados' : 'Selected Projects'}
        note={es ? 'Las imágenes son ilustrativas.' : 'Images are illustrative.'}
      />
      <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
        {projects
          .filter((p) => p.featured)
          .map((p, i) => (
            <article
              key={p.id}
              className="panel group flex flex-col overflow-hidden first:md:col-span-2 first:lg:grid first:lg:grid-cols-12"
            >
              <div className="overflow-hidden lg:col-span-7">
                {p.image && (
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="aspect-[1.92] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}
              </div>
              <div
                className={`flex flex-1 flex-col gap-4 p-6 lg:col-span-5 ${i === 0 ? 'lg:p-10' : ''}`}
              >
                <p className="label">{categories[p.category][lang]}</p>
                <h3>
                  <a href={'#projects/' + p.id}>{p.title[lang]}</a>
                </h3>
                <p className="text-muted">{p.description[lang]}</p>
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <li className="label bg-panel px-2 py-1" key={tag.en}>
                      {tag[lang]}
                    </li>
                  ))}
                </ul>
                <details className="mt-auto rounded bg-paper p-4">
                  <summary className="flex cursor-pointer items-center justify-between">
                    {es ? 'Enfoque' : 'Approach'}
                    <Plus size={18} />
                  </summary>
                  <p className="mt-3 text-muted">{p.detail[lang]}</p>
                </details>
                <StudyLink project={p} lang={lang} />
              </div>
            </article>
          ))}
      </div>
      <a className="btn mt-8 bg-black text-white" href="#projects">
        {es ? 'Ver todos los proyectos' : 'View all projects'} <ArrowUpRight size={16} />
      </a>
    </section>
  )
}

const icons = { ai: BrainCircuit, ml: ChartNoAxesCombined, data: Database }

function Disciplines({ lang }: Props) {
  const es = lang === 'es'
  return (
    <section className="section bg-panel">
      <div className="wrap">
        <Heading
          lang={lang}
          index="03"
          title={es ? 'Áreas de interés' : 'Disciplines & Interests'}
          note={
            es
              ? 'Del análisis de los datos a la integración de modelos en aplicaciones.'
              : 'From exploring data to integrating models into applications.'
          }
        />
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-10">
          {disciplines.map((d) => {
            const Icon = icons[d.id]
            return (
              <article className="flex flex-col gap-4 rounded-lg bg-paper p-7 xl:p-10" key={d.id}>
                <Icon className="rounded bg-black/5 p-3" size={48} strokeWidth={1.5} />
                <h3>{d.title[lang]}</h3>
                <p className="mb-4 text-muted">{d.description[lang]}</p>
                <div className="mt-auto rounded bg-panel p-4">
                  <p className="label mb-2">{es ? 'Temas' : 'Focus areas'}</p>
                  <ul className="list-inside list-disc space-y-1 text-sm marker:text-accent">
                    {d.topics.map((t) => (
                      <li key={t.en}>{t[lang]}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Home({ lang }: Props) {
  const es = lang === 'es'
  return (
    <main>
      <Hero lang={lang} />
      <SelectedWork lang={lang} />
      <Disciplines lang={lang} />
      <section className="wrap section">
        <Heading
          lang={lang}
          index="04"
          title={es ? 'Notas y artículos' : 'Thoughts & Writing'}
          note={es ? 'Títulos de ejemplo · Sin publicar' : 'Sample titles · Unpublished'}
        />
        <ul className="space-y-4">
          {sampleArticles.map((a, i) => (
            <li key={a.en} className="panel grid items-center gap-4 p-6 md:grid-cols-4 md:p-10">
              <span className="label">
                {es ? 'Ejemplo' : 'Sample'} // 0{i + 1}
              </span>
              <span className="text-xl font-medium md:col-span-3">{a[lang]}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap" id="contact">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-lg bg-ink p-8 text-white shadow-lg md:p-16">
          <div className="max-w-xl">
            <p className="label mb-5 text-white">
              <i className="dot" />
              {profile.availability[lang]}
            </p>
            <h2>
              {es
                ? 'Hablemos de tu próximo proyecto de IA.'
                : 'Let’s talk about your next AI project.'}
            </h2>
            <p className="mt-5 text-lg text-white/75">{profile.work[lang]}.</p>
          </div>
          <a href={profile.linkedin} className="btn bg-paper text-ink">
            {es ? 'Contactar en LinkedIn' : 'Connect on LinkedIn'} <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  )
}
