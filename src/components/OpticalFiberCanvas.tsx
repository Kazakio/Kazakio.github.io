import { useEffect, useRef } from 'react'

interface OpticalFiberCanvasProps {
  theme: 'dark' | 'light'
}

interface Conduit {
  pts: Array<{ x: number; y: number }>
  progress: number
  speed: number
  isEmerald: boolean
}

export function OpticalFiberCanvas({ theme }: OpticalFiberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId = 0
    let visible = true
    let w = 0
    let h = 0
    let conduits: Conduit[] = []

    const buildConduits = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(rect.width, 320)
      h = Math.max(rect.height, 420)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Clean architectural 45-degree chamfered optical fiber paths spanning the open canvas
      conduits = [
        {
          pts: [
            { x: 0, y: h * 0.16 },
            { x: w * 0.28, y: h * 0.16 },
            { x: w * 0.34, y: h * 0.24 },
            { x: w, y: h * 0.24 },
          ],
          progress: 0.12,
          speed: 0.0018,
          isEmerald: false,
        },
        {
          pts: [
            { x: w, y: h * 0.42 },
            { x: w * 0.68, y: h * 0.42 },
            { x: w * 0.62, y: h * 0.34 },
            { x: w * 0.38, y: h * 0.34 },
            { x: w * 0.32, y: h * 0.44 },
            { x: 0, y: h * 0.44 },
          ],
          progress: 0.54,
          speed: 0.0014,
          isEmerald: true,
        },
        {
          pts: [
            { x: w * 0.14, y: 0 },
            { x: w * 0.14, y: h * 0.56 },
            { x: w * 0.22, y: h * 0.66 },
            { x: w, y: h * 0.66 },
          ],
          progress: 0.35,
          speed: 0.0015,
          isEmerald: false,
        },
        {
          pts: [
            { x: w * 0.84, y: 0 },
            { x: w * 0.84, y: h * 0.72 },
            { x: w * 0.76, y: h * 0.84 },
            { x: 0, y: h * 0.84 },
          ],
          progress: 0.78,
          speed: 0.0012,
          isEmerald: false,
        },
      ]
    }

    const pointAlongPath = (pts: Array<{ x: number; y: number }>, t: number) => {
      const segs: number[] = []
      let total = 0
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y)
        segs.push(len)
        total += len
      }
      let target = t * total
      for (let i = 0; i < segs.length; i++) {
        if (target <= segs[i] || i === segs.length - 1) {
          const local = segs[i] > 0 ? target / segs[i] : 0
          return {
            x: pts[i].x + (pts[i + 1].x - pts[i].x) * local,
            y: pts[i].y + (pts[i + 1].y - pts[i].y) * local,
          }
        }
        target -= segs[i]
      }
      return pts[0]
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const isDark = theme === 'dark'
      const lineStroke = isDark ? 'rgba(180, 193, 217, 0.075)' : 'rgba(12, 18, 32, 0.055)'
      const sapphire = isDark ? 'rgba(92, 133, 255, 0.48)' : 'rgba(27, 75, 255, 0.34)'
      const emerald = isDark ? 'rgba(52, 211, 153, 0.48)' : 'rgba(5, 150, 105, 0.34)'

      for (const c of conduits) {
        // Subtle fiber conduit line
        ctx.strokeStyle = lineStroke
        ctx.lineWidth = 1
        ctx.beginPath()
        c.pts.forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y)
          else ctx.lineTo(p.x, p.y)
        })
        ctx.stroke()

        // Tiny architectural junction dots at bends
        for (let i = 1; i < c.pts.length - 1; i++) {
          ctx.fillStyle = isDark ? 'rgba(92, 133, 255, 0.25)' : 'rgba(27, 75, 255, 0.22)'
          ctx.beginPath()
          ctx.arc(c.pts[i].x, c.pts[i].y, 2, 0, Math.PI * 2)
          ctx.fill()
        }

        // Gliding optical light packet
        const head = pointAlongPath(c.pts, c.progress)
        const tail = pointAlongPath(c.pts, Math.max(0, c.progress - 0.045))
        const color = c.isEmerald ? emerald : sapphire

        ctx.strokeStyle = color
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(tail.x, tail.y)
        ctx.lineTo(head.x, head.y)
        ctx.stroke()

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(head.x, head.y, 2.3, 0, Math.PI * 2)
        ctx.fill()

        if (!reducedMotion) {
          c.progress = (c.progress + c.speed) % 1
        }
      }
    }

    const loop = () => {
      if (visible) draw()
      if (!reducedMotion) animId = window.requestAnimationFrame(loop)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 },
    )
    observer.observe(canvas)

    buildConduits()
    if (reducedMotion) draw()
    else animId = window.requestAnimationFrame(loop)

    window.addEventListener('resize', buildConduits)
    return () => {
      window.cancelAnimationFrame(animId)
      observer.disconnect()
      window.removeEventListener('resize', buildConduits)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
