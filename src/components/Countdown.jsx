import { useEffect, useState } from 'react'
const TARGET = new Date(2027, 0, 1).getTime() // midnight on her phone
export default function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const s = Math.floor((TARGET - now) / 1000)
  if (s <= 0) return <p className="mt-5 font-serif text-3xl text-gold">🎆 Happy New Year 2027! 🎆</p>
  const parts = [['days', Math.floor(s / 86400)], ['hrs', Math.floor(s / 3600) % 24], ['min', Math.floor(s / 60) % 60], ['sec', s % 60]]
  return (
    <div className="mt-5 flex justify-center gap-2" role="timer" aria-label="Countdown to 2027">
      {parts.map(([l, v]) => <div key={l} className="glass w-16 rounded-2xl py-2"><b className="block font-serif text-3xl tabular-nums">{String(v).padStart(2, '0')}</b><span className="text-[11px] text-gold">{l}</span></div>)}
    </div>
  )
}
