import { useEffect, useState } from 'react'
import projects from './data/projects.json'

const EMAIL = 'oi@diegocristino.dev'

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ThemeIcon({ dark }) {
  return dark ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 1.75v2m0 12.5v2m8.25-8.25h-2m-12.5 0h-2m14.08-5.83-1.42 1.42M5.59 14.41l-1.42 1.42m11.66 0-1.42-1.42M5.59 5.59 4.17 4.17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card reveal project-${project.theme}`}>
      <a
        className="project-art"
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Ver projeto ${project.name} no GitHub`}
      >
        <span className="project-art-index">PROJETO / {project.number}</span>
        <span className="project-symbol" aria-hidden="true">{project.symbol}</span>
        <span className="project-art-name">{project.name}</span>
        <span className="project-art-link"><ArrowIcon diagonal /></span>
        {project.theme === 'nimbo' && (
          <div className="nimbo-widget" aria-hidden="true">
            <span>Saldo total</span>
            <strong>R$ 12.840,50</strong>
            <i><b /></i>
            <small>+ 12,8% este mês</small>
          </div>
        )}
        {project.theme === 'verdejar' && (
          <div className="verdejar-widget" aria-hidden="true">
            <span>feito para florescer</span>
            <strong>mais perto<br />da natureza.</strong>
            <i>↗</i>
          </div>
        )}
        {project.theme === 'sinal' && (
          <div className="sinal-widget" aria-hidden="true">
            <span><i /> planejamento / Q3</span>
            <strong>Uma coisa<br />de cada vez.</strong>
            <small>●  ●  ● &nbsp; time criativo</small>
          </div>
        )}
      </a>
      <div className="project-info">
        <div>
          <p className="eyebrow">{project.type}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
          <ul className="tag-list" aria-label="Tecnologias">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <a
          className="project-arrow"
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir ${project.name}`}
        >
          <ArrowIcon diagonal />
        </a>
      </div>
    </article>
  )
}

function App() {
  const [dark, setDark] = useState(() => {
    try {
      return window.localStorage.getItem('portfolio-theme') === 'dark'
    } catch {
      return false
    }
  })
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#151713' : '#f5f4ef')
    try {
      window.localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
    } catch {
      // The selected theme still applies for this session when storage is unavailable.
    }
  }, [dark])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  function handleContactSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const subject = formData.get('subject')
    const message = formData.get('message')
    const body = `Olá, Diego!\n\n${message}\n\nEnviado por ${name} (${email}).`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setFormStatus('Seu aplicativo de e-mail está abrindo com a mensagem pronta.')
    event.currentTarget.reset()
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Diego Cristino, início">
          DC<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className="header-actions">
          <span className="availability"><i /> Disponível para projetos</span>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={`Ativar tema ${dark ? 'claro' : 'escuro'}`}
            title={`Ativar tema ${dark ? 'claro' : 'escuro'}`}
          >
            <ThemeIcon dark={dark} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span>DESENVOLVEDOR FULL STACK</span> <i>·</i> SÃO PAULO, BR</p>
            <h1>Ideias boas<br />merecem <span className="highlight">código</span><br />à altura<span className="period">.</span></h1>
            <p className="hero-description">
              Eu sou Diego — desenvolvedor full stack que transforma problemas complexos em produtos digitais simples, úteis e feitos para durar.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projetos">Ver projetos <ArrowIcon /></a>
              <a className="text-link" href="#contato">Vamos conversar <ArrowIcon diagonal /></a>
            </div>
            <div className="hero-footnote"><span>01 — 03</span><span>DESLIZE PARA EXPLORAR ↓</span></div>
          </div>

          <div className="hero-visual" aria-label="Ilustração abstrata de uma janela de código">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-sticker"><span>BUILD</span><b>✳</b><span>WITH CARE</span></div>
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>about-me.ts</span>
                <span className="window-menu">···</span>
              </div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-green">developer</span> = {'{'}</div>
                <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="code-yellow">'Diego'</span>,</div>
                <div><span className="line-no">03</span>&nbsp;&nbsp;focus: <span className="code-yellow">'full stack'</span>,</div>
                <div><span className="line-no">04</span>&nbsp;&nbsp;coffee: <span className="code-blue">true</span>,</div>
                <div><span className="line-no">05</span>&nbsp;&nbsp;openTo: <span className="code-yellow">'good ideas'</span></div>
                <div><span className="line-no">06</span>{'}'}</div>
                <div className="code-cursor"><span className="line-no">07</span><i /></div>
              </div>
              <div className="window-status"><span>● online</span><span>UTF-8&nbsp; · &nbsp;TypeScript</span></div>
            </div>
            <div className="hero-note"><span>↘</span> criando com intenção<br />e atenção aos detalhes.</div>
            <span className="visual-coordinate">23°33' S — 46°38' W</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Resumo">
          <div className="strip-inner">
            <span>FRONTEND <i>✳</i></span>
            <span>BACKEND <i>✳</i></span>
            <span>DESIGN SYSTEMS <i>✳</i></span>
            <span>IDEIAS EM PRODUTO <i>✳</i></span>
          </div>
        </section>

        <section className="about section-wrap" id="sobre">
          <div className="section-kicker reveal"><span>01 / SOBRE MIM</span><span>UM POUCO DO MEU JEITO</span></div>
          <div className="about-grid">
            <h2 className="reveal">Do primeiro<br />rascunho ao<br /><span>último deploy.</span></h2>
            <div className="about-copy reveal">
              <p>Gosto de estar em todo o processo: entender o problema, desenhar uma solução e construir cada detalhe até ela chegar às mãos de alguém.</p>
              <p>Transito entre interfaces cuidadosas e sistemas confiáveis. Para mim, tecnologia boa não precisa chamar atenção — precisa fazer tudo funcionar melhor.</p>
              <div className="about-facts">
                <div><strong>01→∞</strong><small>DA IDEIA AO DEPLOY</small></div>
                <div><strong>UI + API</strong><small>DO COMEÇO AO FIM</small></div>
                <div><strong>∞</strong><small>XÍCARAS DE CAFÉ</small></div>
              </div>
            </div>
          </div>
          <div className="skills-row reveal">
            <span className="eyebrow">FERRAMENTAS DO DIA A DIA</span>
            <div className="skills-list"><span>React</span><span>TypeScript</span><span>Node.js</span><span>Next.js</span><span>PostgreSQL</span><span>Figma</span></div>
          </div>
        </section>

        <section className="projects section-wrap" id="projetos">
          <div className="section-kicker reveal"><span>02 / TRABALHOS SELECIONADOS</span><span>2023 — 2026</span></div>
          <div className="projects-heading reveal">
            <h2>Feito com <span>intenção.</span></h2>
            <p>Uma seleção de ideias que saíram do papel<br />e encontraram seu lugar no mundo.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <div className="all-projects reveal">
            <span>MAIS COISAS ESTÃO A CAMINHO</span>
            <a href="https://github.com/" target="_blank" rel="noreferrer">Ver GitHub <ArrowIcon diagonal /></a>
          </div>
        </section>

        <section className="contact section-wrap" id="contato">
          <div className="section-kicker reveal"><span>03 / CONTATO</span><span>SEU PRÓXIMO PROJETO COMEÇA AQUI</span></div>
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <p className="eyebrow">TEM UMA IDEIA?</p>
              <h2>Vamos fazer<br />algo <span>incrível.</span></h2>
              <p>Projetos novos, boas conversas ou só um oi — minha caixa de entrada está aberta.</p>
              <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL} <ArrowIcon diagonal /></a>
              <div className="social-links">
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
                <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={handleContactSubmit}>
              <label htmlFor="name">SEU NOME</label>
              <input id="name" name="name" type="text" placeholder="Como posso te chamar?" autoComplete="name" required />
              <label htmlFor="email">SEU E-MAIL</label>
              <input id="email" name="email" type="email" placeholder="voce@exemplo.com" autoComplete="email" required />
              <label htmlFor="subject">ASSUNTO</label>
              <input id="subject" name="subject" type="text" placeholder="Sobre o que vamos conversar?" required />
              <label htmlFor="message">SUA MENSAGEM</label>
              <textarea id="message" name="message" rows="3" placeholder="Conte um pouquinho da sua ideia..." required />
              <button className="button button-dark submit-button" type="submit">Preparar e-mail <ArrowIcon /></button>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#inicio">DC<span>.</span></a>
        <span>DESENHADO E DESENVOLVIDO COM CUIDADO © {new Date().getFullYear()}</span>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a>
      </footer>
    </>
  )
}

export default App
