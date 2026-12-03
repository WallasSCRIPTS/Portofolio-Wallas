import { useEffect, useRef } from 'react'

/* Cursor personalizado: ponto + anel com física de lerp,
   mix-blend-difference, estado de hover e rótulo contextual. */

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"], [data-cursor]'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return undefined

    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    if (!dot || !ring || !label) return undefined

    document.body.classList.add('has-cursor')

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let dotX = mx
    let dotY = my
    let ringX = mx
    let ringY = my
    let visible = true
    let raf = 0

    const lerp = (from, to, t) => from + (to - from) * t

    const onPointerMove = (event) => {
      mx = event.clientX
      my = event.clientY
      if (!visible) {
        visible = true
        document.documentElement.classList.remove('cursor-hidden')
      }
    }

    const onPointerOver = (event) => {
      const target = event.target instanceof Element ? event.target : null
      const hot = target?.closest(INTERACTIVE)
      const labelled = target?.closest('[data-cursor-label]')

      ring.classList.toggle('is-hovering', Boolean(hot) && !labelled)

      if (labelled) {
        ring.classList.add('has-label')
        label.textContent = labelled.getAttribute('data-cursor-label') ?? ''
      } else {
        ring.classList.remove('has-label')
        label.textContent = ''
      }

      dot.classList.toggle('is-hovering', Boolean(hot))
    }

    const onLeave = () => {
      visible = false
      document.documentElement.classList.add('cursor-hidden')
    }
    const onEnter = () => {
      visible = true
      document.documentElement.classList.remove('cursor-hidden')
    }

    const loop = () => {
      dotX = lerp(dotX, mx, 0.5)
      dotY = lerp(dotY, my, 0.5)
      ringX = lerp(ringX, mx, 0.16)
      ringY = lerp(ringY, my, 0.16)

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`

      raf = window.requestAnimationFrame(loop)
    }

    raf = window.requestAnimationFrame(loop)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerover', onPointerOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      window.cancelAnimationFrame(raf)
      document.body.classList.remove('has-cursor')
      document.documentElement.classList.remove('cursor-hidden')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerover', onPointerOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring" ref={ringRef}>
        <span className="cursor__label" ref={labelRef} />
      </div>
      <div className="cursor__dot" ref={dotRef} />
    </div>
  )
}
