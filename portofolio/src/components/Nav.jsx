import { useEffect, useRef, useState } from 'react'
import { contactEmail, repos } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import LanguageSwitch from './LanguageSwitch'
import SwitchButton from './SwitchButton'

/* Navegação estilo Apple: links centralizados, dropdown "Projetos"
   com chevron e painel com animação suave (hover, foco e toque).
   À direita, troca de idioma e de tema. */

export default function Nav() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const wrapperRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fecha o painel ao clicar fora
  useEffect(() => {
    if (!panelOpen) return undefined

    const onPointerDown = (event) => {
      const target = event.target
      if (target instanceof Element && wrapperRef.current?.contains(target)) return
      setPanelOpen(false)
    }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setPanelOpen(false)
      triggerRef.current?.focus()
    }

    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [panelOpen])

  const handleFocusOut = (event) => {
    if (!wrapperRef.current?.contains(event.relatedTarget)) setPanelOpen(false)
  }

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav__links" aria-label={t('nav.main')}>
        {/* Projetos + dropdown */}
        <div
          className="nav__item"
          ref={wrapperRef}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setPanelOpen(true)
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setPanelOpen(false)
          }}
          onBlur={handleFocusOut}
        >
          <button
            type="button"
            ref={triggerRef}
            className={`nav__link nav__trigger${panelOpen ? ' is-open' : ''}`}
            aria-expanded={panelOpen}
            aria-controls="nav-projetos-panel"
            onClick={() => setPanelOpen((value) => !value)}
          >
            {t('nav.projects')}
            <svg
              className="nav__chevron"
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <div
            className={`nav__panel${panelOpen ? ' is-open' : ''}`}
            id="nav-projetos-panel"
            role="region"
            aria-label={t('projects.title')}
            aria-hidden={!panelOpen}
          >
            <ul className="nav__panel-list">
              {repos.map((repo) => (
                <li key={repo.id}>
                  <a
                    className="panel-row"
                    href={repo.href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={panelOpen ? 0 : -1}
                    onClick={() => setPanelOpen(false)}
                    data-cursor-label={t('nav.open')}
                  >
                    <span className="panel-row__main">
                      <span className="panel-row__name">{repo.name}</span>
                      <span className="panel-row__desc">
                        {t(`projects.repo.${repo.id}`)}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="nav__panel-all"
              href="https://github.com/WallasSCRIPTS?tab=repositories"
              target="_blank"
              rel="noreferrer"
              tabIndex={panelOpen ? 0 : -1}
              onClick={() => setPanelOpen(false)}
            >
              {t('nav.allRepos')}
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <a className="nav__link" href="#codigo">{t('nav.code')}</a>
        <a className="nav__link" href="#contato">{t('nav.contact')}</a>
        <a className="nav__cta" href={`mailto:${contactEmail}`} data-cursor-label="Email">
          {t('nav.cta')}
        </a>
      </nav>

      <LanguageSwitch />

      <SwitchButton
        className="theme-switch"
        showLabel={false}
        aria-label={t('nav.theme')}
        onThemeChange={(theme) => {
          try {
            localStorage.setItem('wallas-theme', theme)
          } catch {
            // localStorage indisponível — o tema ainda funciona na sessão
          }
        }}
      />
    </header>
  )
}
