import { useEffect, useRef } from 'react'

interface ObsidianFiberStageProps {
  theme: 'dark' | 'light'
}

interface Conduit {
  pts: Array<{ x: number; y: number }>
  progress: number
  speed: number
  isEmerald: boolean
  tailLen: number
}

export function ObsidianFiberStage({ theme }: ObsidianFiberStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Skip heavy continuous canvas loop on compact mobile viewports for 100/100 mobile perf
    if (window.innerWidth < 768) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId = 0
    let visible = true
    let w = 0
    let h = 0
    let conduits: Conduit[] = []
    const pointer = { x: -999, y: -999, active: false }

    const buildConduits = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(rect.width, 320)
      h = Math.max(rect.height, 460)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      conduits = [
        {
          pts: [
            { x: 0, y: h * 0.14 },
            { x: w * 0.24, y: h * 0.14 },
            { x: w * 0.30, y: h * 0.22 },
            { x: w * 0.72, y: h * 0.22 },
            { x: w * 0.78, y: h * 0.12 },
            { x: w, y: h * 0.12 },
          ],
          progress: 0.08,
          speed: 0.0019,
          isEmerald: false,
          tailLen: 0.075,
        },
        {
          pts: [
            { x: w, y: h * 0.44 },
            { x: w * 0.66, y: h * 0.44 },
            { x: w * 0.59, y: h * 0.34 },
            { x: w * 0.34, y: h * 0.34 },
            { x: w * 0.27, y: h * 0.46 },
            { x: 0, y: h * 0.46 },
          ],
          progress: 0.48,
          speed: 0.0015,
          isEmerald: true,
          tailLen: 0.065,
        },
        {
          pts: [
            { x: w * 0.09, y: 0 },
            { x: w * 0.09, y: h * 0.62 },
            { x: w * 0.17, y: h * 0.72 },
            { x: w * 0.58, y: h * 0.72 },
            { x: w * 0.65, y: h * 0.84 },
            { x: w, y: h * 0.84 },
          ],
          progress: 0.26,
          speed: 0.0016,
          isEmerald: false,
          tailLen: 0.07,
        },
        {
          pts: [
            { x: w * 0.91, y: 0 },
            { x: w * 0.91, y: h * 0.64 },
            { x: w * 0.82, y: h * 0.76 },
            { x: w * 0.42, y: h * 0.76 },
            { x: w * 0.35, y: h * 0.88 },
            { x: 0, y: h * 0.88 },
          ],
          progress: 0.74,
          speed: 0.0013,
          isEmerald: false,
          tailLen: 0.06,
        },
      ]
    }

    const pointAlongPath = (pts: Array<{ x: number; y: number }>, t: number) => {
      const clamped = Math.max(0, Math.min(1, t))
      const segs: number[] = []
      let total = 0
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y)
        segs.push(len)
        total += len
      }
      let target = clamped * total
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

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const rx = e.clientX - rect.left
      const ry = e.clientY - rect.top
      if (rx >= 0 && rx <= rect.width && ry >= 0 && ry <= rect.height) {
        pointer.x = rx
        pointer.y = ry
        pointer.active = true
      } else {
        pointer.active = false
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const isDark = theme === 'dark'

      // Cursor-reactive smoked-glass liquid-silver spotlight
      if (pointer.active) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260)
        if (isDark) {
          glow.addColorStop(0, 'rgba(228, 234, 245, 0.11)')
          glow.addColorStop(0.45, 'rgba(186, 230, 253, 0.04)')
          glow.addColorStop(1, 'rgba(5, 6, 8, 0)')
        } else {
          glow.addColorStop(0, 'rgba(15, 23, 42, 0.065)')
          glow.addColorStop(1, 'rgba(242, 244, 247, 0)')
        }
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, w, h)
      }

      const lineStroke = isDark ? 'rgba(228, 234, 245, 0.085)' : 'rgba(12, 17, 26, 0.075)'

      for (const c of conduits) {
        // Base engraved optical conduit
        ctx.strokeStyle = lineStroke
        ctx.lineWidth = 1
        ctx.beginPath()
        c.pts.forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y)
          else ctx.lineTo(p.x, p.y)
        })
        ctx.stroke()

        // Architectural optical junction nodes (illuminate smoothly near cursor)
        for (let i = 1; i < c.pts.length - 1; i++) {
          const p = c.pts[i]
          const dist = pointer.active ? Math.hypot(p.x - pointer.x, p.y - pointer.y) : 999
          const boost = dist < 210 ? (1 - dist / 210) * 0.55 : 0

          ctx.fillStyle = isDark
            ? `rgba(228, 234, 245, ${(0.22 + boost).toFixed(2)})`
            : `rgba(12, 17, 26, ${(0.18 + boost * 0.6).toFixed(2)})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, 2 + boost * 1.4, 0, Math.PI * 2)
          ctx.fill()

          if (boost > 0.08) {
            ctx.strokeStyle = isDark
              ? `rgba(228, 234, 245, ${(boost * 0.55).toFixed(2)})`
              : `rgba(12, 17, 26, ${(boost * 0.35).toFixed(2)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.arc(p.x, p.y, 7 + boost * 4, 0, Math.PI * 2)
            ctx.stroke()
          }
        }

        // Gliding optical laser-silver / emerald fiber packet with gradient tail
        const head = pointAlongPath(c.pts, c.progress)
        const tail = pointAlongPath(c.pts, Math.max(0, c.progress - c.tailLen))
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y)

        if (c.isEmerald) {
          grad.addColorStop(0, isDark ? 'rgba(52, 211, 153, 0)' : 'rgba(5, 150, 105, 0)')
          grad.addColorStop(1, isDark ? 'rgba(52, 211, 153, 0.72)' : 'rgba(5, 150, 105, 0.45)')
        } else {
          grad.addColorStop(0, isDark ? 'rgba(228, 234, 245, 0)' : 'rgba(12, 17, 26, 0)')
          grad.addColorStop(0.6, isDark ? 'rgba(186, 230, 253, 0.38)' : 'rgba(15, 23, 42, 0.24)')
          grad.addColorStop(1, isDark ? 'rgba(255, 255, 255, 0.85)' : 'rgba(12, 17, 26, 0.52)')
        }

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.7
        ctx.beginPath()
        ctx.moveTo(tail.x, tail.y)
        ctx.lineTo(head.x, head.y)
        ctx.stroke()

        // Specular optical packet head
        ctx.fillStyle = c.isEmerald
          ? isDark
            ? 'rgba(52, 211, 153, 0.9)'
            : 'rgba(5, 150, 105, 0.65)'
          : isDark
            ? 'rgba(255, 255, 255, 0.92)'
            : 'rgba(12, 17, 26, 0.62)'
        ctx.beginPath()
        ctx.arc(head.x, head.y, 2.2, 0, Math.PI * 2)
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

    let startTimer = 0
    if (reducedMotion) {
      buildConduits()
      draw()
    } else {
      startTimer = window.setTimeout(() => {
        buildConduits()
        animId = window.requestAnimationFrame(loop)
      }, 650)
    }

    window.addEventListener('resize', buildConduits)
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    return () => {
      window.clearTimeout(startTimer)
      window.cancelAnimationFrame(animId)
      observer.disconnect()
      window.removeEventListener('resize', buildConduits)
      window.removeEventListener('mousemove', onPointerMove)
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
