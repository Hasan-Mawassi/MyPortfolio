import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react'
import { profile, stages } from '../data'
import { scrollToId } from '../lib/scroll'
import { GitHubIcon, LinkedInIcon, DownloadIcon, MenuIcon, CloseIcon } from './Icons'

function go(e, id, after) {
  e.preventDefault()
  after?.()
  scrollToId(id)
}

export function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById('top-sentinel')
    if (!sentinel) return
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#entrance" className="brand" onClick={(e) => go(e, 'entrance')} aria-label="Hasan Mawassi, back to top">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M4 4h4v6h8V4h4v16h-4v-6H8v6H4z" fill="currentColor" />
            </svg>
          </span>
          <span className="brand__name">Hasan Mawassi</span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {stages.slice(1).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => go(e, s.id)}
              aria-current={active === s.id ? 'true' : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <GitHubIcon />
          </a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <LinkedInIcon />
          </a>
          <a className="icon-btn" href={profile.cv} download aria-label="Download CV" title="Download CV">
            <DownloadIcon />
          </a>
          <button
            className="icon-btn nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Sections"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ol>
              {stages.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={(e) => go(e, s.id, () => setOpen(false))}>
                    <span className="mobile-menu__n">{s.n}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
            <a className="btn btn--primary btn--block" href={profile.cv} download>
              <DownloadIcon width={18} height={18} /> Download CV
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

/** Vertical 01–06 rail on wide screens, showing where the visitor is in the journey. */
export function StageRail({ active }) {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <nav className="rail" aria-label="Page progress">
      <div className="rail__track" aria-hidden="true">
        <motion.div className="rail__fill" style={{ scaleY }} />
      </div>
      <ol>
        {stages.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={(e) => go(e, s.id)}
              aria-current={active === s.id ? 'step' : undefined}
              aria-label={`${s.n} ${s.label}`}
            >
              <span>{s.n}</span>
              <em>{s.label}</em>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
