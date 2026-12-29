import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal, Section } from '../components/ui'
import { sfx } from '../lib/sound'
import { config } from '../data/config'

export function DilSe() {
  const [n, setN] = useState(null)
  const list = config.compliments
  return (
    <Section id="dilse" kicker="padho dheere dheere" title={config.dilSe.heading}>
      <div className="paper mx-auto max-w-xl rounded-2xl p-6 md:p-10">
        {config.dilSe.lines.map((l, i) => <Reveal key={l} delay={i * 0.12}><p className="mb-4 font-hand text-2xl leading-relaxed">{l}</p></Reveal>)}
        <p className="text-right font-hand text-3xl text-wine">tumhara, {config.myName}</p>
      </div>
      <div className="mt-8 text-center">
        <button className="btn" onClick={() => { sfx('pop'); setN(n === null ? 0 : (n + 1) % list.length) }}>Thoda pyaar chahiye? Tap karo 💗</button>
        <p className="mt-4 min-h-16 font-hand text-3xl text-gold" aria-live="polite">{n !== null && list[n]}</p>
      </div>
    </Section>
  )
}

export function Promises() {
  const [open, setOpen] = useState({})
  return (
    <Section id="months" kicker="har mahine pe tap karo" title="2027 Ke 12 Mahine, Saath">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {config.months.map(([m, plan]) => (
          <motion.button key={m} aria-pressed={!!open[m]} onClick={() => { sfx('paper'); setOpen({ ...open, [m]: !open[m] }) }} whileTap={{ scale: 0.94 }} animate={{ rotateY: open[m] ? 360 : 0 }} className={`min-h-28 rounded-2xl p-3 ${open[m] ? 'paper font-hand text-2xl leading-tight' : 'glass font-serif text-2xl'}`}>
            {open[m] ? plan : m}
          </motion.button>
        ))}
      </div>
    </Section>
  )
}
