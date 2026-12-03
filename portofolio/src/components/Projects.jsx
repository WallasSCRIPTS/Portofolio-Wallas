import { repos } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import GitHubOverview from './GitHubOverview'

/* Trabalhos — lista dos repositórios do GitHub + panorama ao lado. */

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section className="section projects" id="projetos" aria-label={t('projects.title')}>
      <div className="section__inner">
        <h2 className="section__title" data-reveal>
          {t('projects.title')}
        </h2>

        <div className="projects__split">
          <div className="projects__col">
            <ul className="repo-list">
              {repos.map((repo, index) => (
                <li key={repo.id} data-reveal style={{ '--reveal-delay': `${index * 80}ms` }}>
                  <a
                    className="repo-row"
                    href={repo.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t('projects.open', { name: repo.name })}
                    data-cursor-label={t('nav.open')}
                  >
                    <span className="repo-row__index">{index + 1}</span>
                    <span className="repo-row__main">
                      <span className="repo-row__name">{repo.name}</span>
                      <span className="repo-row__desc">{t(`projects.repo.${repo.id}`)}</span>
                    </span>
                    <span className="repo-row__meta">
                      {repo.language && (
                        <span className="repo-row__lang">
                          <span
                            className="repo-row__dot"
                            style={{ background: repo.languageColor }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="repo-row__updated">{repo.updated}</span>
                    </span>
                    <span className="repo-row__arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7" />
                        <path d="M9 7h8v8" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a
              className="repo-all"
              href="https://github.com/WallasSCRIPTS?tab=repositories"
              target="_blank"
              rel="noreferrer"
              data-reveal
            >
              {t('projects.all')}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <GitHubOverview />
        </div>
      </div>
    </section>
  )
}
