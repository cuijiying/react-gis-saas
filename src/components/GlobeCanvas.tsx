import { useEffect, useRef } from 'react'

type City = { lon: number; lat: number; size: number }

const CITIES: City[] = [
  { lon: 116.4, lat: 39.9, size: 3.2 },
  { lon: 121.5, lat: 31.2, size: 2.6 },
  { lon: -74.0, lat: 40.7, size: 3 },
  { lon: -0.1, lat: 51.5, size: 2.8 },
  { lon: 139.7, lat: 35.7, size: 2.7 },
  { lon: 2.35, lat: 48.86, size: 2.4 },
  { lon: 103.8, lat: 1.35, size: 2.2 },
  { lon: -122.4, lat: 37.8, size: 2.5 },
  { lon: 151.2, lat: -33.9, size: 2.3 },
  { lon: 28.0, lat: -26.2, size: 2.1 },
  { lon: 77.2, lat: 28.6, size: 2.4 },
  { lon: -46.6, lat: -23.5, size: 2.3 },
  { lon: 37.6, lat: 55.8, size: 2.2 },
  { lon: 55.3, lat: 25.2, size: 2.1 },
]

const ARCS: Array<[City, City]> = [
  [CITIES[0], CITIES[2]],
  [CITIES[0], CITIES[4]],
  [CITIES[1], CITIES[6]],
  [CITIES[3], CITIES[5]],
  [CITIES[2], CITIES[7]],
  [CITIES[4], CITIES[8]],
  [CITIES[0], CITIES[10]],
  [CITIES[7], CITIES[11]],
  [CITIES[5], CITIES[12]],
  [CITIES[6], CITIES[13]],
]

function project(lon: number, lat: number, rot: number, cx: number, cy: number, r: number) {
  const lambda = ((lon + rot) * Math.PI) / 180
  const phi = (lat * Math.PI) / 180
  const x = r * Math.cos(phi) * Math.sin(lambda)
  const y = -r * Math.sin(phi)
  const z = r * Math.cos(phi) * Math.cos(lambda)
  return { x: cx + x, y: cy + y, z }
}

export function GlobeCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame = 0
    let rot = 20
    let raf = 0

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
      ctx.clearRect(0, 0, width, height)

      const cx = width * 0.52
      const cy = height * 0.48
      const r = Math.min(width, height) * 0.38

      const glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.55)
      glow.addColorStop(0, 'rgba(0,102,204,0.18)')
      glow.addColorStop(0.45, 'rgba(0,212,170,0.08)')
      glow.addColorStop(1, 'rgba(10,10,15,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, r * 1.55, 0, Math.PI * 2)
      ctx.fill()

      const sphere = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r)
      sphere.addColorStop(0, '#16324f')
      sphere.addColorStop(0.55, '#0c1a2c')
      sphere.addColorStop(1, '#071018')
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = sphere
      ctx.fill()
      ctx.strokeStyle = 'rgba(0,180,216,0.35)'
      ctx.lineWidth = 1.2
      ctx.stroke()

      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.clip()

      ctx.strokeStyle = 'rgba(0,180,216,0.18)'
      ctx.lineWidth = 0.8
      for (let lat = -60; lat <= 60; lat += 20) {
        ctx.beginPath()
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lon, lat, rot, cx, cy, r)
          if (p.z <= 0) continue
          lon === -180 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
        }
        ctx.stroke()
      }
      for (let lon = -180; lon < 180; lon += 20) {
        ctx.beginPath()
        let started = false
        for (let lat = -80; lat <= 80; lat += 4) {
          const p = project(lon, lat, rot, cx, cy, r)
          if (p.z <= 0) {
            started = false
            continue
          }
          if (!started) {
            ctx.moveTo(p.x, p.y)
            started = true
          } else ctx.lineTo(p.x, p.y)
        }
        ctx.stroke()
      }

      for (const [from, to] of ARCS) {
        const a = project(from.lon, from.lat, rot, cx, cy, r)
        const b = project(to.lon, to.lat, rot, cx, cy, r)
        if (a.z <= 0 && b.z <= 0) continue
        const mx = (a.x + b.x) / 2
        const my = (a.y + b.y) / 2 - Math.hypot(a.x - b.x, a.y - b.y) * 0.28
        const t = (Math.sin(frame / 70 + from.lon) + 1) / 2
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        grad.addColorStop(0, 'rgba(0,102,204,0.05)')
        grad.addColorStop(t, 'rgba(0,212,170,0.9)')
        grad.addColorStop(1, 'rgba(0,180,216,0.05)')
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.quadraticCurveTo(mx, my, b.x, b.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.4
        ctx.stroke()
      }

      for (const city of CITIES) {
        const p = project(city.lon, city.lat, rot, cx, cy, r)
        if (p.z <= 0) continue
        ctx.beginPath()
        ctx.arc(p.x, p.y, city.size + 4, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0,212,170,0.16)'
        ctx.fill()
        ctx.beginPath()
        ctx.arc(p.x, p.y, city.size, 0, Math.PI * 2)
        ctx.fillStyle = '#00D4AA'
        ctx.fill()
      }
      ctx.restore()

      rot += 0.12
      frame += 1
      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} className="h-full w-full" aria-hidden />
}
