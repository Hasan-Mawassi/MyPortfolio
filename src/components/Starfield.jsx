import { useEffect, useRef } from 'react'

// A fixed starfield behind the whole site: slow-drifting stars, joined by faint lines when they are close,
// and reaching toward the pointer. It shifts slightly with scroll for depth.
const LINK = 140 // px: stars closer than this are joined
const REACH = 180 // px: stars within this distance of the pointer link to it
const DENSITY = 12000 // one star per this many px² of screen
const TEAL = '51, 225, 181'
const WHITE = '228, 241, 238'

export function Starfield() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -1e4, y: -1e4 }
    let w = 0
    let h = 0
    let stars = []
    let raf = 0

    const make = (n) =>
      Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() < 0.12 ? 1.5 + Math.random() * 0.8 : 0.6 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        teal: Math.random() < 0.35,
      }))

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const shift = reduce ? 0 : window.scrollY * 0.05
      const pts = stars.map((s) => ({ s, x: s.x, y: (((s.y - shift) % h) + h) % h }))

      ctx.lineWidth = 1
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > LINK * LINK) continue
          ctx.strokeStyle = `rgba(${TEAL}, ${(1 - Math.sqrt(d2) / LINK) * 0.24})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
        const px = a.x - pointer.x
        const py = a.y - pointer.y
        const pd = Math.sqrt(px * px + py * py)
        if (pd < REACH) {
          ctx.strokeStyle = `rgba(${TEAL}, ${(1 - pd / REACH) * 0.4})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
        }
      }

      for (const { s, x, y } of pts) {
        const glow = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * 0.0014 + s.phase)
        if (s.r > 1.4) {
          ctx.fillStyle = `rgba(${TEAL}, ${0.12 * glow})`
          ctx.beginPath()
          ctx.arc(x, y, s.r * 4, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(${s.teal ? TEAL : WHITE}, ${0.75 * glow})`
        ctx.beginPath()
        ctx.arc(x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const resize = () => {
      const pw = w
      const ph = h
      w = canvas.clientWidth
      h = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.round(Math.min(120, Math.max(36, (w * h) / DENSITY)))
      if (!stars.length || !pw || !ph) {
        stars = make(target)
      } else {
        for (const s of stars) {
          s.x *= w / pw
          s.y *= h / ph
        }
        if (stars.length < target) stars.push(...make(target - stars.length))
        else stars.length = target
      }
      if (reduce) draw(0)
    }

    const step = (t) => {
      for (const s of stars) {
        s.x += s.vx
        s.y += s.vy
        if (s.x < 0) s.x += w
        else if (s.x > w) s.x -= w
        if (s.y < 0) s.y += h
        else if (s.y > h) s.y -= h
      }
      draw(t)
      raf = requestAnimationFrame(step)
    }

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    const onLeave = () => {
      pointer.x = -1e4
      pointer.y = -1e4
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      raf = requestAnimationFrame(step)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="starfield" aria-hidden="true" />
}
