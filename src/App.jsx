import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lights, Sparkles } from './components/Ambient'
import Controls from './components/Controls'
import Opening from './sections/Opening'
import Gallery from './sections/Gallery'
import { MemoryGame, UsQuiz } from './sections/Quizzes'
import { Confessions, OpenWhen } from './sections/Confessions'
import Reasons from './sections/Reasons'
import Dreams from './sections/Dreams'
import Games from './sections/Games'
import Timeline from './sections/Timeline'
import Final from './sections/Final'
import { DilSe, Promises } from './sections/NewYear'
import Countdown from './components/Countdown'
import { sfx } from './lib/sound'
import { config } from './data/config'

const hearts = Array.from({ length: 10 }, (_, i) => i)
const SURPRISE_UNLOCK_AT = Date.parse('2027-01-01T00:00:00+05:30')
export default function App() {
  const [opened, setOpened] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(() => Date.now() >= SURPRISE_UNLOCK_AT)
  const [lockedMessage, setLockedMessage] = useState('')

  useEffect(() => {
    if (isUnlocked) return
    const timeout = window.setTimeout(() => {
      setIsUnlocked(true)
      setLockedMessage('')
    }, Math.max(0, SURPRISE_UNLOCK_AT - Date.now()))
    return () => window.clearTimeout(timeout)
  }, [isUnlocked])

  const handleOpen = () => {
    if (Date.now() < SURPRISE_UNLOCK_AT) {
      setLockedMessage('chhup chap raho abhi new year me time hai.')
      return
    }
    setIsUnlocked(true)
    setLockedMessage('')
    sfx('open')
    window.scrollTo(0, 0)
    setOpened(true)
  }

  return (
    <>
      <Sparkles />
      <AnimatePresence>{!opened && <Opening key="o" onOpen={handleOpen} lockedMessage={lockedMessage} onDismissMessage={() => setLockedMessage('')} />}</AnimatePresence>
      {opened && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} className="bg-[linear-gradient(#0a0d26,#24103a_30%,#0a0d26_55%,#311340_80%,#0a0d26)] pb-24">
          <Controls />
          <header className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
            <Lights />
            {hearts.map((i) => <motion.span key={i} aria-hidden className="absolute bottom-0 text-wine" style={{ left: `${5 + i * 9.5}%`, fontSize: 14 + (i % 3) * 8 }} animate={{ y: [0, -500], opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 7 + (i % 4), delay: i * 0.8 }}>♥</motion.span>)}
            <p className="font-hand text-3xl text-gold">ek chhoti si kahani, sirf tumhare liye</p>
            <h1 className="mt-3 font-serif text-6xl font-semibold md:text-8xl">{config.herName}</h1>
            <p className="mt-4 max-w-md font-serif text-2xl italic opacity-90">{config.opening.subtitle}</p>
            <Countdown />
            <a href="#world" className="btn mt-8">Kahani shuru karo ↓</a>
          </header>
          <DilSe /><Gallery /><UsQuiz /><MemoryGame /><Confessions /><Reasons /><Dreams /><OpenWhen /><Promises /><Games /><Timeline /><Final />
          <footer className="px-6 py-10 text-center font-hand text-2xl text-gold">{config.myName} ne pyaar se banaya, {config.herName} ke liye 🥂 Hello, 2027</footer>
        </motion.main>
      )}
    </>
  )
}
