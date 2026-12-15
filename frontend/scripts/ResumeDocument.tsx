import { renderToStaticMarkup } from 'react-dom/server'
import { profile, type Language } from '../src/content/profile'
import { experiences } from '../src/content/experiences'
import { education, languages, skills, summary } from '../src/content/resume'
import { personalProjects } from '../src/content/projects'

const style = `
 @page { size: A4; margin: 13mm 15mm; }
 body {margin:0; font:10pt/1.27 Arial,sans-serif;color:#20242a}
 h1,h2,h3,p,ul {margin:0}
 h1 {font: bold 22pt Georgia,serif;letter-spacing:-.4pt}
 header strong {display:block; font-size:12pt; margin:3pt 0 5pt}
 header p {font-size:9.5pt;margin:2pt 0}
 a {color:#314b6b;text-decoration:none}
 h2 {font-size:10pt;letter-spacing:1pt;text-transform:uppercase;color:#304960;border-bottom:1px solid #aab7c4;padding-bottom:3pt;margin:10pt 0 5pt}
 h3 {font-size:10.5pt;margin:6pt 0 2pt}
 h3 span {font:normal 9.5pt Arial;float:right}
 ul {padding-left:13pt}
 li {margin-top:3pt}
 em {font:normal 9.5pt Arial;color:#344c67}
 section p {margin-top:3pt}
`

export function renderCV(lang: Language, city: string, phone: string) {
  const es = lang === 'es'
  const month = (date: string | null) =>
    date
      ? new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
          new Date(date + '-01'),
        )
      : es
        ? 'Actualidad'
        : 'Present'
  return (
    '<!doctype html>' +
    renderToStaticMarkup(
      <html lang={lang}>
        <head>
          <meta charSet="UTF-8" />
          <title>{profile.name + ' · AI Engineer'}</title>
          <style>{style}</style>
        </head>
        <body>
          <header>
            <h1>{profile.fullName}</h1>
            <strong>
              AI Engineer ·{' '}
              {es
                ? 'IA generativa, producto digital y automatización'
                : 'Generative AI, digital products and automation'}
            </strong>
            <p>
              {city && city + '  ·  '}
              {phone && (
                <>
                  <a href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a> ·{' '}
                </>
              )}
              <a href={'mailto:' + profile.email}>{profile.email}</a>
            </p>
            <p>
              <a href={profile.linkedin}>{profile.linkedin.replace('https://www.', '')}</a> ·{' '}
              <a href={profile.github}>{profile.github.replace('https://', '')}</a>
            </p>
          </header>
          <h2>{es ? 'Perfil profesional' : 'Professional profile'}</h2>
          <p>{summary[lang]}</p>
          <h2>{es ? 'Experiencia profesional' : 'Professional experience'}</h2>
          {experiences.map((job) => (
            <section key={job.id}>
              <h3>
                <span>
                  {month(job.start)} – {month(job.end)}
                </span>
                {job.company} · {job.role[lang]}
              </h3>
              <p>{job.summary[lang]}</p>
              <ul>
                {job.highlights.map((h) => (
                  <li key={h.description.en}>
                    {h.description[lang]} <em>{h.tools.join(', ')}.</em>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section>
            <h2>{es ? 'Proyectos personales' : 'Personal projects'}</h2>
            {personalProjects.map((p) => (
              <p key={p.id}>
                <b>{p.title[lang]}.</b> {p.description[lang]}
              </p>
            ))}
          </section>
          <section>
            <h2>{es ? 'Educación' : 'Education'}</h2>
            {education.map((e) => (
              <p key={e.id}>
                <b>{e.school}.</b> {e.degree[lang]} · {e.year}
              </p>
            ))}
          </section>
          <section>
            <h2>{es ? 'Competencias e idiomas' : 'Skills and languages'}</h2>
            {skills.map((s) => (
              <p key={s.id}>
                <b>{s.title[lang]}.</b> {s.items.join(', ')}
              </p>
            ))}
            <p>{languages.map((l) => l.name[lang] + ' · ' + l.level[lang]).join('   /   ')}</p>
          </section>
        </body>
      </html>,
    )
  )
}
