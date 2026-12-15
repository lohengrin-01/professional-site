import { useLayoutEffect, useState } from 'react'
import Projects from './Projects'
import Resume from './Resume'
import { profile, type Language } from './content/profile'
import Home from './Home'

const year = new Date().getFullYear()

type PageProps = { lang: Language; page: 'home' | 'cv' | 'projects'; casePath?: string }

function Header({
  lang,
  page,
  casePath,
  changeLanguage,
}: PageProps & { changeLanguage: () => void }) {
  const es = lang === 'es'
  const active = 'rounded bg-black px-3 py-2 text-white'
  return (
    <header className="sticky top-0 z-10 border-b border-black/5 bg-paper/90 backdrop-blur-md">
      <div className="wrap flex min-h-20 flex-wrap items-center justify-between gap-3 py-3">
        <a href="#home" className="font-serif text-xl">
          {profile.name}
          <span className="hidden font-sans text-sm text-muted sm:inline">
            {' '}
            — {es ? 'Portafolio' : 'Portfolio'}
          </span>
        </a>
        <span className="label hidden rounded bg-panel px-3 py-2 xl:block">
          <i className="dot" />
          {profile.availability[lang]}
        </span>
        <nav
          className="order-last flex items-center gap-4 text-sm sm:order-none"
          aria-label={es ? 'Principal' : 'Main'}
        >
          {(['home', 'projects', 'cv'] as const).map((key) => (
            <a
              key={key}
              href={'#' + key}
              className={page === key ? active : ''}
              aria-current={page === key ? 'page' : undefined}
            >
              {
                {
                  home: es ? 'Inicio' : 'Home',
                  projects: es ? 'Proyectos' : 'Projects',
                  cv: es ? 'CV' : 'CV / Resume',
                }[key]
              }
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={
              casePath
                ? casePath + '/contact'
                : page === 'home'
                  ? '#contact'
                  : '#' + page + '-contact'
            }
            className="hidden rounded bg-black px-4 py-2 text-sm text-white sm:block"
          >
            {es ? 'Contacto' : 'Get in touch'}
          </a>
          <button
            onClick={changeLanguage}
            lang={es ? 'en' : 'es'}
            aria-label={es ? 'Switch to English' : 'Cambiar a español'}
            className="label rounded border border-black/15 px-3 py-2 hover:bg-panel"
          >
            {es ? 'EN' : 'ES'}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer({ lang, page, casePath }: PageProps) {
  return (
    <footer className="mt-16 bg-panel py-16 md:mt-24">
      <div className="wrap flex flex-wrap items-center justify-between gap-8">
        <div>
          <p className="font-serif text-xl">{profile.fullName}</p>
          <p className="text-muted">AI Engineer</p>
        </div>
        <a href={profile.linkedin} className="label">
          LinkedIn ↗
        </a>
        <div className="label flex w-full justify-between gap-3 border-t border-black/10 pt-6">
          <span>
            © {year} {profile.name}
          </span>
          <a href={casePath ?? '#' + page}>{lang === 'es' ? 'Volver arriba' : 'Back to top'} ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useState<Language>('en')
  const [hash, setHash] = useState(window.location.hash)
  const casePath = hash.startsWith('#projects/') ? hash.replace(/\/contact$/, '') : undefined
  const page =
    hash === '#cv' || hash === '#cv-contact'
      ? 'cv'
      : hash === '#projects' || hash === '#projects-contact' || casePath
        ? 'projects'
        : 'home'
  useLayoutEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useLayoutEffect(() => {
    if (casePath) return
    document.title =
      profile.name +
      ' — ' +
      { cv: 'CV', home: 'AI Engineer', projects: lang === 'es' ? 'Proyectos' : 'Projects' }[page]
  }, [page, lang, casePath])
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    }
  }, [hash, page])
  function changeLanguage() {
    const next = lang === 'en' ? 'es' : 'en'
    document.documentElement.lang = next
    setLang(next)
  }
  return (
    <div id={casePath?.slice(1) ?? page}>
      <Header lang={lang} page={page} casePath={casePath} changeLanguage={changeLanguage} />
      {page === 'projects' ? (
        <Projects lang={lang} casePath={casePath} />
      ) : page === 'cv' ? (
        <Resume lang={lang} />
      ) : (
        <Home lang={lang} />
      )}
      <Footer lang={lang} page={page} casePath={casePath} />
    </div>
  )
}
