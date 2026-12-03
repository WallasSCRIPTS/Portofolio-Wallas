import HelpfulRating from './HelpfulRating'
import { useLanguage } from '../i18n/LanguageContext'

/* Seção de feedback — avaliação das caras (HelpfulRating).
   Sem backend: as respostas ficam salvas no localStorage do navegador. */

function saveFeedback({ rating, reasons, note }) {
  try {
    const all = JSON.parse(localStorage.getItem('wallas-feedback') ?? '[]')
    all.push({ rating, reasons, note, at: new Date().toISOString() })
    localStorage.setItem('wallas-feedback', JSON.stringify(all))
  } catch {
    // localStorage indisponível — ignora silenciosamente
  }
}

export default function Feedback() {
  const { t } = useLanguage()

  return (
    <section className="feedback" id="feedback" aria-label={t('feedback.title')}>
      <div className="feedback__inner">
        <div>
          <h2 className="section__title" data-reveal>
            {t('feedback.title')}
          </h2>
          <p className="feedback__lead" data-reveal style={{ '--reveal-delay': '100ms' }}>
            {t('feedback.lead')}
          </p>
        </div>
        <div data-reveal style={{ '--reveal-delay': '180ms' }}>
          <HelpfulRating onSubmit={saveFeedback} />
        </div>
      </div>
    </section>
  )
}
