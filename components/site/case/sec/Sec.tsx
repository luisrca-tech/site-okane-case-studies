import './sec.css'

const DADOS: [string, string][] = [
  ['Client', 'Charles Gate for [developer name]'],
  ['Location', 'South Boston, MA'],
  ['Project type', 'Rentals · 127 residences'],
  ['Timeline', '12 weeks · Q2'],
]
const LISTA = [
  'AI 60s render video',
  'Architectural renderings',
  'Full property branding and messaging',
  'Lifestyle booklet',
  'Open house brochure',
  'Marketing floor plans',
  'Property website',
]

export function Sec() {
  return (
    <section className="sec s2 wrap">
      <nav className="crumbs2" aria-label="Breadcrumb">
        <a href="/">Resources</a>
        <span>/</span>
        <a href="/">Case studies</a>
      </nav>
      <div className="ov">
        <div className="ov-l">
          <dl>
            {DADOS.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
            <div>
              <dt>Investment</dt>
              <dd>
                $35,000 ·{' '}
                <details>
                  <summary>See list</summary>
                  <ul>
                    {LISTA.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </details>
              </dd>
            </div>
          </dl>
          <div className="share">
            <p className="lbl">Share</p>
            <div className="share-i">
              <a href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" /></svg>
              </a>
              <a href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.4 2.6 4.4 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z" /></svg>
              </a>
              <a href="https://twitter.com/intent/tweet" target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3.2l-7 8 8.3 10h-6.5l-5-6.2L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.6 5.7zm-1.1 16h1.8L6.7 4.9H4.8z" /></svg>
              </a>
              <a href="mailto:?subject=Aera%20case%20study" aria-label="Email">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="ov-r">
          <h2>A few ingredients, turned into an address people want to live at.</h2>
          <p>Aera brings 127 residences to 2 H Street, built to Passive House standards with Italian kitchens, European bathrooms and nine-foot ceilings. Its developer is known for building well, and the quality speaks for itself. Charles Gate, which manages leasing, saw that in a competitive market the building also needed a story.</p>
          <p>Here’s how it came together, told by the person who had to lease it.</p>
        </div>
      </div>
      <div className="iv-s">
        <span className="av">CM</span>
        <p><b>In conversation with Christine Mulvey</b>, Head of Marketing at Charles Gate, which manages leasing at Aera.</p>
        <span className="iv-s-m">10 questions · 4 min read</span>
      </div>
    </section>
  )
}
