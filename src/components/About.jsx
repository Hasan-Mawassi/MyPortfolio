import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { about, qualities, stageNo } from '../data'

const EASE = [0.22, 1, 0.36, 1]

const ICONS = {
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  bulb: (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z" />
  ),
  team: (
    <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18.5 14.2A6.5 6.5 0 0 1 21.5 20" />
  ),
}

export function About() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const still = (a) => (reduce ? [a[0], a[0]] : a)
  const ringRotate = useTransform(scrollYProgress, [0, 1], still([-40, 50]))
  const frameY = useTransform(scrollYProgress, [0, 1], still([30, -30]))
  const personY = useTransform(scrollYProgress, [0, 1], still([60, -50]))

  const reveal = (i = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.7, delay: i * 0.1, ease: EASE },
        }

  return (
    <section id="about" className="section about" aria-labelledby="about-title" ref={ref}>
      <div className="container">
        <div className="about__split">
          <div className="about__head">
            <motion.p className="stage-tag" {...reveal(0)}>
              <span>{stageNo('about')}</span> About me
            </motion.p>
            <motion.h2 id="about-title" className="about__title" {...reveal(1)}>
              {about.title}
            </motion.h2>
            <motion.p className="lead about__intro" {...reveal(2)}>
              {about.intro}
            </motion.p>
            <motion.p className="about__detail" {...reveal(3)}>
              {about.detail}
            </motion.p>
          </div>

          <ul className="qualities" aria-label="How I work">
            {qualities.map((q, i) => (
              <motion.li key={q.title} className="quality" {...reveal(i + 1)}>
                <span className="quality__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[q.icon]}
                  </svg>
                </span>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </motion.li>
            ))}
          </ul>

          <figure className="portrait">
            <motion.div className="portrait__ring" style={{ rotate: ringRotate }} aria-hidden="true" />
            <motion.div
              className="portrait__frame"
              style={{ y: frameY }}
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 1, ease: EASE }}
            />
            <motion.img
              className="portrait__img"
              src={about.portrait}
              alt="Hasan Mawassi, smiling with his arms crossed, wearing round glasses and a light blue polo shirt"
              width="680"
              height="960"
              loading="lazy"
              decoding="async"
              style={{ y: personY }}
            />
            <figcaption className="portrait__tag">
              <span className="portrait__dot" aria-hidden="true" />
              Based in Beirut, Lebanon
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
