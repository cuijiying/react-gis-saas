import { useEffect, useRef } from 'react'

const HOTSPOTS = [
  { x: 0.22, y: 0.38, r: 90, a: 0.55 },
  { x: 0.48, y: 0.42, r: 120, a: 0.7 },
  { x: 0.63, y: 0.28, r: 70, a: 0.45 },
  { x: 0.78, y: 0.55, r: 100, a: 0.5 },
  { x: 0.35, y: 0.68, r: 80, a: 0.4 },
  { x: 0.12, y: 0.6, r: 60, a: 0.35 },
]

export function HeatmapCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0
    let t = 0

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.round(width * dpr))
      const h = Math.max(1, Math.round(height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#161922'
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(30,34,48,0.9)'
      ctx.lineWidth = 1
      for (let x = 0; x < width; x += 28) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += 28) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      ctx.globalCompositeOperation = 'lighter'
      HOTSPOTS.forEach((spot, i) => {
        const pulse = 0.75 + Math.sin(t / 40 + i) * 0.25
        const gx = ctx.createRadialGradient(
          width * spot.x,
          height * spot.y,
          0,
          width * spot.x,
          height * spot.y,
          spot.r * pulse,
        )
        gx.addColorStop(0, `rgba(0,212,170,${0.55 * spot.a})`)
        gx.addColorStop(0.35, `rgba(0,102,204,${0.35 * spot.a})`)
        gx.addColorStop(1, 'rgba(0,102,204,0)')
        ctx.fillStyle = gx
        ctx.beginPath()
        ctx.arc(width * spot.x, height * spot.y, spot.r * pulse, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalCompositeOperation = 'source-over'
      t += 1
      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} className="h-full w-full rounded-[11px]" />
}
