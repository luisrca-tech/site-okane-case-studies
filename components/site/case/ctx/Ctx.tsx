'use client'

import { useEffect, useRef } from 'react'
import './ctx.css'

const capitulos = [
  'Aera Overview',
  'Before we started',
  'Working together',
  'The materials',
  'After launch',
  'Numbers',
  'Shop this project',
]

function alvos(p: Element) {
  return [
    p.querySelector('.s2'),
    ...Array.from(p.querySelectorAll('.chap')),
    p.querySelector('.stats-sec'),
    p.querySelector('.shop-band'),
  ]
}

export function Ctx() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const c = ref.current
    const p = c?.closest('.page')
    if (!c || !p) return
    const atualizar = () => {
      const h = document.querySelector<HTMLElement>('.sh')
      const hero = p.querySelector('.hero')
      const hh = h ? h.offsetHeight : 0
      const hb = hero ? hero.getBoundingClientRect().bottom : window.scrollY > 0 ? 0 : window.innerHeight
      const nw = p.querySelector('.next-wrap')
      const nt = nw ? nw.getBoundingClientRect().top : 1e9
      const on = hb <= hh + 1 && nt > window.innerHeight * 0.97
      c.classList.toggle('on', on)
      c.setAttribute('aria-hidden', on ? 'false' : 'true')
      if (!on) return
      const probe = window.innerHeight * 0.4
      let idx = 0
      alvos(p).forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= probe) idx = i
      })
      const nav = c.querySelector<HTMLElement>('.ctx-nav')
      if (!nav) return
      nav.querySelectorAll<HTMLElement>('a').forEach((a, i) => {
        const o = i === idx
        if (a.classList.contains('on') !== o) {
          a.classList.toggle('on', o)
          if (o) {
            a.setAttribute('aria-current', 'location')
            if (nav.scrollWidth > nav.clientWidth + 2)
              nav.scrollTo({
                left: Math.max(0, a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2),
                behavior: 'smooth',
              })
          } else a.removeAttribute('aria-current')
        }
      })
      const w = p.querySelector('.next-wrap')
      const wt = w ? w.getBoundingClientRect().top : hb + window.innerHeight * 3
      const total = Math.max(1, wt - hb - window.innerHeight)
      const pos = Math.min(1, Math.max(0, (0 - hb) / total))
      c.style.setProperty('--cp', pos.toFixed(3))
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      window.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [])

  const ir = (i: number) => (e: React.MouseEvent) => {
    e.preventDefault()
    const p = ref.current?.closest('.page')
    const t = p ? alvos(p)[i] : null
    if (!p || !t) return
    const hh = document.querySelector<HTMLElement>('.sh')?.offsetHeight ?? 0
    const sp = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sp')) || 80
    const off = i === 0 ? Math.max(0, hh - sp) : hh + 24
    const y = t.getBoundingClientRect().top + window.pageYOffset - off
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

  return (
    <div className="ctx" aria-hidden="true" ref={ref}>
      <div className="ctx-in wrap">
        <nav className="ctx-nav" aria-label="Chapters">
          {capitulos.map((nome, i) => (
            <a key={nome} href="#" className={i === 0 ? 'on' : ''} onClick={ir(i)}>
              {nome}
            </a>
          ))}
        </nav>
      </div>
      <i className="ctx-bar">
        <b />
      </i>
    </div>
  )
}
