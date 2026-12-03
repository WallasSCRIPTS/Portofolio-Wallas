import cplusplus from '../assets/icons/cplusplus.svg'
import lua from '../assets/icons/lua.svg'
import typescript from '../assets/icons/typescript.svg'
import javascript from '../assets/icons/javascript.svg'
import html5 from '../assets/icons/html5.svg'
import css3 from '../assets/icons/css3.svg'
import { useLanguage } from '../i18n/LanguageContext'

/* Seção de código: linguagens e ferramentas do dia a dia. */

const LANGUAGES = [
  { name: 'C++', key: 'cpp', logo: cplusplus },
  { name: 'Lua', key: 'lua', logo: lua },
  { name: 'TypeScript', key: 'ts', logo: typescript },
  { name: 'JavaScript', key: 'js', logo: javascript },
  { name: 'HTML', key: 'html', logo: html5 },
  { name: 'CSS', key: 'css', logo: css3 },
]

export default function Stack() {
  const { t } = useLanguage()

  return (
    <section className="stack" id="codigo" aria-label={t('stack.title')}>
      <div className="stack__inner">
        <header>
          <h2 className="section__title" data-reveal>
            {t('stack.title')}
          </h2>
          <p className="stack__lead" data-reveal style={{ '--reveal-delay': '100ms' }}>
            {t('stack.lead')}
          </p>
        </header>

        <div className="stack__grid">
          {LANGUAGES.map((lang, index) => (
            <article
              key={lang.name}
              className="lang-card"
              data-reveal
              style={{ '--reveal-delay': `${index * 70}ms` }}
            >
              <img className="lang-card__logo" src={lang.logo} alt={`Logo oficial de ${lang.name}`} width="46" height="46" />
              <h3 className="lang-card__name">{lang.name}</h3>
              <p className="lang-card__desc">{t(`stack.desc.${lang.key}`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
