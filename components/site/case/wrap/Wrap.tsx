'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import './wrap.css'

type Q = { n: string; q: string; a: string[] }
type Chap = { part: string; titulo: string; qs: Q[] }

const SPEAKER = 'Christine Mulvey'

const CHAPS: Record<string, Chap> = {
  '01': {
    part: '01',
    titulo: 'Before we started',
    qs: [
      {
        n: 'Q01',
        q: 'What worried you most about the marketing at the start?',
        a: [
          'We’re a property management and leasing company, and our clients tend to go one of two ways. Either they really care about the brand, how it looks and how it feels, or they have no opinions at all and it’s on us to drive the bus forward.',
          'So the biggest worry is always making sure there’s enough information up front for the brand to come together in an impactful way, and that it reflects the developer’s vision, even when they can’t quite put that vision into words.',
        ],
      },
      {
        n: 'Q02',
        q: 'Which kind of client was Aera’s developer?',
        a: [
          'This was one of those projects where we had to work harder to draw out their vision. Their thing is that they build really nice buildings in areas where people want to live. They build well, they can charge more because of it, and people are happy to pay because they can see the difference.',
          'So their view was that the building would sell itself, and they didn’t mind the color we picked. But details like these matter. If you pick red and there’s no red anywhere else in the building, it’s going to feel weird.',
        ],
      },
    ],
  },
  '02': {
    part: '02',
    titulo: 'Working together',
    qs: [
      {
        n: 'Q03',
        q: 'What has it been like working with us over the years?',
        a: [
          'We’ve worked with you in different ways for at least seven years, and my favorite part is that you feel like an extension of our team. You’re not a vendor I need to manage to protect my bottom line. It feels like my goals are your goals.',
          'You understand the nuances of working with developers. When a client won’t make a decision or keeps asking for more rounds of feedback, I can go to bat for your work. It feels like a true partnership.',
        ],
      },
      {
        n: 'Q04',
        q: 'Honestly, how much of your time did the project take?',
        a: [
          'Not a noticeable amount. There were no unnecessary meetings and no unnecessary emails, and you were flexible. At one point I said, “That sign looks great, but we don’t actually have a fence anymore.” That kind of flexibility was really helpful.',
        ],
      },
      {
        n: 'Q05',
        q: 'How do we compare with the other vendors you use?',
        a: [
          'Some of our properties are 20-unit buildings that can’t afford much, so we end up with very small vendors. They aren’t focused on real estate, so I have to tell them every single thing I need and exactly when I need it.',
          'Other agencies go the other way. On another building around the same size, everything in the branding agency’s contract was an add-on. They’ll make you a floor plan shell, but they won’t populate it. Populating it costs another $2,500, on top of $2,000 for the shell. So what is the point?',
          'Having a partner that’s focused on real estate and priced for mid-market and smaller buildings is important. A lot of these buildings won’t win on amenities, so their brand is really all they have. It’s how they tell a better story and stand out.',
        ],
      },
    ],
  },
  '03': {
    part: '03',
    titulo: 'The materials',
    qs: [
      {
        n: 'Q06',
        q: 'Which of the materials impressed you most?',
        a: [
          'The website. It hasn’t been live for long, but it already shows up in AI search summaries. That’s impressive in a market this competitive, especially with no Google reviews behind us. I think it speaks to how well it’s built.',
          'I wasn’t expecting to get that much out of the website, but we are, and it’s great.',
        ],
      },
      {
        n: 'Q07',
        q: 'Did the leasing materials give the agent what he needed?',
        a: [
          'The best feedback is that I haven’t heard from the agent at all. When somebody is missing something, they’re very quick to say, “I need this, I need that.” We gave him everything he needed from the start.',
          'With you, it never feels nickel-and-dimey.',
        ],
      },
    ],
  },
  '04': {
    part: '04',
    titulo: 'After launch',
    qs: [
      {
        n: 'Q08',
        q: 'How has leasing gone since launch?',
        a: [
          'Really well. Most people in this market want to move on September 1st. We were due to open on October 1st. That slipped to October 15th, but we’ve held on to most of the leases we signed, because people really like the product.',
          'Our renderings were so good that they set the foundation when we launched. People still tell me how realistic they are.',
          'We went out with pretty aggressive pricing, and we’ve been able to hold it. I think that’s because what people see online is a near match to what they find on site, even though the building isn’t finished yet. That doesn’t always happen with renderings.',
        ],
      },
      {
        n: 'Q09',
        q: 'What would you say to a developer who thinks good marketing is too expensive?',
        a: [
          'You’re going to pay for performance one way or another. Either you pay for marketing that sets you apart in a sea of buildings where anybody could live, or you race to the bottom on price.',
          'So what’s the goal? Do you want to hold rents, wait a little longer and invest in the channels that bring in the right renters? Or do you want to drop rents, lease up as fast as possible and hope they go up next year?',
        ],
      },
      {
        n: 'Q10',
        q: 'What’s the biggest difference we made?',
        a: [
          'You took the few pieces of information we gave you about the neighborhood and the property and built them into a real story, one that connects the building to where it is and makes it a place people want to live, because of what’s inside the building and what’s around it.',
          'We gave you bits and pieces, a few ingredients, and you turned it into a masterpiece of a meal.',
        ],
      },
    ],
  },
}

