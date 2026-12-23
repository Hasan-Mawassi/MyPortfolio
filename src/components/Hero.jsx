import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { scrollToId } from '../lib/scroll'
import { Workstation } from './Workstation'
import { ArrowIcon, ArrowUpRightIcon } from './Icons'

const EASE = [0.22, 1, 0.36, 1]

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -70])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], reduce ? [1, 1] : [1, 0])
  const editorY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -40])

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }

  const jump = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <section id="entrance" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.h1 id="hero-title" className="hero__title" {...rise(0.15)}>
            <span className="hero__line">Engineering Ideas</span>{' '}
            <span className="hero__line">
              into <span className="hero__accent">Intelligent Software</span>
            </span>
          </motion.h1>

          <motion.p className="hero__roles" {...rise(0.3)}>
            <span className="hero__roles-line">
              Software Engineer <Sep /> Full-Stack Developer
            </span>
            <span className="sr-only">, </span>
            <span className="hero__roles-line">
              Backend Engineer <Sep /> AI Systems Developer
            </span>
          </motion.p>

          <motion.div className="hero__cta" {...rise(0.45)}>
            <a className="btn btn--primary" href="#projects" onClick={jump('projects')}>
              Explore my work <ArrowIcon width={18} height={18} />
            </a>
            <a className="btn btn--ghost" href="#contact" onClick={jump('contact')}>
              Let’s connect <ArrowUpRightIcon width={18} height={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* The editor: code typing out across three files */}
        <motion.div
          className="hero__visual"
          style={{ y: editorY }}
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <Workstation />
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" onClick={jump('about')}>
        <span className="scroll-cue__mouse" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  )
}

function Sep() {
  return (
    <span className="hero__sep" aria-hidden="true">
      |
    </span>
  )
}
