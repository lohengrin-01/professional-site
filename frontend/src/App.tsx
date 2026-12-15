import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { profile, type Language } from './content/profile'
import Home from './Home'

const year = new Date().getFullYear()

function Header({ lang, changeLanguage }: { lang: Language; changeLanguage: () => void }) {
  const es = lang === 'es'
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
          <a className="rounded bg-black px-3 py-2 text-white" aria-current="page" href="#home">
            {es ? 'Inicio' : 'Home'}
          </a>
          <a href="#selected-work">{es ? 'Proyectos' : 'Projects'}</a>
          <a href={profile.linkedin} className="inline-flex items-center gap-1">
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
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

function Footer({ lang }: { lang: Language }) {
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
          <a href="#home">{lang === 'es' ? 'Volver arriba' : 'Back to top'} ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useState<Language>('en')
  function changeLanguage() {
    const next = lang === 'en' ? 'es' : 'en'
    document.documentElement.lang = next
    setLang(next)
  }
  return (
    <div id="home">
      <Header lang={lang} changeLanguage={changeLanguage} />
      <Home lang={lang} />
      <Footer lang={lang} />
    </div>
  )
}
