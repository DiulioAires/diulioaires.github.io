import { useEffect, useState } from 'react'
import { clientWork, facts, links, projects, skills, ui, type Lang } from './data'
import { Icon } from './Icon'

function save(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* storage unavailable */ }
}

function initialLang(): Lang {
  let saved: string | null = null
  try { saved = localStorage.getItem('lang') } catch { /* storage unavailable */ }
  const choice = new URLSearchParams(location.search).get('lang') ?? saved ?? navigator.language
  return choice.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

function TopBar({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const t = ui[lang]
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    save('theme', next)
    setTheme(next)
  }
  return (
    <header className="top">
      <nav aria-label={t.nav}>
        <a href="#work">{t.work}</a><a href="#projects">{t.personal}</a><a href="#experience">{t.experience}</a>
      </nav>
      <div className="controls">
        <div className="lang" role="group" aria-label={t.language}>
          <button aria-pressed={lang === 'en'} aria-label="English" onClick={() => setLang('en')}>EN</button>
          <button aria-pressed={lang === 'pt'} aria-label="Português" onClick={() => setLang('pt')}>PT</button>
        </div>
        <button className="theme" onClick={toggleTheme} aria-label={theme === 'dark' ? t.toLight : t.toDark}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </div>
    </header>
  )
}

function Intro({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <div className="intro">
      <h1>Diulio Aires,<br />{t.role}</h1>
      <p className="lead">{t.lead}</p>
      <dl className="facts">
        {facts.map((f) => <div className="fact" key={f.label.en}><dt>{f.label[lang]}</dt><dd>{f.text[lang]}</dd></div>)}
      </dl>
      <a className="cta" href="#work">{t.cta} <Icon name="down" size={17} /></a>
    </div>
  )
}

function ProfileCard({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <aside className="profile" aria-label={t.profile}>
      <img className="avatar" src="/avatar.jpg" alt={t.photo} width="148" height="148" />
      <p className="name">Diulio Aires</p>
      <p className="place">{t.place}</p>
      <p className="bio">{t.bio}</p>
      <ul className="links">
        {links.map((l) => (
          <li key={l.name}>
            <a href={l.href}>
              <span className="badge"><Icon name={l.icon} /></span>
              <span className="link-text"><strong>{l.name}</strong><span>{l.detail}</span></span>
              <Icon name="arrow" size={16} />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

function Projects({ items, lang, className = '' }: { items: typeof projects; lang: Lang; className?: string }) {
  return (
    <div className={`projects ${className}`}>
      {items.map((p) => {
        const cls = p.featured ? 'project featured' : 'project'
        const content = <>
          {p.image && <div className={`media ${p.kind}`}><img src={p.image} alt={p.alt?.[lang]} loading="lazy" /></div>}
          <div className="project-body">
            <div className="project-title"><h3>{p.name[lang]}</h3>{p.href && <Icon name="arrow" />}</div>
            <p className="project-text">{p.text[lang]}</p>
            <p className="stack">{p.stack}</p>
          </div>
        </>
        return p.href
          ? <a className={cls} href={p.href} key={p.name.en}>{content}</a>
          : <article className={cls} key={p.name.en}>{content}</article>
      })}
    </div>
  )
}

function Background({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section className="background" id="experience">
      <div>
        <h2>{t.experience}</h2>
        <h3>{t.job}</h3>
        <p className="muted">{t.jobDate}</p>
        <p>{t.jobText}</p>
        <h3>{t.degree}</h3>
        <p className="muted">{t.degreeDate}</p>
        <p>{t.languages}</p>
      </div>
      <div>
        <h2>{t.skills}</h2>
        <dl className="skills">
          {skills.map(([k, v]) => <div key={k.en}><dt>{k[lang]}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

export function App() {
  const [lang, setLang] = useState(initialLang)
  const t = ui[lang]
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = t.title
  }, [lang, t.title])
  return (
    <>
      <TopBar lang={lang} setLang={(l) => { save('lang', l); setLang(l) }} />
      <main>
        <div className="hero"><Intro lang={lang} /><ProfileCard lang={lang} /></div>
        <section id="work">
          <h2>{t.work}</h2>
          <p className="note">{t.workNote}</p>
          <Projects items={clientWork} lang={lang} className="client" />
          <p className="more">{t.more}</p>
        </section>
        <section id="projects">
          <h2>{t.personal}</h2>
          <Projects items={projects} lang={lang} />
        </section>
        <Background lang={lang} />
      </main>
    </>
  )
}
