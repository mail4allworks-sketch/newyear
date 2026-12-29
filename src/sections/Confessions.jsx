import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MailOpen } from 'lucide-react'
import { Modal, Reveal, Section } from '../components/ui'
import { sfx } from '../lib/sound'
import { config } from '../data/config'

function Letters({ items, label }) {
  const [open, setOpen] = useState(null)
  const [read, setRead] = useState([])
  const show = (i) => { sfx('paper'); setOpen(i); setRead((r) => [...new Set([...r, i])]) }
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        {items.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 0.1}>
            <motion.button onClick={() => show(i)} whileHover={{ y: -6 }} whileTap={{ scale: 0.95 }} className="glass relative flex h-full min-h-44 w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl p-4 text-center">
              <span aria-hidden className="absolute inset-x-0 top-0 h-12 bg-wine/70 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
              <span className="mt-6 grid h-12 w-12 place-items-center rounded-full bg-wine text-gold shadow-lg">{c.emoji ?? (read.includes(i) ? <MailOpen size={22} /> : <Mail size={22} />)}</span>
              <span className="font-serif text-lg leading-tight">{label}{c.title}</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
      <Modal open={open !== null} onClose={() => setOpen(null)}>
        {open !== null && (
          <div className="font-hand">
            <p className="text-3xl text-wine">Dear {config.herName},</p>
            <motion.p className="mt-3 text-2xl leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 1 }}>{items[open].text}</motion.p>
            <p className="mt-5 text-right text-2xl">tumhara, {config.myName} ❤️</p>
          </div>
        )}
      </Modal>
    </>
  )
}
export function Confessions() {
  return <Section id="confessions" kicker="pyaar se band kiye hue" title="Jo Maine Kabhi Nahi Bataya"><Letters items={config.confessions} label="" /></Section>
}
export function OpenWhen() {
  return <Section id="openwhen" kicker="baad ke liye sambhal ke rakho" title="Kholo Jab…"><Letters items={config.openWhen} label="" /></Section>
}
