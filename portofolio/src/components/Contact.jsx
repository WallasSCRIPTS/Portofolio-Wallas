import { useState } from 'react'
import { contactEmail, socials } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

/* Seção de contato: dados diretos à esquerda, formulário à direita.
   O envio monta um mailto (sem backend). */

export default function Contact() {
  const { t } = useLanguage()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfólio — contato de ${nome}`)
    const body = encodeURIComponent(`${mensagem}\n\n— ${nome}\n${email}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact" id="contato" aria-label={t('contact.title')}>
      <div className="section__inner">
        <div className="contact__grid">
          <div className="contact__info">
            <h2 className="section__title" data-reveal>
              {t('contact.title')}
            </h2>
            <p className="contact__lead" data-reveal style={{ '--reveal-delay': '100ms' }}>
              {t('contact.lead')}
            </p>

            <a
              className="contact__email"
              href={`mailto:${contactEmail}`}
              data-reveal
              style={{ '--reveal-delay': '180ms' }}
              data-cursor-label="Email"
            >
              {contactEmail}
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7" />
                <path d="M9 7h8v8" />
              </svg>
            </a>

            <ul className="contact__socials" aria-label={t('contact.socials')} data-reveal style={{ '--reveal-delay': '260ms' }}>
              {socials.map((social) => (
                <li key={social.label}>
                  <a className="contact__social" href={social.href} target="_blank" rel="noreferrer">
                    <span>{social.label}</span>
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17L17 7" />
                      <path d="M9 7h8v8" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact__form" onSubmit={onSubmit} data-reveal style={{ '--reveal-delay': '200ms' }}>
            <div className="field">
              <label htmlFor="contato-nome">{t('contact.name')}</label>
              <input
                id="contato-nome"
                name="nome"
                type="text"
                placeholder={t('contact.namePh')}
                autoComplete="name"
                required
                value={nome}
                onChange={(event) => setNome(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="contato-email">{t('contact.email')}</label>
              <input
                id="contato-email"
                name="email"
                type="email"
                placeholder={t('contact.emailPh')}
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="contato-mensagem">{t('contact.message')}</label>
              <textarea
                id="contato-mensagem"
                name="mensagem"
                placeholder={t('contact.messagePh')}
                rows={4}
                required
                value={mensagem}
                onChange={(event) => setMensagem(event.target.value)}
              />
            </div>
            <div className="field terms-row">
              <input type="checkbox" id="termos" className="terms-input" required />
              <label htmlFor="termos" className="terms-label">
                <span className="terms-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="terms-text">
                  {t('contact.terms')} <em>{t('contact.termsJoke')}</em>
                </span>
              </label>
            </div>
            <button type="submit" className="pill pill--solid contact__submit">
              {t('contact.submit')}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
