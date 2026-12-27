import { useState } from 'react'
import { facts, links, projects, skills } from './data'
import { Icon } from './Icon'

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'
  function toggle() {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* storage unavailable */ }
    setTheme(next)
  }
  return (
    <button className="theme" onClick={toggle} aria-label={`Switch to ${next} theme`}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  )
}

function Intro() {
  return (
    <div className="intro">
      <h1>Diulio Aires,<br />Full Stack Developer</h1>
      <p className="lead">
        I build products from the interface down to the infrastructure: web apps with React and Node.js, and desktop tools with Rust and Tauri.
      </p>
      <dl className="facts">
        {facts.map((f) => (
          <div className="fact" key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
        ))}
      </dl>
      <a className="cta" href="#work">View my work <Icon name="down" size={17} /></a>
    </div>
  )
}

function ProfileCard() {
  return (
    <aside className="profile" aria-label="Profile and contact">
      <img className="avatar" src="/avatar.jpg" alt="Diulio Aires by a lake at sunset" width="148" height="148" />
      <p className="name">Diulio Aires</p>
      <p className="place">Pelotas, Brazil</p>
      <p className="bio">Software Engineering student at Unisenac Pelotas who likes shipping real tools people can install and use.</p>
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

function Work() {
  return (
    <section id="work">
      <h2>Work</h2>
      <div className="projects">
        {projects.map((p) => (
          <a className="project" href={p.href} key={p.name}>
            {p.image && <span className={`media ${p.kind}`}><img src={p.image} alt={p.alt} loading="lazy" /></span>}
            <span className="project-body">
              <span className="project-title"><h3>{p.name}</h3><Icon name="arrow" /></span>
              <span className="project-text">{p.text}</span>
              <span className="stack">{p.stack}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Background() {
  return (
    <section className="background">
      <div>
        <h2>Experience</h2>
        <h3>Full Stack Developer, Ponto a Ponto</h3>
        <p className="muted">April 2026 to present</p>
        <p>I build and maintain web applications end to end: interfaces, REST APIs, relational databases, role-based access and integrations that automate daily operations.</p>
        <h3>Software Engineering, Unisenac Pelotas</h3>
        <p className="muted">Bachelor's degree, expected June 2028</p>
        <p>Portuguese (native) and English (intermediate, conversational).</p>
      </div>
      <div>
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

export function App() {
  return (
    <main>
      <ThemeToggle />
      <div className="hero"><Intro /><ProfileCard /></div>
      <Work />
      <Background />
    </main>
  )
}
