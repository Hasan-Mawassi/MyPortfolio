import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { education, experience, experienceIntro, projects, spoken, stageNo } from '../data'
import { ArrowIcon } from './Icons'

const EASE = [0.22, 1, 0.36, 1]

/** A project built during this role. The link opens its case study (#project/<id>). */
function FinalProject({ id, label }) {
  const p = projects.find((x) => x.id === id)
  if (!p) return null
  return (
    <a className="xp__project" href={`#project/${p.id}`}>
      <span className="xp__project-label">{label}</span>
      <strong>{p.name}</strong>
      <span className="xp__project-text">{p.tagline}</span>
      <span className="xp__project-cta">
        Read the case study <ArrowIcon width={16} height={16} />
      </span>
    </a>
  )
}

export function Experience() {
  const eduRef = useRef(null)
  const reduce = useReducedMotion()
  // The timeline draws its line, then lights each entry in turn, once it scrolls into view.
  const eduIn = useInView(eduRef, { once: true, amount: 0.35 })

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
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="section-head">
          <motion.p className="stage-tag" {...reveal(0)}>
            <span>{stageNo("experience")}</span> Education &amp; experience
          </motion.p>
          <motion.h2 id="experience-title" {...reveal(1)}>
            {experienceIntro.title}
          </motion.h2>
          <motion.p className="section-head__intro" {...reveal(2)}>
            {experienceIntro.intro}
          </motion.p>
        </div>

        <section
          className={`edu ${eduIn ? "is-in" : ""}`}
          aria-labelledby="edu-title"
          ref={eduRef}
        >
          <h3 id="edu-title" className="experience__sub">
            Education and training
          </h3>
          <div className="edu__rail">
            <span className="edu__progress" aria-hidden="true" />
            <ol className="edu__line">
              {education.map((e, i) => (
                <li
                  key={e.title}
                  className={`edu__item ${e.current ? "is-current" : ""}`}
                  style={{ "--i": i }}
                >
                  <span className="edu__dot" aria-hidden="true" />
                  <p className="edu__when">
                    <time>{e.date}</time>
                    <span className="edu__kind">{e.kind}</span>
                  </p>
                  <h4>{e.title}</h4>
                  <p className="edu__org">{e.org}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="edu__lang">
            <span>Languages</span>
            {spoken.join(", ")}
          </p>
        </section>

        <section className="work" aria-labelledby="work-title">
          <h3 id="work-title" className="experience__sub">
            Experience
          </h3>
          <div className="work__grid">
            {experience.map((x, i) => (
              <motion.article key={x.org} className="xp" {...reveal(i)}>
                <header>
                  <h4>{x.role}</h4>
                  <p className="xp__org">
                  <div className="xp__meta">
                    {x.place ? `${x.org}, ${x.place} ` : x.org}
                    {x.kind && <p className="xp__kind">{x.kind}</p>}
                  </div>
                  </p>
                    <p className="xp__date">{x.period}</p>
                </header>
                <ul className="xp__points">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {x.project && <FinalProject {...x.project} />}
                {x.tags && (
                  <ul
                    className="chips chips--small xp__tags"
                    aria-label="Areas covered"
                  >
                    {x.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
