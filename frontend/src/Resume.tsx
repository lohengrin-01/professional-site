import { ArrowRight, Printer } from 'lucide-react'
import { profile, type Language } from './content/profile'
import { summary } from './content/resume'
import { experiences } from './content/experiences'

type Props = { lang: Language }

function ResumeHeader({ lang }: Props) {
  const es = lang === 'es'
  const facts = [
    [es ? 'Perfil' : 'Profile', 'AI Engineer', es ? 'IA generativa' : 'Generative AI'],
    [es ? 'Experiencia' : 'Experience', String(new Set(experiences.map(job => job.company)).size), es ? 'Empresas' : 'Companies'],
    [es ? 'Español' : 'Spanish', es ? 'Nativo' : 'Native', es ? 'Lengua materna' : 'First language'],
    [es ? 'Inglés' : 'English', es ? 'Avanzado' : 'Advanced', es ? 'Uso profesional' : 'Professional use'],
  ]
  return (
    <section className="mb-16">
      <p className="label mb-4 w-fit rounded bg-black/5 px-3 py-1">{profile.fullName}</p>
      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="mb-4 text-4xl md:text-5xl">{es ? 'Currículum vitae' : 'Curriculum Vitae'}</h1>
          <p className="text-lg leading-relaxed text-muted">{summary[lang]}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm lg:col-span-5 print:hidden">
          <button className="btn bg-black text-white" onClick={() => window.print()}>
            <Printer size={16}/>{es ? 'Imprimir o guardar PDF' : 'Print or save PDF'}
          </button>
          <a className="btn bg-panel" href="#cv-contact">{es ? 'Contacto' : 'Get in touch'} <ArrowRight size={16}/></a>
        </div>
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-6 rounded-lg bg-panel p-6 md:grid-cols-4">
        {facts.map(([label,value,detail]) => <div key={label}>
          <dt className="label">{label}</dt>
          <dd className="mt-2 text-xl font-medium">{value}</dd>
          <dd className="mt-1 text-sm text-muted">{detail}</dd>
        </div>)}
      </dl>
    </section>
  )
}

function Contact({ lang }: Props) {
  return <section id="cv-contact" className="rounded-lg bg-black/10 p-6">
    <h2 className="font-sans text-xl font-semibold">{lang === 'es' ? 'Contacto' : 'Direct inquiries'}</h2>
    <p className="my-4 text-muted">{profile.work[lang]}.</p>
    <a className="btn w-full bg-black text-white" href={profile.linkedin}>LinkedIn <ArrowRight size={16}/></a>
  </section>
}

export default function Resume({ lang }: Props) {
  return <main className="wrap py-16">
    <ResumeHeader lang={lang}/>
    <Contact lang={lang}/>
  </main>
}
