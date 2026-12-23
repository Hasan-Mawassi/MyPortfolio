import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import { stopScroll, startScroll } from '../lib/scroll'
import { ScreenContent } from './Screen'
import { CodeSection, Lightbox, ShotSection, ShotViewer } from './Gallery'
import { ArrowIcon, ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons'

/** Full case study for one project, in a modal dialog. */
export function CaseStudy({ project, projects, onClose, onOpen }) {
  const ref = useRef(null)
  // The open screenshot, if any: { id, items, index, play }. Tied to the project so it closes if the project changes.
  // play ({ time }) is set when a demo was playing as it was enlarged.
  const [box, setBox] = useState(null)
  const enlarge = useCallback((items, index, play) => setBox({ id: project?.id, items, index, play }), [project])
  const closeBox = useCallback(() => setBox(null), [])
  const moveBox = useCallback((index) => setBox((b) => (b ? { ...b, index, play: undefined } : b)), [])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('.case__close')?.focus()
      stopScroll()
    }
    if (!project && dialog.open) dialog.close()
    if (project) dialog.querySelector('.case__scroll')?.scrollTo(0, 0)
  }, [project])

  useEffect(() => {
    const dialog = ref.current
    const onDialogClose = () => {
      startScroll()
      onClose()
    }
    dialog.addEventListener('close', onDialogClose)
    return () => dialog.removeEventListener('close', onDialogClose)
  }, [onClose])

  const index = project ? projects.findIndex((p) => p.id === project.id) : -1
  const next = index >= 0 ? projects[(index + 1) % projects.length] : null
  const groups = project?.gallery ?? []
  const viewer = groups.find((g) => g.layout === 'viewer')
  const shotsAfter = (slot) =>
    groups
      .filter((g) => g.after === slot)
      .map((g) =>
        g.layout === 'code' ? (
          <CodeSection key={g.id} group={g} />
        ) : (
          <ShotSection key={g.id} group={g} onEnlarge={enlarge} />
        ),
      )

  return (
    <>
      <dialog
        ref={ref}
        className="case"
        aria-labelledby="case-title"
        onClick={(e) => e.target === ref.current && ref.current.close()}
      >
        {project && (
          <div className="case__scroll" data-lenis-prevent>
            <div className="case__bar">
              <p className="case__crumb">
                Case study{' '}
                <span>
                  {index + 1} of {projects.length}
                </span>
              </p>
              <button
                type="button"
                className="icon-btn case__close"
                onClick={() => ref.current.close()}
                aria-label="Close case study"
              >
                <CloseIcon />
              </button>
            </div>

            <header className="case__head">
              <p className="case__kind">
                {project.kind}
                {project.date && <span>{project.date}</span>}
              </p>
              <h2 id="case-title">{project.name}</h2>
              <p className="case__tagline">{project.tagline}</p>
              {project.demo && (
                <p className="case__links">
                  <a className="btn btn--ghost" href={project.demo} target="_blank" rel="noreferrer">
                    {project.demoLabel ?? 'Open the live demo'} <ArrowUpRightIcon width={18} height={18} />
                  </a>
                </p>
              )}
            </header>

            {viewer ? (
              <div className="case__screen">
                <ShotViewer key={project.id} items={viewer.items} ratio={viewer.ratio} onEnlarge={enlarge} />
              </div>
            ) : (
              <div className="case__screen">
                <div className="screen__bezel">
                  <div className="screen__display">
                    <ScreenContent project={project} eager />
                  </div>
                </div>
              </div>
            )}

            <div className="case__pair">
              <section>
                <h3>The problem</h3>
                <p>{project.problem}</p>
              </section>
              <section>
                <h3>What I built</h3>
                <p>{project.built}</p>
              </section>
            </div>

            {project.features && (
              <section className="case__block">
                <h3>What it does</h3>
                <dl className="features">
                  {project.features.map((f) => (
                    <div key={f.title}>
                      <dt>{f.title}</dt>
                      <dd>{f.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {project.results && (
              <section className="case__block">
                <h3>Results</h3>
                <dl className="results">
                  {project.results.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {shotsAfter('overview')}

            <section className="case__block">
              <h3>Architecture</h3>
              <ol className="arch">
                {project.architecture.map((a) => (
                  <li key={a.name}>
                    <strong>{a.name}</strong>
                    <span>{a.detail}</span>
                  </li>
                ))}
              </ol>
            </section>

            {shotsAfter('architecture')}

            <section className="case__block">
              <h3>Technology choices</h3>
              <dl className="choices">
                {project.choices.map((c) => (
                  <div key={c.tech}>
                    <dt>{c.tech}</dt>
                    <dd>{c.why}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="case__block">
              <h3>Engineering challenges</h3>
              <ul className="challenges">
                {project.challenges.map((c) => (
                  <li key={c.title}>
                    <h4>{c.title}</h4>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            {shotsAfter('challenges')}

            <section className="case__block">
              <h3>Stack</h3>
              <ul className="chips">
                {project.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>

            <footer className="case__foot">
              {project.client && !project.repo && project.demo ? (
                // client work: the code is private, so the case study ends on the live site
                <a className="btn btn--primary" href={project.demo} target="_blank" rel="noreferrer">
                  {project.demoLabel ?? 'Open the live demo'} <ArrowUpRightIcon width={18} height={18} />
                </a>
              ) : (
                <a className="btn btn--primary" href={project.repo ?? profile.github} target="_blank" rel="noreferrer">
                  <GitHubIcon width={18} height={18} /> {project.repo ? 'View the repository' : 'See my GitHub'}
                </a>
              )}
              {next && (
                <a
                  className="btn btn--ghost"
                  href={`#project/${next.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpen(next.id)
                  }}
                >
                  Next: {next.name} <ArrowIcon width={18} height={18} />
                </a>
              )}
            </footer>
          </div>
        )}
      </dialog>
      <Lightbox box={box && box.id === project?.id ? box : null} onChange={moveBox} onClose={closeBox} />
    </>
  )
}
