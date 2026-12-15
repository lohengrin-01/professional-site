import { useLayoutEffect, useState } from 'react'
import Resume from './Resume'
import { profile, type Language } from './content/profile'
import Home from './Home'

const year = new Date().getFullYear()

type PageProps = { lang: Language; cv: boolean }

function Header({ lang, cv, changeLanguage }: PageProps & { changeLanguage: () => void }) {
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
          <a className={!cv ? active : ''} aria-current={!cv ? 'page' : undefined} href="#home">
            {es ? 'Inicio' : 'Home'}
          </a>
          <a href="#selected-work">{es ? 'Proyectos' : 'Projects'}</a>
          <a href="#cv" className={cv ? active : ''} aria-current={cv ? 'page' : undefined}>
            {es ? 'CV' : 'CV / Resume'}
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={cv ? '#cv-contact' : '#contact'}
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

function Footer({ lang, cv }: PageProps) {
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
          <a href={cv ? '#cv' : '#home'}>{lang === 'es' ? 'Volver arriba' : 'Back to top'} ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useState<Language>('en')
  const [hash, setHash] = useState(window.location.hash)
  const cv = hash === '#cv' || hash === '#cv-contact'
  useLayoutEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useLayoutEffect(() => {
    document.title = profile.name + (cv ? ' — CV' : ' — AI Engineer')
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    }
  }, [hash, cv])
  function changeLanguage() {
    const next = lang === 'en' ? 'es' : 'en'
    document.documentElement.lang = next
    setLang(next)
  }
  return (
    <div id={cv ? 'cv' : 'home'}>
      <Header lang={lang} cv={cv} changeLanguage={changeLanguage} />
      {cv ? <Resume lang={lang} /> : <Home lang={lang} />}
      <Footer lang={lang} cv={cv} />
    </div>
  )
}
