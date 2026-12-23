import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// The kind of code Hasan writes, one file per tab. The editor types each file, shows its check, then moves on.
const FILES = [
  {
    name: 'summarize.ts',
    out: 'jest  summarize falls back across providers',
    code: `// ai/summarize.ts
const providers = [groq, gemini, ollama];

export async function summarize(p: Patient) {
  for (const llm of providers) {
    try {
      return await llm.invoke(prompt(p));
    } catch (err) {
      log.warn(\`\${llm.name} down, trying next\`);
    }
  }
  throw new Error("No provider available");
}`,
  },
  {
    name: 'ingest.service.ts',
    out: 'ingest  pdf, docx, txt, xlsx into chroma',
    code: `// rag/ingest.service.ts
@Injectable()
export class IngestService {
  constructor(private store: ChromaStore) {}

  async ingest(file: Upload) {
    const text = await parse(file);
    const chunks = await splitter.split(text);
    await this.store.addDocuments(chunks);
    return { file: file.name, chunks };
  }
}`,
  },
  {
    name: 'access.guard.ts',
    out: 'jest  each role sees only its allowed fields',
    code: `// auth/access.guard.ts
export function fields(user: User, page: Page) {
  const role = roles[user.role];
  if (!role.pages.includes(page)) {
    throw new Forbidden(page);
  }
  return role.fields[page] ?? [];
}`,
  },
]
const HOLD_MS = 2600

function tokenize(line) {
  if (line.trim().startsWith('//')) return [{ t: line, c: 'tk-comment' }]
  const parts = []
  const re = /(`[^`]*`|"[^"]*")|\b(const|export|async|function|for|of|try|return|await|catch|throw|new|class|constructor|private|readonly|if|true|false)\b|\b([a-zA-Z_]+)(?=\()|(:\s*[A-Z][a-zA-Z]*)/g
  let last = 0
  let m
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push({ t: line.slice(last, m.index), c: '' })
    const cls = m[1] ? 'tk-string' : m[2] ? 'tk-key' : m[3] ? 'tk-fn' : 'tk-type'
    parts.push({ t: m[0], c: cls })
    last = m.index + m[0].length
  }
  if (last < line.length) parts.push({ t: line.slice(last), c: '' })
  return parts
}

/** The lines (and partial tokens) visible after `count` characters have been typed. */
function visibleLines(lines, count) {
  const result = []
  let left = count
  for (const tokens of lines) {
    if (left < 0) break
    const parts = []
    for (const tok of tokens) {
      if (left <= 0) break
      const t = tok.t.slice(0, left)
      left -= t.length
      parts.push({ t, c: tok.c })
    }
    result.push({ parts, caret: left <= 0 })
    left -= 1 // the newline
  }
  return result
}

const SERVICES = [
  { name: 'api', x: 18, y: 30 },
  { name: 'llm', x: 82, y: 30 },
  { name: 'db', x: 18, y: 78 },
  { name: 'ci', x: 82, y: 78 },
]

export function Workstation() {
  const reduce = useReducedMotion()
  const rootRef = useRef(null)
  const progress = useRef(0) // characters typed in the current file
  const [file, setFile] = useState(0)
  const [typed, setTyped] = useState(0)
  const [inView, setInView] = useState(false)
  const { code, out } = FILES[file]
  const lines = useMemo(() => code.split('\n').map(tokenize), [code])
  const count = reduce ? code.length : typed

  // Typing only runs while the editor is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting))
    io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduce || !inView) return
    let timer
    const tick = () => {
      if (progress.current < code.length) {
        progress.current = Math.min(code.length, progress.current + (code[progress.current] === ' ' ? 4 : 2))
        setTyped(progress.current)
        timer = setTimeout(tick, 14 + Math.random() * 18)
      } else {
        // Hold the finished file with its check showing, then open the next tab.
        timer = setTimeout(() => {
          progress.current = 0
          setTyped(0)
          setFile((f) => (f + 1) % FILES.length)
        }, HOLD_MS)
      }
    }
    timer = setTimeout(tick, progress.current === 0 ? 700 : 0)
    return () => clearTimeout(timer)
  }, [file, code, reduce, inView])

  const done = count >= code.length

  const rendered = visibleLines(lines, count).map((line, i) => (
    <div className="code__line" key={i}>
      <span className="code__ln" aria-hidden="true">
        {i + 1}
      </span>
      <span>
        {line.parts.map((tok, j) => (
          <span key={j} className={tok.c}>
            {tok.t}
          </span>
        ))}
        {line.caret && !done && <span className="caret" aria-hidden="true" />}
      </span>
    </div>
  ))

  return (
    <div className="ws" aria-hidden="true" ref={rootRef}>
      <div className="ws__glow" />
      <div className="ws__monitor">
        <div className="ws__bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="ws__tabs">
            {FILES.map((f, i) => (
              <span key={f.name} className={`ws__tab ${i === file ? 'is-active' : ''}`}>
                {f.name}
              </span>
            ))}
          </span>
        </div>
        <div className="ws__screen">
          <pre className="code" key={file}>
            {rendered}
          </pre>
          <div className={`ws__terminal ${done ? 'is-on' : ''}`}>
            <span className="tk-ok">✓</span> {out}
            <br />
            <span className="tk-ok">✓</span> docker compose up: services healthy
          </div>
        </div>
      </div>

      <div className="ws__side">
        <div className="ws__side-title">system</div>
        <svg viewBox="0 0 100 100" className="ws__map">
          {SERVICES.map((s) => (
            <line key={s.name} x1="50" y1="54" x2={s.x} y2={s.y} className={done ? 'is-live' : ''} />
          ))}
          <rect x="38" y="44" width="24" height="20" rx="4" className="ws__core" />
          <text x="50" y="57" textAnchor="middle">app</text>
          {SERVICES.map((s) => (
            <g key={s.name}>
              <rect x={s.x - 11} y={s.y - 8} width="22" height="15" rx="3" className="ws__node" />
              <text x={s.x} y={s.y + 2.5} textAnchor="middle">
                {s.name}
              </text>
            </g>
          ))}
        </svg>
        <div className="ws__stat">
          <span>providers</span>
          <strong>3</strong>
        </div>
        <div className="ws__stat">
          <span>fallback</span>
          <strong>on</strong>
        </div>
      </div>
      <div className="ws__desk" />
    </div>
  )
}
