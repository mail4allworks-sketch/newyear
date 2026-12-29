import { useEffect, useRef, useState } from 'react'
import { sfx } from '../lib/sound'
import { config } from '../data/config'
const TIME = 25, GOAL = 15
export default function CatchGame() {
  const [state, setState] = useState('idle')
  const [hud, setHud] = useState({ score: 0, left: TIME })
  const canvas = useRef(null), basket = useRef(0.5)
  useEffect(() => {
    if (state !== 'play') return
    const c = canvas.current, g = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2)
    const W = c.clientWidth, H = c.clientHeight
    c.width = W * dpr; c.height = H * dpr; g.scale(dpr, dpr)
    let items = [], score = 0, last = performance.now(), spawn = 0, time = TIME, raf
    const key = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      basket.current = Math.min(1, Math.max(0, basket.current + (e.key === 'ArrowLeft' ? -0.1 : 0.1)))
    }
    window.addEventListener('keydown', key)
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now; time -= dt; spawn -= dt
      if (spawn <= 0) { spawn = 0.55; items.push({ x: 24 + Math.random() * (W - 48), y: -20, v: 130 + Math.random() * 90, e: ['❤️', '❤️', '🎁'][Math.floor(Math.random() * 3)] }) }
      const bx = 34 + basket.current * (W - 68), by = H - 34
      g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '30px serif'
      items = items.filter((it) => {
        it.y += it.v * dt
        if (Math.abs(it.x - bx) < 40 && Math.abs(it.y - by) < 28) { score++; sfx('pop'); return false }
        g.fillText(it.e, it.x, it.y); return it.y < H + 20
      })
      g.font = '52px serif'; g.fillText('🧺', bx, by)
      setHud((h) => (h.score === score && h.left === Math.ceil(time) ? h : { score, left: Math.ceil(time) }))
      if (time <= 0) { sfx('win'); setState('done'); return }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', key) }
  }, [state])
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); basket.current = Math.min(1, Math.max(0, (e.clientX - r.left - 34) / (r.width - 68))) }
  const start = () => { basket.current = 0.5; setHud({ score: 0, left: TIME }); setState('play') }
  return (
    <div className="text-center">
      <div className="mb-2 flex justify-between text-gold"><span>Pakde: {hud.score}</span><span>{hud.left}s</span></div>
      <div className="relative">
        <canvas ref={canvas} onPointerMove={move} onPointerDown={move} className="h-96 w-full touch-none rounded-2xl bg-black/30" aria-label="Catch falling hearts. Drag or use arrow keys." />
        {state !== 'play' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4">
            <p className="font-serif text-2xl">{state === 'idle' ? 'Ungli ghumao aur mera pyaar pakdo' : hud.score >= GOAL ? `${hud.score} pakde! Mera dil ab officially tumhara ❤️` : `${hud.score} pakde. Koi baat nahi, baaki bhi tumhara hi hai 💛`}</p>
            <button className="btn" onClick={start}>{state === 'idle' ? 'Shuru karo' : 'Phir se khelo'}</button>
          </div>
        )}
      </div>
      <p className="mt-2 text-sm opacity-70">{config.herName}, jeetne ke liye {GOAL} pakdo!</p>
    </div>
  )
}
