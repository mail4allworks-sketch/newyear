import { useMemo } from 'react'
export function Sparkles({ count = 45 }) {
  const flakes = useMemo(() => Array.from({ length: count }, (_, i) => {
    const s = 2 + Math.random() * 4
    return <span key={i} className="spark" style={{ left: `${Math.random() * 100}%`, width: s, height: s, opacity: 0.25 + Math.random() * 0.5, '--drift': `${Math.random() * 80 - 40}px`, animationDuration: `${8 + Math.random() * 12}s`, animationDelay: `${-Math.random() * 20}s` }} />
  }), [count])
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-30">{flakes}</div>
}
const C = ['#f3d58c', '#e5626f', '#8fd3a8', '#f7efe0']
export function Lights() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex justify-between border-t border-gold/30 px-2">
      {Array.from({ length: 18 }, (_, i) => <span key={i} className="bulb" style={{ background: C[i % 4], boxShadow: `0 0 12px 4px ${C[i % 4]}88`, animationDelay: `${i * 0.23}s`, marginTop: i % 2 ? 10 : 4 }} />)}
    </div>
  )
}
