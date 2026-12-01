import './sec-2.css'

const STATS: [string, string][] = [
  ['127', 'residences'],
  ['12', 'weeks · Q2'],
  ['7', 'deliverables'],
  ['7+', 'years working together'],
]

export function Sec2() {
  return (
    <section className="sec wrap stats-sec">
      <div className="chap-h">
        <p className="lbl">At a glance</p>
        <h3>The project in numbers</h3>
        <span className="cnt">4 facts</span>
      </div>
      <div className="stats" data-n="4">
        {STATS.map(([b, s]) => (
          <div className="stat" key={s}>
            <b>{b}</b>
            <span>{s}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
