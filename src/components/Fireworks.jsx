import { useEffect, useRef } from 'react'
export default function Fireworks() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, g = c.getContext('2d')
    let bits = [], wait = 0, raf, last = performance.now()
    const size = () => { c.width = c.clientWidth; c.height = c.clientHeight }
    size(); window.addEventListener('resize', size)
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now; wait -= dt
      if (wait <= 0) {
        wait = 0.9 + Math.random()
        const x = c.width * (0.1 + Math.random() * 0.8), y = c.height * (0.08 + Math.random() * 0.4)
        const color = ['#f3d58c', '#ff7aa8', '#9ad7ff', '#c9a0ff'][Math.floor(Math.random() * 4)]
        for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, v = 50 + Math.random() * 90; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1.3, color }) }
      }
      g.clearRect(0, 0, c.width, c.height)
      bits = bits.filter((p) => (p.life -= dt) > 0)
      for (const p of bits) { p.vy += 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = Math.min(p.life, 1); g.fillStyle = p.color; g.beginPath(); g.arc(p.x, p.y, 2, 0, 7); g.fill() }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 h-full w-full" />
}
