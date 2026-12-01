'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { DragRail } from '@/components/naranja/DragRail'
import './sec-3.css'

const PRODUTOS: { img: string; nome: string; tag: string; tagCls: string; play?: boolean }[] = [
  { img: 'im-aera-ext', nome: 'Exterior rendering', tag: 'Perfect Renders', tagCls: 'tag-renders' },
  { img: 'im-aera-kitchen', nome: 'Interior rendering', tag: 'Perfect Renders', tagCls: 'tag-renders' },
  { img: 'im-aera-living', nome: 'AI 60s render video', tag: 'Perfect Renders', tagCls: 'tag-renders', play: true },
  { img: 'im-aera-ad', nome: 'Property branding and messaging', tag: 'Blueprint Studio', tagCls: 'tag-blueprint' },
  { img: 'im-aera-booklet-sq', nome: 'Lifestyle booklet', tag: 'Blueprint Studio', tagCls: 'tag-blueprint' },
  { img: 'im-aera-ohb-cover', nome: 'Open house brochure', tag: 'Blueprint Studio', tagCls: 'tag-blueprint' },
  { img: 'im-aera-fp102', nome: 'Marketing floor plans', tag: 'Blueprint Studio', tagCls: 'tag-blueprint' },
  { img: 'im-aera-web', nome: 'Property website', tag: 'HomePages', tagCls: 'tag-homepages' },
]

export function Sec3() {
  const raiz = useRef<HTMLDivElement>(null)
  const barra = useRef<HTMLElement>(null)
  const [ini, setIni] = useState(true)
  const [fim, setFim] = useState(false)

  const [add, setAdd] = useState<Set<string>>(new Set())
  const todos = add.size === PRODUTOS.length
  const alterna = (n: string) =>
    setAdd((s) => {
      const x = new Set(s)
      if (!x.delete(n)) x.add(n)
      return x
    })

  const trilho = () => raiz.current?.querySelector<HTMLElement>('.shop-rail') ?? null

  const progresso = useCallback(() => {
    const r = trilho()
    const i = barra.current
    if (!r || !i || !r.clientWidth) return
    const max = r.scrollWidth - r.clientWidth
    const vis = r.scrollWidth ? r.clientWidth / r.scrollWidth : 1
    i.style.width = `${vis * 100}%`
    i.style.left = `${max > 0 ? (r.scrollLeft / max) * (100 - vis * 100) : 0}%`
    setIni(r.scrollLeft <= 1)
    setFim(r.scrollLeft >= max - 1)
  }, [])

  useEffect(() => {
    const r = trilho()
    if (!r) return
    progresso()
    r.addEventListener('scroll', progresso, { passive: true })
    window.addEventListener('resize', progresso)
    return () => {
      r.removeEventListener('scroll', progresso)
      window.removeEventListener('resize', progresso)
    }
  }, [progresso])

  const nav = (d: number) => {
    const r = trilho()
    const c = r?.querySelector<HTMLElement>('.sc')
    if (!r || !c) return
    const g = Number.parseFloat(getComputedStyle(r).columnGap) || 32
    const w = c.offsetWidth + g
    const por = Math.max(1, Math.round((r.clientWidth + g) / w))
    r.scrollBy({ left: d * por * w, behavior: 'smooth' })
  }

  return (
    <section className="sec shop-band">
      <div className="wrap" ref={raiz}>
        <div className="sec-h">
          <h2 className="serif-l">Shop this project</h2>
          <p>The same products behind Aera, ready for your next building.</p>
          <button
            type="button"
            className="btn btn-y push"
            onClick={() => setAdd(new Set(PRODUTOS.map((p) => p.nome)))}
          >
            {todos ? 'All added to cart' : 'Add all to cart'}
          </button>
        </div>
        <DragRail rotulo="Products from this project" className="shop-rail">
          {PRODUTOS.map((p) => (
            <article className="sc" key={p.nome}>
              <div className="sc-img">
                <div
                  className={`ph ${p.img}`}
                  role="img"
                  aria-label={p.nome}
                  style={{ aspectRatio: '554/560' }}
                />
                {p.play && (
                  <span className="rc-play" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </span>
                )}
                <span className={`tag ${p.tagCls}`}>{p.tag}</span>
              </div>
              <div className="sc-row">
                <div>
                  <h5>{p.nome}</h5>
                  <span className="price">[Price]</span>
                </div>
                <button
                  type="button"
                  className="sq"
                  aria-label={`Add ${p.nome} to cart`}
                  aria-pressed={add.has(p.nome)}
                  onClick={() => alterna(p.nome)}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={add.has(p.nome) ? 'M3 8.5l3.5 3.5L13 4.5' : 'M8 3v10M3 8h10'} />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </DragRail>
        <div className="shop-ft">
          <div className="shop-prog" aria-hidden="true">
            <i ref={barra} style={{ width: '36.9559%', left: '0%' }} />
          </div>
          <div className="shop-arr">
            <button type="button" className="sa" onClick={() => nav(-1)} aria-label="Previous products" disabled={ini}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 8H2M6.5 3.5L2 8l4.5 4.5" />
              </svg>
            </button>
            <button type="button" className="sa" onClick={() => nav(1)} aria-label="Next products" disabled={fim}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8h12M9.5 3.5L14 8l-4.5 4.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
