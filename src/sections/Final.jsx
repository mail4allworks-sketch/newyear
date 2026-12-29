import { useState } from 'react'
import { motion } from 'framer-motion'
import { Burst, Section } from '../components/ui'
import Fireworks from '../components/Fireworks'
import { sfx } from '../lib/sound'
import { config } from '../data/config'
export default function Final() {
  const [open, setOpen] = useState(false)
  const f = config.final
  return (
    <Section id="surprise" kicker="ek aakhri cheez" title="Tumhara Final Surprise">
      <div className="relative min-h-80 text-center">
        {!open ? (
          <motion.button aria-label="Open the final gift" onClick={() => { sfx('open'); setOpen(true) }} className="mx-auto block" whileTap={{ scale: 0.9 }} animate={{ y: [0, -10, 0], filter: ['drop-shadow(0 0 15px #d9b97766)', 'drop-shadow(0 0 45px #f3d58c)', 'drop-shadow(0 0 15px #d9b97766)'] }} transition={{ repeat: Infinity, duration: 2.4 }}>
            <svg viewBox="0 0 160 160" className="h-56 w-56"><rect x="25" y="70" width="110" height="80" rx="6" fill="#6e1f2c" /><rect x="17" y="50" width="126" height="28" rx="5" fill="#8e2a3a" /><rect x="70" y="50" width="20" height="100" fill="#d9b977" /><path d="M80 50C55 10 25 35 80 50C135 35 105 10 80 50Z" fill="none" stroke="#d9b977" strokeWidth="8" /></svg>
            <span className="mt-2 block font-hand text-2xl text-gold">kholne ke liye tap karo</span>
          </motion.button>
        ) : (
          <>
            <Fireworks />
            <Burst items={['✨', '✦', '🎉']} count={60} />
            <motion.article className="paper mx-auto max-w-xl rounded-2xl p-6 text-left md:p-10" initial={{ opacity: 0, y: 80, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>
              <h3 className="font-serif text-3xl font-semibold text-wine">{f.heading}</h3>
              {f.letter.map((p, i) => <motion.p key={p} className="mt-4 font-hand text-2xl leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 + i * 1.1, duration: 1 }}>{p}</motion.p>)}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 + f.letter.length * 1.1, duration: 1.5 }}>
                <p className="mt-6 border-t border-wine/30 pt-6 text-center font-serif text-2xl italic">{f.closing}</p>
                <p className="mt-4 text-right font-hand text-3xl text-wine">Hamesha tumhara, {config.myName}</p>
              </motion.div>
            </motion.article>
          </>
        )}
      </div>
    </Section>
  )
}
