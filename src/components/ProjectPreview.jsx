// Small code-drawn product previews. They illustrate what each project does; they are not screenshots.

function Pulse() {
  return (
    <div className="pv pv--pulse">
      <div className="pv__top">
        <span className="pv__title">Patient overview</span>
        <span className="pv__pill pv__pill--ok">FHIR synced</span>
      </div>
      <div className="pv__vitals">
        <div>
          <small>Heart rate</small>
          <strong>72</strong>
        </div>
        <div>
          <small>SpO₂</small>
          <strong>98%</strong>
        </div>
        <div className="is-warn">
          <small>Risk</small>
          <strong>Med</strong>
        </div>
      </div>
      <svg viewBox="0 0 300 70" className="pv__ecg" preserveAspectRatio="none">
        <path d="M0 40 H60 L70 40 L78 15 L88 62 L96 32 L104 40 H160 L170 40 L178 12 L188 64 L196 30 L204 40 H300" />
      </svg>
      <div className="pv__summary">
        <span className="pv__ai">AI summary</span>
        <i style={{ width: '92%' }} />
        <i style={{ width: '74%' }} />
      </div>
    </div>
  )
}

function Rag() {
  return (
    <div className="pv pv--rag">
      <div className="pv__top">
        <span className="pv__title">Contracts Q&amp;A</span>
        <span className="pv__pill">Groq ⇄ Ollama</span>
      </div>
      <div className="pv__docs">
        <span>policy.pdf</span>
        <span>terms.docx</span>
        <span>rates.xlsx</span>
      </div>
      <div className="pv__msg pv__msg--user">What is the notice period?</div>
      <div className="pv__msg pv__msg--bot">
        <i style={{ width: '95%' }} />
        <i style={{ width: '70%' }} />
        <span className="pv__cite">Source: terms.docx, p. 4</span>
      </div>
    </div>
  )
}

function Clinic() {
  const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']
  return (
    <div className="pv pv--clinic">
      <div className="pv__top">
        <span className="pv__title">Book a visit</span>
        <span className="pv__pill">Doctor portal</span>
      </div>
      <div className="pv__slots">
        {slots.map((s, i) => (
          <span key={s} className={i === 2 ? 'is-picked' : i === 4 ? 'is-taken' : ''}>
            {s}
          </span>
        ))}
      </div>
      <div className="pv__voice">
        <span className="pv__mic" />
        <span className="pv__wave">
          {Array.from({ length: 14 }, (_, i) => (
            <b key={i} style={{ height: `${20 + ((i * 37) % 70)}%` }} />
          ))}
        </span>
      </div>
    </div>
  )
}

function Secure() {
  return (
    <div className="pv pv--secure">
      {/* the redaction example from the project's README */}
      <div className="pv__top">
        <span className="pv__title">Incoming email</span>
        <span className="pv__pill pv__pill--warn">Urgency: high</span>
      </div>
      <p className="pv__mail">
        My card <mark>[REDACTED_CREDIT_CARD]</mark> was declined. Contact me at <mark>[REDACTED_EMAIL]</mark>.
      </p>
      <div className="pv__tags">
        <span>Intent: card issue</span>
        <span>Sentiment: negative</span>
        <span>PII redacted: 2</span>
      </div>
    </div>
  )
}

function Egov() {
  return (
    <div className="pv pv--egov">
      <div className="pv__top">
        <span className="pv__title">Citizen record</span>
        <span className="pv__pill">Role: clerk</span>
      </div>
      <dl className="pv__fields">
        <div>
          <dt>Full name</dt>
          <dd>
            <i style={{ width: '64%' }} />
          </dd>
        </div>
        <div>
          <dt>Addresses</dt>
          <dd>2 on file</dd>
        </div>
        <div className="is-locked">
          <dt>ID number</dt>
          <dd>Hidden for this role</dd>
        </div>
      </dl>
      <div className="pv__doc">
        <span className="pv__file">certificate.pdf</span>
        <span className="pv__pill pv__pill--ok">Pre-filled</span>
      </div>
    </div>
  )
}

const MAP = { pulse: Pulse, rag: Rag, clinic: Clinic, secure: Secure, egov: Egov }

export function ProjectPreview({ type }) {
  const C = MAP[type]
  return (
    <div className="preview" aria-hidden="true">
      <C />
    </div>
  )
}
