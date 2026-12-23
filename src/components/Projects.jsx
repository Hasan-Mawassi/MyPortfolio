import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { projects, projectsIntro, stageNo } from '../data'
import { useMediaQuery } from '../lib/media'
import { ScreenContent } from './Screen'
import { CaseStudy } from './CaseStudy'
import { ArrowIcon, ChevronIcon, PauseIcon, PlayIcon } from './Icons'

const N = projects.length
const SLIDE_MS = 7000
const SPRING = { type: 'spring', stiffness: 120, damping: 22 }
const pad = (n) => String(n).padStart(2, '0')
const caseFromHash = () => location.hash.match(/^#project\/([\w-]+)$/)?.[1] ?? null
const indexOf = (id) =>
  Math.max(
    0,
    projects.findIndex((p) => p.id === id),
  )
// Signed distance from the active slide on a ring, so the projects sit at -2…2 (more are hidden) and wrap both ways.
const offsetOf = (i, active) => {
  const o = (i - active + N) % N
  return o > N / 2 ? o - N : o
}

/** Case studies live at #project/<id>, so each one can be shared and the Back button closes it. */
function useCaseStudyRoute() {
  const [openId, setOpenId] = useState(caseFromHash)

  useEffect(() => {
    const sync = () => setOpenId(caseFromHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const open = useCallback((id) => {
    if (caseFromHash()) history.replaceState({ caseStudy: true }, '', `#project/${id}`)
    else history.pushState({ caseStudy: true }, '', `#project/${id}`)
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    if (history.state?.caseStudy) {
      history.back()
    } else {
      history.replaceState(null, '', '#projects')
      setOpenId(null)
    }
  }, [])

  return { openId, open, close }
}

export function Projects() {
  const { openId, open, close } = useCaseStudyRoute()
  const reduce = useReducedMotion()
  const narrow = !useMediaQuery('(min-width: 700px)')

  // prev is kept so a screen that wraps from one end of the ring to the other jumps instead of sweeping across.
  const [{ active, prev }, setSlide] = useState(() => {
    const start = indexOf(caseFromHash() ?? projects.find((p) => p.featured)?.id)
    return { active: start, prev: start }
  })
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const rootRef = useRef(null)
  const tabsRef = useRef([])
  const listRef = useRef(null)
  const panned = useRef(false)

  // The slideshow only runs while the section is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  // On phones the project list scrolls sideways: keep the active one in view.
  useEffect(() => {
    const list = listRef.current
    const tab = tabsRef.current[active]
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({
      left: tab.offsetLeft - list.clientWidth / 2 + tab.offsetWidth / 2,
      behavior: reduce ? 'auto' : 'smooth',
    })
  }, [active, reduce])

  const autoplay = !reduce && playing
  const running = autoplay && inView && !hovered && !focused && !openId

  /** Show slide i. A choice made by the visitor stops the slideshow; they can start it again. */
  const go = (i, { auto = false, focus = false } = {}) => {
    const next = (i + N) % N
    setSlide((s) => ({ active: next, prev: s.active }))
    if (!auto) setPlaying(false)
    if (focus) tabsRef.current[next]?.focus()
  }

  const openCase = useCallback(
    (id) => {
      setSlide((s) => ({ active: indexOf(id), prev: s.active }))
      setPlaying(false)
      open(id)
    },
    [open],
  )

  const onTabKey = (e, i) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (step) go(i + step, { focus: true })
    else if (e.key === 'Home') go(0, { focus: true })
    else if (e.key === 'End') go(N - 1, { focus: true })
    else return
    e.preventDefault()
  }

  const place = (o) => {
    const a = Math.abs(o)
    const s = Math.sign(o)
    if (a === 0) return { x: '0%', scale: 1, rotateY: 0, opacity: 1 }
    if (a === 1)
      return {
        x: `${s * (narrow ? 74 : 72)}%`,
        scale: narrow ? 0.7 : 0.62,
        rotateY: -s * 16,
        opacity: narrow ? 0.45 : 0.75,
      }
    if (a === 2) return { x: `${s * (narrow ? 120 : 112)}%`, scale: 0.44, rotateY: -s * 22, opacity: narrow ? 0 : 0.3 }
    // further round the ring (six or more projects): out of sight behind the others
    return { x: `${s * 140}%`, scale: 0.3, rotateY: -s * 26, opacity: 0 }
  }

  const caseLink = (id) => ({
    href: `#project/${id}`,
    onClick: (e) => {
      e.preventDefault()
      openCase(id)
    },
  })

  const current = projects.find((p) => p.id === openId) ?? null

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div
        ref={rootRef}
        className="container projects__layout"
        aria-roledescription="carousel"
        aria-label="Projects"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      >
        <div className="projects__side">
          <p className="stage-tag">
            <span>{stageNo('projects')}</span> Projects
          </p>
          <h2 id="projects-title">{projectsIntro.title}</h2>
          <p className="projects__intro">{projectsIntro.intro}</p>

          <div className="ptabs" role="tablist" aria-label="Choose a project" ref={listRef}>
            {projects.map((p, i) => {
              const on = i === active
              return (
                <button
                  key={p.id}
                  ref={(el) => (tabsRef.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`project-tab-${p.id}`}
                  aria-selected={on}
                  aria-controls={`project-panel-${p.id}`}
                  tabIndex={on ? 0 : -1}
                  className={`ptab ${on ? 'is-active' : ''}`}
                  onClick={() => go(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <span className="ptab__n">{pad(i + 1)}</span>
                  <span className="ptab__text">
                    <strong>{p.name}</strong>
                    <small>{p.kind}</small>
                  </span>
                  <span className="ptab__bar" aria-hidden="true">
                    {on && (
                      <i
                        key={`${active}-${autoplay}`}
                        className={autoplay ? 'is-timing' : ''}
                        style={
                          autoplay
                            ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? 'running' : 'paused' }
                            : undefined
                        }
                        onAnimationEnd={() => autoplay && go(active + 1, { auto: true })}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="projects__main">
          <div className="slider__stage">
            <div className="slider__floor" aria-hidden="true" />
            <motion.div
              className="slider__track"
              aria-hidden="true"
              onPanStart={() => (panned.current = true)}
              onPanEnd={(_, info) => {
                if (info.offset.x < -40) go(active + 1)
                else if (info.offset.x > 40) go(active - 1)
                setTimeout(() => (panned.current = false), 0)
              }}
            >
              {projects.map((p, i) => {
                const o = offsetOf(i, active)
                const wraps = Math.abs(offsetOf(i, prev) - o) > 2
                return (
                  <motion.div
                    key={p.id}
                    className={`slide ${o === 0 ? 'is-active' : ''}`}
                    style={{
                      zIndex: 5 - Math.abs(o) * 2,
                      transformPerspective: 1400,
                      pointerEvents: Math.abs(o) > 2 ? 'none' : undefined,
                    }}
                    initial={false}
                    animate={place(o)}
                    transition={reduce || wraps ? { duration: 0 } : SPRING}
                    onClick={() => {
                      if (panned.current) return
                      if (o === 0) openCase(p.id)
                      else go(i)
                    }}
                  >
                    <div className="screen__float" style={{ animationDelay: `${-i * 1.7}s` }}>
                      <div className="screen__bezel">
                        <div className="screen__display">
                          {/* lazy until the section is on screen, so the first slide never loads with the page */}
                          <ScreenContent project={p} eager={o === 0 && inView} />
                        </div>
                      </div>
                      <div className="screen__stand" />
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          <div className="slider__controls">
            <button type="button" className="round-btn" aria-label="Previous project" onClick={() => go(active - 1)}>
              <ChevronIcon dir="left" />
            </button>
            <p className="slider__count" aria-hidden="true">
              <strong>{pad(active + 1)}</strong> / {pad(N)}
            </p>
            <button type="button" className="round-btn" aria-label="Next project" onClick={() => go(active + 1)}>
              <ChevronIcon />
            </button>
            {!reduce && (
              <button
                type="button"
                className="round-btn slider__play"
                aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'}
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <PauseIcon width={18} height={18} /> : <PlayIcon width={18} height={18} />}
              </button>
            )}
          </div>

          <div className="slider__details" aria-live={running ? 'off' : 'polite'}>
            {projects.map((p, i) => (
              <article
                key={p.id}
                id={`project-panel-${p.id}`}
                role="tabpanel"
                aria-labelledby={`project-tab-${p.id}`}
                aria-roledescription="slide"
                className={`pdetail ${i === active ? 'is-active' : ''}`}
                inert={i !== active}
              >
                <div className="pdetail__copy">
                  <p className="pdetail__meta">
                    <span>{p.kind}</span>
                    {p.date && <span>{p.date}</span>}
                  </p>
                  <h3>{p.name}</h3>
                  <p className="pdetail__tagline">{p.tagline}</p>
                  <p className="pdetail__text">{p.summary ?? p.built}</p>
                </div>
                <div className="pdetail__aside">
                  <ul className="chips chips--small" aria-label="Technologies">
                    {p.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a className="btn btn--primary" {...caseLink(p.id)}>
                    Read the case study <ArrowIcon width={18} height={18} />
                    <span className="sr-only">: {p.name}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CaseStudy project={current} projects={projects} onClose={close} onOpen={openCase} />
    </section>
  )
}
