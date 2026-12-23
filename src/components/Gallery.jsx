import { useEffect, useRef, useState } from 'react'
import { ChevronIcon, CloseIcon, ExpandIcon, PauseIcon, PlayIcon, ZoomIcon } from './Icons'

// Default viewer frame: the shape of the RAG web screenshots. A gallery can pass its own ratio.
const FRAME_RATIO = 1278 / 888
// The viewer is at most ~880px wide inside the case study.
const VIEWER_SIZES = '(min-width: 1024px) 880px, 100vw'

/**
 * One screenshot, sized to fit its container (a CSS size container) without cropping.
 * A demo item shows its poster until played; the GIF or video then covers the poster exactly,
 * with the browser bar baked into the recording cropped away. Nothing downloads before Play.
 */
function Media({ item, large = false, playing = false, eager = false, startAt, clipRef, onClick }) {
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const src = large ? (item.full ?? item.src) : item.src
  const width = large ? (item.fullWidth ?? item.width) : item.width
  const height = large ? (item.fullHeight ?? item.height) : item.height
  const demo = item.demo
  const video = demo?.kind === 'video'

  return (
    <span className="media" style={{ '--ratio': item.width / item.height, '--full-w': width }}>
      <img
        className="media__img"
        src={src}
        srcSet={large ? undefined : item.srcSet}
        sizes={!large && item.srcSet ? VIEWER_SIZES : undefined}
        width={width}
        height={height}
        alt={item.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onClick={onClick}
      />
      {demo && playing && (
        <span className={`media__clip ${ready ? 'is-ready' : ''}`}>
          {video ? (
            // Cropped with object-position rather than overflow, so the native controls stay whole.
            <video
              ref={clipRef}
              src={startAt ? `${demo.src}#t=${startAt.toFixed(1)}` : demo.src}
              width={demo.width}
              height={demo.height}
              aria-label={item.title}
              style={{ objectPosition: `50% ${(demo.top / (demo.top + demo.bottom)) * 100}%` }}
              muted
              autoPlay
              playsInline
              controls
              onLoadedData={() => setReady(true)}
              onError={() => setFailed(true)}
            />
          ) : (
            <img
              src={demo.src}
              width={demo.width}
              height={demo.height}
              alt=""
              style={{ marginTop: `${(-demo.top / demo.width) * 100}%` }}
              onLoad={() => setReady(true)}
              onError={() => setFailed(true)}
            />
          )}
          {!ready && (
            <span className="media__loading" role="status">
              {failed
                ? 'The demo did not load. Check your connection and try again.'
                : video
                  ? 'Loading the video…'
                  : 'Loading the demo…'}
            </span>
          )}
        </span>
      )}
    </span>
  )
}

function PlayButton({ demo, onPlay }) {
  return (
    <button type="button" className="media__play" onClick={onPlay}>
      <span className="media__play-icon">
        <PlayIcon width={22} height={22} />
      </span>
      <span>
        {demo.label ?? 'Play the demo'}
        <small>{[demo.length, demo.note, demo.size].filter(Boolean).join(', ')}</small>
      </span>
    </button>
  )
}

/** The product screens: a large framed screen with a strip of thumbnails to switch between them. */
export function ShotViewer({ items, ratio = FRAME_RATIO, onEnlarge }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const clipRef = useRef(null)
  const item = items[index]

  const select = (i) => {
    setIndex(i)
    setPlaying(false)
  }

  // A playing demo carries on in the lightbox (a video from the same moment) and stops here.
  const enlarge = () => {
    const play = playing ? { time: clipRef.current?.currentTime } : undefined
    setPlaying(false)
    onEnlarge(items, index, play)
  }

  return (
    <div className="viewer">
      <div className="screen__bezel viewer__bezel">
        <div className="viewer__display" style={{ aspectRatio: ratio }}>
          <Media key={item.src} item={item} eager playing={playing} clipRef={clipRef} onClick={enlarge} />
          {item.demo && !playing && <PlayButton demo={item.demo} onPlay={() => setPlaying(true)} />}
        </div>
      </div>

      {/* Controls sit under the screen, so they never cover the product's own buttons. */}
      <div className="viewer__caption">
        <p aria-live="polite">
          <strong>{item.title}</strong> {item.caption}
        </p>
        <div className="viewer__meta">
          <span className="viewer__count">
            {index + 1} / {items.length}
          </span>
          {item.demo && playing && (
            <button type="button" className="viewer__tool" onClick={() => setPlaying(false)}>
              <PauseIcon width={16} height={16} /> Stop
            </button>
          )}
          <button
            type="button"
            className="viewer__tool viewer__enlarge"
            onClick={enlarge}
            aria-label={`Enlarge: ${item.title}`}
          >
            <ExpandIcon width={16} height={16} /> Enlarge
          </button>
        </div>
      </div>

      <ul className="viewer__thumbs" aria-label="Product screens">
        {items.map((it, i) => (
          <li key={it.src}>
            <button type="button" className="viewer__thumb" aria-pressed={i === index} onClick={() => select(i)}>
              <span className="viewer__thumb-img">
                <img
                  src={it.thumb}
                  alt=""
                  width={240}
                  height={Math.round((240 * it.height) / it.width)}
                  loading="lazy"
                  decoding="async"
                />
                {it.demo && (
                  <span className="viewer__badge" aria-hidden="true">
                    <PlayIcon width={12} height={12} />
                  </span>
                )}
              </span>
              <span className="viewer__thumb-label">
                {it.title}
                {it.demo && (
                  <span className="sr-only">{it.demo.kind === 'video' ? ' (video)' : ' (animated demo)'}</span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A titled group of screenshots inside a case study: phone screens, diagrams or plain shots. */
export function ShotSection({ group, onEnlarge }) {
  return (
    <section className="case__block shots" aria-labelledby={`shots-${group.id}`}>
      <h3 id={`shots-${group.id}`}>{group.title}</h3>
      {group.text && <p className="shots__intro">{group.text}</p>}
      <ul className={`shots__list shots__list--${group.layout}`}>
        {group.items.map((item, i) => (
          <li
            key={item.src}
            className={item.wide ? 'is-wide' : undefined}
            style={group.layout === 'diagrams' ? { '--grow': item.width / item.height } : undefined}
          >
            <figure>
              {/* A demo opens straight into the lightbox and plays there; nothing downloads before the click. */}
              <button
                type="button"
                className={`shot shot--${group.layout}${item.demo ? ' shot--demo' : ''}`}
                onClick={() => onEnlarge(group.items, i, item.demo ? {} : undefined)}
                aria-label={item.demo ? `Play the demo: ${item.title}` : `Enlarge: ${item.title}`}
              >
                <img
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
                {item.demo ? (
                  <span className="shot__play" aria-hidden="true">
                    <PlayIcon width={20} height={20} />
                  </span>
                ) : (
                  <span className="shot__zoom" aria-hidden="true">
                    <ExpandIcon width={16} height={16} />
                  </span>
                )}
              </button>
              <figcaption>
                <strong>{item.title}</strong>
                {item.caption && <span>{item.caption}</span>}
                {item.demo && <span>{['Demo', item.demo.length, item.demo.size].filter(Boolean).join(', ')}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

const REDACTED = /(\[REDACTED_[A-Z_]+\])/

/** Marks the redaction tokens, so the reader sees exactly what was taken out. */
function withRedactions(text) {
  return text.split(REDACTED).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="sample__redacted">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

/**
 * Real excerpts, for a project with no screens to show: sample input and output, or source code.
 * steps: the items are one sequence, so they are numbered. An item with wrap is prose and wraps;
 * code keeps its lines and scrolls sideways.
 */
export function CodeSection({ group }) {
  const List = group.steps ? 'ol' : 'ul'
  return (
    <section className="case__block samples" aria-labelledby={`shots-${group.id}`}>
      <h3 id={`shots-${group.id}`}>{group.title}</h3>
      {group.text && <p className="shots__intro">{group.text}</p>}
      <List className={`samples__list${group.steps ? ' samples__list--steps' : ''}`}>
        {group.items.map((item, i) => {
          const titleId = `sample-${group.id}-${i}`
          return (
            <li key={item.title} className={item.wide ? 'is-wide' : undefined}>
              <figure className="sample">
                <figcaption className="sample__head">
                  <strong id={titleId}>{item.title}</strong>
                  {item.file && <code className="sample__file">{item.file}</code>}
                </figcaption>
                {/* focusable so a keyboard can scroll a long line */}
                <pre
                  className={`sample__code${item.wrap ? ' sample__code--wrap' : ''}`}
                  role="region"
                  aria-labelledby={titleId}
                  tabIndex={item.wrap ? undefined : 0}
                >
                  <code>{withRedactions(item.code)}</code>
                </pre>
                {item.caption && <p className="sample__caption">{item.caption}</p>}
              </figure>
            </li>
          )
        })}
      </List>
    </section>
  )
}

/** Full-screen view of one screenshot, with previous and next, and actual size for large diagrams. */
export function Lightbox({ box, onChange, onClose }) {
  const ref = useRef(null)
  const stageRef = useRef(null)
  const drag = useRef(null)
  const [zoom, setZoom] = useState(false)
  const [playing, setPlaying] = useState(false)

  const item = box ? box.items[box.index] : null
  const count = box ? box.items.length : 0
  const canZoom = Boolean(item?.fullWidth)
  // box.play: the demo was playing when it was enlarged, so it keeps playing here
  const isPlaying = playing || Boolean(box?.play)

  useEffect(() => {
    const dialog = ref.current
    if (box && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('.lightbox__close')?.focus()
    }
    if (!box && dialog.open) dialog.close()
  }, [box])

  useEffect(() => {
    const dialog = ref.current
    const handle = () => {
      setZoom(false)
      setPlaying(false)
      onClose()
    }
    dialog.addEventListener('close', handle)
    return () => dialog.removeEventListener('close', handle)
  }, [onClose])

  // Start actual size from the middle of the image.
  useEffect(() => {
    const stage = stageRef.current
    if (!zoom || !stage) return
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2
  }, [zoom])

  const go = (step) => {
    onChange((box.index + step + count) % count)
    setZoom(false)
    setPlaying(false)
  }

  const onKeyDown = (e) => {
    // On a focused video the arrow keys seek it.
    if (count < 2 || zoom || e.target instanceof HTMLMediaElement) return
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  // Drag to pan at actual size (touch already scrolls natively).
  const onPointerDown = (e) => {
    if (!zoom || e.pointerType !== 'mouse') return
    const stage = stageRef.current
    drag.current = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop, moved: false }
    stage.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true
    stageRef.current.scrollLeft = d.left - dx
    stageRef.current.scrollTop = d.top - dy
  }
  const onPointerUp = () => {
    if (drag.current) setTimeout(() => (drag.current = null), 0)
  }
  const onStageClick = (e) => {
    if (drag.current?.moved) return
    if (e.target === e.currentTarget) ref.current.close()
  }

  return (
    <dialog ref={ref} className="lightbox" aria-label={item ? item.title : 'Screenshot'} onKeyDown={onKeyDown}>
      {item && (
        <div className="lightbox__inner">
          <div className="lightbox__bar">
            <p className="lightbox__title">
              {item.title}
              {count > 1 && (
                <span>
                  {box.index + 1} of {count}
                </span>
              )}
            </p>
            <div className="lightbox__actions">
              {canZoom && (
                <button type="button" className="lightbox__btn" aria-pressed={zoom} onClick={() => setZoom((z) => !z)}>
                  <ZoomIcon out={zoom} width={18} height={18} /> {zoom ? 'Fit to screen' : 'Actual size'}
                </button>
              )}
              <button
                type="button"
                className="icon-btn lightbox__close"
                aria-label="Close"
                onClick={() => ref.current.close()}
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            className={`lightbox__stage ${zoom ? 'is-zoomed' : ''}`}
            data-lenis-prevent
            onClick={onStageClick}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <Media key={`${item.src}-${zoom}`} item={item} large eager playing={isPlaying} startAt={box.play?.time} />
            {item.demo && !isPlaying && <PlayButton demo={item.demo} onPlay={() => setPlaying(true)} />}
          </div>

          <div className="lightbox__foot">
            <p className="lightbox__caption">{item.caption ?? item.alt}</p>
            {count > 1 && (
              <div className="lightbox__nav">
                <button type="button" className="icon-btn" aria-label="Previous screenshot" onClick={() => go(-1)}>
                  <ChevronIcon dir="left" />
                </button>
                <button type="button" className="icon-btn" aria-label="Next screenshot" onClick={() => go(1)}>
                  <ChevronIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
