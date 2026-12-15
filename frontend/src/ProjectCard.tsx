import { Plus, AudioLines, Sun, Terminal } from 'lucide-react'
import { categories, type Project } from './content/projects'
import type { Language } from './content/profile'

type Props = { project: Project; lang: Language }

export function Illustration({ project: p, lang }: Props) {
  const es = lang === 'es'
  if (p.illustration === 'terminal')
    return (
      <div className="grid place-items-center bg-black/10 p-6 lg:p-12" aria-hidden="true">
        <div className="w-full rounded-md bg-ink p-6 font-mono text-sm leading-loose text-white shadow-lg">
          <Terminal size={18} className="mb-5" />
          <div className="text-emerald-300">
            {p.title[lang]} / {es ? 'simulación' : 'simulation'}
          </div>
          <div>01 · {es ? 'Transacciones simuladas' : 'Simulated transactions'}</div>
          <div>02 · {es ? 'Seguimiento de alertas' : 'Alert monitoring'}</div>
        </div>
      </div>
    )
  if (p.image)
    return (
      <div
        className={
          p.layout === 'lead'
            ? 'relative min-h-72 overflow-hidden bg-panel'
            : 'relative aspect-[2/1] overflow-hidden bg-panel'
        }
      >
        <img
          src={p.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="label absolute top-5 left-5 rounded bg-paper/95 px-3 py-1">
          {es ? 'Ilustración' : 'Illustration'}
        </span>
      </div>
    )
  if (!p.illustration) return null
  return (
    <div className="grid aspect-[2/1] place-items-center bg-panel" aria-hidden="true">
      {p.illustration === 'audio' ? (
        <div className="flex size-full items-center justify-center gap-4 bg-ink text-white">
          <AudioLines size={40} strokeWidth={1.3} />
          <svg viewBox="0 0 300 120" className="w-2/3 text-indigo-200">
            {Array.from({ length: 75 }, (_, i) => {
              const h = 4 + Math.abs(Math.sin(i * 0.3) * Math.cos(i * 0.08)) * 50
              return (
                <path
                  key={i}
                  d={`M${i * 4} ${60 - h} v${2 * h}`}
                  stroke="currentColor"
                  strokeWidth="2"
                />
              )
            })}
          </svg>
        </div>
      ) : (
        <svg viewBox="0 0 400 200" className="w-full text-accent" fill="none" stroke="currentColor">
          <Sun x="295" y="24" width="45" height="45" strokeWidth="1" />
          <g transform="translate(108 55) skewX(-22)">
            {Array.from({ length: 24 }, (_, i) => (
              <rect
                key={i}
                x={(i % 8) * 27}
                y={Math.floor(i / 8) * 32}
                width="24"
                height="29"
                fill="#ceddff"
              />
            ))}
            <path d="M0 104h213m-213 -4v8m213 -8v8" />
          </g>
          <path d="M64 175h260 M94 149v26m168 -26v26" />
        </svg>
      )}
    </div>
  )
}

export function StudyLink({ project: p, lang }: Props) {
  return (
    <a
      className="inline-flex items-center gap-2 self-start text-sm font-semibold text-accent"
      href={'#projects/' + p.id}
      aria-label={
        (lang === 'es' ? 'Ver caso de estudio de ' : 'Read case study for ') + p.title[lang]
      }
    >
      {lang === 'es' ? 'Ver caso de estudio' : 'Read case study'} <span aria-hidden="true">→</span>
    </a>
  )
}

function Details({ project: p, lang }: Props) {
  return (
    <details className="mt-auto rounded bg-panel p-4">
      <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-medium">
        {lang === 'es' ? 'Ver enfoque' : 'Approach'} <Plus size={16} />
      </summary>
      <p className="mt-3 text-muted">{p.detail[lang]}</p>
    </details>
  )
}

export function ProjectCard({ project: p, lang }: Props) {
  const es = lang === 'es'
  const lead = p.layout === 'lead'
  const horizontal = lead || p.layout === 'wide'
  const media = <Illustration project={p} lang={lang} />
  return (
    <article
      className={`panel group overflow-hidden ${horizontal ? 'col-span-full grid lg:grid-cols-2' : 'flex flex-col'}`}
    >
      {!horizontal && media}
      <div className={`flex flex-1 flex-col gap-5 p-6 ${horizontal ? 'md:p-10 lg:py-14' : ''}`}>
        <div className="label flex flex-wrap items-center gap-3">
          {lead && (
            <span className="rounded bg-indigo-100 px-2 py-1 text-accent">
              {es ? 'Destacado' : 'Featured'}
            </span>
          )}
          <span>{p.company ?? (es ? 'Personal' : 'Personal project')}</span>
          <span>{categories[p.category][lang]}</span>
        </div>
        <h2 className={horizontal ? '' : 'text-[2rem]'}>
          <a href={'#projects/' + p.id}>{p.title[lang]}</a>
        </h2>
        {lead ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {[p.description, p.detail].map((field, i) => (
              <div key={i} className="rounded bg-panel p-4">
                <p className="label mb-2">
                  {i === 0
                    ? es
                      ? 'El problema'
                      : 'The problem'
                    : es
                      ? 'El enfoque'
                      : 'The approach'}
                </p>
                <p className="text-sm leading-relaxed text-muted">{field[lang]}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">{p.description[lang]}</p>
        )}
        <ul className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li className="label rounded bg-panel px-2 py-1" key={t.en}>
              {t[lang]}
            </li>
          ))}
        </ul>
        {p.metrics && (
          <dl className="flex flex-wrap justify-between gap-4 rounded bg-paper p-4">
            {p.metrics.map((m) => (
              <div key={m.label.en} className="flex flex-col-reverse">
                <dt className="label">{m.label[lang]}</dt>
                <dd className="font-mono text-xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {!lead && <Details project={p} lang={lang} />}
        <StudyLink project={p} lang={lang} />
      </div>
      {horizontal && media}
    </article>
  )
}

export function ProjectRow({ project: p, lang }: Props) {
  return (
    <article className="border-b border-black/10 bg-white p-6 last:border-0">
      <details>
        <summary className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-3 md:grid-cols-[1fr_2fr_1fr_auto]">
          <span className="label">{p.company}</span>
          <span className="col-start-1 text-lg font-medium md:col-auto">{p.title[lang]}</span>
          <span className="label col-start-1 md:col-auto">
            {p.tags.map((t) => t[lang]).join(' · ')}
          </span>
          <Plus className="col-start-2 row-start-1 md:col-auto md:row-auto" size={18} />
        </summary>
        <p className="mt-4 text-muted">
          {p.description[lang]} {p.detail[lang]}
        </p>
      </details>
      <div className="mt-3">
        <StudyLink project={p} lang={lang} />
      </div>
    </article>
  )
}
