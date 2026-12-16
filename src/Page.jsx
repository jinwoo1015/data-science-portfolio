import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { LAYERS, heroVis, stepVis, endVis } from './story.js'
import { STOPS } from './stops.js'
import { still, mobile, ext, useFonts, useTicker } from './motion.js'

const [impact, baseball, football, tamid, pit, garage, churn, play, more, stack, edu] = STOPS
const JOBS = [baseball, football, tamid]
const RESUME = import.meta.env.BASE_URL + 'jinwoo_choi_resume.pdf'

// Apple-style footnotes: every figure on the page says where it was measured.
const NOTES = [
  '2x weekly reporting productivity: Arizona Baseball Software Development Team, Oct 2025 to May 2026, from automated Python pipelines and Streamlit dashboards.',
  '20% scouting efficiency gain: predictive hitting trend dashboard, Arizona Baseball.',
  '6 hours of manual cleaning removed each week: athletic tracking data preprocessing for Arizona Wildcat Football, Sports Science.',
  '50+ student members connected with industry professionals through networking events, Tamid Group, Arizona Chapter.',
  '16.5% better log loss than the starting-grid baseline on held-out 2026 races. F1 Pit Wall, built by a team of 4.',
  'XGBoost with SMOTE and stratified 5-fold cross-validation. Presented at SUnMaRC.',
  '69.2% accuracy on 13 plays using hip velocity alone, identifying all 5 passes. Validated leave-one-video-out across all 63 feature combinations.',
]
const Sup = ({ n }) => <sup><a href={`#note-${n}`} aria-label={`Footnote ${n}`}>{n}</a></sup>
const Go = ({ href, children, dl }) => <a className="ap-go" href={href} {...(dl ? { download: true } : ext)}>{children}</a>

