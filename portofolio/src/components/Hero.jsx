import { useEffect } from 'react'
import ASCIIText from './ASCIIText'
import GradientASCII from './GradientASCII'
import useTheme from '../hooks/useTheme'

/* Hero fixo como capa de fundo; o conteúdo da página desliza por cima
   como uma "folha". O fundo é um gradiente ASCII interativo e o nome
   é desenhado em ASCII com ondas, tilt e ripple. */

// No escuro, azul profundo; no claro, a mesma família em tons lavados
// para conversar com o cinza-claro do restante do site.
const BACKDROP_COLORS = {
  dark: ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8'],
  light: ['#9ebeff', '#f7faff', '#e2edff', '#7fb0ff'],
}

export default function Hero() {
  const theme = useTheme()
  const light = theme === 'light'

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement

    if (reduced) {
      root.style.setProperty('--sp', '0')
      return undefined
    }

    let ticking = false

    const update = () => {
      ticking = false
      const max = window.innerHeight || 1
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1)
      root.style.setProperty('--sp', progress.toFixed(4))
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="hero" aria-label="Capa">
      <div className="hero__stage" aria-hidden="true">
        <GradientASCII
          colors={BACKDROP_COLORS[light ? 'light' : 'dark']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glyphOpacity={light ? 0.9 : 0.85}
          gradientOpacity={light ? 0.85 : 0.9}
          glow={light ? 0.2 : 0.25}
          flicker={0.18}
          softness={0.55}
          flow={0.5}
          speed={1}
          grain={0.06}
          lightMode={light}
          style={{ position: 'absolute', inset: 0 }}
        />
      </div>

      <div className="hero__name">
        <ASCIIText
          text={'Wallas\nSampaio'}
          asciiFontSize={8}
          colors={['#ff6188', '#fc9867', '#ffd866']}
          textScale={1}
          blocks={0.9}
          waves={1}
          waveSpeed={1}
          chroma={1}
          tilt={1}
          hueShift={1}
          scramble={0.6}
          clickRipple
          idle
          interactive
          theme={theme}
        />
      </div>

      <div className="hero__scrim" aria-hidden="true" />
    </section>
  )
}
