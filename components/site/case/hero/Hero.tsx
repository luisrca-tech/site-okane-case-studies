'use client'

import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import './hero.css'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const h = ref.current
    if (!h) return
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)')
    const atualizar = () => {
      if (reduzido.matches) {
        h.style.setProperty('--hy', '0px')
        h.style.setProperty('--ty', '0px')
        return
      }
      const r = h.getBoundingClientRect()
      const s = Math.min(Math.max(-r.top, 0), h.offsetHeight)
      h.style.setProperty('--hy', (s * 0.7).toFixed(1) + 'px')
      let tt = 1e9
      h.querySelectorAll<HTMLElement>('.hero-txt h1,.hero-txt .hero-cap').forEach((e) => {
        let y = 0
        let n: HTMLElement | null = e
        while (n && n !== h) {
          y += n.offsetTop
          n = n.offsetParent as HTMLElement | null
        }
        if (y < tt) tt = y
      })
      const m = Math.max(0, Math.min(0.95, (h.offsetHeight - tt) / (0.25 * window.innerHeight)))
      h.style.setProperty('--ty', (s * m).toFixed(1) + 'px')
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    document.addEventListener('scroll', atualizar, { passive: true, capture: true })
    window.addEventListener('resize', atualizar)
    return () => {
      window.removeEventListener('scroll', atualizar)
      document.removeEventListener('scroll', atualizar, { capture: true })
      window.removeEventListener('resize', atualizar)
    }
  }, [])

  return (
    <section
      ref={ref}
      className="hero"
      style={{ '--hy': '0.0px', '--ty': '0.0px' } as CSSProperties}
    >
      <div className="hero-bg ph im-aera-ext" role="img" aria-label="Aera"></div>
      <div className="hero-shade"></div>
      <div className="hero-txt wrap">
        <div className="hero-l">
          <h1>Aera</h1>
        </div>
        <p className="hero-cap">Where South Boston meets the Seaport.</p>
      </div>
    </section>
  )
}
