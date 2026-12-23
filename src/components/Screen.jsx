import { useEffect, useRef, useState } from 'react'
import { ProjectPreview } from './ProjectPreview'

const DESIGN_WIDTH = 480 // the drawn preview is laid out at 480×300 and scaled to fit its screen

/** What a project's screen shows: the real screenshot when there is one, otherwise the drawn preview. */
export function ScreenContent({ project, eager = false }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / DESIGN_WIDTH))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  if (project.screenshot) {
    // A plain path, or { src, srcSet, width, height, alt, fit, background } for screenshots that are not 16:10.
    const shot = typeof project.screenshot === 'string' ? { src: project.screenshot } : project.screenshot
    return (
      <img
        className="screen__shot"
        src={shot.src}
        srcSet={shot.srcSet}
        sizes={shot.srcSet ? '(min-width: 1200px) 640px, (min-width: 700px) 56vw, 90vw' : undefined}
        width={shot.width}
        height={shot.height}
        alt={shot.alt ?? `${project.name} screenshot`}
        style={shot.fit ? { objectFit: shot.fit, background: shot.background } : undefined}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    )
  }

  return (
    <span className="screen__fit" ref={ref}>
      <span className="screen__canvas" style={{ transform: `scale(${scale})` }}>
        <ProjectPreview type={project.preview} />
      </span>
    </span>
  )
}
