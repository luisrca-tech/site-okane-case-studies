'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import './next-wrap.css'

export function NextWrap() {
  const ref = useRef<HTMLDivElement>(null)

  const locked = useRef(false)
  const open = () => {
    try {
      history.pushState(null, '', '#riva')
    } catch {}
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    const w = ref.current
    if (!w) return
    const upd = () => {
      const run = w.offsetHeight - window.innerHeight
      if (run <= 0) return
      const prog = Math.min(1, Math.max(0, -w.getBoundingClientRect().top / run))
      w.style.setProperty('--np', prog.toFixed(3))
      if (locked.current) {
        if (prog === 0) locked.current = false
        return
      }
      if (prog >= 0.995) {
        locked.current = true
        open()
      }
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    document.addEventListener('scroll', upd, { passive: true, capture: true })
    window.addEventListener('resize', upd)
    return () => {
      window.removeEventListener('scroll', upd)
      document.removeEventListener('scroll', upd, { capture: true })
      window.removeEventListener('resize', upd)
    }
  }, [])

  return (
    <div ref={ref} className="next-wrap" data-next="2" style={{ '--np': '0.000' } as CSSProperties}>
      <a href="#" className="next" onClick={(e) => {
          e.preventDefault()
          open()
        }}>
        <div className="hero-bg ph im-riva-ext" role="img" aria-label="Riva"></div>
        <div className="hero-shade"></div>
        <div className="hero-txt wrap">
          <div className="hero-l">
            <p className="nx-eb">Up next · Case 02 / 04</p>
            <h2>Riva</h2>
          </div>
          <p className="hero-cap">Where efficient design meets perfect location.</p>
        </div>
        <div className="next-hint wrap">
          <span className="nx-k">Keep scrolling</span>
          <i className="next-bar">
            <b></b>
          </i>
          <span className="nx-go">
            Open case <em>→</em>
          </span>
        </div>
      </a>
    </div>
  )
}
