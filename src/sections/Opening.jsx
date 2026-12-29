import { motion } from 'framer-motion'
import { PartyPopper } from 'lucide-react'
import Fireworks from '../components/Fireworks'
import Countdown from '../components/Countdown'
import { Lights } from '../components/Ambient'
import { Modal } from '../components/ui'
import { config } from '../data/config'
export default function Opening({ onOpen, lockedMessage, onDismissMessage }) {
  const o = config.opening
  return (
    <motion.main className="fixed inset-0 z-20 overflow-y-auto bg-[radial-gradient(circle_at_50%_25%,#33205f,#0a0d26_60%,#05061a)]" exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.9 }}>
      <Lights />
      <Fireworks />
      <div className="flex min-h-full flex-col items-center justify-center px-6 py-12 text-center">
        <p aria-hidden className="font-serif text-7xl font-semibold tracking-wider text-gold drop-shadow-[0_0_25px_rgba(243,213,140,.7)] md:text-9xl">2027</p>
        <motion.h1 className="mt-5 font-serif text-5xl leading-tight font-semibold md:text-7xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1 }}>{o.title}</motion.h1>
        <motion.p className="mt-3 max-w-md font-hand text-2xl text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }}>{o.subtitle}</motion.p>
        <Countdown />
        <motion.div className="my-5 text-gold" animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }} transition={{ repeat: Infinity, duration: 2.6 }}><PartyPopper size={46} strokeWidth={1.3} /></motion.div>
        <button className="btn" onClick={onOpen}>{o.button}</button>
      </div>
      <Modal open={Boolean(lockedMessage)} onClose={onDismissMessage} labelledBy="locked-message-title">
        <div className="text-center">
          <h2 id="locked-message-title" className="font-hand text-3xl text-wine">{lockedMessage}</h2>
          <button className="btn mt-5" onClick={onDismissMessage}>Theek hai ❤️</button>
        </div>
      </Modal>
    </motion.main>
  )
}
