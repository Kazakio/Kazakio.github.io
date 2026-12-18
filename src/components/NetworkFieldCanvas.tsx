import { useEffect, useRef } from 'react'

interface NetworkFieldCanvasProps {
  theme: 'dark' | 'light'
}

interface NodePoint {
  x: number
  y: number
  baseX: number
  baseY: number
  vx: number
  vy: number
  phase: number
}

interface SignalPulse {
  a: number
  b: number
  progress: number
  speed: number
}

export function NetworkFieldCanvas({ theme }: NetworkFieldCanvasProps) {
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
    let nodes: NodePoint[] = []
    let pulses: SignalPulse[] = []
    const pointer = { x: -9999, y: -9999 }

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(rect.width, 300)
      height = Math.max(rect.height, 360)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Structured sparse architectural lattice with organic jitter
      const cols = width < 640 ? 5 : width < 1024 ? 8 : 11
      const rows = width < 640 ? 4 : 6
      const padX = width * 0.06
      const padY = height * 0.08
      const stepX = (width - padX * 2) / Math.max(cols - 1, 1)
      const stepY = (height - padY * 2) / Math.max(rows - 1, 1)

      nodes = []
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (Math.sin(r * 13.7 + c * 7.3) * 0.28) * stepX
          const jitterY = (Math.cos(r * 5.1 + c * 11.9) * 0.28) * stepY
          const bx = padX + c * stepX + jitterX
          const by = padY + r * stepY + jitterY
          nodes.push({
            x: bx,
            y: by,
            baseX: bx,
            baseY: by,
            vx: (Math.sin(r + c * 2) * 0.14),
            vy: (Math.cos(r * 2 + c) * 0.14),
            phase: r * 0.9 + c * 0.6,
          })
        }
      }

      pulses = []
    }

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      const isDark = theme === 'dark'
      const lineRgb = isDark ? '242, 240, 235' : '18, 18, 17'
      const accentRgb = isDark ? '255, 77, 28' : '217, 56, 14'
      const maxDist = width < 640 ? 150 : 195
      const t = time * 0.00045

      // Update positions gently
      if (!reducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          const driftX = Math.sin(t + n.phase) * 10
          const driftY = Math.cos(t * 0.85 + n.phase * 1.3) * 8
          let targetX = n.baseX + driftX
          let targetY = n.baseY + driftY

          const dx = pointer.x - targetX
          const dy = pointer.y - targetY
          const dist = Math.hypot(dx, dy)
          if (dist < 180 && dist > 1) {
            const pull = (1 - dist / 180) * 18
            targetX += (dx / dist) * pull
            targetY += (dy / dist) * pull
          }

          n.x += (targetX - n.x) * 0.08
          n.y += (targetY - n.y) * 0.08
        }
      }

      // Draw crisp monochrome connecting vectors
      const activePairs: Array<[number, number]> = []
      ctx.lineWidth = 0.75
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const d = Math.hypot(dx, dy)
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (isDark ? 0.17 : 0.14)
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
            if (activePairs.length < 48) activePairs.push([i, j])
          }
        }
      }

      // Spawn rare signal pulses along active vectors
      if (!reducedMotion && activePairs.length > 0 && pulses.length < 4 && Math.random() < 0.035) {
        const pair = activePairs[Math.floor(Math.random() * activePairs.length)]
        pulses.push({
          a: pair[0],
          b: pair[1],
          progress: 0,
          speed: 0.008 + Math.random() * 0.009,
        })
      }

      // Render signal pulses (International Orange fiber packets)
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p]
        const nA = nodes[pulse.a]
        const nB = nodes[pulse.b]
        if (!nA || !nB) {
          pulses.splice(p, 1)
          continue
        }

        const x = nA.x + (nB.x - nA.x) * pulse.progress
        const y = nA.y + (nB.y - nA.y) * pulse.progress
        const tailP = Math.max(0, pulse.progress - 0.18)
        const tx = nA.x + (nB.x - nA.x) * tailP
        const ty = nA.y + (nB.y - nA.y) * tailP

        ctx.strokeStyle = `rgba(${accentRgb}, 0.55)`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(x, y)
        ctx.stroke()

        ctx.fillStyle = `rgba(${accentRgb}, 0.92)`
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fill()

        pulse.progress += pulse.speed
        if (pulse.progress >= 1) {
          pulses.splice(p, 1)
        }
      }

      // Subtle architectural crosshairs on nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const cursorNear = Math.hypot(pointer.x - n.x, pointer.y - n.y) < 120
        ctx.fillStyle = cursorNear
          ? `rgba(${accentRgb}, 0.85)`
          : `rgba(${lineRgb}, ${isDark ? 0.24 : 0.22})`
        ctx.fillRect(n.x - 1, n.y - 1, 2, 2)
      }
    }

    const loop = (time: number) => {
      if (isVisible) {
        drawFrame(time)
      }
      if (!reducedMotion) {
        animId = window.requestAnimationFrame(loop)
      }
    }

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }

    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    setup()
    if (reducedMotion) {
      drawFrame(0)
    } else {
      animId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('resize', setup)
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('mouseleave', onPointerLeave)

    return () => {
      window.cancelAnimationFrame(animId)
      observer.disconnect()
      window.removeEventListener('resize', setup)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('mouseleave', onPointerLeave)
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
