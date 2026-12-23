import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { layers, languages, stack, stageNo } from '../data'
import { StackSketch } from './StackSketch'

const EASE = [0.22, 1, 0.36, 1]
// The platform sits in the lower middle cell of a 3 × 2 grid. Each connector ends inside its card
// (the card's solid background hides the end), in % of the diagram box.
const CORE = { x: 50, y: 74 }
const ANCHOR = {
  ai: { x: 50, y: 26 },
  frontend: { x: 22, y: 34 },
  backend: { x: 78, y: 34 },
  data: { x: 20, y: 74 },
  devops: { x: 80, y: 74 },
}

const ICONS = {
  frontend: (
    <>
      <rect x="3" y="4" width="18" height="15" rx="2" />
      <path d="M3 8h18M7 12h5M7 15h8M15 12h2" />
    </>
  ),
  backend: (
    <>
      <rect x="4" y="3" width="16" height="6" rx="1.5" />
      <rect x="4" y="15" width="16" height="6" rx="1.5" />
      <path d="M8 6h.01M8 18h.01M12 9v6" />
    </>
  ),
  ai: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
      <circle cx="12" cy="19" r="2" />
      <path d="M10.6 6.4 6.4 10.6M13.4 6.4l4.2 4.2M6.4 13.4l4.2 4.2M17.6 13.4l-4.2 4.2M7 12h10" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  devops: (
    <path d="M7 18a4.5 4.5 0 0 1-.7-8.94A6 6 0 0 1 17.9 8.5 4.75 4.75 0 0 1 17.5 18H7ZM10 14l2-2 2 2M12 12v5" />
  ),
}

export function Stack() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(null)
  const [platformImg, setPlatformImg] = useState(stack.platformImage ? 'loading' : 'missing')

  // As the section scrolls through the viewport, the slabs spread apart and the platform turns.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })
  const gap = useTransform(smooth, [0.1, 0.45, 0.9], reduce ? [26, 26, 26] : [8, 30, 18])
  const turn = useTransform(smooth, [0, 1], reduce ? [45, 45] : [20, 80])

  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title" ref={ref}>
      <div className="container stack__layout">
        <div className="stack__head">
          <p className="stage-tag">
            <span>{stageNo('stack')}</span> Tech stack
          </p>
          <h2 id="stack-title">{stack.title}</h2>
          <p className="stack__intro">{stack.intro}</p>
          <p className="stack__lang">
            <span>Languages</span>
            {languages.join(', ')}
          </p>
        </div>

        <div className="eco" onMouseLeave={() => setActive(null)}>
          <svg className="eco__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {layers.map((l, i) => (
              <motion.line
                key={l.id}
                x1={CORE.x}
                y1={CORE.y}
                x2={ANCHOR[l.id].x}
                y2={ANCHOR[l.id].y}
                vectorEffect="non-scaling-stroke"
                className={active === l.id ? 'is-active' : ''}
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: EASE }}
              />
            ))}
          </svg>

          <div className="eco__core" aria-hidden="true">
            {platformImg !== 'missing' && (
              <img
                className={`platform-img ${platformImg === 'ok' ? 'is-on' : ''}`}
                src={stack.platformImage}
                alt=""
                onLoad={() => setPlatformImg('ok')}
                onError={() => setPlatformImg('missing')}
              />
            )}
            {platformImg !== 'ok' && <Platform gap={gap} turn={turn} />}
          </div>

          {layers.map((l, i) => (
            // Every card is open. Hovering one lights its connector; the cards float out of step via --i.
            <article
              key={l.id}
              className={`module module--${l.id}`}
              style={{ '--i': i }}
              onMouseEnter={() => setActive(l.id)}
            >
              <div className="module__head">
                <span className="module__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[l.id]}
                  </svg>
                </span>
                <span className="module__title">
                  <h3>{l.name}</h3>
                  <small>{l.label}</small>
                </span>
              </div>
              <div className="module__inner">
                <StackSketch id={l.id} />
                <p>{l.summary}</p>
                <ul className="module__tools" aria-label={`${l.name} tools`}>
                  {l.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The layered platform at the centre, drawn in CSS 3D. */
function Platform({ gap, turn }) {
  const slabs = ['base', 'metal', 'glass', 'top']
  return (
    <div className="platform">
      <div className="platform__beam" />
      <motion.div className="platform__stack" style={{ rotateX: 58, rotateZ: turn }}>
        {slabs.map((s, i) => (
          <Slab key={s} kind={s} index={i} gap={gap} />
        ))}
      </motion.div>
      <div className="platform__shadow" />
    </div>
  )
}

function Slab({ kind, index, gap }) {
  const z = useTransform(gap, (g) => index * g)
  return (
    <motion.div className={`slab slab--${kind}`} style={{ z }}>
      <span className="slab__edge" />
      {kind === 'top' && (
        <span className="slab__grid">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </motion.div>
  )
}