type Img = { cls: string; label: string; span: number; ratio: string }
const g = (cls: string, label: string, span: number, ratio = '16/9'): Img => ({ cls, label, span, ratio })

function Cols({ imgs }: { imgs: Img[] }) {
  return (
    <div className="g-cols" style={{ gridTemplateColumns: 'repeat(12,minmax(0,1fr))' }}>
      {imgs.map((i) => (
        <div
          key={i.cls}
          className={`ph ${i.cls}`}
          role="img"
          aria-label={i.label}
          style={{ gridColumn: `span ${i.span}`, aspectRatio: i.ratio }}
        />
      ))}
    </div>
  )
}

function Chapter({ c }: { c: Chap }) {
  const n = c.qs.length
  return (
    <section className="chap" data-part={c.part}>
      <div className="chap-h">
        <p className="lbl">{`Part ${c.part}`}</p>
        <h3>{c.titulo}</h3>
        <span className="cnt">{`${n} questions`}</span>
      </div>
      <div className="qa-a" style={{ '--qh': '300px' } as CSSProperties}>
        <div className="qa-a-l">
          <div className="qa-a-stick">
            <div className="deck">
              {c.qs.map((q, i) => (
                <div key={q.n} className={`rcard ${i === 0 ? 's-cur' : i === 1 ? 's-next' : 's-far'}`} data-i={i}>
                  <span className="qn">{`${q.n} · Okane asks`}</span>
                  <p>{q.q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="qa-a-r">
          {c.qs.map((q, i) => (
            <div key={q.n} className={`qa-a-ans${i === 0 ? ' is-on' : ''}`}>
              <p className="qa-a-q">
                <span className="qn">{q.n}</span>{` ${q.q}`}
              </p>
              <span className="spk">{SPEAKER}</span>
              {q.a.map((t, k) => (
                <p key={k}>{t}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Mod({ lbl, b, rest, children }: { lbl: string; b: string; rest: string; children: React.ReactNode }) {
  return (
    <section className="mod">
      <div className="mod-h">
        <p className="lbl">{lbl}</p>
        <p className="mod-t">
          <b>{b}</b>{` ${rest}`}
          {lbl === 'Website' && (
            <a href="https://www.aeraboston.com" className="lnk lnk-b" target="_blank" rel="noopener noreferrer">
              Visit aeraboston.com
              <svg className="out" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
              </svg>
            </a>
          )}
        </p>
      </div>
      {children}
    </section>
  )
}

export function Wrap() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const mq = window.matchMedia('(max-width:1040px)')

    const setQh = () => {
      root.querySelectorAll<HTMLElement>('.qa-a').forEach((w) => {
        const st = w.querySelector<HTMLElement>('.qa-a-stick')
        if (st && st.offsetHeight) w.style.setProperty('--qh', st.offsetHeight + 'px')
      })
    }

    const updA = () => {
      const mob = mq.matches
      root.querySelectorAll<HTMLElement>('.qa-a').forEach((w) => {
        const ans = w.querySelectorAll<HTMLElement>('.qa-a-ans')
        const cards = w.querySelectorAll<HTMLElement>('.rcard')
        let a = 0
        let f = 0
        const HALF = mob ? 34 : 41
        const line =
          (mob
            ? Math.max(w.querySelector('.qa-a-l')!.getBoundingClientRect().bottom + 60, window.innerHeight * 0.45)
            : w.querySelector('.qa-a-stick')!.getBoundingClientRect().top + 0.5) + HALF
        const D = mob ? 110 : 220
        ans.forEach((el, i) => {
          const t = el.getBoundingClientRect().top
          if (mob ? t < line : t <= line) a = i
          if (i > 0) f += Math.min(1, Math.max(0, 1 - (t - line) / D))
        })
        ans.forEach((el, i) => el.classList.toggle('is-on', i === a))
        cards.forEach((c, i) => {
          c.className = 'rcard ' + (i === a ? 's-cur' : i === a - 1 ? 's-past' : i === a + 1 ? 's-next' : 's-far')
        })
        cards.forEach((c, i) => {
          const d = Math.max(-1.2, Math.min(1.2, i - f))
          const ad = Math.min(1, Math.abs(d))
          c.style.transition = 'none'
          c.style.transform = mob
            ? `translateY(${(30 * d).toFixed(2)}px) rotateX(${(-60 * d).toFixed(2)}deg) scale(${(1 - 0.06 * ad).toFixed(3)})`
            : `translateY(${(92 * d).toFixed(2)}px) rotateX(${(-42 * d).toFixed(2)}deg) scale(${(1 - 0.1 * ad).toFixed(3)})`
          c.style.setProperty('opacity', (1 - ad).toFixed(3), 'important')
          c.style.zIndex = String(Math.round(10 - ad * 10))
        })
      })
    }

    const onScroll = () => updA()
    const onResize = () => {
      setQh()
      updA()
    }
    setQh()
    updA()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('scroll', onScroll, { passive: true, capture: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)

    let raf = 0
    let last = ''
    const loop = () => {
      const a = root.querySelector('.qa-a-ans')
      const k = a ? Math.round(a.getBoundingClientRect().top) + ':' + innerHeight : ''
      if (k !== last) {
        last = k
        updA()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('scroll', onScroll, { capture: true })
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
    }
  }, [])

  return (
    <div className="wrap iv" ref={ref}>
      <div className="iv-body">
        <Chapter c={CHAPS['01']} />
        <Mod lbl="Brand identity" b="A look the developer didn’t have to pick." rest="One idea carried through everything: where South Boston meets the Seaport.">
          <Cols
            imgs={[
              g('im-aera-a2', 'Aera brochure opening: Two Neighborhoods. One Address.', 6),
              g('im-aera-a3', 'Aera booklet spread: South Boston on one side, the Seaport on the other', 6),
            ]}
          />
        </Mod>
        <Chapter c={CHAPS['02']} />
        <Mod lbl="Marketing floor plans" b="Included, not an add-on." rest="Fully populated plans for every residence type, part of the package.">
          <Cols
            imgs={[
              g('im-aera-a6', 'Aera marketing floor plan, unit 124', 6),
              g('im-aera-a9', 'Aera floor plan sheets', 6),
            ]}
          />
        </Mod>
        <section className="pq-sec">
          <figure className="pq">
            <div className="pq-top">
              <span>What clients say</span>
            </div>
            <div className="pq-body">
              <blockquote>“Our renderings were so good that they set the foundation when we launched.”</blockquote>
              <figcaption>
                <span className="pq-av" aria-hidden="true">CM</span>
                <span className="pq-who">
                  <b>Christine Mulvey</b>
                  <em>Head of Marketing at Charles Gate</em>
                </span>
              </figcaption>
            </div>
          </figure>
        </section>
        <Chapter c={CHAPS['03']} />
        <Mod lbl="Website" b="Built to be found." rest="Residences, the neighborhood and live availability.">
          <Cols imgs={[g('im-aera-a7', 'Aera website on a laptop: Where South Boston meets the Seaport', 12)]} />
        </Mod>
        <Mod lbl="Leasing materials" b="Everything the agent needed, from the start." rest="Lifestyle booklet, open house brochure and marketing floor plans, delivered as one package.">
          <Cols
            imgs={[
              g('im-aera-a1', 'Aera leasing booklets', 6),
              g('im-aera-a4', 'Aera lifestyle booklet: neighborhood spread', 6),
            ]}
          />
          <Cols
            imgs={[
              g('im-aera-a5', 'Aera open house folders', 6),
              g('im-aera-a8', 'Aera leasing package box with floor plan and booklet', 6),
            ]}
          />
        </Mod>
        <Chapter c={CHAPS['04']} />
        <Mod lbl="AI render video" b="The building, before it was finished." rest="A 60-second AI render video.">
          <div className="g-full video">
            <div className="ph im-aera-living" role="img" aria-label="aera-living" style={{ aspectRatio: '1600/900' }} />
            <span className="play" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="vlbl">AI render video · 0:60</span>
          </div>
        </Mod>
        <Mod lbl="Renderings" b="Close enough to the real thing that renters noticed." rest="Exterior, amenities and residences.">
          <div className="g-full">
            <div className="ph im-aera-ext" role="img" aria-label="aera-ext" style={{ aspectRatio: '2000/1116' }} />
          </div>
          <Cols
            imgs={[
              g('im-aera-kitchen', 'aera-kitchen', 7, '1400/787'),
              g('im-aera-bath', 'aera-bath', 5, '1000/747'),
            ]}
          />
          <Cols
            imgs={[
              g('im-aera-bedroom', 'aera-bedroom', 8, '1400/781'),
              g('im-aera-gym', 'aera-gym', 4, '1200/1200'),
            ]}
          />
        </Mod>
        <p className="signoff">
          Christine Mulvey spoke with Tijana Ostojic in October 2026. Answers edited for length and clarity, and approved by Christine before publishing.
        </p>
      </div>
    </div>
  )
}
