import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift } from 'lucide-react'
import { Burst } from '../components/ui'
import { sfx } from '../lib/sound'
import { config } from '../data/config'

export function Likely() {
  const { q, reactions } = config.likely
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [tally, setTally] = useState({})
  const done = i >= q.length
  const names = [config.herName, config.myName, 'Dono']
  if (done) return (
    <div className="text-center"><h3 className="font-serif text-3xl text-gold">Official faisla</h3>
      {names.map((n) => <p key={n} className="mt-2 text-lg">{n}: {tally[n] || 0}</p>)}
      <p className="mt-3 font-hand text-2xl">Guilty ho ya nahi, meri favourite partner-in-crime tum hi ho.</p>
      <button className="btn mt-4" onClick={() => { setI(0); setTally({}); setPick(null) }}>Phir se khelo</button></div>
  )
  return (
    <div className="text-center">
      <p className="text-sm text-gold">Kaun zyada karega ye… ({i + 1}/{q.length})</p>
      <h3 className="my-4 min-h-16 font-serif text-3xl">{q[i]}?</h3>
      <div className="grid grid-cols-3 gap-2">{names.map((n) => <button key={n} disabled={!!pick} onClick={() => { sfx('pop'); setPick(n); setTally({ ...tally, [n]: (tally[n] || 0) + 1 }) }} className={`opt !text-center ${pick === n ? 'on' : ''}`}>{n}</button>)}</div>
      {pick && <><p className="mt-4 font-hand text-2xl text-gold">{reactions[i % reactions.length]}</p><button className="btn mt-3" onClick={() => { setPick(null); setI(i + 1); if (i + 1 === q.length) sfx('win') }}>Aage</button></>}
    </div>
  )
}

export function Gifts() {
  const [open, setOpen] = useState(null)
  return (
    <div className="text-center">
      <p className="mb-5 font-serif text-2xl">Ek New Year gift choose karo</p>
      <div className="grid grid-cols-3 gap-3">
        {config.gifts.map((g, i) => (
          <motion.button key={g.title} aria-label={`Open gift ${i + 1}`} onClick={() => { sfx('open'); setOpen(i) }} whileTap={{ scale: 0.85 }} animate={open === i ? { rotate: [0, -10, 10, -6, 0], scale: 1.08 } : { y: [0, -6, 0] }} transition={open === i ? { duration: 0.6 } : { repeat: Infinity, duration: 2, delay: i * 0.3 }}
            className={`grid aspect-square place-items-center rounded-2xl border border-gold/50 ${['bg-wine', 'bg-indigo2', 'bg-[#8a6a2f]'][i % 3]}`}><Gift size={44} strokeWidth={1.3} /></motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {open !== null && <motion.div key={open} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="paper relative mt-5 rounded-2xl p-5"><Burst count={12} /><h4 className="font-serif text-2xl text-wine">{config.gifts[open].title}</h4><p className="mt-1 font-hand text-2xl">{config.gifts[open].text}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}

export function Hug() {
  const [n, setN] = useState(0)
  return (
    <div className="relative overflow-hidden py-6 text-center">
      <div className="relative mx-auto flex h-32 items-center justify-center text-7xl">
        <motion.span key={`a${n}`} animate={n ? { x: [-70, 14, 10], rotate: [0, 15, 12] } : { x: -40 }} transition={{ duration: 1 }}>🧸</motion.span>
        <motion.span key={`b${n}`} animate={n ? { x: [70, -14, -10], rotate: [0, -15, -12] } : { x: 40 }} transition={{ duration: 1 }}>🧸</motion.span>
        {n > 0 && <Burst key={n} items={['❤️', '🤍', '✨']} />}
      </div>
      <button className="btn" onClick={() => { sfx('win'); setN(n + 1) }}>{n ? 'Ek aur hug' : 'Mujhe virtual hug bhejo 🤗'}</button>
      {n > 0 && <motion.p key={n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-4 font-hand text-2xl text-gold">{config.hugMessage}{n > 1 && ` (hug #${n})`}</motion.p>}
    </div>
  )
}

export function Fortune() {
  const [n, setN] = useState(null)
  const list = config.fortunes
  const crack = () => { sfx('open'); setN((p) => { let k; do { k = Math.floor(Math.random() * list.length) } while (k === p); return k }) }
  return (
    <div className="relative py-4 text-center">
      <p className="font-serif text-2xl">Tumhari 2027 fortune cookie</p>
      <motion.button key={n} aria-label="Crack the cookie" onClick={crack} className="my-4 text-8xl" initial={{ rotate: -20, scale: 0.7 }} animate={{ rotate: 0, scale: 1 }} whileTap={{ scale: 0.8 }}>🥠</motion.button>
      <p className="paper min-h-24 rounded-xl p-4 font-hand text-2xl" aria-live="polite">{n === null ? 'Cookie pe tap karo' : list[n]}</p>
      {n !== null && <Burst key={`b${n}`} count={14} />}
    </div>
  )
}

export function WishJar() {
  const [wishes, setWishes] = useState(() => { try { const w = JSON.parse(localStorage.getItem('wishes')); return Array.isArray(w) ? w : [] } catch { return [] } })
  const [text, setText] = useState('')
  const save = (w) => { setWishes(w); try { localStorage.setItem('wishes', JSON.stringify(w)) } catch { /* private mode */ } }
  const add = (e) => { e.preventDefault(); if (!text.trim()) return; sfx('win'); save([...wishes, text.trim()]); setText('') }
  return (
    <div className="text-center">
      <p className="font-serif text-2xl">Hamara 2027 wish jar</p>
      <div className="relative my-3 text-7xl">🫙<span className="block text-sm text-gold">{wishes.length} {wishes.length === 1 ? 'wish' : 'wishes'} andar</span></div>
      <form onSubmit={add} className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={120} aria-label="Your wish" placeholder="Apni wish likho…" className="min-h-12 min-w-0 flex-1 rounded-full bg-cream px-4 text-ink" />
        <button className="btn">Daalo</button>
      </form>
      <ul className="mt-4 space-y-2">{wishes.map((w, i) => <li key={i} className="opt font-hand !text-center text-xl">✨ {w}</li>)}</ul>
      <p className="mt-3 text-sm opacity-70">Sirf is phone me save hai. Screenshot lekar {config.myName} ko bhejo 💌</p>
      {wishes.length > 0 && <button className="mt-2 min-h-11 text-sm underline" onClick={() => save([])}>Jar khaali karo</button>}
    </div>
  )
}
