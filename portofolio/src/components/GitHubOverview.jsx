import { useState } from 'react'
import { LANGUAGE_SHARES, REPOS_PUBLICOS, TOTAL_KILOBYTES } from '../data/github-languages'
import { useLanguage } from '../i18n/LanguageContext'

/* Painel "GitHub — panorama": bytes por linguagem (soma real dos
   repositórios exibidos), barra empilhada animada e destaques. */

export default function GitHubOverview() {
  const { t } = useLanguage()
  const [hovered, setHovered] = useState(null)
  const principal = LANGUAGE_SHARES[0]

  return (
    <aside className="github-panel" data-reveal style={{ '--reveal-delay': '200ms' }} aria-label="Panorama do GitHub">
      <header className="github-panel__head">
        <span className="github-panel__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.98 10.98 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.1 0 4.41-2.7 5.38-5.27 5.66.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
          </svg>
        </span>
        <span className="github-panel__titles">
          <span className="github-panel__title">GitHub</span>
        </span>
        <a
          className="github-panel__profile"
          href="https://github.com/WallasSCRIPTS"
          target="_blank"
          rel="noreferrer"
        >
          {t('projects.profile')}
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7" />
            <path d="M9 7h8v8" />
          </svg>
        </a>
      </header>

      <div className="github-panel__stats">
        <div className="github-stat">
          <strong>{REPOS_PUBLICOS}</strong>
          <span>{t('projects.repos')}</span>
        </div>
        <div className="github-stat">
          <strong>≈{Math.round(TOTAL_KILOBYTES)} KB</strong>
          <span>{t('projects.codeMapped')}</span>
        </div>
        <div className="github-stat">
          <strong>
            {principal.name}&nbsp;{Math.round(principal.percent)}%
          </strong>
          <span>{t('projects.mainLanguage')}</span>
        </div>
      </div>

      <div className="gh-bar" role="img" aria-label={t('projects.chart')}>
        {LANGUAGE_SHARES.map((lang, index) => (
          <span
            key={lang.name}
            className="gh-seg"
            style={{
              width: `${lang.percent}%`,
              background: lang.color,
              '--d': `${index * 0.09}s`,
              opacity: hovered === null || hovered === index ? 1 : 0.18,
            }}
          />
        ))}
      </div>

      <ul className="gh-legend">
        {LANGUAGE_SHARES.map((lang, index) => (
          <li
            key={lang.name}
            className="gh-row"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            tabIndex={0}
          >
            <span className="gh-row__dot" style={{ background: lang.color }} aria-hidden="true" />
            <span className="gh-row__name">{lang.name}</span>
            <span className="gh-row__kb">{Math.round(lang.kilobytes)} KB</span>
            <span className="gh-row__pct">{lang.percent.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
