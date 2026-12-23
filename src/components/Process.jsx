import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { process, processIntro, stageNo } from '../data'
import { useMediaQuery } from '../lib/media'

const N = process.length
const LIGHT_AT = 0.15 // how far into its slot a tile lights up

const ICONS = {
  search: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20M8 9h5M8 12h3.5" />,
  design: <path d="m14.5 4.5 5 5L9 20H4v-5L14.5 4.5ZM12.5 6.5l5 5M4 4h5M4 4v5M6.5 4v2M4 6.5h2" />,
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  shield: <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.7-8.94A6 6 0 0 1 17.9 8.5 4.75 4.75 0 0 1 17.5 18H7ZM12 11v6M9.5 13.5 12 11l2.5 2.5" />,
}

export function Process() {
  const reduce = useReducedMotion()
  // Pinned scroll-story on large screens; a vertical pipeline that lights as it scrolls past elsewhere.
  const pinnedMode = useMediaQuery('(min-width: 1000px) and (min-height: 620px)') && !reduce
  const pinRef = useRef(null)
  const listRef = useRef(null)
  const pinned = useScroll({ target: pinRef, offset: ['start start', 'end end'] })
  const flow = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(pinnedMode ? pinned.scrollYProgress : flow.scrollYProgress, {
    stiffness: 140,
    damping: 30,
  })
  const scrolled = useTransform(progress, [0, 0.9], [0, N]) // the last 10% holds the finished pipeline
  const finished = useMotionValue(N)
  const stage = reduce ? finished : scrolled
  const total = useTransform(stage, [0, N], [0, 1])

  const [current, setCurrent] = useState(0)
  useMotionValueEvent(stage, 'change', (v) => {
    setCurrent(Math.min(N - 1, Math.max(0, Math.floor(v - LIGHT_AT))))
  })

  return (
    <section id="process" className={`process ${pinnedMode ? 'process--pinned' : ''}`} aria-labelledby="process-title">
      <div className="process__pin" ref={pinRef}>
        <div className="process__sticky">
          <div className="container process__grid">
            <div className="process__head">
              <p className="stage-tag">
                <span>{stageNo('process')}</span> How I build
              </p>
              <h2 id="process-title">{processIntro.title}</h2>
              <p className="process__intro">{processIntro.intro}</p>

              <div className="pipe-now" aria-hidden="true">
                <p className="pipe-now__step">
                  Step {current + 1} of {N}
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <h3>{process[current].title}</h3>
                    <p>{process[current].text}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="pipe-now__bar">
                  {process.map((s, i) => (
                    <span key={s.title} className={i <= current ? 'is-on' : ''} />
                  ))}
                </div>
              </div>
            </div>

            <div className="pipe-stage">
              <motion.div className="pipe-platform" aria-hidden="true" style={{ '--total': total }}>
                <span className="pipe-platform__slab" />
                <span className="pipe-platform__slab pipe-platform__slab--top" />
                <span className="pipe-platform__rail" />
              </motion.div>

              <ol className="pipe" ref={listRef}>
                {process.map((s, i) => (
                  <Step key={s.title} step={s} index={i} stage={stage} last={i === N - 1} />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Step({ step, index, stage, last }) {
  const lit = useTransform(stage, [index + LIGHT_AT - 0.1, index + LIGHT_AT + 0.2], [0, 1])
  const fill = useTransform(stage, [index + 0.4, index + 1 + LIGHT_AT - 0.1], [0, 1])
  return (
    <motion.li className="pipe__step" style={{ '--lit': lit, '--fill': fill }}>
      <div className="tile" aria-hidden="true">
        <span className="tile__n">{index + 1}</span>
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[step.icon]}
        </svg>
      </div>
      {!last && (
        <span className="pipe__link" aria-hidden="true">
          <span className="pipe__link-fill" />
          <span className="pipe__arrow" />
        </span>
      )}
      <div className="pipe__label">
        <h3>{step.title}</h3>
        <p className="pipe__short">{step.short}</p>
        <p className="pipe__text">{step.text}</p>
      </div>
    </motion.li>
  )
}
