export function SectionHead({ n, stage, id, children, intro }) {
  return (
    <div className="section-head">
      <p className="stage-tag">
        <span>{n}</span> {stage}
      </p>
      <h2 id={id}>{children}</h2>
      {intro && <p className="section-head__intro">{intro}</p>}
    </div>
  )
}
