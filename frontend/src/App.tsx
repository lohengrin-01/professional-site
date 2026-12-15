import { useLayoutEffect, useRef, useState } from 'react'
import Projects from './Projects'
import Resume from './Resume'
import { profile, type Language } from './content/profile'
import Home from './Home'

const year = new Date().getFullYear()

type PageProps = { lang: Language; page: 'home' | 'cv' | 'projects'; casePath?: string }

function HeaderAvailability({ lang, page }: PageProps) {
  const badge = useRef<HTMLSpanElement>(null)
  const [covered, setCovered] = useState(false)

  useLayoutEffect(() => {
    const hero = document.getElementById('hero-availability')
    const header = badge.current?.closest('header')
    if (page !== 'home' || !hero || !header) return

    // The sticky header covers part of the viewport. Recalculate its edge on resize.
    let observer: IntersectionObserver
    function observe(height: number, target: HTMLElement) {
      observer?.disconnect()
      setCovered(target.getBoundingClientRect().bottom <= height)
      observer = new IntersectionObserver(
        ([entry]) => setCovered(!entry.isIntersecting && entry.boundingClientRect.bottom <= height),
        { rootMargin: `-${height}px 0px 0px` },
      )
      observer.observe(target)
    }
    const resize = new ResizeObserver(() => observe(header.offsetHeight, hero))
    resize.observe(header)
    return () => {
      resize.disconnect()
      observer?.disconnect()
    }
  }, [page])

  const visible = page !== 'home' || covered
  return (
    <span
      ref={badge}
      aria-hidden={!visible}
      className={`label rounded bg-panel px-1 py-2 sm:px-3 ${visible ? 'opacity-100 transition-opacity duration-200' : 'invisible opacity-0'}`}
    >
      <i className="dot" />
      <span className="hidden xl:inline">{profile.availability[lang]}</span>
      <span className="xl:hidden">{lang === 'es' ? 'Disponible' : 'Available'}</span>
    </span>
  )
}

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
      <div className="wrap flex min-h-20 flex-wrap items-center justify-between gap-x-2 gap-y-3 py-3">
        <a href="#home" className="font-serif text-lg sm:text-xl">
          {profile.name}
          <span className="hidden font-sans text-sm text-muted lg:inline">
            {' '}
            — {es ? 'Portafolio' : 'Portfolio'}
          </span>
        </a>
        <HeaderAvailability key={page} lang={lang} page={page} />
        <nav
          className="order-last flex w-full items-center gap-4 text-sm sm:order-none sm:w-auto sm:max-md:gap-2"
          aria-label={es ? 'Principal' : 'Main'}
        >
          {(['home', 'cv', 'projects'] as const).map((key) => (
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
            className="hidden rounded bg-black px-4 py-2 text-sm text-white md:block"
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
