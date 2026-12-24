import { useEffect, useRef } from 'react'

export type SignalMode = 'nominal' | 'inspect' | 'alert'

interface Prism3DCanvasProps {
  mode: SignalMode
}

interface Vec3 {
  x: number
  y: number
  z: number
}

interface Node3D extends Vec3 {
  id: string
  label: string
  tier: 'edge' | 'core' | 'vlan' | 'ai'
}

const NODES_3D: Node3D[] = [
  { id: 'wan', label: 'WAN', x: -1.35, y: -0.15, z: 0.35, tier: 'edge' },
  { id: 'fgt', label: 'FORTIGATE', x: -0.52, y: -0.1, z: 0.55, tier: 'core' },
  { id: 'cat', label: 'CAT-3750', x: 0.2, y: 0.0, z: 0.0, tier: 'core' },
  { id: 'soc', label: 'VLAN 10 SOC', x: 1.15, y: -0.78, z: -0.45, tier: 'vlan' },
  { id: 'dmz', label: 'VLAN 20 DMZ', x: 1.22, y: 0.02, z: 0.45, tier: 'vlan' },
  { id: 'tst', label: 'VLAN 30 TEST', x: 1.12, y: 0.78, z: -0.35, tier: 'vlan' },
  { id: 'ai', label: 'AI SOC AGENT', x: -0.42, y: 0.82, z: -0.58, tier: 'ai' },
]

const LINKS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
  [2, 5],
  [1, 3],
  [4, 3],
  [3, 6],
  [6, 0],
]

// Architectural 3D enclosing prism vertices
const PRISM_VERTS: Vec3[] = [
  { x: -1.55, y: -1.02, z: -0.95 },
  { x: 1.55, y: -1.02, z: -0.95 },
  { x: 1.55, y: 1.02, z: -0.95 },
  { x: -1.55, y: 1.02, z: -0.95 },
  { x: -1.55, y: -1.02, z: 0.95 },
  { x: 1.55, y: -1.02, z: 0.95 },
  { x: 1.55, y: 1.02, z: 0.95 },
  { x: -1.55, y: 1.02, z: 0.95 },
]

const PRISM_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]

