import { useEffect, useRef, useState } from 'react'
import './App.css'
import ContactForm from './components/ContactForm'

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Perfil', href: '#perfil' },
  { label: 'Enfoque', href: '#enfoque' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

const interests = [
  {
    number: '01',
    title: 'Desarrollo de software',
    text: 'Construir soluciones claras, útiles y fáciles de mantener.',
  },
  {
    number: '02',
    title: 'Tecnología web',
    text: 'Crear experiencias digitales accesibles y responsivas.',
  },
  {
    number: '03',
    title: 'Resolución de problemas',
    text: 'Analizar necesidades y convertirlas en soluciones funcionales.',
  },
]

const learning = [
  'JavaScript',
  'React',
  'HTML & CSS',
  'Git',
  'Python',
  'Bases de datos',
]

const projects = [
  {
    type: 'Proyecto académico',
    title: 'Sistema de gestión',
    text: 'Diseño de una solución para organizar información y procesos de forma clara.',
    status: 'En desarrollo',
  },
  {
    type: 'Aplicación web',
    title: 'Experiencia digital',
    text: 'Interfaz moderna enfocada en usabilidad, accesibilidad y respuesta móvil.',
    status: 'Próximamente',
  },
  {
    type: 'Análisis de datos',
    title: 'Datos con propósito',
    text: 'Exploración y visualización de datos para encontrar información relevante.',
    status: 'Próximamente',
  },
]

const socialLinks = [
  {
    label: 'GitHub',
    url: 'https://github.com/Josdv0',
    icon: 'GH',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/joseph-vergara-699869347/',
    icon: 'in',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const portraitRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const portrait = portraitRef.current
    if (!portrait || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const handleMove = (event) => {
      const rect = portrait.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      portrait.style.setProperty('--tilt-x', `${-y * 9}deg`)
      portrait.style.setProperty('--tilt-y', `${x * 9}deg`)
    }

    const handleLeave = () => {
      portrait.style.setProperty('--tilt-x', '0deg')
      portrait.style.setProperty('--tilt-y', '0deg')
    }

    portrait.addEventListener('pointermove', handleMove)
    portrait.addEventListener('pointerleave', handleLeave)

    return () => {
      portrait.removeEventListener('pointermove', handleMove)
      portrait.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('reveal-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    // Respaldo para evitar que alguna sección quede oculta si no entra por umbral
    const fallbackTimer = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add('reveal-visible'))
    }, 1200)

    return () => {
      window.clearTimeout(fallbackTimer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Ir al inicio">
          <span className="brand-mark">JVH</span>
          <span>Joseph Vergara</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Cerrar navegación' : 'Abrir navegación'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span />
              Estudiante de Ingeniería de Sistemas
            </p>
            <h1>
              Hola, soy <strong>Joseph</strong>
              <br />
              y construyo el futuro
              <br />
              con <em>tecnología.</em>
            </h1>
            <p className="hero-description">
              Tengo 24 años y estoy formándome para crear soluciones digitales
              que conecten las ideas con las personas.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#perfil">
                Conoce mi perfil <ArrowIcon />
              </a>
              <a className="text-link" href="#proyectos">
                Ver proyectos <span>↓</span>
              </a>
            </div>
          </div>

          <div
            className="portrait-wrap"
            ref={portraitRef}
            aria-label="Retrato ilustrado de Joseph Vergara"
          >
            <div className="portrait-ring">
              <div className="portrait">
                <span className="portrait-code">&lt;/&gt;</span>
                <span className="portrait-initials">JV</span>
              </div>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="status-card">
              <span className="status-dot" />
              <div>
                <small>Actualmente</small>
                <strong>Aprendiendo y creando</strong>
              </div>
            </div>
          </div>

          <a className="scroll-cue" href="#perfil" aria-label="Desplázate al perfil">
            <span>SCROLL</span>
            <i />
          </a>
        </section>

        <section className="section profile-section" id="perfil">
          <div className="section-heading reveal" data-reveal>
            <p className="section-kicker">01 / Perfil</p>
            <h2>Un estudiante con visión <em>de futuro.</em></h2>
          </div>
          <div className="profile-grid reveal" data-reveal>
            <p className="profile-lead">
              Me llamo <strong>Joseph David Vergara Herrera</strong>. Soy estudiante de
              Ingeniería de Sistemas y estoy construyendo una base sólida para
              desarrollar tecnología con propósito.
            </p>
            <div className="profile-copy">
              <p>
                Me interesa entender cómo funcionan los sistemas y cómo convertir
                problemas reales en soluciones simples, útiles y bien diseñadas.
              </p>
              <p>
                Cada proyecto es una oportunidad para aprender, colaborar y mejorar
                la forma en que la tecnología puede aportar valor.
              </p>
            </div>
          </div>
          <div className="stats reveal" data-reveal>
            <div>
              <strong>24</strong>
              <span>Años</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>Curiosidad</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Compromiso</span>
            </div>
          </div>
        </section>

        <section className="section focus-section" id="enfoque">
          <div className="section-heading reveal" data-reveal>
            <p className="section-kicker">02 / Enfoque</p>
            <h2>Lo que me mueve <em>a crear.</em></h2>
          </div>
          <div className="interest-grid reveal" data-reveal>
            {interests.map((interest) => (
              <article className="interest-card" key={interest.number}>
                <span>{interest.number}</span>
                <h3>{interest.title}</h3>
                <p>{interest.text}</p>
              </article>
            ))}
          </div>
          <div className="learning-panel reveal" data-reveal>
            <div>
              <p className="section-kicker">Tecnologías y herramientas</p>
              <h3>Aprendiendo para transformar ideas en soluciones.</h3>
            </div>
            <ul>
              {learning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section projects-section" id="proyectos">
          <div className="section-heading projects-heading reveal" data-reveal>
            <div>
              <p className="section-kicker">03 / Proyectos</p>
              <h2>Ideas en <em>construcción.</em></h2>
            </div>
            <p>
              Esta sección crecerá con nuevos proyectos académicos y personales.
            </p>
          </div>
          <div className="project-grid reveal" data-reveal>
            {projects.map((project, index) => (
              <article className={`project-card project-${index + 1}`} key={project.title}>
                <div className="project-top">
                  <span>{project.type}</span>
                  <span className="project-status">{project.status}</span>
                </div>
                <div className="project-visual" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <i />
                </div>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div>
            <p className="section-kicker">04 / Contacto</p>
            <h2>¿Construimos algo <em>juntos?</em></h2>
          </div>
          <div className="contact-copy">
            <p>
              Estoy abierto a oportunidades de aprendizaje, prácticas y proyectos
              donde pueda aportar, colaborar y seguir creciendo.
            </p>
            <div className="social-links" aria-label="Perfiles profesionales">
              {socialLinks.map(({ label, url, icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Abrir perfil de ${label}`}
                >
                  <span className="social-icon" aria-hidden="true">{icon}</span>
                  <span>{label}</span>
                  <small>↗</small>
                </a>
              ))}
            </div>
            <ContactForm />
            <a className="primary-button light-button" href="#inicio">
              Volver al inicio <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark">JVH</span>
          <span>Joseph Vergara</span>
        </a>
        <p>© 2026 · Joseph David Vergara Herrera</p>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </div>
  )
}

export default App