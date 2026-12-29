import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Burst, Section } from '../components/ui'
import { sfx } from '../lib/sound'
import { config } from '../data/config'
export default function Reasons() {
  const [n, setN] = useState(0)
  const all = config.reasons, i = n === 0 ? -1 : (n - 1) % all.length
  const next = () => { sfx(n + 1 === all.length ? 'win' : 'pop'); setN(n + 1) }
  return (
    <Section id="reasons" kicker="dil pe tap karo" title="Mujhe Tumse Pyaar Kyun Hai">
      <div className="relative mx-auto max-w-md text-center">
        <div className="relative mx-auto h-48 w-48">
          {n > 0 && <Burst key={n} items={['❤', '✦']} count={14} />}
          <motion.button aria-label="Show a reason" onClick={next} className="h-full w-full text-wine" animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} whileTap={{ scale: 0.85 }}>
            <Heart className="h-full w-full drop-shadow-[0_0_30px_rgba(217,185,119,.55)]" fill="#8e2a3a" stroke="#d9b977" strokeWidth={0.7} />
          </motion.button>
        </div>
        <div className="glass mt-6 grid min-h-40 place-items-center rounded-3xl p-6" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p key={n} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="font-serif text-2xl italic">{n === 0 ? 'Chalo, tap karo.' : all[i]}</motion.p>
          </AnimatePresence>
        </div>
        <p className="mt-3 text-sm text-gold">{Math.min(n, all.length)} / {all.length} wajah mili{n >= all.length && ' · aur abhi bahut baaki hain ❤️'}</p>
      </div>
    </Section>
  )
}