export function Prism3DCanvas({ mode }: Prism3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rotRef = useRef({ yaw: -0.38, pitch: 0.24, velYaw: 0.0022, dragging: false, lastX: 0, lastY: 0 })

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

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(rect.width, 280)
      h = Math.max(rect.height, 260)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const project = (v: Vec3, yaw: number, pitch: number, cx: number, cy: number, scale: number) => {
      const cosY = Math.cos(yaw)
      const sinY = Math.sin(yaw)
      const cosP = Math.cos(pitch)
      const sinP = Math.sin(pitch)

      // Rotate around Y
      const x1 = v.x * cosY - v.z * sinY
      const z1 = v.x * sinY + v.z * cosY
      // Rotate around X
      const y2 = v.y * cosP - z1 * sinP
      const z2 = v.y * sinP + z1 * cosP

      const fov = 4.6
      const persp = fov / (fov + z2 + 1.6)
      return {
        x: cx + x1 * scale * persp,
        y: cy + y2 * scale * persp,
        z: z2,
        scale: persp,
      }
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)

      const rot = rotRef.current
      if (!reducedMotion && !rot.dragging) {
        const autoSpeed = mode === 'alert' ? 0.0042 : mode === 'inspect' ? 0.0014 : 0.0022
        rot.velYaw += (autoSpeed - rot.velYaw) * 0.04
        rot.yaw += rot.velYaw
      }

      // Subtle OLED oscilloscope reticle grid
      ctx.strokeStyle = 'rgba(242, 244, 248, 0.045)'
      ctx.lineWidth = 1
      const step = 36
      for (let gx = 0; gx < w; gx += step) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, h)
        ctx.stroke()
      }
      for (let gy = 0; gy < h; gy += step) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(w, gy)
        ctx.stroke()
      }

      // Shift 3D network center cleanly on desktop; center and fit with comfortable padding on mobile/tablet
      const isWide = w >= 920
      const cx = isWide ? w * 0.69 : w * 0.45
      const cy = isWide ? h * 0.44 : h * 0.43
      const scale = isWide
        ? Math.min(w * 0.22, h * 0.43)
        : Math.min(w * 0.23, h * 0.36)

      const accentColor =
        mode === 'alert' ? '#F87171' : mode === 'inspect' ? '#FBBF24' : '#4D79FF'
      const secondaryColor = mode === 'alert' ? '#FBBF24' : '#34D399'

      // Draw outer 3D bounding wireframe prism
      const pPrism = PRISM_VERTS.map((v) => project(v, rot.yaw, rot.pitch, cx, cy, scale))
      ctx.strokeStyle = 'rgba(166, 176, 194, 0.16)'
      ctx.lineWidth = 1
      for (const [a, b] of PRISM_EDGES) {
        ctx.beginPath()
        ctx.moveTo(pPrism[a].x, pPrism[a].y)
        ctx.lineTo(pPrism[b].x, pPrism[b].y)
        ctx.stroke()
      }

      // Project network nodes
      const pNodes = NODES_3D.map((n) => ({
        ...n,
        ...project(n, rot.yaw, rot.pitch, cx, cy, scale),
      }))

      // Draw 3D network links + moving packets
      LINKS.forEach(([a, b], idx) => {
        const na = pNodes[a]
        const nb = pNodes[b]
        const isThreatEdge = mode === 'alert' && (a === 5 || b === 5 || a === 6 || b === 6)

        ctx.strokeStyle = isThreatEdge
          ? 'rgba(248, 113, 113, 0.58)'
          : 'rgba(77, 121, 255, 0.36)'
        ctx.lineWidth = isThreatEdge ? 1.7 : 1.15
        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.stroke()

        if (!reducedMotion) {
          const speed = mode === 'alert' ? 0.0014 : 0.0007
          const t = ((time * speed) + idx * 0.17) % 1
          const px = na.x + (nb.x - na.x) * t
          const py = na.y + (nb.y - na.y) * t

          ctx.fillStyle = isThreatEdge ? '#F87171' : idx % 2 === 0 ? accentColor : secondaryColor
          ctx.beginPath()
          ctx.arc(px, py, isThreatEdge ? 2.8 : 2.1, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // Sort nodes back-to-front by Z depth for crisp 3D occlusion
      const sorted = [...pNodes].sort((a, b) => b.z - a.z)
      for (const node of sorted) {
        const r = Math.max(3.2, 5.2 * node.scale)
        const nodeColor =
          node.id === 'tst' && mode === 'alert'
            ? '#F87171'
            : node.tier === 'ai'
              ? '#FBBF24'
              : node.tier === 'core'
                ? '#4D79FF'
                : '#34D399'

        // Outer ring
        ctx.strokeStyle = nodeColor
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(node.x, node.y, r + 3.5, 0, Math.PI * 2)
        ctx.stroke()

        // Core dot
        ctx.fillStyle = nodeColor
        ctx.beginPath()
        ctx.arc(node.x, node.y, r * 0.65, 0, Math.PI * 2)
        ctx.fill()

        // Crisp OLED vector label (compact on narrow phones so right edge never clips)
        const shortLabel = w < 460 ? node.label.replace('VLAN ', 'V').replace(' AGENT', '') : node.label
        ctx.font = w < 460 ? '500 9px "IBM Plex Mono", monospace' : '500 10px "IBM Plex Mono", monospace'
        ctx.fillStyle = `rgba(242, 244, 248, ${Math.min(0.95, Math.max(0.45, node.scale + 0.15))})`
        ctx.fillText(shortLabel, node.x + r + 6, node.y + 3.5)
      }

      // Bottom Dual-Channel Oscilloscope Trace
      const waveY = h - 28
      const waveAmp = mode === 'alert' ? 11 : mode === 'inspect' ? 7 : 5
      const freq = mode === 'alert' ? 0.045 : 0.022
      const phase = reducedMotion ? 0 : time * (mode === 'alert' ? 0.006 : 0.0025)

      ctx.strokeStyle = 'rgba(242, 244, 248, 0.08)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(16, waveY)
      ctx.lineTo(w - 16, waveY)
      ctx.stroke()

      // Channel A
      ctx.strokeStyle = accentColor
      ctx.lineWidth = 1.35
      ctx.beginPath()
      for (let x = 16; x <= w - 16; x += 4) {
        const y =
          waveY +
          Math.sin(x * freq + phase) * waveAmp * Math.sin((x / w) * Math.PI) +
          Math.cos(x * freq * 2.1 - phase * 1.4) * (waveAmp * 0.35)
        if (x === 16) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Channel B
      ctx.strokeStyle = secondaryColor
      ctx.globalAlpha = 0.55
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 16; x <= w - 16; x += 6) {
        const y = waveY + Math.cos(x * freq * 0.75 - phase * 0.9) * (waveAmp * 0.65)
        if (x === 16) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const loop = (t: number) => {
      if (visible) draw(t)
      if (!reducedMotion) animId = window.requestAnimationFrame(loop)
    }

    const onPointerDown = (e: PointerEvent) => {
      rotRef.current.dragging = true
      rotRef.current.lastX = e.clientX
      rotRef.current.lastY = e.clientY
      canvas.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!rotRef.current.dragging) return
      const dx = e.clientX - rotRef.current.lastX
      const dy = e.clientY - rotRef.current.lastY
      rotRef.current.lastX = e.clientX
      rotRef.current.lastY = e.clientY
      rotRef.current.yaw += dx * 0.008
      rotRef.current.pitch = Math.max(-0.95, Math.min(0.95, rotRef.current.pitch + dy * 0.008))
      rotRef.current.velYaw = dx * 0.0025
      if (reducedMotion) draw(0)
    }

    const onPointerUp = (e: PointerEvent) => {
      rotRef.current.dragging = false
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 },
    )
    observer.observe(canvas)

    resize()
    if (reducedMotion) draw(0)
    else animId = window.requestAnimationFrame(loop)

    window.addEventListener('resize', resize)
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)

    return () => {
      window.cancelAnimationFrame(animId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
    }
  }, [mode])

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D wireframe of segmented SOC network topology — drag to rotate"
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  )
}
