import { useEffect, useRef } from 'react'

interface AstrolabeCanvasProps {
  theme: 'dark' | 'light'
}

export function AstrolabeCanvas({ theme }: AstrolabeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId = 0
    let isVisible = true
    let width = 0
    let height = 0
    const pointer = { x: 0.72, y: 0.48, targetX: 0.72, targetY: 0.48 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(rect.width, 300)
      height = Math.max(rect.height, 400)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      const isDark = theme === 'dark'
      const chalkRgb = isDark ? '246, 243, 234' : '10, 26, 54'
      const brassRgb = isDark ? '232, 176, 92' : '159, 98, 16'

      pointer.x += (pointer.targetX - pointer.x) * 0.04
      pointer.y += (pointer.targetY - pointer.y) * 0.04

      // Anchor the astrolabe compass asymmetrically to the right on wide screens
      const cx = width * (width >= 900 ? 0.72 : 0.56) + (pointer.x - 0.5) * 26
      const cy = height * 0.48 + (pointer.y - 0.5) * 20
      const baseR = Math.min(width, height) * (width >= 900 ? 0.42 : 0.46)
      const angle = reducedMotion ? 0.18 : time * 0.00009

      // Subtle architectural crosshairs extending to canvas borders
      ctx.strokeStyle = `rgba(${chalkRgb}, ${isDark ? 0.08 : 0.075})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, cy)
      ctx.lineTo(width, cy)
      ctx.moveTo(cx, 0)
      ctx.lineTo(cx, height)
      ctx.stroke()

      // Concentric astrolabe drafting rings
      const rings = [0.36, 0.58, 0.78, 1.0, 1.18]
      rings.forEach((factor, idx) => {
        ctx.beginPath()
        ctx.arc(cx, cy, baseR * factor, 0, Math.PI * 2)
        ctx.strokeStyle =
          idx === 2
            ? `rgba(${brassRgb}, ${isDark ? 0.24 : 0.2})`
            : `rgba(${chalkRgb}, ${isDark ? 0.11 : 0.095})`
        ctx.lineWidth = idx === 2 ? 1.15 : 0.85
        if (idx === 1 || idx === 4) {
          ctx.setLineDash([4, 7])
        } else {
          ctx.setLineDash([])
        }
        ctx.stroke()
      })
      ctx.setLineDash([])

      // 360-degree drafting compass ticks on outer ring
      const outerR = baseR * 1.0
      for (let deg = 0; deg < 360; deg += 10) {
        const rad = (deg * Math.PI) / 180 + angle * 0.4
        const isMajor = deg % 30 === 0
        const inner = outerR - (isMajor ? 10 : 5)
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner)
        ctx.lineTo(cx + Math.cos(rad) * outerR, cy + Math.sin(rad) * outerR)
        ctx.strokeStyle = isMajor
          ? `rgba(${brassRgb}, ${isDark ? 0.42 : 0.34})`
          : `rgba(${chalkRgb}, ${isDark ? 0.16 : 0.14})`
        ctx.lineWidth = isMajor ? 1.2 : 0.8
        ctx.stroke()
      }

      // Twin interlocked Moroccan Rub el Hizb octagram squares
      const drawSquare = (radius: number, rot: number, stroke: string, lw: number) => {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(rot)
        ctx.strokeStyle = stroke
        ctx.lineWidth = lw
        ctx.strokeRect(-radius, -radius, radius * 2, radius * 2)
        ctx.restore()
      }

      const octR = baseR * 0.56
      drawSquare(octR, angle, `rgba(${brassRgb}, ${isDark ? 0.34 : 0.28})`, 1.2)
      drawSquare(octR, angle + Math.PI / 4, `rgba(${chalkRgb}, ${isDark ? 0.2 : 0.16})`, 1.05)

      const innerOctR = baseR * 0.31
      drawSquare(innerOctR, -angle * 1.35, `rgba(${chalkRgb}, ${isDark ? 0.16 : 0.14})`, 0.9)
      drawSquare(innerOctR, -angle * 1.35 + Math.PI / 4, `rgba(${brassRgb}, ${isDark ? 0.24 : 0.2})`, 0.9)

      // Orbital brass-gold packet arcs gliding cleanly along ring 0.78 & 1.0
      const arcR1 = baseR * 0.78
      const arcStart1 = angle * 4.2
      ctx.beginPath()
      ctx.arc(cx, cy, arcR1, arcStart1, arcStart1 + 0.55)
      ctx.strokeStyle = `rgba(${brassRgb}, ${isDark ? 0.82 : 0.65})`
      ctx.lineWidth = 2
      ctx.stroke()

      const px1 = cx + Math.cos(arcStart1 + 0.55) * arcR1
      const py1 = cy + Math.sin(arcStart1 + 0.55) * arcR1
      ctx.fillStyle = `rgba(${brassRgb}, 0.95)`
      ctx.beginPath()
      ctx.arc(px1, py1, 3, 0, Math.PI * 2)
      ctx.fill()

      const arcR2 = baseR * 1.0
      const arcStart2 = -angle * 3.1 + 2.4
      ctx.beginPath()
      ctx.arc(cx, cy, arcR2, arcStart2, arcStart2 + 0.36)
      ctx.strokeStyle = `rgba(${brassRgb}, ${isDark ? 0.58 : 0.45})`
      ctx.lineWidth = 1.6
      ctx.stroke()
    }

    const loop = (t: number) => {
      if (isVisible) draw(t)
      if (!reducedMotion) {
        animId = window.requestAnimationFrame(loop)
      }
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      pointer.targetX = (e.clientX - rect.left) / rect.width
      pointer.targetY = (e.clientY - rect.top) / rect.height
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 },
    )
    observer.observe(canvas)

    resize()
    if (reducedMotion) {
      draw(0)
    } else {
      animId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      window.cancelAnimationFrame(animId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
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
