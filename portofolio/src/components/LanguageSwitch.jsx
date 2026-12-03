import { useEffect, useRef, useState } from 'react'
import { LANGUAGES, useLanguage } from '../i18n/LanguageContext'
import Flag from './Flags'

/* Seletor de idioma: ícone de globo, menu no hover/clique, bandeiras
   e check no idioma ativo. Fecha ao sair, Escape ou clique fora. */

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = (event) => {
      const target = event.target
      if (target instanceof Element && wrapperRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }

    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleFocusOut = (event) => {
    if (!wrapperRef.current?.contains(event.relatedTarget)) setOpen(false)
  }

  return (
    <div
      className={`lang${open ? ' is-open' : ''}`}
      ref={wrapperRef}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setOpen(false)
      }}
      onBlur={handleFocusOut}
    >
      <button
        type="button"
        ref={triggerRef}
        className="lang__trigger"
        aria-label={t('nav.language')}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="lang-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.4 9h17.2M3.4 15h17.2" />
          <path d="M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3Z" />
        </svg>
      </button>

      <div
        className="lang__menu"
        id="lang-menu"
        role="menu"
        aria-label={t('nav.langMenu')}
        aria-hidden={!open}
      >
        {LANGUAGES.map((item, index) => {
          const active = item.code === lang
          return (
            <button
              key={item.code}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              tabIndex={open ? 0 : -1}
              className={`lang__option${active ? ' is-active' : ''}`}
              style={{ '--i': index }}
              onClick={() => {
                setLang(item.code)
                setOpen(false)
              }}
            >
              <span className="lang__flag">
                <Flag code={item.flag} />
              </span>
              <span>{item.label}</span>
              {active && (
                <svg className="lang__check" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