// Shared by the Apple and Blueprint concepts: same structure and motion, each brings its own Scene, fonts and CSS.
export default function Page({ Scene, fontSpecs, fontHref, look = '' }) {
  const fonts = useFonts(fontSpecs, fontHref)
  const story = useRef(), progress = useRef(0), ovs = useRef([])
  const [live, setLive] = useState(true)

  // Progress through the pinned story (0..1), and whether the 3D is on screen at all.
  useEffect(() => {
    const on = () => {
      const el = story.current
      const len = el.offsetHeight - innerHeight
      progress.current = Math.min(Math.max((scrollY - el.offsetTop) / len, 0), 1)
      setLive(scrollY < el.offsetTop + el.offsetHeight)
    }
    on()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])

  // Cross-fade the story text with the 3D, frame by frame, without React renders.
  useTicker(() => {
    if (still) return
    const p = progress.current
    const vis = [heroVis(p), ...LAYERS.map((_, i) => stepVis(i, p)), endVis(p)]
    ovs.current.forEach((el, i) => {
      if (!el) return
      el.style.opacity = vis[i]
      el.style.transform = `translateY(${(1 - vis[i]) * 28}px)`
      el.style.visibility = vis[i] < 0.01 ? 'hidden' : 'visible'
    })
  })

  // Section parts rise in once as they enter.
  useEffect(() => {
    if (still) return
    document.documentElement.classList.add('ap-anim')
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -12% 0px' })
    document.querySelectorAll('[data-r]').forEach((el) => io.observe(el))
    return () => { io.disconnect(); document.documentElement.classList.remove('ap-anim') }
  }, [])

  const ov = (i) => (el) => (ovs.current[i] = el)

  return (
    <div className={`ap ${look}${still ? ' still' : ''}`}>
      <header className="ap-nav">
        <a className="ap-brand" href="#top">Jinwoo Choi</a>
        <nav aria-label="Sections">
          <a href="#impact">Impact</a><a href="#work">Experience</a><a href="#projects">Projects</a><a href="#stack">Specs</a><a href="#contact">Contact</a>
        </nav>
        <a className="ap-pill" href={RESUME} download>Résumé</a>
      </header>

      <main>
        <section className="ap-story" id="top" ref={story}>
          <div className="ap-sticky">
            {!still && fonts && (
              <div className="ap-world" aria-hidden="true">
                <Canvas frameloop={live ? 'always' : 'never'} dpr={[1, mobile ? 1.5 : 2]} camera={{ fov: 30, position: [0, 0, 12] }}
                  gl={{ antialias: true }}>
                  <Scene progress={progress} mobile={mobile} />
                </Canvas>
              </div>
            )}

            <div className="ap-ov ap-hero" ref={ov(0)}>
              <h1>Jinwoo Choi</h1>
              <p className="ap-tag">Turns messy data into decisions.</p>
              <p className="ap-hero-sub">Data scientist building ML models, data pipelines and the dashboards people actually use. MS in Applied Data Science at UChicago. Available for data science and ML roles, starting 2027.</p>
              <div className="ap-cta">
                <a className="ap-btn" href="#contact">Get in touch</a>
                <Go href={RESUME} dl>Download résumé</Go>
              </div>
            </div>

            <div className="ap-steps">
              {LAYERS.map((l, i) => (
                <div className="ap-ov ap-step" key={l.key} ref={ov(i + 1)}>
                  <p className="ap-kick">{l.word}</p>
                  <h2>{l.title}</h2>
                  <p>{l.body}</p>
                  <p className="ap-tools">{l.tools}</p>
                </div>
              ))}
            </div>

            <div className="ap-ov ap-end" ref={ov(LAYERS.length + 1)}>
              <h2>From raw data to the decision.</h2>
              <p>Ingest. Model. Ship. Explain.</p>
            </div>
          </div>
        </section>

        <section className="ap-sec ap-light" id="impact">
          <div className="ap-wrap">
            <h2 className="ap-h" data-r>{impact.title}</h2>
            <div className="ap-stats">
              {impact.stats.map(([v, l], i) => (
                <div key={v} data-r style={{ '--d': i }}>
                  <b className="ap-num">{v}<Sup n={i + 1} /></b>
                  <p>{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-sec ap-gray" id="work">
          <div className="ap-wrap">
            <h2 className="ap-h" data-r>Experience.</h2>
            <p className="ap-sub" data-r>Three roles in Tucson, across sports analytics and startup research.</p>
            <div className="ap-bento">
              {JOBS.map((s, i) => (
                <article className={`ap-tile${i === 0 ? ' big' : ''}`} key={s.label} data-r style={{ '--d': i }}>
                  <p className="ap-when">{s.when}</p>
                  <h3>{s.label}</h3>
                  <p className="ap-role">{s.title} · {s.org.split(' · ')[0]}</p>
                  <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <p className="ap-tools">{s.skill}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-sec ap-dark ap-intro" id="projects">
          <div className="ap-wrap">
            <h2 className="ap-h" data-r>Projects.</h2>
            <p className="ap-sub" data-r>Five projects, from a weekly AWS pipeline to computer vision on broadcast video.</p>
          </div>
        </section>

        <section className="ap-sec ap-dark ap-feature">
          <div className="ap-wrap ap-center">
            <p className="ap-kick" data-r>Cloud data engineering</p>
            <h2 className="ap-xl" data-r>{pit.title}</h2>
            <p className="ap-lede" data-r>{pit.body}</p>
            <p className="ap-links" data-r>{pit.links.map(([t, h]) => <Go key={t} href={h}>{t}</Go>)}</p>
          </div>
          <figure className="ap-media grow"><img src={pit.gif} alt="F1 Pit Wall dashboard: race replay and podium odds" loading="lazy" width="960" height="540" /></figure>
          <div className="ap-wrap ap-duo">
            <div data-r>
              <b className="ap-num grad">{pit.stats[0][0]}<Sup n={5} /></b>
              <p>{pit.stats[0][1]}</p>
            </div>
            <div data-r style={{ '--d': 1 }}>
              <h3>How it runs</h3>
              <ol className="ap-flow">{pit.flow.map((f) => <li key={f}>{f}</li>)}</ol>
              <p className="ap-fine">{pit.note}.</p>
            </div>
          </div>
        </section>

        <section className="ap-sec ap-gray">
          <div className="ap-wrap ap-side">
            <div>
              <p className="ap-kick" data-r>Interactive 3D</p>
              <h2 className="ap-h" data-r>{garage.title}</h2>
              <p className="ap-lede dark" data-r>{garage.body}</p>
              <p className="ap-tools" data-r>{garage.skill}</p>
              <p className="ap-links" data-r>{garage.links.map(([t, h]) => <Go key={t} href={h}>{t}</Go>)}</p>
            </div>
            <figure className="ap-media" data-r><img src={garage.gif} alt="F1 Garage: picking a team, a circuit and a tyre strategy" loading="lazy" width="800" height="450" /></figure>
          </div>
        </section>

        <section className="ap-sec ap-light">
          <div className="ap-wrap ap-side rev">
            <div>
              <p className="ap-kick" data-r>Presented at SUnMaRC</p>
              <h2 className="ap-h" data-r>Retention churn.</h2>
              <p className="ap-lede dark" data-r>{churn.body}</p>
              <p className="ap-links" data-r>{churn.links.map(([t, h]) => <Go key={t} href={h}>{t}</Go>)}</p>
            </div>
            <div className="ap-bars" data-r>
              <h3>College football transfer portal model<Sup n={6} /></h3>
              {churn.bars.map(([n, w, v]) => (
                <div className="ap-bar" key={n} style={{ '--w': `${w}%` }}>
                  <span>{n}</span><i /><b>{v}</b>
                </div>
              ))}
            </div>
          </div>
          <figure className="ap-media" data-r><img src={churn.gif} alt="Flight Risk dashboard: transfer-portal risk by player, with a threshold slider, position filter and hometown map" loading="lazy" width="900" height="506" /></figure>
        </section>

        <section className="ap-sec ap-dark">
          <div className="ap-wrap ap-center">
            <p className="ap-kick" data-r>Computer vision</p>
            <h2 className="ap-h" data-r>Play classification.</h2>
            <b className="ap-giant grad" data-r>{play.stats[0][0]}<Sup n={7} /></b>
            <p className="ap-lede" data-r>{play.stats[0][1]}. {play.body}</p>
            <p className="ap-links" data-r>{play.links.map(([t, h]) => <Go key={t} href={h}>{t}</Go>)}</p>
          </div>
          <figure className="ap-media grow"><img src={play.gif} alt="Hips Don't Lie: pose tracking on broadcast video, with hip-forward and hip-down signals and 69.2% accuracy" loading="lazy" width="800" height="450" /></figure>
        </section>

        <section className="ap-sec ap-gray">
          <div className="ap-wrap">
            <h2 className="ap-h" data-r>And more analysis.</h2>
            <ul className="ap-more">
              {more.body.split('. ').map((t, i) => <li key={t} data-r style={{ '--d': i }}>{t.replace(/\.$/, '')}</li>)}
            </ul>
            <p className="ap-links" data-r>{more.links.map(([t, h]) => <Go key={t} href={h}>{t}</Go>)}</p>
          </div>
        </section>

        <section className="ap-sec ap-light" id="stack">
          <div className="ap-wrap">
            <h2 className="ap-h" data-r>Tech specs.</h2>
            <dl className="ap-specs">
              {stack.chips.map(([h, items]) => (
                <div key={h} data-r><dt>{h}</dt><dd>{items.map((x) => <span key={x}>{x}</span>)}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="ap-sec ap-gray">
          <div className="ap-wrap">
            <h2 className="ap-h" data-r>Education.</h2>
            <div className="ap-compare">
              {edu.schools.map(([n, d, w], i) => (
                <article key={n} data-r style={{ '--d': i }}>
                  <h3>{n}</h3>
                  <p className="ap-deg">{d.split(' · ')[0]}</p>
                  <p className="ap-when">{w}</p>
                  {d.split(' · ').slice(1).map((x) => <p className="ap-honor" key={x}>{x}</p>)}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-sec ap-dark ap-contact" id="contact">
          <div className="ap-wrap ap-center">
            <h2 className="ap-xl" data-r>Let's talk.</h2>
            <p className="ap-lede" data-r>Open to data science and ML roles starting 2027.</p>
            <a className="ap-mail" href="mailto:jinwooc@uchicago.edu" data-r>jinwooc@uchicago.edu</a>
            <div className="ap-cta" data-r>
              <a className="ap-btn" href={RESUME} download>Download résumé</a>
              <Go href="https://linkedin.com/in/jinwoochoi1015">LinkedIn</Go>
              <Go href="https://github.com/jinwoo1015">GitHub</Go>
            </div>
          </div>
        </section>
      </main>

      <footer className="ap-foot">
        <div className="ap-wrap">
          <ol>{NOTES.map((t, i) => <li key={i} id={`note-${i + 1}`}>{t}</li>)}</ol>
          <p>Copyright © 2026 Jinwoo Choi. Chicago, IL.</p>
        </div>
      </footer>
    </div>
  )
}
